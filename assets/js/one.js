/* Dulidan One: Links aus Digistore24 hier eintragen.
   Solange "checkout" leer ist, kann niemand bezahlen: Die Seite zeigt dann "Startet bald".
   checkout: Bestell-Link des Digistore24-Produkts (Abo, 5 € im Monat)
   cancel:   Kündigungs-Link von Digistore24 (für die Seite "Verträge hier kündigen")
   Bestellen wird erst freigeschaltet, wenn checkout UND cancel eingetragen sind.
   download: Download-Link von Dulidan Web (für die Willkommensseite nach dem Kauf) */
window.DULIDAN_ONE = {
  checkout: "",
  cancel: "",
  download: ""
};

(function () {
  var c = window.DULIDAN_ONE || {};
  var ok = function (u) { return /^https:\/\//.test(u || ""); };
  /* Bestellen geht erst, wenn auch der Kündigungs-Link da ist (Kündigungsbutton, § 312k BGB). */
  var map = { checkout: ok(c.cancel) ? c.checkout : "", cancel: c.cancel, download: c.download };
  Object.keys(map).forEach(function (k) {
    var live = ok(map[k]);
    document.querySelectorAll('[data-one-link="' + k + '"]').forEach(function (a) {
      if (live) a.href = map[k];
    });
    document.querySelectorAll('[data-one-on="' + k + '"]').forEach(function (e) { e.hidden = !live; });
    document.querySelectorAll('[data-one-off="' + k + '"]').forEach(function (e) { e.hidden = live; });
  });
})();
