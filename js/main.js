(function () {
  'use strict';

  var menuBtn = document.querySelector('.pg-menu-btn');
  var mobileNav = document.querySelector('.pg-mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      mobileNav.classList.toggle('open');
      menuBtn.setAttribute(
        'aria-expanded',
        mobileNav.classList.contains('open') ? 'true' : 'false'
      );
    });
  }

  function wireForm(selector, sendingLabel, doneLabel, doneColor) {
    var form = document.querySelector(selector);
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('.btn-submit');
      if (!btn) return;
      btn.textContent = sendingLabel;
      btn.disabled = true;
      setTimeout(function () {
        btn.textContent = doneLabel;
        btn.style.background = doneColor;
        form.reset();
      }, 1500);
    });
  }

  wireForm('#atl-enroll-form', 'Submitting...', 'Enrollment Request Sent!', '#0d9488');
  wireForm('#atl-contact-form', 'Sending...', 'Request Sent!', '#16a34a');
})();
