(() => {
  const root = document.querySelector('#cup'),
    q = (s) => root.querySelector(s),
    ids = ['mint', 'milk', 'berry'];
  function render() {
    const parts = ids.map((id) => Number(q('#' + id).value)),
      total = parts.reduce((a, b) => a + b, 0),
      size = Number(q('#size').value),
      exact = parts.map((x) => (x / total) * size),
      ml = exact.map(Math.floor);
    let left = size - ml.reduce((a, b) => a + b, 0);
    const order = exact.map((x, i) => ({ i, f: x - ml[i] })).sort((a, b) => b.f - a.f || a.i - b.i);
    order.slice(0, left).forEach(({ i }) => ml[i]++);
    q('#volumes').replaceChildren();
    ids.forEach((id, i) => {
      const p = document.createElement('p'),
        layer = q('#' + id + '-layer');
      layer.style.flexBasis = (parts[i] / total) * 100 + '%';
      layer.style.flexGrow = 0;
      layer.style.flexShrink = 0;
      layer.dataset.ml = String(ml[i]);
      q('#' + id + '-out').textContent = parts[i] + ' parts';
      p.textContent =
        id.toUpperCase() + ' / ' + ml[i] + ' ml (' + ((parts[i] / total) * 100).toFixed(1) + '%)';
      q('#volumes').append(p);
    });
    q('#capacity').textContent = size + ' ML';
    q('#speech').textContent = '“' + size + ' ml in three little layers.”';
    q('#status').textContent = 'Model volumes sum to ' + ml.reduce((a, b) => a + b, 0) + ' ml.';
  }
  ids.forEach((id) => q('#' + id).addEventListener('input', render));
  q('#size').addEventListener('change', render);
  q('#equal').addEventListener('click', () => {
    ids.forEach((id) => (q('#' + id).value = 4));
    render();
  });
  q('#reset').addEventListener('click', () => {
    q('#size').value = 240;
    ids.forEach((id, i) => (q('#' + id).value = [3, 5, 2][i]));
    render();
  });
  render();
})();
