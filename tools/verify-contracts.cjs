'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fixtureRoot = path.resolve(__dirname,'../fixtures');
const sourceRoot = fs.realpathSync(process.env.MORI_SOURCE_ROOT || path.resolve(__dirname,'..'));
const expectedSlugs = ['drink-builder','receipt-counter','recipe-scale','snack-stock','table-plan','visit-card'];
const consumerInput = process.env.MORI_CONSUMER_ROOT;
const packageForm = process.env.MORI_PACKAGE_FORM;
assert.equal(Boolean(consumerInput),Boolean(packageForm),'Set MORI_CONSUMER_ROOT and MORI_PACKAGE_FORM together');
if(packageForm)assert.ok(['umbrella','individual'].includes(packageForm),'MORI_PACKAGE_FORM must be umbrella or individual');
const consumerRoot = consumerInput ? fs.realpathSync(consumerInput) : null;
const testedSlugs = expectedSlugs;
const fixtures = testedSlugs.map(slug => {
  const f = JSON.parse(fs.readFileSync(path.join(fixtureRoot,slug+'.json'),'utf8'));
  assert.equal(f.slug,slug);
  assert.match(f.targetId,/^[a-z-]+$/);
  assert.equal(f.contract,'native-dom-state');
  function validateChecks(checks){
    assert.ok(Array.isArray(checks)&&checks.length>0);
    for(const check of checks){
      assert.ok(typeof check.selector==='string'&&check.selector);
      assert.ok(['text','value','attribute','count','disabled','property'].includes(check.kind));
      if(check.kind==='attribute')assert.equal(typeof check.attribute,'string');
      if(check.kind==='property')assert.ok(['value','max'].includes(check.property));
      assert.ok(Object.hasOwn(check,'value'));
    }
  }
  validateChecks(f.initial);
  assert.ok(Array.isArray(f.steps)&&f.steps.length>0);
  for(const step of f.steps){
    assert.ok(['click','press','fill','check','uncheck','select'].includes(step.action));
    assert.ok(typeof step.selector==='string'&&step.selector);
    if(['press','fill','select'].includes(step.action))assert.equal(typeof step.value,'string');
    validateChecks(step.expect);
  }
  return f;
});
const mime = {'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.webp':'image/webp'};
// In installed-package mode, only the source demo's HTML and artwork are served
// from sourceRoot. Each script and stylesheet comes from the exact installed package.
const installedResources = new Map();
const sourceMarkup = new Map();
function containedFile(root,relative) {
  const filename=fs.realpathSync(path.resolve(root,relative));
  assert.ok(filename.startsWith(root+path.sep),'Fixture path escapes its authorized root: '+relative);
  assert.ok(fs.statSync(filename).isFile(),'Not a regular file: '+relative);
  return filename;
}
if (packageForm) {
  for (const slug of testedSlugs) {
    const packageName=packageForm==='umbrella'?'mori-neko-cafe-ui':'neko-'+slug;
    const packageDir=path.join('node_modules','@brajesh31-dev',packageName);
    const manifest=JSON.parse(fs.readFileSync(containedFile(consumerRoot,path.join(packageDir,'package.json')),'utf8'));
    assert.equal(manifest.name,'@brajesh31-dev/'+packageName);
    let html=fs.readFileSync(containedFile(sourceRoot,path.join(slug,'index.html')),'utf8');
    for (const [extension,attr] of [['js','src'],['css','href']]) {
      const file=slug+'.'+extension;
      const relative=path.join(packageDir,...(packageForm==='umbrella'?[slug,file]:[file]));
      const filename=containedFile(consumerRoot,relative);
      const url='/installed/'+slug+'/'+file;
      installedResources.set(url,{filename,body:fs.readFileSync(filename)});
      const before=attr+'="'+file+'"';
      assert.equal(html.split(before).length,2,'Expected exactly one fixture asset reference: '+before);
      html=html.replace(before,attr+'="'+url+'"');
    }
    sourceMarkup.set('/'+slug+'/index.html',html);
  }
}
const server = http.createServer((req,res) => {
  try {
    const url = new URL(req.url,'http://localhost');
    const requestPath=decodeURIComponent(url.pathname);
    if (packageForm) {
      if(installedResources.has(requestPath)){
        const resource=installedResources.get(requestPath);
        res.setHeader('Content-Type',mime[path.extname(resource.filename)]);
        res.end(resource.body);
        return;
      }
      if(sourceMarkup.has(requestPath)){
        res.setHeader('Content-Type',mime['.html']);
        res.end(sourceMarkup.get(requestPath));
        return;
      }
      // Never let a demo silently fall back to source JS/CSS in installed-package mode.
      if(!testedSlugs.some(slug=>requestPath.startsWith('/'+slug+'/assets/')) || path.extname(requestPath)!=='.webp')throw Error('not an allowed source artwork fixture');
    }
    const filename = fs.realpathSync(path.resolve(sourceRoot,'.'+requestPath));
    if (!filename.startsWith(sourceRoot+path.sep) || !fs.statSync(filename).isFile()) throw Error('not found');
    res.setHeader('Content-Type',mime[path.extname(filename)] || 'application/octet-stream');
    res.end(fs.readFileSync(filename));
  } catch { res.writeHead(404); res.end(); }
});
async function checkSnapshot(page,checks,label) {
  for(const check of checks){
    const target=page.locator(check.selector);
    let actual;
    if(check.kind==='count')actual=await target.count();
    else if(check.kind==='text')actual=await target.textContent();
    else if(check.kind==='value')actual=await target.evaluate(el=>el.value);
    else if(check.kind==='attribute')actual=await target.getAttribute(check.attribute);
    else if(check.kind==='disabled')actual=await target.isDisabled();
    else if(check.kind==='property')actual=await target.evaluate((el,property)=>el[property],check.property);
    assert.deepEqual(actual,check.value,label+': '+check.selector+' '+check.kind);
  }
  assert.equal(await page.evaluate(()=>window.__moriCustomEvents),0,label+': unexpected custom event on control root');
}
async function main() {
  if(process.argv.includes('--validate-only')){
    console.log(fixtures.length+' valid fixtures; '+installedResources.size+' installed JS/CSS resource paths preflighted; browser not run.');
    return;
  }
  await new Promise((resolve,reject) => { server.once('error',reject);server.listen(0,'127.0.0.1',resolve); });
  let browser;
  try {
    browser = await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
    let count=0;
    for (const fixture of fixtures) {
      const context = await browser.newContext({viewport:{width:930,height:900},reducedMotion:'reduce'});
      try {
        await context.addInitScript(({targetId})=>{
          for (const key of ['AudioContext','webkitAudioContext']) {
            Object.defineProperty(window,key,{value:undefined,writable:false,configurable:false});
          }
          // Instrument only explicit custom emissions. Native interactions and dispatch
          // still behave normally. Existing Mori controls don't emit CustomEvents.
          window.__moriCustomEvents=0;
          const dispatch=EventTarget.prototype.dispatchEvent;
          EventTarget.prototype.dispatchEvent=function(e){
            const root=document.getElementById(targetId);
            if(e instanceof CustomEvent&&root&&(this===root||(this instanceof Node&&root.contains(this))))window.__moriCustomEvents++;
            return dispatch.call(this,e);
          };
        },{targetId:fixture.targetId});
        const page=await context.newPage();
        const errors=[];
        const loaded=new Map();
        page.on('response',r=>{
          const pathname=new URL(r.url()).pathname;
          if(installedResources.has(pathname))loaded.set(pathname,r);
        });
        page.on('pageerror',err=>errors.push(String(err)));
        page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
        // No remote requests are needed for source demos or contract verification.
        await page.route('**/*',route=>{
          const u=new URL(route.request().url());
          return u.origin==='http://127.0.0.1:'+server.address().port?route.continue():route.abort();
        });
        await page.goto('http://127.0.0.1:'+server.address().port+'/'+fixture.slug+'/index.html');
        assert.equal(await page.evaluate(()=>typeof window.AudioContext),'undefined');
        if(packageForm){
          for(const extension of ['js','css']){
            const url='/installed/'+fixture.slug+'/'+fixture.slug+'.'+extension;
            const response=loaded.get(url);
            assert.ok(response,fixture.slug+': installed '+extension+' not requested');
            assert.equal(response.status(),200);
            assert.deepEqual(await response.body(),installedResources.get(url).body,fixture.slug+': installed bytes differ');
          }
          const actualUrls=await page.evaluate(()=>({
            scripts:[...document.scripts].map(el=>new URL(el.src).pathname),
            sheets:[...document.styleSheets].map(sheet=>new URL(sheet.href).pathname)
          }));
          assert.ok(actualUrls.scripts.includes('/installed/'+fixture.slug+'/'+fixture.slug+'.js'));
          assert.ok(actualUrls.sheets.includes('/installed/'+fixture.slug+'/'+fixture.slug+'.css'));
          assert.ok(!actualUrls.scripts.some(url=>url.startsWith('/'+fixture.slug+'/')));
          assert.ok(!actualUrls.sheets.some(url=>url.startsWith('/'+fixture.slug+'/')));
        }
        await checkSnapshot(page,fixture.initial,fixture.slug+' initial');
        count++; let snapshots=1;
        for(const [i,step] of fixture.steps.entries()){
          const locator=page.locator(step.selector);
          if(step.action==='click')await locator.click();
          else if(step.action==='press')await locator.press(step.value);
          else if(step.action==='fill')await locator.fill(step.value);
          else if(step.action==='check')await locator.check();
          else if(step.action==='uncheck')await locator.uncheck();
          else if(step.action==='select')await locator.selectOption(step.value);
          await checkSnapshot(page,step.expect,fixture.slug+' action '+(i+1));
          count++;snapshots++;
        }
        assert.deepEqual(errors,[]);
        console.log(fixture.slug+': '+snapshots+' native DOM state snapshots passed; no custom events');
      }finally{await context.close();}
    }
    console.log(fixtures.length+' '+(packageForm?'installed '+packageForm+' package demos':'source demos')+', '+count+' native DOM state snapshots passed; no custom events or audio.');
  }finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
}
main().catch(error=>{console.error(error);process.exitCode=1});
