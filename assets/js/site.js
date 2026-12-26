// Menu, FAQ and the booking widget.
(function () {
  var toggle = document.querySelector('.menu-toggle'), nav = document.getElementById('site-nav');
  function setMenu(open) { nav.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open); toggle.textContent = open ? 'Close' : 'Menu'; }
  toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); } });

  document.querySelectorAll('.faq-question').forEach(function (b) {
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', function () {
      b.setAttribute('aria-expanded', b.parentElement.classList.toggle('active'));
    });
  });

  // The booking widget is a separate service, so it only loads when asked for.
  var start = document.getElementById('booking-start');
  if (start) start.addEventListener('click', function () {
    var status = document.getElementById('booking-status'), target = document.getElementById('booking-widget-target');
    function fail() { clearTimeout(timer); start.disabled = false; status.innerHTML = 'The calendar did not load. Please try again or <a href="/contact/">send us a message</a>.'; }
    var timer = setTimeout(fail, 60000);
    start.disabled = true;
    status.textContent = 'Opening the calendar. This can take up to a minute.';
    var s = document.createElement('script');
    s.src = 'https://bookly-widget.onrender.com/widget.js';
    s.onerror = fail;
    s.onload = function () {
      customElements.whenDefined('bookly-widget').then(function () {
        clearTimeout(timer); target.hidden = false; document.getElementById('booking-intro').hidden = true;
      });
    };
    document.body.appendChild(s);
  });
})();
