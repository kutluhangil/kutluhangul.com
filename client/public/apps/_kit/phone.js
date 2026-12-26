// Shared behaviour of the hand-drawn phone copies, on top of tour.js:
//   <i data-i="home"></i>            an icon
//   <section data-screen="home">     a screen;  <button data-go="home"> opens it, show('home') does too
//   <div data-sheet="add">           a sheet;   openSheet('add') / closeSheet()
//   <button data-toast="text">       says what the real app would do
(function () {
  var P = {
    home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
    note: 'M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zm10-2a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z',
    people: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm-6.5 8.5c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6zM16 11a3 3 0 1 0-1.4-5.7M17.5 13.6c2.4.5 4 2.6 4 5.9h-3',
    bell: 'M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0',
    gear: 'M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM12 3v2.6M12 18.4V21M3 12h2.6M18.4 12H21M5.6 5.6l1.9 1.9M16.5 16.5l1.9 1.9M18.4 5.6l-1.9 1.9M7.5 16.5l-1.9 1.9',
    plus: 'M12 5v14M5 12h14',
    minus: 'M5 12h14',
    back: 'M15 5l-7 7 7 7',
    next: 'M9 5l7 7-7 7',
    up: 'M5 15l7-7 7 7',
    x: 'M6 6l12 12M18 6L6 18',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    moon: 'M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z',
    wave: 'M4 10v4M8 6.5v11M12 3.5v17M16 6.5v11M20 10v4',
    speaker: 'M4 9.5v5h3.5L12 18V6L7.500 9.5zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11',
    mic: 'M12 14.500a3 3 0 0 0 3-3v-5a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zM6 11.500a6 6 0 0 0 12 0M12 17.500V21',
    book: 'M4 5.500c3-1 5.500-.8 8 1 2.500-1.800 5-2 8-1V18c-3-1-5.500-.8-8 1-2.500-1.800-5-2-8-1zM12 6.500V19',
    tree: 'M12 4v5M6 14V9h12v5M12 9v5M4 14h4v5H4zM10 14h4v5h-4zM16 14h4v5h-4z',
    calc: 'M6 3.500h12v17H6zM9 7.500h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01',
    search: 'M11 17.500a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM20 20l-4.300-4.300',
    share: 'M12 15V4m0 0L8.500 7.500M12 4l3.500 3.500M6 11v8h12v-8',
    camera: 'M4 8h4l1.500-2.500h5L16 8h4v11H4zM12 16.500a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400z',
    scan: 'M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4',
    doc: 'M7 3.500h7l4 4v13H7zM14 3.500v4h4M10 12h5M10 15.500h5',
    receipt: 'M6 3.500l2 1.500 2-1.500 2 1.500 2-1.500 2 1.500 2-1.500v17l-2-1.500-2 1.500-2-1.500-2 1.500-2-1.500-2 1.500zM9 9.500h6M9 13.500h6',
    box: 'M4 8h16v12H4zM3 4.500h18V8H3zM10 12h4',
    compare: 'M4 5h7v14H4zM13 5h7v14h-7z',
    drop: 'M12 3.500c3.500 4.300 6 7.300 6 10.500a6 6 0 0 1-12 0c0-3.200 2.500-6.200 6-10.500z',
    layers: 'M12 4l9 4.500-9 4.500-9-4.500zM3 12.500l9 4.500 9-4.500M3 16.500l9 4.500 9-4.500',
    cards: 'M8 4h12v12H8zM16 16v4H4V8h4',
    bars: 'M4 14h4v6H4zM10 9h4v11h-4zM16 4h4v16h-4z',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20c0-4 3.400-6 7.500-6s7.500 2 7.500 6z',
    star: 'M12 4l2.500 5.200 5.500.7-4 3.900 1 5.600-5-2.700-5 2.700 1-5.600-4-3.900 5.500-.7z',
    flame: 'M12 3c1 3.500 5 5.500 5 10a5 5 0 0 1-10 0c0-2 1-3.200 2-4 .2 1.500 1 2.200 1.700 2.300C10.500 8.500 10.500 5.500 12 3z',
    trash: 'M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13',
    link: 'M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1',
    clock: 'M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM12 7.500V12l3 2',
    shield: 'M12 3.500l7 2.500v5.500c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6zM9 12l2.200 2.200L15 10.300',
    alert: 'M12 4l9 16H3zM12 10v4.500M12 17.300v.2',
    ear: 'M7 10a5 5 0 0 1 10 0c0 3.500-3.500 4-3.500 7a2.800 2.800 0 0 1-5.300 1.200M9.800 10a2.200 2.200 0 0 1 4.400 0c0 1.500-1.700 1.700-1.700 3.200',
    pen: 'M5 19l1-4L16 5l3 3L9 18z'
  };
  window.icon = function (name, size) {
    var s = size ? ' style="width:' + size + 'px;height:' + size + 'px"' : '';
    return '<svg class="ic"' + s + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + P[name] + '"/></svg>';
  };
  $$('[data-i]').forEach(function (el) { el.outerHTML = icon(el.dataset.i, el.dataset.size); });

  /** Opens a screen; a screen may light another tab with data-tab. */
  window.show = function (name) {
    closeSheet();
    $$('[data-screen]').forEach(function (s) { s.classList.toggle('on', s.dataset.screen === name); });
    var screen = $('[data-screen="' + name + '"]'), tab = screen.dataset.tab || name;
    $$('.tabs [data-go]').forEach(function (b) { b.classList.toggle('on', b.dataset.go === tab); });
    screen.scrollTop = 0;
    document.body.dataset.at = name;
    dispatchEvent(new CustomEvent('screen', { detail: name }));
  };
  var shade = document.createElement('div');
  shade.className = 'shade';
  document.body.appendChild(shade);
  window.openSheet = function (name) { closeSheet(); $('[data-sheet="' + name + '"]').classList.add('on'); shade.classList.add('on'); };
  window.closeSheet = function () { $$('.sheet.on').forEach(function (s) { s.classList.remove('on'); }); shade.classList.remove('on'); };
  shade.addEventListener('click', closeSheet);

  var box = document.createElement('div'), timer;
  box.className = 'toast';
  box.setAttribute('role', 'status');
  document.body.appendChild(box);
  window.toast = function (text) {
    box.textContent = text;
    box.classList.add('on');
    clearTimeout(timer);
    timer = setTimeout(function () { box.classList.remove('on'); }, 2100);
  };

  /** Clicks on anything matching, now or drawn later. */
  window.on = function (selector, run) {
    document.addEventListener('click', function (e) {
      var el = e.target.closest(selector);
      if (el) run(el, e);
    });
  };
  on('[data-go]', function (b) { show(b.dataset.go); });
  on('[data-toast]', function (b) { toast(b.dataset.toast); });
  on('[data-close]', closeSheet);
})();
