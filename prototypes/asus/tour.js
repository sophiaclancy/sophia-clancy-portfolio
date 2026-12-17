/* Self-playing tours for the case study. Only runs with ?embed.
   ?embed&tour=kickoff|build|decide|review|all. Any click stops the tour and hands over control. */
(function () {
  const Q = new URLSearchParams(location.search);
  if (!Q.has('embed')) return;
  document.documentElement.classList.add('embed');
  save = function () {}; // never write tour sessions into the usability-test storage

  const css = document.createElement('style');
  css.textContent = 'html.embed #bar,html.embed #obs{display:none!important}html.embed #wrap{top:0!important;bottom:0!important}' +
    '#tc{position:fixed;left:0;top:0;z-index:99;pointer-events:none;opacity:0;transition:transform .5s cubic-bezier(.5,0,0,1),opacity .3s cubic-bezier(.5,0,0,1)}' +
    '#tc.on{opacity:1}#tc svg{display:block;filter:drop-shadow(0 2px 4px rgba(0,0,0,.45))}' +
    '#tc i{position:absolute;left:-14px;top:-14px;width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,.4);opacity:0;transform:scale(.3)}' +
    '#tc.tap i{animation:tcp .45s cubic-bezier(.5,0,0,1)}@keyframes tcp{0%{opacity:1;transform:scale(.3)}100%{opacity:0;transform:scale(1.4)}}';
  document.head.appendChild(css);
  const cur = document.createElement('div');
  cur.id = 'tc';
  cur.innerHTML = '<i></i><svg width="20" height="24" viewBox="0 0 20 24"><path d="M2 2l15 11-7 1-4 7z" fill="#fff" stroke="#141518" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  document.body.appendChild(cur);

  function fitEmbed() { const s = Math.min(innerWidth / 1440, innerHeight / 900); document.getElementById('stage').style.transform = 'scale(' + s + ')'; }
  addEventListener('resize', fitEmbed); fitEmbed();

  let tt = [], on = false;
  const later = (ms, fn) => tt.push(setTimeout(() => on && fn(), ms));
  function find(a, v, i) {
    return [...document.querySelectorAll('[data-act="' + a + '"]')].find(e =>
      (v == null || e.dataset.v === v) && (i == null || e.dataset.i === String(i)) && e.getBoundingClientRect().width > 0);
  }
  function tap(a, v, i) {
    const e = find(a, v, i); if (!e) return;
    const r = e.getBoundingClientRect();
    cur.style.transform = 'translate(' + (r.left + r.width / 2) + 'px,' + (r.top + r.height / 2) + 'px)';
    cur.classList.add('on');
    later(560, () => { cur.classList.remove('tap'); void cur.offsetWidth; cur.classList.add('tap'); (find(a, v, i) || e).click(); });
  }
  function typeInto(key, i, text) {
    const e = document.querySelector('[data-key="' + key + '"]' + (i == null ? '' : '[data-i="' + i + '"]')); if (!e) return;
    const r = e.getBoundingClientRect();
    cur.style.transform = 'translate(' + (r.right - 24) + 'px,' + (r.top + r.height / 2) + 'px)'; cur.classList.add('on');
    e.value = ''; let n = 0;
    const step = () => { e.value = text.slice(0, ++n); e.dispatchEvent(new Event('input', { bubbles: true })); if (n < text.length) later(34, step); };
    later(500, step);
  }
  function setup(step) {
    S = fresh(); S.step = step; S.stepT[step] = { in: 0, start: 0 }; S.taskOpen = false;
    cur.classList.remove('on'); render();
  }

  const TOURS = {
    kickoff: [[0, () => setup('kickoff')], [1800, () => typeInto('goal', 0, 'Show the studio’s range, not just big towers')],
      [2600, () => tap('practice', 'Layout grids')], [1600, () => tap('kickdone')], [3200, () => {}]],
    build: [[0, () => setup('build')], [1400, () => tap('chip', 'Bay Area')], [1100, () => tap('chip', 'Seattle')],
      [1300, () => tap('chip', 'Bay Area')], [3200, () => tap('face')], [2800, () => tap('stuck')], [2800, () => tap('try')],
      [1200, () => tap('valopen')], [1200, () => tap('valpick', '1')], [2600, () => typeInto('explain', null, 'It swapped the pick instead of adding to it')], [3200, () => tap('explain', 'save')],
      [1400, () => tap('chip', 'Bay Area')], [1000, () => tap('chip', 'Seattle')], [3200, () => {}]],
    decide: [[0, () => setup('decide')], [1500, () => tap('face')], [2200, () => tap('compare')], [1800, () => tap('preview', 'A')],
      [1600, () => tap('preview', 'B')], [1600, () => tap('preview', 'C')], [1600, () => tap('pick', 'B')], [1200, () => tap('lock')],
      [1800, () => tap('askSugg')], [3400, () => tap('sugg', 'keep')], [2600, () => {}]],
    review: [[0, () => setup('review')], [1600, () => tap('rate', 'Meets', 0)], [1000, () => tap('rate', 'Sort of', 1)],
      [1000, () => tap('rate', 'Meets', 2)], [3400, () => tap('flag', 'Harbor Tower')], [1400, () => tap('flagtag', 'Off-brand')],
      [1200, () => tap('flagsave')], [3600, () => tap('photo', 'Swap it myself')], [3400, () => {}]],
  };
  TOURS.all = [].concat(TOURS.kickoff.slice(0, -1), [[3000, () => {}]], TOURS.build.slice(0, -1), [[2600, () => {}]],
    TOURS.decide.slice(0, -1), [[2400, () => {}]], TOURS.review);

  function run(name) {
    const steps = TOURS[name]; if (!steps) return; on = true;
    let t = 0; steps.forEach(([d, fn]) => { t += d; later(t, fn); });
    later(t + 400, () => { tt = []; run(name); });
  }
  function stop() { if (!on) return; on = false; tt.forEach(clearTimeout); tt = []; cur.classList.remove('on'); }
  addEventListener('pointerdown', e => { if (e.isTrusted) stop(); }, true);
  // pause while scrolled out of view (parent page posts {pfCmd:'play'|'pause'})
  addEventListener('message', e => { const c = e.data && e.data.pfCmd; if (c === 'pause') stop(); if (c === 'play' && !on) run(Q.get('tour') || 'all'); });
  if (Q.get('tour')) run(Q.get('tour'));
})();
