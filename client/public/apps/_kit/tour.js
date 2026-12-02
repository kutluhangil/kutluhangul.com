// Bridge between an app copy (this page, inside the tour iframe) and the tour around it on kutluhangul.com.
// The tour sends { appTour: 1, chapter, auto } and { appTour: 1, os }; the page registers what each one does:
//   tour({ chapters: { home(auto) {…}, … }, os(name) {…} })
(function () {
  var handlers = { chapters: {} };
  window.tour = function (next) {
    handlers = next;
    handlers.chapters = handlers.chapters || {};
  };
  addEventListener('message', function (e) {
    if (e.origin !== location.origin || !e.data || !e.data.appTour) return;
    var m = e.data;
    if (m.os && handlers.os) handlers.os(m.os);
    if (m.chapter && handlers.chapters[m.chapter]) handlers.chapters[m.chapter](!!m.auto);
  });
})();

/** Small helpers every copy uses. */
window.$ = function (q, root) {
  return (root || document).querySelector(q);
};
window.$$ = function (q, root) {
  return Array.prototype.slice.call((root || document).querySelectorAll(q));
};
window.wait = function (ms) {
  return new Promise(function (done) {
    setTimeout(done, ms);
  });
};
