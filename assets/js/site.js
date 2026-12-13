{
  // mobile navigation
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.focus();
      }
    });
  }

  // contact form
  const form = document.getElementById('enquiry-form');
  if (form) {
    const cfg = window.RIZORSA_CONFIG || {};
    const status = document.getElementById('form-status');
    const type = document.getElementById('f-type');
    const hint = document.getElementById('msg-hint');
    const banner = document.getElementById('preview-banner');
    const live = typeof cfg.formEndpoint === 'string' && cfg.formEndpoint.trim() !== '';
    if (!live && banner) banner.hidden = false;

    // preselect enquiry type from ?type=… or #type-…
    const params = new URLSearchParams(location.search);
    let t = params.get('type') || (location.hash.startsWith('#type-') ? location.hash.slice(6) : '');
    if (t && type.querySelector('option[value="' + CSS.escape(t) + '"]')) type.value = t;

    const hints = {
      feedstock: 'Tell us the polymer, form (bales, loose, regrind), estimated volume and where the material is.',
      recycled: 'Include polymer, grade, colour, estimated volume and delivery destination.',
      trading: 'Include polymer, grade, estimated volume, source market and destination.',
      resin8: 'Tell us about the application (concrete, mortar, asphalt), the project and its location.',
      general: ''
    };
    const setHint = () => { hint.textContent = hints[type.value] || 'For materials and trading, include polymer, grade, estimated volume and destination.'; };
    type.addEventListener('change', setHint); setHint();

    const show = (cls, html) => { status.className = 'notice ' + cls; status.innerHTML = html; status.hidden = false; status.focus(); };
    const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      if (form.querySelector('.hp input').value) return; // spam trap
      const email = esc(cfg.contactEmail || '');
      if (!live) {
        show('preview', '<strong>Preview only: nothing was sent.</strong> This form is not connected yet. Please email <a href="mailto:' + email + '">' + email + '</a>' + (cfg.contactPhone ? ' or call ' + esc(cfg.contactPhone) : '') + '.');
        return;
      }
      const data = new FormData(form);
      for (const [k, v] of Object.entries(cfg.formExtraFields || {})) data.append(k, v);
      const b = form.querySelector('button[type=submit]');
      b.disabled = true; b.textContent = 'Sending…';
      try {
        const r = await fetch(cfg.formEndpoint, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } });
        if (!r.ok) throw new Error(r.status);
        form.reset(); setHint();
        show('ok', '<strong>Thank you.</strong> Your enquiry has been received and will be routed to the right team.');
      } catch (err) {
        show('error', '<strong>Your enquiry could not be sent.</strong> Please try again or email <a href="mailto:' + email + '">' + email + '</a>.');
      } finally {
        b.disabled = false; b.textContent = 'Send enquiry';
      }
    });
  }
}
