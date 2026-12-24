(() => {
  const root = document.querySelector('#case'),
    q = (s) => root.querySelector(s),
    catalog = [
      ['Cat cookie', 'cookie', 5],
      ['Berry bun', 'berry', 4],
      ['Crumpet', 'crumpet', 3]
    ],
    stock = catalog.map((x) => x[2]),
    history = [];
  const widgets = catalog.map(([name, id], i) => {
    const tray = document.createElement('article'),
      title = document.createElement('h3'),
      treats = document.createElement('div'),
      r = document.createElement('div'),
      heading = document.createElement('h3'),
      actions = document.createElement('div'),
      serve = document.createElement('button'),
      restock = document.createElement('button'),
      out = document.createElement('output');
    tray.className = 'tray';
    title.textContent = name;
    treats.className = 'treats';
    treats.dataset.kind = id;
    tray.append(title, treats);
    q('#trays').append(tray);
    r.className = 'stock-row';
    heading.textContent = name;
    actions.className = 'actions';
    serve.type = restock.type = 'button';
    serve.textContent = 'Serve −';
    restock.textContent = 'Restock +';
    serve.setAttribute('aria-label', 'Serve ' + name);
    restock.setAttribute('aria-label', 'Restock ' + name);
    const change = (d) => {
      if (stock[i] + d < 0 || stock[i] + d > 8) return;
      history.push([...stock]);
      stock[i] += d;
      render('Updated ' + name + '.');
    };
    serve.addEventListener('click', () => change(-1));
    restock.addEventListener('click', () => change(1));
    actions.append(serve, out, restock);
    r.append(heading, actions);
    q('#stock-controls').append(r);
    return { treats, serve, restock, out };
  });
  function render(message) {
    widgets.forEach(({ treats, serve, restock, out }, i) => {
      treats.replaceChildren();
      for (let j = 0; j < stock[i]; j++) {
        const s = document.createElement('span');
        s.className = 'treat';
        s.dataset.kind = catalog[i][1];
        s.textContent = i === 0 ? '✦' : i === 1 ? '•' : '○';
        s.setAttribute('aria-hidden', 'true');
        treats.append(s);
      }
      out.textContent = stock[i] + ' / 8';
      serve.disabled = stock[i] === 0;
      restock.disabled = stock[i] === 8;
    });
    const t = stock.reduce((a, b) => a + b, 0);
    q('#total').textContent = t + ' / 24 TREATS';
    q('#speech').textContent = '“' + t + ' little samples in the display.”';
    q('#undo').disabled = !history.length;
    q('#status').textContent = message;
  }
  q('#undo').addEventListener('click', () => {
    stock.splice(0, 3, ...history.pop());
    render('Last change undone.');
  });
  q('#reset').addEventListener('click', () => {
    history.push([...stock]);
    stock.splice(0, 3, ...catalog.map((x) => x[2]));
    render('Restored sample stock.');
  });
  q('#export').addEventListener('click', () => {
    const items = catalog.map(([name, id], i) => ({ name, id, count: stock[i], capacity: 8 })),
      u = URL.createObjectURL(
        new Blob(
          [JSON.stringify({ items, total: stock.reduce((a, b) => a + b, 0) }, null, 2) + '\n'],
          { type: 'application/json' }
        )
      ),
      a = document.createElement('a');
    a.href = u;
    a.download = 'mori-neko-stock.json';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
    q('#status').textContent = 'Fictional stock downloaded.';
  });
  render('Update sample stock.');
})();
