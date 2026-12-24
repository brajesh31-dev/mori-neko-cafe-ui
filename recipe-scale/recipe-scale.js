(() => {
  const root = document.querySelector('#prep'),
    q = (s) => root.querySelector(s),
    cards = {
      toast: [
        ['Bread', 2, 'slices'],
        ['Berry topping', 60, 'g'],
        ['Cream', 30, 'g']
      ],
      cup: [
        ['Mint model liquid', 80, 'ml'],
        ['Milk model liquid', 160, 'ml'],
        ['Berry syrup model', 20, 'ml']
      ]
    };
  function data() {
    const n = Number(q('#portions').value),
      card = q('#card').value;
    return {
      card,
      portions: n,
      factor: n / 2,
      ingredients: cards[card].map(([name, base, unit]) => ({
        name,
        base,
        amount: (base * n) / 2,
        unit
      }))
    };
  }
  function render() {
    const d = data();
    q('#ingredients').replaceChildren();
    d.ingredients.forEach((x) => {
      const article = document.createElement('article'),
        h = document.createElement('h3'),
        strong = document.createElement('strong'),
        small = document.createElement('small'),
        bar = document.createElement('div'),
        fill = document.createElement('i');
      article.className = 'ingredient';
      h.textContent = x.name;
      strong.textContent = x.amount + ' ' + x.unit;
      small.textContent = 'Base ' + x.base + ' ' + x.unit + ' for 2 portions';
      bar.className = 'bar';
      fill.style.width = (d.portions / 10) * 100 + '%';
      bar.append(fill);
      article.append(h, strong, small, bar);
      q('#ingredients').append(article);
    });
    q('#factor').textContent = d.factor + '× BASE';
    q('#portion-out').textContent = d.portions + ' portions';
    q('#speech').textContent = '“A model card for ' + d.portions + ' portions.”';
    q('#status').textContent = 'Scaled by ' + d.factor + ' from the two-portion example.';
    q('#double').disabled = d.portions > 5;
  }
  q('#portions').addEventListener('input', render);
  q('#card').addEventListener('change', render);
  q('#double').addEventListener('click', () => {
    q('#portions').value = Number(q('#portions').value) * 2;
    render();
  });
  q('#reset').addEventListener('click', () => {
    q('#portions').value = 2;
    q('#card').value = 'toast';
    render();
  });
  q('#download').addEventListener('click', () => {
    const d = data(),
      u = URL.createObjectURL(
        new Blob([JSON.stringify(d, null, 2) + '\n'], { type: 'application/json' })
      ),
      a = document.createElement('a');
    a.href = u;
    a.download = 'mori-neko-prep-card.json';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
    q('#status').textContent = 'Fictional prep card downloaded.';
  });
  render();
})();
