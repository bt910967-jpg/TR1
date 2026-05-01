/* ================================================================
   OrlitERP — Session Guard
   js/session-guard.js
   Add as FIRST script in <body> of app.html
================================================================ */
(function () {
  'use strict';

  const KEY = 'orlitERP_session';

  function getSession() {
    try { return JSON.parse(localStorage.getItem(KEY)); }
    catch (_) { return null; }
  }

  function clearSession() { localStorage.removeItem(KEY); }

  var session = getSession();

  /* --- No session → back to landing --- */
  if (!session) {
    window.location.replace('index.html');
    throw new Error('orlitERP: no session');
  }

  /* --- Expired guest → back to landing with notice --- */
  if (session.type === 'guest' && Date.now() >= session.expiresAt) {
    clearSession();
    window.location.replace('index.html?expired=1');
    throw new Error('orlitERP: session expired');
  }

  /* --- Apply saved language before page renders --- */
  if (session.lang) {
    document.documentElement.setAttribute('lang', session.lang);
    document.documentElement.setAttribute('dir', session.lang === 'ar' ? 'rtl' : 'ltr');
  }

  /* --- Guest banner (injected after DOM ready) --- */
  if (session.type === 'guest') {
    document.addEventListener('DOMContentLoaded', function () {
      _mountGuestBanner(session);
    });
  }

  /* ============================================================
     GUEST BANNER
  ============================================================ */
  function _mountGuestBanner(s) {
    var banner = document.createElement('div');
    banner.id  = 'guest-session-banner';
    banner.style.cssText = [
      'position:fixed','top:0','left:0','right:0','z-index:99999',
      'background:linear-gradient(135deg,#7c3aed,#2563eb)',
      'color:#fff','padding:8px 18px',
      'display:flex','align-items:center','justify-content:space-between',
      'font-family:"Segoe UI",system-ui,sans-serif','font-size:13px','font-weight:600',
      'box-shadow:0 2px 16px rgba(124,58,237,.45)','flex-wrap:wrap','gap:8px'
    ].join(';');

    banner.innerHTML =
      '<span style="display:flex;align-items:center;gap:8px">' +
        '⏱️ Guest Session &mdash; <span id="_gt_timer" style="font-variant-numeric:tabular-nums">60:00</span> remaining' +
      '</span>' +
      '<div style="display:flex;gap:10px;align-items:center">' +
        '<button id="_gt_register" style="background:rgba(255,255,255,.2);border:1.5px solid rgba(255,255,255,.45);' +
          'color:#fff;padding:5px 14px;border-radius:7px;cursor:pointer;font-size:12px;font-weight:700;font-family:inherit">' +
          '🚀 Save & Register' +
        '</button>' +
        '<button id="_gt_end" style="background:none;border:none;color:rgba(255,255,255,.65);' +
          'cursor:pointer;font-size:18px;line-height:1;padding:0" title="End session">✕</button>' +
      '</div>';

    document.body.prepend(banner);
    document.body.style.paddingTop = '42px';

    /* Register button */
    document.getElementById('_gt_register').addEventListener('click', function () {
      window.location.href = 'index.html?action=register';
    });

    /* End session button */
    document.getElementById('_gt_end').addEventListener('click', function () {
      if (confirm('End guest session? All unsaved data will be lost.')) {
        clearSession();
        window.location.href = 'index.html';
      }
    });

    /* Countdown timer */
    var intervalId = setInterval(function () {
      var rem = s.expiresAt - Date.now();
      if (rem <= 0) {
        clearInterval(intervalId);
        clearSession();
        _showExpiredOverlay();
        return;
      }

      /* Update timer display */
      var m  = Math.floor(rem / 60000);
      var sc = Math.floor((rem % 60000) / 1000);
      var el = document.getElementById('_gt_timer');
      if (el) el.textContent = m + ':' + (sc < 10 ? '0' : '') + sc;

      /* Colour warning at 10 min */
      if (rem < 600000 && banner.dataset.warned !== '1') {
        banner.dataset.warned = '1';
        banner.style.background = 'linear-gradient(135deg,#d97706,#ef4444)';
      }
    }, 1000);
  }

  /* ============================================================
     EXPIRED OVERLAY
  ============================================================ */
  function _showExpiredOverlay() {
    var overlay = document.createElement('div');
    overlay.style.cssText = [
      'position:fixed','inset:0','background:rgba(0,0,0,.88)',
      'backdrop-filter:blur(8px)','z-index:999999',
      'display:flex','align-items:center','justify-content:center',
      'font-family:"Segoe UI",system-ui,sans-serif'
    ].join(';');

    overlay.innerHTML =
      '<div style="background:#121626;border:1px solid rgba(255,255,255,.1);border-radius:20px;' +
        'padding:40px;max-width:420px;width:90%;text-align:center;box-shadow:0 32px 80px rgba(0,0,0,.7)">' +
        '<div style="font-size:52px;margin-bottom:16px">⏰</div>' +
        '<h2 style="color:#fff;font-size:22px;font-weight:800;margin-bottom:10px">Your Trial Has Ended</h2>' +
        '<p style="color:#94a3b8;font-size:14px;line-height:1.6;margin-bottom:24px">' +
          'Your 1-hour guest session has expired. Register now to keep your data and continue using OrlitERP for free.' +
        '</p>' +
        '<button onclick="window.location.href=\'index.html?action=register\'" ' +
          'style="display:block;width:100%;padding:13px;' +
          'background:linear-gradient(135deg,#7c3aed,#3b82f6);' +
          'color:#fff;border:none;border-radius:10px;font-size:15px;font-weight:700;cursor:pointer;margin-bottom:10px">' +
          '🚀 Register for Free' +
        '</button>' +
        '<button onclick="window.location.href=\'index.html\'" ' +
          'style="display:block;width:100%;padding:11px;background:none;' +
          'border:1.5px solid rgba(255,255,255,.12);color:#94a3b8;' +
          'border-radius:10px;font-size:14px;cursor:pointer">' +
          'Back to Home' +
        '</button>' +
      '</div>';

    document.body.appendChild(overlay);
  }

  /* Expose logout helper for app.html */
  window.orlitLogout = function () {
    clearSession();
    window.location.href = 'index.html';
  };

})();
