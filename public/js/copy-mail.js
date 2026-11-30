// Kopiert die Kontaktadresse in die Zwischenablage. Externe Datei, damit die CSP ohne 'unsafe-inline' für Skripte auskommt.
(function () {
  var link = document.getElementById('mail-link');
  var button = document.getElementById('mail-copy');
  if (!link || !button) return;
  var address = (link.textContent || '').trim();
  // Beschriftungen kommen aus data-Attributen, damit dieselbe Datei auf Deutsch und Englisch funktioniert.
  var label = button.getAttribute('data-label') || 'Adresse kopieren';
  var copied = button.getAttribute('data-copied') || 'Kopiert';
  var selected = button.getAttribute('data-selected') || 'Markiert, bitte kopieren';
  function reset() { setTimeout(function () { button.textContent = label; }, 2500); }
  button.addEventListener('click', function () {
    var select = function () {
      var range = document.createRange();
      range.selectNodeContents(link);
      var sel = window.getSelection();
      if (sel) { sel.removeAllRanges(); sel.addRange(range); }
      button.textContent = selected;
      reset();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(address).then(function () { button.textContent = copied; reset(); }, select);
    } else { select(); }
  });
})();
