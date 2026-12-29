// Toggle solid #212121 header background on scroll (matches Google Sites behavior)
(function () {
  var header = document.getElementById('siteHeader');
  if (!header) return;

  function updateHeader() {
    if (window.scrollY > 0) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();
})();
