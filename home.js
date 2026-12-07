// Fretboard demo: six strings, frets 0–7. Open strings are shown; tap any fret to see its note.
(function () {
  var frets = document.getElementById('frets');
  if (!frets) return;
  var names = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  var open = [4, 11, 7, 2, 9, 4]; // high E to low E, as in tab
  open.forEach(function (o, i) {
    for (var f = 0; f <= 7; f++) {
      var name = names[(o + f) % 12];
      var cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'cell' + (f === 0 ? ' open on' : '');
      cell.style.setProperty('--w', 1 + i * 0.35 + 'px');
      cell.setAttribute('aria-label', 'String ' + (i + 1) + ', fret ' + f + ': ' + name);
      var note = document.createElement('span');
      note.className = 'note';
      note.textContent = name;
      cell.appendChild(note);
      cell.addEventListener('click', function () {
        var c = this;
        c.classList.toggle('on');
        c.classList.add('hit');
        setTimeout(function () { c.classList.remove('hit'); }, 500);
      });
      frets.appendChild(cell);
    }
  });
})();

// Bits Sweep demo: tick three chats, sweep them away, start over.
(function () {
  var panel = document.getElementById('sweep');
  if (!panel) return;
  var chats = [['Trip ideas for Kyoto', 'today'], ['Fix flaky test', '1 d'], ['Reply only ok', '1 d'], ['Résumé bullet points', '3 d'], ['Reply ok', '5 d'], ['Untitled', '9 d']];
  var pick = [2, 4, 5];
  function draw() {
    panel.querySelectorAll('.chat').forEach(function (r) { r.remove(); });
    return chats.map(function (c) {
      var row = document.createElement('div');
      row.className = 'chat';
      row.innerHTML = '<span class="box">✓</span><span></span><time></time>';
      row.children[1].textContent = c[0];
      row.children[2].textContent = c[1];
      panel.appendChild(row);
      return row;
    });
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var still = draw();
    pick.forEach(function (i) { still[i].classList.add('sel'); });
    return;
  }
  (function loop() {
    var rows = draw();
    pick.forEach(function (i, k) { setTimeout(function () { rows[i].classList.add('sel'); }, 700 + k * 450); });
    setTimeout(function () { pick.forEach(function (i) { rows[i].classList.add('gone'); }); }, 2600);
    setTimeout(loop, 5200);
  })();
})();
