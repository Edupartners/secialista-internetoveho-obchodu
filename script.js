// Edu Partners — landing page interactions

document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Sticky mobile CTA — show once the hero (with the main price ticket) scrolls out of view
  var hero = document.querySelector('.hero');
  var stickyCta = document.getElementById('stickyCta');
  if (hero && stickyCta && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        stickyCta.classList.toggle('is-visible', !entry.isIntersecting);
      });
    }, { threshold: 0 });
    observer.observe(hero);
  }

  // Only one item open at a time within each accordion (syllabus and the
  // competencies list are independent groups, so opening one doesn't
  // collapse the other).
  document.querySelectorAll('.course-index').forEach(function (group) {
    var items = group.querySelectorAll('.course-index__item');
    items.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (item.open) {
          items.forEach(function (other) {
            if (other !== item) other.open = false;
          });
        }
      });
    });
  });

  // Registration form — submitted entirely from JS via fetch (no page reload).
  // A static page can't send e-mail by itself (browsers have no mail API), so
  // the JS posts to FormSubmit's AJAX endpoint, which relays it to
  // micek.michal@seznam.cz and returns JSON we can react to right here.
  var form = document.getElementById('regForm');
  if (form) {
    var statusEl = document.getElementById('regFormStatus');
    var btn = form.querySelector('button[type="submit"]');
    var ajaxEndpoint = form.getAttribute('data-ajax-endpoint');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (btn) {
        btn.textContent = 'Odesílám…';
        btn.disabled = true;
      }
      if (statusEl) {
        statusEl.textContent = '';
        statusEl.classList.remove('is-success', 'is-error');
      }

      var data = new FormData(form);

      fetch(ajaxEndpoint, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: data
      })
        .then(function (res) {
          if (!res.ok) { throw new Error('Odeslání se nezdařilo.'); }
          return res.json();
        })
        .then(function () {
          form.reset();
          if (typeof window.gtag === 'function') { gtag('event', 'generate_lead', { form_id: 'regForm' }); }
          if (btn) { btn.textContent = 'Odesláno ✓'; }
          if (statusEl) {
            statusEl.textContent = 'Děkujeme! Ozveme se vám do 24 hodin.';
            statusEl.classList.add('is-success');
          }
        })
        .catch(function () {
          if (btn) { btn.textContent = 'Odeslat'; btn.disabled = false; }
          if (statusEl) {
            statusEl.textContent = 'Něco se nepovedlo. Zkuste to prosím znovu, nebo nám napište na podpora@edu-partners.cz.';
            statusEl.classList.add('is-error');
          }
        });
    });
  }
});

// GA4: měření kliknutí na přihlášky (registrace probíhá mimo web, na portálu ÚP / micek.academy)
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a || typeof window.gtag !== 'function') return;
  var href = a.getAttribute('href') || '';
  var label = (a.textContent || '').trim().slice(0, 80);
  if (href.indexOf('up.gov.cz') !== -1) {
    gtag('event', 'klik_prihlaska_up', { link_url: href, link_text: label });
  } else if (href.indexOf('micek.academy') !== -1) {
    gtag('event', 'klik_samoplatce', { link_url: href, link_text: label });
  } else if (href.indexOf('tel:') === 0) {
    gtag('event', 'klik_telefon', { link_text: label });
  } else if (href.indexOf('mailto:') === 0) {
    gtag('event', 'klik_email', { link_text: label });
  }
});

// Cookie lišta: GA4 se načte až po souhlasu
(function () {
  var bar = document.getElementById('cookieBar');
  if (!bar) return;
  var KEY = 'ep_cookie_consent';
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function show() { bar.hidden = false; requestAnimationFrame(function () { bar.classList.add('is-visible'); }); }
  function hide() { bar.classList.remove('is-visible'); setTimeout(function () { bar.hidden = true; }, 250); }
  if (!get()) setTimeout(show, 600);
  document.getElementById('cookieAccept').addEventListener('click', function () {
    set('all'); hide(); if (window.loadGA) window.loadGA();
  });
  document.getElementById('cookieDecline').addEventListener('click', function () {
    var was = get(); set('necessary'); hide();
    if (was === 'all') { window.location.reload(); }
  });
  var re = document.getElementById('cookieReopen');
  if (re) re.addEventListener('click', show);
})();
