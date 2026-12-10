// First-time walkthrough for Bump Crew. Exposes window.BumpTour = { start, maybeAutoStart }.
// Auto-starts once per signed-in person (key bc:tour:<email>). Replay any time with BumpTour.start().
(function () {
  'use strict';
  // app.js keeps its state inside a block, so we read who's signed in from the page. If app.js ever
  // exposes window.BUMP_CTX = () => ({ me, mom, nick, partner, rel, admin, viewing }), that wins.
  function ctx() {
    try { if (typeof window.BUMP_CTX === 'function') { const c = window.BUMP_CTX(); if (c) return c; } } catch (e) {}
    const on = id => { const el = document.querySelector(id); return !!el && !el.hidden && !el.closest('[hidden]:not(.screen)'); };
    const t = (document.querySelector('#title') || {}).textContent || '';
    const parts = t.split(/\s*&\s*/), nick = (document.querySelector('#e-nick') || {}).value || '';
    let viewing = false; try { viewing = !!sessionStorage.getItem('bc-viewas'); } catch (e) {}
    const parent = !!document.querySelector('#journalSec') && !document.querySelector('#journalSec').hidden;
    const mom = /only you can add/i.test((document.querySelector('#mwNote') || {}).textContent || '');
    return { me: ((document.querySelector('#meEmail') || {}).textContent || '').trim(), mom: (parts[0] || '').trim(), partner: (parts[1] || '').trim(), nick: nick.trim(),
      rel: mom ? 'mom' : parent ? 'partner' : 'crew', admin: !!document.querySelector('#inviteForm') && !document.querySelector('#inviteForm').hidden, viewing, ok: !!parts[0] };
  }
  const $ = (s, r) => (r || document).querySelector(s);
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KEY = e => 'bc:tour:' + e;
  const getMe = () => ctx().me || '';
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const visible = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !el.closest('[hidden]'); };
  const first = sels => { for (const s of [].concat(sels || [])) { const el = $(s); if (visible(el)) return el; } return null; };
  const ready = () => { const t = $('#tabbar'); return !!getMe() && ctx().ok !== false && visible(t); };

  let css = false;
  function addCss() {
    if (css) return; css = true;
    const st = document.createElement('style');
    st.textContent = `
.tour-ring{position:fixed;z-index:9990;pointer-events:none;border-radius:16px;box-shadow:0 0 0 3px var(--rose),0 0 0 9999px rgba(20,28,22,.5);transition:top .25s,left .25s,width .25s,height .25s,opacity .2s}
.tour-ring[hidden]{display:none!important}
.tour-card{position:fixed;z-index:9991;width:min(340px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow:auto;background:var(--card);color:var(--ink);border-radius:22px;padding:18px 18px 12px;box-shadow:0 0 0 1px var(--line),0 18px 40px -14px rgba(10,16,12,.6);animation:tourin .22s ease-out}
.tour-card.dock{left:8px;right:8px;width:auto;border-radius:20px}
.tour-count{margin:0 0 4px;font-size:13px;font-weight:700;color:var(--soft)}
.tour-card h3{font-size:24px;margin:0 0 6px;outline:none}
.tour-card p.tour-body{margin:0 0 10px}
.tour-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.tour-row .tour-sp{flex:1}
@keyframes tourin{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.tour-ring{transition:none}.tour-card{animation:none}}`;
    document.head.appendChild(st);
  }

  function steps() {
    const c = ctx(), S = { mom: c.mom, partner: c.partner, nick: c.nick }, rel = c.rel, admin = c.admin;
    const mom = S.mom || 'Laura', nick = (S.nick || '').trim();
    const baby = nick || 'the baby', isMom = rel === 'mom', parent = rel === 'mom' || rel === 'partner';
    const L = [];
    L.push({ tab: 'home', sel: ['#feedBand .feed'], req: true, title: 'What the crew\u2019s been up to',
      text: `The top of Home shows what\u2019s new since you last looked: updates, photos, songs, names and more. Tap any line to jump to it.` });
    L.push({ tab: 'home', sel: ['#scr-home .htext', '#title'], title: 'Welcome home',
      text: `The countdown, how big ${baby} is this week, and ${mom}’s “This week, I’m…” list. This week’s songs are here too.` });
    if (isMom) L.push({ tab: 'home', sel: ['#momWk'], req: true, title: 'Your week, in your words',
      text: 'Add cravings, can’t-stands and symptoms in “This week, I’m…”. Everyone sees it on Home.' });
    L.push({ tab: 'updates', sel: ['#postForm', '#feedSec'], title: 'Updates',
      text: `News from ${mom} & ${S.partner || 'Max'} lands here. Post your own to cheer them on.` });
    if (parent) L.push({ tab: 'updates', sel: ['#journalSec'], req: true, title: 'Your private journal',
      text: 'Journal entries are private unless you share them. On any post, “Who sees it” can make it private too.' });
    L.push({ tab: 'photos', sel: ['#tlBtn', '#timeline'], title: 'Photos and firsts',
      text: `Weekly bump photos live here, along with ${baby}’s firsts.` });
    L.push({ tab: 'lists', sel: ['#pane-names', '#scr-lists .tabs'], title: 'Lists',
      text: 'Suggest names, make a guess in the baby pool, and add songs and books to the soundtrack.' });
    L.push({ tab: 'crew', sel: ['#crewBox'], title: 'The crew',
      text: 'See who’s here. Choose how you hear about new things in Notifications, further down.' });
    if (admin) L.push({ tab: 'crew', sel: ['#inviteForm'], req: true, title: 'You’re an admin',
      text: 'Invite people here. Lower down, “See it as someone else” shows you exactly what they see.' });
    L.push({ tab: 'ideas', sel: ['#ideaForm'], title: 'Ideas',
      text: 'Share a wish, a fix or a fun idea. This is also where you’ll see what’s new in the app.' });
    L.push({ tab: 'crew', sel: ['#tourBtn'], title: 'That’s the tour',
      text: 'Want to see it again? Tap “Take the tour” on the Crew tab, any time.' });
    return L;
  }

  let T = null; // active tour state

  const curTab = () => (location.hash || '#home').slice(1);

  function render(dir) {
    const t = T, s = t.steps[t.i];
    if (s.tab !== curTab()) { t.own = location.hash = '#' + s.tab; }
    setTimeout(() => {
      if (T !== t || t.steps[t.i] !== s) return;
      const el = first(s.sel);
      if (s.req && !el) { // skip this step
        t.steps.splice(t.i, 1);
        if (!t.steps.length) return finish(); if (dir < 0) t.i = Math.max(0, t.i - 1); if (t.i >= t.steps.length) return finish();
        return render(dir);
      }
      t.el = el; draw(s);
    }, 140);
  }

  function draw(s) {
    const t = T, n = t.steps.length, last = t.i === n - 1;
    t.card.querySelector('.tour-count').textContent = (t.i + 1) + ' of ' + n;
    const h = t.card.querySelector('h3'); h.textContent = s.title;
    t.card.querySelector('.tour-body').textContent = s.text;
    t.back.hidden = t.i === 0; t.next.textContent = last ? 'Done' : 'Next';
    t.skip.hidden = last;
    t.card.style.animation = 'none'; void t.card.offsetWidth; t.card.style.animation = '';
    t.card.hidden = false;
    place(true);
    h.focus({ preventScroll: true });
  }

  function usable() { // viewport area not taken by the tab bar
    const vw = innerWidth, vh = innerHeight, tb = $('#tabbar'); let top = 8, bottom = vh - 8;
    if (visible(tb)) { const r = tb.getBoundingClientRect(); if (r.top < vh / 2) top = Math.max(top, r.bottom + 8); else bottom = Math.min(bottom, r.top - 8); }
    return { top, bottom, vw, vh };
  }

  function place(scroll) {
    const t = T; if (!t) return; const s = t.steps[t.i], card = t.card, ring = t.ring, u = usable();
    const el = t.el && document.contains(t.el) && visible(t.el) ? t.el : null;
    const phone = u.vw <= 600;
    card.classList.toggle('dock', phone);
    card.style.maxHeight = (u.bottom - u.top) + 'px';
    if (phone) { card.style.left = card.style.top = ''; card.style.bottom = (u.vh - u.bottom) + 'px'; card.style.top = 'auto'; }
    else card.style.bottom = 'auto';
    const ch = card.offsetHeight, cw = card.offsetWidth;
    if (!el || s.tab !== curTab()) { ring.hidden = true; if (!phone) { card.style.left = Math.max(12, (u.vw - cw) / 2) + 'px'; card.style.top = Math.max(u.top, (u.vh - ch) / 2) + 'px'; } return; }
    // card area for the target: phone = above the dock; desktop = whole usable area, card goes below/above
    const areaBottom = phone ? u.bottom - ch - 12 : u.bottom;
    if (scroll) { // bring target near top of its area
      const r = el.getBoundingClientRect(), want = u.top + 12;
      window.scrollTo({ top: Math.max(0, scrollY + r.top - want), left: 0, behavior: 'instant' });
    }
    let r = el.getBoundingClientRect();
    const pad = 6, top = Math.max(r.top, u.top);
    const maxH = Math.max(24, Math.min(r.height - (top - r.top), phone ? areaBottom - top - pad - 4 : u.vh * 0.38)), h = maxH;
    const rx = Math.max(6, r.left - pad), rw = Math.min(u.vw - 12, r.width + pad * 2);
    ring.hidden = false;
    Object.assign(ring.style, { left: rx + 'px', top: (top - pad) + 'px', width: Math.min(rw, u.vw - rx - 6) + 'px', height: (h + pad * 2) + 'px' });
    if (phone) return;
    const below = top + h + pad + 14, spaceBelow = u.bottom - below, above = top - pad - 14 - ch;
    let y = spaceBelow >= ch ? below : above >= u.top ? above : u.bottom - ch;
    let x = Math.min(Math.max(12, r.left), u.vw - cw - 12);
    card.style.left = x + 'px'; card.style.top = Math.max(u.top, y) + 'px';
  }

  function finish() {
    const t = T; if (!t) return; T = null;
    const m = getMe(); if (m) lsSet(KEY(m), '1');
    removeEventListener('keydown', t.onKey, true); removeEventListener('resize', t.onPos); removeEventListener('scroll', t.onPos, true); removeEventListener('hashchange', t.onHash);
    t.ring.remove(); t.card.remove();
    if (t.prev && document.contains(t.prev)) try { t.prev.focus({ preventScroll: true }); } catch (e) {}
    if (curTab() !== 'home') location.hash = '#home';
  }

  function start() {
    if (T) return; if (!ready()) return;
    addCss();
    const ring = document.createElement('div'); ring.className = 'tour-ring'; ring.hidden = true; ring.setAttribute('aria-hidden', 'true');
    const card = document.createElement('div'); card.className = 'tour-card'; card.hidden = true;
    card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'false'); card.setAttribute('aria-labelledby', 'tourH');
    card.innerHTML = '<p class="tour-count"></p><h3 id="tourH" tabindex="-1"></h3><p class="tour-body"></p>' +
      '<div class="tour-row"><button type="button" class="link" data-a="skip">Skip tour</button><span class="tour-sp"></span>' +
      '<button type="button" class="btn ghost" data-a="back">Back</button><button type="button" class="btn" data-a="next">Next</button></div>';
    document.body.append(ring, card);
    const t = T = { steps: steps(), i: 0, ring, card, prev: document.activeElement, own: null, el: null,
      back: card.querySelector('[data-a=back]'), next: card.querySelector('[data-a=next]'), skip: card.querySelector('[data-a=skip]') };
    t.onKey = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(); } };
    t.onPos = () => place(false);
    t.onHash = () => place(false);
    addEventListener('keydown', t.onKey, true); addEventListener('resize', t.onPos); addEventListener('scroll', t.onPos, true); addEventListener('hashchange', t.onHash);
    card.addEventListener('click', e => {
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'skip') return finish();
      if (a.dataset.a === 'back') { if (t.i > 0) { t.i--; render(-1); } return; }
      if (t.i >= t.steps.length - 1) return finish();
      t.i++; render(1);
    });
    render(1);
  }

  const inView = () => !!ctx().viewing;

  let polling = null;
  function maybeAutoStart() {
    if (polling) return;
    let tries = 0;
    polling = setInterval(() => {
      if (++tries > 150) { clearInterval(polling); polling = null; return; } // ~60s
      if (!ready()) return;
      clearInterval(polling); polling = null;
      if (lsGet(KEY(getMe())) || inView()) return;
      setTimeout(() => { if (ready() && !lsGet(KEY(getMe())) && !inView() && !T) start(); }, 900);
    }, 400);
  }

  window.BumpTour = { start, maybeAutoStart };
  document.addEventListener('DOMContentLoaded', () => {
    const b = $('#tourBtn'); if (b) b.addEventListener('click', () => start());
    maybeAutoStart();
  });
  if (document.readyState !== 'loading') { const b = $('#tourBtn'); if (b) b.addEventListener('click', () => start()); maybeAutoStart(); }
})();
