// Every link that leaves this site opens in a new tab.
(function () {
  var here = location.hostname;
  document.querySelectorAll('a[href]').forEach(function (a) {
    if (a.hostname && a.hostname !== here) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });
})();
