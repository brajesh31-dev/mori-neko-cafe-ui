(() => {
  const root = document.querySelector('#counter'),
    q = (s) => root.querySelector(s),
    menu = [
      ['Mint milk', 4],
      ['Berry toast', 6],
      ['Cocoa cloud', 5],
      ['Cat cookie', 3]
    ],
    qty = [0, 0, 0, 0],
    history = [];
  function change(i, d) {
    if (qty[i] + d < 0 || qty[i] + d > 20) return;
    history.push([...qty]);
    qty[i] += d;
    render('Updated ' + menu[i][0] + '.');
  }
  const add = menu.map(([name, price], i) => {
    const row = document.createElement('div'),
      h = document.createElement('h3'),
      small = document.createElement('small'),
      desc = document.createElement('div'),
      b = document.createElement('button');
    row.className = 'menu-item';
    h.textContent = name;
    small.textContent = price + ' points';
    desc.append(h, small);
    b.type = 'button';
    b.textContent = 'Add +';
    b.setAttribute('aria-label', 'Add ' + name);
    b.addEventListener('click', () => change(i, 1));
    row.append(desc, b);
    q('#menu').append(row);
    return b;
  });
  function totals() {
    return {
      count: qty.reduce((a, b) => a + b, 0),
      points: qty.reduce((a, b, i) => a + b * menu[i][1], 0)
    };
  }
  function render(message) {
    q('#lines').replaceChildren();
    qty.forEach((n, i) => {
      add[i].disabled = n === 20;
      if (!n) return;
      const [name, price] = menu[i],
        row = document.createElement('div'),
        a = document.createElement('span'),
        v = document.createElement('strong'),
        b = document.createElement('button');
      row.className = 'line';
      row.dataset.item = i;
      a.textContent = n + ' × ' + name;
      v.textContent = n * price + ' pt';
      b.type = 'button';
      b.textContent = '−';
      b.setAttribute('aria-label', 'Remove one ' + name);
      b.addEventListener('click', () => change(i, -1));
      row.append(a, v, b);
      q('#lines').append(row);
    });
    const { count, points } = totals();
    q('#quantity').textContent = count + ' ITEMS';
    q('#total').textContent = points;
    q('#speech').textContent = '“' + count + ' little treats on the pretend slip.”';
    q('#undo').disabled = !history.length;
    q('#clear').disabled = !count;
    q('#download').disabled = !count;
    q('#status').textContent = message;
  }
  q('#undo').addEventListener('click', () => {
    qty.splice(0, 4, ...history.pop());
    render('Last change undone.');
  });
  q('#clear').addEventListener('click', () => {
    history.push([...qty]);
    qty.fill(0);
    render('Order cleared.');
  });
  q('#download').addEventListener('click', () => {
    const t = totals(),
      data =
        [
          'MORI NEKO / FICTIONAL RECEIPT',
          ...qty.flatMap((n, i) =>
            n ? [n + ' × ' + menu[i][0] + ' = ' + n * menu[i][1] + ' points'] : []
          ),
          'TOTAL ' + t.points + ' POINTS',
          'No real order or payment.'
        ].join('\n') + '\n',
      u = URL.createObjectURL(new Blob([data], { type: 'text/plain;charset=utf-8' })),
      a = document.createElement('a');
    a.href = u;
    a.download = 'mori-neko-receipt.txt';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
    q('#status').textContent = 'Pretend receipt downloaded.';
  });
  render('Choose a menu item.');
})();
