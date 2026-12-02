// Sprache: gespeicherte Wahl, sonst Browsersprache (Deutsch oder Englisch)
(function () {
  var pick = null;
  try { pick = localStorage.getItem('nl-lang'); } catch (e) {}
  if (pick !== 'de' && pick !== 'en') pick = /^de\b/i.test(navigator.language || '') ? 'de' : 'en';
  function set(l) {
    document.documentElement.lang = l;
    var b = document.querySelectorAll('.lang button');
    for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', b[i].getAttribute('data-l') === l ? 'true' : 'false');
    var imgs = document.querySelectorAll('img[data-de]');
    for (var j = 0; j < imgs.length; j++) imgs[j].src = imgs[j].getAttribute('data-' + l);
    try { localStorage.setItem('nl-lang', l); } catch (e) {}
  }
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.querySelectorAll('.lang button');
    for (var i = 0; i < b.length; i++) b[i].addEventListener('click', function () { set(this.getAttribute('data-l')); });
    set(pick);
  });
  document.documentElement.lang = pick;
})();
