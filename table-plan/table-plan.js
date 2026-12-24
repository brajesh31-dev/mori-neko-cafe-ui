(() => {
  const root = document.querySelector('#seats'),
    q = (s) => root.querySelector(s),
    tables = [
      { id: 1, name: 'Window', capacity: 2 },
      { id: 2, name: 'Corner', capacity: 4 },
      { id: 3, name: 'Mint booth', capacity: 4 },
      { id: 4, name: 'Long table', capacity: 6 }
    ],
    assigned = new Map(),
    removed = [];
  const size = () => Number(q('#size').value),
    valid = () =>
      Number.isInteger(size()) && size() >= 1 && size() <= 6 && q('#name').value.trim() !== '';
  const nodes = tables.map((t) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'table';
    b.addEventListener('click', () => {
      if (!valid() || assigned.has(t.id) || size() > t.capacity) return;
      assigned.set(t.id, { name: q('#name').value.trim(), size: size() });
      render('Assigned ' + t.name + '.');
    });
    q('#tables').append(b);
    return b;
  });
  function render(message) {
    q('#assignments').replaceChildren();
    tables.forEach((t, i) => {
      const b = nodes[i],
        a = assigned.get(t.id),
        title = document.createElement('strong'),
        cap = document.createElement('span'),
        state = document.createElement('i');
      title.textContent = t.name;
      cap.textContent = t.capacity + ' SEATS';
      state.textContent = a ? a.name + ' / ' + a.size : 'Available';
      b.replaceChildren(title, cap, state);
      b.dataset.occupied = String(!!a);
      b.setAttribute('aria-label', 'Assign ' + t.name + ' table ' + t.capacity + ' seats');
      b.disabled = !!a || !valid() || size() > t.capacity;
      if (a) {
        const row = document.createElement('div'),
          p = document.createElement('span'),
          release = document.createElement('button');
        row.className = 'assignment';
        p.textContent = t.name + ': ' + a.name + ' (' + a.size + ')';
        release.type = 'button';
        release.textContent = 'Release';
        release.setAttribute('aria-label', 'Release ' + t.name);
        release.addEventListener('click', () => {
          removed.push({ id: t.id, party: a });
          assigned.delete(t.id);
          render('Released ' + t.name + '.');
        });
        row.append(p, release);
        q('#assignments').append(row);
      }
    });
    const occupied = [...assigned.values()].reduce((a, b) => a + b.size, 0);
    const available = tables.filter((t) => !assigned.has(t.id)).reduce((a, b) => a + b.capacity, 0);
    q('#count').textContent = occupied + ' OCCUPIED / ' + available + ' OPEN SEATS';
    q('#speech').textContent = '“' + assigned.size + ' tables occupied in the model.”';
    q('#undo').disabled = !removed.length || assigned.has(removed.at(-1)?.id);
    if (message !== undefined) q('#status').textContent = message;
  }
  ['name', 'size'].forEach((id) => q('#' + id).addEventListener('input', () => render()));
  q('#undo').addEventListener('click', () => {
    const r = removed.pop();
    assigned.set(r.id, r.party);
    render('Restored previous assignment.');
  });
  q('#reset').addEventListener('click', () => {
    assigned.clear();
    removed.length = 0;
    q('#name').value = 'Window club';
    q('#size').value = 2;
    render('Cleared model plan.');
  });
  render('Choose any table that fits.');
})();
