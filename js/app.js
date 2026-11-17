(function () {
  'use strict';

  /* ================= Hilfsfunktionen ================= */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const POEM = Object.fromEntries(window.POEMS.map(p => [p.id, p]));
  const PARSED = {};
  const parsed = id => PARSED[id] || (PARSED[id] = window.parsePoem(POEM[id].text));
  const vref = v => v[0] === v[1] ? `V. ${v[0]}` : (v[1] === v[0] + 1 ? `V. ${v[0]} f.` : `V. ${v[0]}–${v[1]}`);
  const firstLine = id => parsed(id).lines[0].text;

  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem('vv:' + key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
    },
    set(key, val) { try { localStorage.setItem('vv:' + key, JSON.stringify(val)); } catch (e) { /* Speicher nicht verfügbar */ } }
  };

  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }

  function copyText(text, el) {
    const done = () => toast('Kopiert');
    const fallback = () => {
      if (el && el.select) { el.focus(); el.select(); toast('Markiert – jetzt mit Strg/Cmd + C kopieren'); return; }
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e) { /* */ }
      ta.remove(); ok ? done() : toast('Kopieren nicht möglich – bitte manuell markieren');
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    } catch (e) { fallback(); }
  }

  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  /* ================= Videos ================= */
  const ytUrl = id => `https://www.youtube.com/watch?v=${id}`;
  const ytSearch = q => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
  function videoLinks(list, opts = {}) {
    if (!list.length) return '';
    return `<div class="videos${opts.compact ? ' compact' : ''}">${list.map(v => `
      <a class="video" href="${ytUrl(v.id)}" target="_blank" rel="noopener noreferrer">
        <span class="play" aria-hidden="true"></span>
        <span class="vtitle">${esc(v.title)}</span>
        <span class="vsrc">YouTube ↗</span>
      </a>`).join('')}</div>`;
  }
  const videosFor = topic => window.VIDEOS.filter(v => v.topic === topic);
  const videosForPoem = id => window.VIDEOS.filter(v => v.poem === id);

  /* ================= Gedichtsatz ================= */
  function renderPoemText(text, opts = {}) {
    const P = window.parsePoem(text);
    const hl = opts.highlight || null;
    const rhymes = opts.rhymes || null;
    return `<div class="poem" ${opts.id ? `id="${opts.id}"` : ''}>` + P.strophes.map(st =>
      `<div class="strophe">` + st.map(l => {
        const on = hl && l.n >= hl[0] && l.n <= hl[1];
        const showN = opts.allNumbers || l.n === 1 || l.n % 5 === 0 || on;
        const rh = rhymes && rhymes[l.n - 1] ? `<span class="rh">${rhymes[l.n - 1]}</span>` : '';
        return `<div class="vl${on ? ' on' : ''}" data-n="${l.n}"><span class="vn${showN ? '' : ' dim'}">${l.n}</span><span class="vt">${esc(l.text)}${rh}</span></div>`;
      }).join('') + `</div>`
    ).join('') + `</div>`;
  }

  function highlightLines(container, v) {
    $$('.vl', container).forEach(el => {
      const n = +el.dataset.n;
      const on = v && n >= v[0] && n <= v[1];
      el.classList.toggle('on', on);
      const vn = $('.vn', el);
      if (on) vn.classList.remove('dim');
      else if (!(n === 1 || n % 5 === 0)) vn.classList.add('dim');
    });
    const first = v && $(`.vl[data-n="${v[0]}"]`, container);
    if (first && first.scrollIntoView) first.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  /* ================= Silben, Reime ================= */
  const NUC = /(äu|eu|au|ei|ai|ey|ie|aa|ee|oo|[aeiouäöüy])/gi;
  const UNITS = ['sch', 'ch', 'ck', 'ph', 'th', 'qu', 'pf'];
  const PREFIXES = ['ver', 'zer', 'ent', 'emp', 'ge', 'be', 'er'];

  function splitCluster(c) {
    const out = []; let i = 0;
    while (i < c.length) {
      const u = UNITS.find(u => c.toLowerCase().startsWith(u, i));
      if (u) { out.push(c.slice(i, i + u.length)); i += u.length; } else { out.push(c[i]); i++; }
    }
    return out;
  }

  function syllabify(word) {
    const nuclei = []; let m; NUC.lastIndex = 0;
    while ((m = NUC.exec(word))) nuclei.push([m.index, m.index + m[0].length]);
    if (nuclei.length < 2) return [word];
    const cuts = [];
    for (let i = 0; i < nuclei.length - 1; i++) {
      const end = nuclei[i][1], next = nuclei[i + 1][0];
      const cl = word.slice(end, next);
      if (!cl.length) { cuts.push(end); continue; }
      const units = splitCluster(cl);
      if (units.length === 1) cuts.push(end);
      else cuts.push(next - units[units.length - 1].length);
    }
    const pre = PREFIXES.find(x => word.toLowerCase().startsWith(x) && word.length > x.length + 2 && !/[aeiouäöüy]/i.test(word[x.length]));
    if (pre && cuts.length) cuts[0] = pre.length;
    const parts = []; let s = 0;
    cuts.forEach(c => { parts.push(word.slice(s, c)); s = c; });
    parts.push(word.slice(s));
    return parts.filter(Boolean);
  }

  function rhymeKey(line) {
    const words = line.toLowerCase().replace(/[^a-zäöüß\s'-]/g, ' ').trim().split(/\s+/);
    let w = (words[words.length - 1] || '').replace(/['-]/g, '');
    if (!w) return null;
    w = w.replace(/ß/g, 'ss');
    const nuclei = []; let m; NUC.lastIndex = 0;
    while ((m = NUC.exec(w))) nuclei.push(m.index);
    if (!nuclei.length) return null;
    let idx = nuclei[nuclei.length - 1];
    const fem = /(e|en|er|el|em|es|et|eln|ern|end)$/.test(w) && w[idx] === 'e' && nuclei.length > 1;
    if (fem) idx = nuclei[nuclei.length - 2];
    let k = w.slice(idx);
    k = k.replace(/äu/g, 'eu').replace(/ai/g, 'ei').replace(/ey/g, 'ei').replace(/ä/g, 'e').replace(/ie/g, 'i')
      .replace(/([aeiouöü])h/g, '$1').replace(/aa/g, 'a').replace(/ee/g, 'e').replace(/oo/g, 'o')
      .replace(/ss/g, 's').replace(/tz/g, 'z').replace(/ck/g, 'k').replace(/dt/g, 't').replace(/th/g, 't')
      .replace(/d$/, 't').replace(/g$/, 'k');
    const loose = k.replace(/eu/g, 'ei').replace(/ü/g, 'i').replace(/ö/g, 'e').replace(/ch/g, 'k').replace(/g/g, 'k').replace(/d/g, 't').replace(/b/g, 'p');
    const vm = loose.match(/^(ei|au|[aeiou])([^aeiou]?)/);
    const looser = fem && vm ? vm[1] + vm[2] + '~' : null;
    const kv = k.replace(/eu/g, 'ei').replace(/ü/g, 'i').replace(/ö/g, 'e');
    return { k, kv, loose, looser, fem };
  }

  function rhymeMatch(a, b) {
    if (!a || !b) return null;
    if (a.k === b.k) return 'rein';
    if (a.loose === b.loose) return 'unrein';
    if (a.looser && a.looser === b.looser) return 'unrein';
    return null;
  }

  function analyseRhymes(text) {
    const P = window.parsePoem(text);
    const keys = P.lines.map(l => rhymeKey(l.text));
    const group = new Array(keys.length).fill(-1);
    const pairs = [];
    let g = 0, pos = 0;
    // Reime nur innerhalb einer Strophe suchen
    P.strophes.forEach(st => {
      const from = pos, to = pos + st.length; pos = to;
      for (let i = from; i < to; i++) {
        if (group[i] !== -1) continue;
        for (let j = i + 1; j < to; j++) {
          if (group[j] !== -1) continue;
          const t = rhymeMatch(keys[i], keys[j]);
          if (t) {
            if (group[i] === -1) group[i] = g++;
            group[j] = group[i]; pairs.push({ i, j, t });
          }
        }
      }
    });
    // Zweiter Durchgang: übrig gebliebene Verse mit der Nachbarstrophe abgleichen (z. B. Terzette im Sonett)
    const starts = []; pos = 0; P.strophes.forEach(st => { starts.push([pos, pos + st.length]); pos += st.length; });
    for (let si = 0; si < starts.length - 1; si++) {
      const [a0, a1] = starts[si], [b0, b1] = starts[si + 1];
      for (let i = a0; i < a1; i++) {
        if (group[i] !== -1) continue;
        for (let j = b0; j < b1; j++) {
          if (group[j] !== -1) continue;
          const t = rhymeMatch(keys[i], keys[j]);
          if (t) { group[i] = g++; group[j] = group[i]; pairs.push({ i, j, t }); break; }
        }
      }
    }
    const rhymed = group.filter(x => x !== -1).length;
    const reimlos = P.count > 2 && rhymed < P.count * 0.5;
    const letterOf = {}; const repOf = {}; let next = 0;
    const letters = group.map((gr, i) => {
      if (gr === -1 || reimlos) return 'x';
      if (!(gr in letterOf)) {
        // gleicher Reimklang in früherer Strophe -> gleicher Buchstabe
        const same = Object.keys(repOf).find(o => keys[repOf[o]] && keys[i] && keys[repOf[o]].kv === keys[i].kv);
        if (same !== undefined) letterOf[gr] = letterOf[same];
        else { letterOf[gr] = 'abcdefghijklmnopqrstuvw'[next] || '?'; next++; }
        repOf[gr] = i;
      }
      return letterOf[gr];
    });
    pos = 0;
    const stropheSchemes = P.strophes.map(st => {
      const s = letters.slice(pos, pos + st.length); pos += st.length;
      return { scheme: s.join(''), name: reimlos ? 'reimlos' : rhymeName(s) };
    });
    const unrein = reimlos ? [] : pairs.filter(p => p.t === 'unrein').map(p => [P.lines[p.i], P.lines[p.j]]);
    return { letters, stropheSchemes, unrein, P, reimlos };
  }

  function rhymeName(arr) {
    const map = {}; let n = 0;
    const norm = arr.map(c => c === 'x' ? 'x' : (map[c] || (map[c] = 'abcdefgh'[n++]))).join('');
    const names = {
      aabb: 'Paarreim', aabbcc: 'Paarreim', aa: 'Paarreim', abab: 'Kreuzreim', ababcdcd: 'Kreuzreim', abba: 'umarmender Reim',
      xaxa: 'Kreuzreim mit Waisen', abcb: 'Kreuzreim mit Waisen', aabccb: 'Schweifreim', ababcc: 'Kreuzreim + Paarreim',
      abbaabba: 'umarmender Reim', abbacddc: 'umarmender Reim', ababcddc: 'Kreuzreim + umarmender Reim'
    };
    if (/^x+$/.test(norm)) return 'reimlos';
    if (names[norm]) return names[norm];
    if (/^(aabb|ccdd|eeff)+$/.test(norm.replace(/(.)\1/g, 'aa'))) return 'Paarreim';
    if (/^(?:aa)+$/.test(norm.replace(/(.)\1/g, 'aa'))) return 'Paarreim';
    if (norm.includes('x')) return 'unregelmäßig / teilweise reimlos';
    return 'gemischt';
  }

  /* ================= Navigation & Router ================= */
  const NAV = [
    ['start', 'Start'], ['werkstatt', 'Werkstatt'], ['gedichte', 'Gedichte'], ['paare', 'Vergleichspaare'],
    ['musteraufsatz', 'Musteraufsatz'], ['epochen', 'Epochen'], ['stilmittel', 'Stilmittel'], ['metrum', 'Metrum & Reim'],
    ['formulieren', 'Formulieren'], ['training', 'Training'], ['videos', 'Videos'], ['checkliste', 'Checkliste']
  ];
  $('#nav').innerHTML = NAV.map(([id, label]) => `<a href="#${id}" data-r="${id}">${label}</a>`).join('');

  const view = $('#view');
  const routes = {};

  function route() {
    const h = (location.hash || '#start').slice(1);
    let name = h, arg = null;
    const m = h.match(/^(gedicht|paar)-(.+)$/);
    if (m) { name = m[1]; arg = m[2]; }
    if (!routes[name]) name = 'start';
    const navKey = name === 'gedicht' ? 'gedichte' : name === 'paar' ? 'paare' : name;
    $$('#nav a').forEach(a => a.toggleAttribute('aria-current', a.dataset.r === navKey) || a.removeAttribute('aria-current'));
    $$('#nav a').forEach(a => { if (a.dataset.r === navKey) a.setAttribute('aria-current', 'page'); });
    const cur = $(`#nav a[data-r="${navKey}"]`);
    if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    routes[name](arg);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  /* ================= START ================= */
  routes.start = function () {
    const total = store.get('zeit', 270);
    view.innerHTML = `
      <section class="hero">
        <div class="stack">
          <span class="eyebrow">Kursstufe 2 · Baden-Württemberg · Literatur um 1800</span>
          <h1>Gedichte vergleichen, Schritt für Schritt.</h1>
          <p class="lead">Aufklärung, Sturm und Drang, Klassik und Romantik verstehen, Gedichte genau analysieren und einen Vergleich schreiben, der überzeugt. Mit ${window.POEMS.length} Originalgedichten, Musterpaaren, einem kommentierten Musteraufsatz, Erklärvideos und einem automatischen Text-Check.</p>
          <div class="row">
            <a class="btn primary" href="#werkstatt">Vergleich schreiben</a>
            <a class="btn" href="#paare">Musterpaare ansehen</a>
            <a class="btn ghost" href="#training">Wissen testen</a>
          </div>
        </div>
        <figure class="hero-quote" style="margin:0">
          <span class="eyebrow">Gedicht des Tages</span>
          <div id="daily" style="margin-top:10px"></div>
        </figure>
      </section>

      <section class="grid-3" style="margin-bottom:40px">
        <div class="panel stack">
          <h2>So ist ein Gedichtvergleich aufgebaut</h2>
          <ol class="steps">
            <li><div><h4>Einleitung</h4><p>Basissatz zu Gedicht A (Titel, Autor, Jahr, Thema) und eine Deutungshypothese.</p></div></li>
            <li><div><h4>Interpretation von Gedicht A</h4><p>Inhalt und Aufbau, Sprechsituation, Form und Sprache – immer mit Zitat, Versangabe und Wirkung.</p></div></li>
            <li><div><h4>Überleitung zu Gedicht B</h4><p>Basissatz zu B und Nennung des Vergleichsaspekts aus der Aufgabe.</p></div></li>
            <li><div><h4>Aspektorientierter Vergleich</h4><p>Gemeinsamkeiten und Unterschiede Punkt für Punkt, belegt an beiden Texten.</p></div></li>
            <li><div><h4>Epochenbezug</h4><p>Unterschiede mit Merkmalen von Sturm und Drang, Klassik und Romantik erklären.</p></div></li>
            <li><div><h4>Schluss</h4><p>Ergebnis bündeln, Hypothese überprüfen, eventuell Bewertung oder Aktualität.</p></div></li>
          </ol>
        </div>
        <div class="panel stack">
          <h2>Zeitplan für die Klausur</h2>
          <label class="field">Deine Bearbeitungszeit in Minuten
            <span class="hint">Trage die Zeit aus deiner Klausur oder Prüfung ein.</span>
            <input type="number" id="zeit" min="60" max="400" step="5" value="${total}">
          </label>
          <div class="time-bar" id="timebar" aria-hidden="true"></div>
          <div id="timeplan"></div>
        </div>
        <div class="panel stack">
          <h2>Die Epochen auf einen Blick</h2>
          ${window.EPOCHS.map(e => `
            <a class="card" href="#epochen" style="--c:var(--${e.id})">
              <div class="row" style="justify-content:space-between"><h3>${e.name}</h3><span class="tag ${e.id}">${e.time}</span></div>
              <p class="muted small">${e.leit}</p>
            </a>`).join('')}
          <div class="callout info small">Tipp: Natur kommt in allen Epochen vor. Entscheidend ist, <b>wie</b> sie gestaltet ist.</div>
        </div>
      </section>

      <section class="panel muster-teaser" style="margin-bottom:40px">
        <div class="stack">
          <span class="eyebrow">Kommentierter Musteraufsatz</span>
          <h2>${esc(window.MUSTER.titel)}</h2>
          <p class="muted">Ein vollständiger Schüleraufsatz, Absatz für Absatz kommentiert: Was gelingt, was kostet Punkte, und welcher Baustein des Aufsatzes gerade dran ist.</p>
          <div class="row"><a class="btn primary" href="#musteraufsatz">Musteraufsatz lesen</a><a class="btn" href="#videos">Erklärvideos</a></div>
        </div>
      </section>

      <section class="stack">
        <div class="row" style="justify-content:space-between">
          <h2>Typische Vergleichspaare</h2>
          <a class="btn small" href="#paare">Alle ${window.PAIRS.length} Paare</a>
        </div>
        <div class="grid">${window.PAIRS.slice(0, 3).map(pairCard).join('')}</div>
      </section>`;

    const ids = window.POEMS.map(p => p.id);
    const d = new Date();
    const pid = ids[(d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate()) % ids.length];
    const p = POEM[pid];
    const lines = parsed(pid).strophes[0].slice(0, 8).map(l => l.text).join('\n');
    $('#daily').innerHTML = `<div class="poem-head"><h3>${esc(p.title)}</h3><span class="poem-meta">${esc(p.author)} · <span class="tag ${p.epoch}">${window.EPOCH_LABEL[p.epoch]}</span></span></div>${renderPoemText(lines)}<a class="btn small" href="#gedicht-${pid}">Ganzes Gedicht mit Deutung</a>`;

    const drawPlan = () => {
      const mins = Math.max(60, Math.min(400, +$('#zeit').value || 270));
      store.set('zeit', mins);
      let acc = 0;
      $('#timeplan').innerHTML = window.ZEITPLAN.map(([t, f]) => {
        const m = Math.round(mins * f / 5) * 5; acc += m;
        return `<div class="time-row"><span>${t}</span><b>${m} min</b></div>`;
      }).join('') + `<p class="small muted" style="margin-top:8px">Faustregel: Mindestens ein Drittel der Zeit vor dem Schreiben für Analyse und Planung nutzen.</p>`;
      $('#timebar').innerHTML = window.ZEITPLAN.map(([, f]) => `<span style="width:${f * 100}%"></span>`).join('');
    };
    $('#zeit').addEventListener('input', drawPlan);
    drawPlan();
  };

  function pairCard(pr) {
    const a = POEM[pr.a], b = POEM[pr.b];
    return `<a class="card" href="#paar-${pr.id}">
      <div class="vs"><span class="t">${esc(a.title)}</span><span class="x">vs.</span><span class="t">${esc(b.title)}</span></div>
      <div class="row"><span class="tag ${a.epoch}">${window.EPOCH_LABEL[a.epoch]}</span><span class="tag ${b.epoch}">${window.EPOCH_LABEL[b.epoch]}</span></div>
      <p><b>Aspekt:</b> ${esc(pr.aspekt)}</p>
      <p class="muted small">${esc(pr.kern)}</p>
    </a>`;
  }

  /* ================= EPOCHEN ================= */
  routes.epochen = function () {
    const span = [1715, 1840];
    const pct = y => ((y - span[0]) / (span[1] - span[0]) * 100).toFixed(2);
    const bars = [
      ['aufklaerung', 1720, 1785, 0], ['sturm', 1767, 1785, 26], ['klassik', 1786, 1805, 0], ['romantik', 1795, 1835, 26]
    ];
    const ticks = [1720, 1740, 1760, 1780, 1800, 1820, 1840];
    view.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">Epochenwissen</span>
        <h1>Literatur um 1800</h1>
        <p class="lead">Vier Epochen überlappen sich und reagieren aufeinander: Die Aufklärung setzt auf Vernunft, der Sturm und Drang antwortet mit Gefühl, die Klassik sucht den Ausgleich, die Romantik die Sehnsucht nach dem Unendlichen. Im Vergleich erklärst du Unterschiede zwischen zwei Gedichten oft genau mit diesen Epochenmerkmalen.</p>
      </div>
      <div class="panel" style="margin-bottom:28px">
        <div class="timeline" role="img" aria-label="Zeitleiste: Aufklärung 1720 bis 1785, Sturm und Drang 1767 bis 1785, Weimarer Klassik 1786 bis 1805, Romantik 1795 bis 1835, Französische Revolution 1789">
          ${bars.map(([id, s, e, top]) => `<div class="bar" style="left:${pct(s)}%;width:${pct(e + span[0] - s)}%;top:${top}px;background:var(--${id})">${window.EPOCH_LABEL[id]}</div>`).join('')}
          <div class="evt" style="left:${pct(1789)}%" title="1789 Französische Revolution"></div>
          <div class="axis">${ticks.map(t => `<span style="left:${pct(t)}%">${t}</span>`).join('')}</div>
        </div>
        <p class="small muted">Senkrechte Linie: 1789 Französische Revolution. Die Grenzen sind fließend – Goethe schreibt in allen drei Phasen, Hölderlin steht zwischen Klassik und Romantik.</p>
      </div>
      <div class="grid-2" style="margin-bottom:36px">
        ${window.EPOCHS.map(e => `
          <article class="card epoch-card" style="--c:var(--${e.id})" id="ep-${e.id}">
            <div class="row" style="justify-content:space-between"><h2>${e.name}</h2><span class="tag ${e.id}">${e.time}</span></div>
            <p class="leit">${e.leit}</p>
            <dl>
              <div><dt>Hintergrund</dt><dd>${e.kontext}</dd></div>
              <div><dt>Menschenbild</dt><dd>${e.mensch}</dd></div>
              <div><dt>Natur</dt><dd>${e.natur}</dd></div>
              <div><dt>Liebe</dt><dd>${e.liebe}</dd></div>
              <div><dt>Gott / Religion</dt><dd>${e.gott}</dd></div>
              <div><dt>Form und Sprache</dt><dd>${e.form}</dd></div>
              <div><dt>Autoren</dt><dd>${e.autoren}</dd></div>
              <div><dt>Daran erkennst du es im Gedicht</dt><dd><ul class="signals">${e.signale.map(s => `<li>${s}</li>`).join('')}</ul></dd></div>
              <div><dt>Gedichte in der App</dt><dd class="row">${e.gedichte.map(id => `<a class="chip" href="#gedicht-${id}">${esc(POEM[id].title)}</a>`).join('')}</dd></div>
              <div><dt>Erklärvideos</dt><dd>${videoLinks(videosFor(e.id), { compact: true })}</dd></div>
            </dl>
          </article>`).join('')}
      </div>
      <section class="stack">
        <h2>Vergleichstabelle</h2>
        <p class="muted">Ideal zum Lernen: Lies eine Zeile von links nach rechts, um zu sehen, wie sich ein Aspekt über die Epochen verändert.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Aspekt</th><th>Aufklärung</th><th>Sturm und Drang</th><th>Weimarer Klassik</th><th>Romantik</th></tr></thead>
          <tbody>${window.EPOCH_TABLE.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>
        <div class="callout small"><b>Hölderlin</b> („Hälfte des Lebens“) lässt sich keiner Epoche eindeutig zuordnen: antike Formen und Harmoniestreben verbinden ihn mit der Klassik, Zerrissenheit und Verlustangst mit der Romantik. Im Abitur genügt es, diese Zwischenstellung zu begründen.</div>
      </section>`;
  };

  /* ================= GEDICHTE ================= */
  routes.gedichte = function () {
    let filter = store.get('gfilter', 'alle');
    view.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">Textsammlung</span>
        <h1>Gedichte</h1>
        <p class="lead">${window.POEMS.length} zentrale Gedichte von der Aufklärung bis zur Romantik mit Verszählung, Formangaben, Deutungsansatz und Schlüsselstellen. Oder füge ein eigenes Gedicht ein, um Verse zu nummerieren und das Reimschema zu bestimmen.</p>
      </div>
      <div class="row" style="margin-bottom:18px" id="gf">
        ${[['alle', 'Alle'], ['aufklaerung', 'Aufklärung'], ['sturm', 'Sturm und Drang'], ['klassik', 'Klassik'], ['zwischen', 'Zwischen Klassik und Romantik'], ['romantik', 'Romantik']].map(([k, l]) => `<button class="chip" data-f="${k}" aria-pressed="${k === filter}">${l}</button>`).join('')}
        <input type="search" id="gsearch" placeholder="Titel, Autor oder Motiv suchen" style="max-width:280px;margin-left:auto" aria-label="Gedichte durchsuchen">
      </div>
      <div class="grid" id="glist"></div>
      <section class="panel stack" style="margin-top:40px" id="eigen">
        <h2>Eigenes Gedicht analysieren</h2>
        <p class="muted">Füge den Text aus deiner Aufgabe ein. Strophen trennst du durch eine Leerzeile. Die App nummeriert die Verse und schlägt ein Reimschema vor.</p>
        <div class="split">
          <label class="field">Gedichttext<textarea id="own" style="min-height:260px" placeholder="Gedicht hier einfügen …"></textarea></label>
          <div id="ownout" class="stack"></div>
        </div>
      </section>`;
    const draw = () => {
      const q = ($('#gsearch').value || '').toLowerCase();
      const list = window.POEMS.filter(p => (filter === 'alle' || p.epoch === filter) &&
        (!q || [p.title, p.author, p.theme, p.motive.join(' ')].join(' ').toLowerCase().includes(q)));
      $('#glist').innerHTML = list.map(p => `
        <a class="card poem-card" href="#gedicht-${p.id}">
          <div class="row" style="justify-content:space-between"><span class="tag ${p.epoch}">${window.EPOCH_LABEL[p.epoch]}</span><span class="small muted">${p.yearShort}</span></div>
          <h3>${esc(p.title)}</h3>
          <p class="small muted">${esc(p.author)}</p>
          <p class="first">„${esc(firstLine(p.id))} …“</p>
          <p class="small">${esc(p.theme)}</p>
        </a>`).join('') || `<p class="muted">Kein Gedicht gefunden. Versuche einen anderen Suchbegriff.</p>`;
    };
    $('#gf').addEventListener('click', e => {
      const b = e.target.closest('[data-f]'); if (!b) return;
      filter = b.dataset.f; store.set('gfilter', filter);
      $$('#gf [data-f]').forEach(x => x.setAttribute('aria-pressed', x === b));
      draw();
    });
    $('#gsearch').addEventListener('input', draw);
    draw();
    const own = $('#own');
    own.value = store.get('own', window.POEMS.find(p => p.id === 'mondnacht').text);
    const drawOwn = () => {
      store.set('own', own.value);
      if (!own.value.trim()) { $('#ownout').innerHTML = '<p class="muted">Noch kein Text eingefügt.</p>'; return; }
      $('#ownout').innerHTML = analysisBlock(own.value);
    };
    own.addEventListener('input', drawOwn);
    drawOwn();
  };

  function analysisBlock(text) {
    const r = analyseRhymes(text);
    const lineCounts = r.P.strophes.map(s => s.length);
    const sameLen = lineCounts.every(c => c === lineCounts[0]);
    return `
      <div class="result-grid">
        <div class="stat"><div class="k">Strophen</div><div class="v">${r.P.strophes.length}</div></div>
        <div class="stat"><div class="k">Verse</div><div class="v">${r.P.count}</div></div>
        <div class="stat"><div class="k">Strophenbau</div><div class="v" style="font-size:1rem">${sameLen ? `je ${lineCounts[0]} Verse` : lineCounts.join(' / ')}</div></div>
      </div>
      <div class="table-wrap"><table><thead><tr><th>Strophe</th><th>Schema</th><th>Vorschlag</th></tr></thead><tbody>
        ${r.stropheSchemes.map((s, i) => `<tr><td>${i + 1}</td><td class="foot-pat">${s.scheme}</td><td>${s.name}</td></tr>`).join('')}
      </tbody></table></div>
      ${r.unrein.length ? `<p class="small muted">Unreine Reime (Klang ähnlich, nicht gleich): ${r.unrein.map(([a, b]) => `V. ${a.n}/${b.n}`).join(', ')}. In der Lyrik um 1800 sind sie häufig – sie gelten trotzdem als Reim.</p>` : ''}
      <p class="small muted">Automatischer Vorschlag. Prüfe ihn durch lautes Lesen – entscheidend ist der Klang, nicht die Schreibung.</p>
      ${renderPoemText(text, { rhymes: r.letters, allNumbers: true })}`;
  }

  routes.gedicht = function (id) {
    const p = POEM[id];
    if (!p) { location.hash = 'gedichte'; return; }
    const r = analyseRhymes(p.text);
    const pairs = window.PAIRS.filter(x => x.a === id || x.b === id);
    view.innerHTML = `
      <p style="margin-bottom:18px"><a href="#gedichte" class="small">← Alle Gedichte</a></p>
      <div class="split">
        <article class="panel sticky">
          <div class="poem-head">
            <span class="tag ${p.epoch}" style="align-self:flex-start">${window.EPOCH_LABEL[p.epoch]}</span>
            <h2>${esc(p.title)}</h2>
            <span class="poem-meta">${esc(p.author)} · ${esc(p.year)}</span>
          </div>
          <div class="row" style="margin-bottom:12px">
            <button class="chip" id="showrh" aria-pressed="false">Reimschema einblenden</button>
            <button class="chip" id="copyp">Text kopieren</button>
          </div>
          <div id="ptext">${renderPoemText(p.text)}</div>
        </article>
        <div class="stack-lg">
          <section class="stack">
            <h3>Auf einen Blick</h3>
            <dl class="facts">
              <dt>Thema</dt><dd>${esc(p.theme)}</dd>
              <dt>Form</dt><dd>${esc(p.form)}</dd>
              <dt>Reimschema</dt><dd>${r.stropheSchemes.map(s => s.scheme).join(' ')} <span class="muted small">(automatisch ermittelt)</span></dd>
              <dt>Motive</dt><dd class="row">${p.motive.map(m => `<span class="chip" style="cursor:default">${esc(m)}</span>`).join('')}</dd>
            </dl>
          </section>
          <section class="stack">
            <h3>Deutungsansatz</h3>
            <p class="prose">${esc(p.deutung)}</p>
          </section>
          <section class="stack">
            <h3>Schlüsselstellen</h3>
            <p class="small muted">Antippen, um die Verse im Gedicht zu markieren.</p>
            <div class="stellen">${p.stellen.map((s, i) => `<button class="stelle" data-i="${i}"><span class="v">${vref(s.v)}</span><p>${esc(s.d)}</p></button>`).join('')}</div>
          </section>
          <section class="stack">
            <h3>Weiterarbeiten</h3>
            <div class="row">
              <button class="btn primary" data-ws="a">Als Gedicht A in die Werkstatt</button>
              <button class="btn" data-ws="b">Als Gedicht B in die Werkstatt</button>
            </div>
            ${videosForPoem(id).length ? `<p class="small muted">Erklärvideos zu diesem Gedicht:</p>${videoLinks(videosForPoem(id))}` : ''}
            ${id === window.MUSTER.gedichtA ? `<div class="callout small">Zu diesem Gedicht gibt es einen <a href="#musteraufsatz">kommentierten Musteraufsatz</a>.</div>` : ''}
            ${pairs.length ? `<p class="small muted">Vergleichspaare mit diesem Gedicht:</p><div class="grid">${pairs.map(pairCard).join('')}</div>` : ''}
          </section>
        </div>
      </div>`;
    let rhOn = false;
    $('#showrh').addEventListener('click', e => {
      rhOn = !rhOn; e.currentTarget.setAttribute('aria-pressed', rhOn);
      $('#ptext').innerHTML = renderPoemText(p.text, rhOn ? { rhymes: r.letters } : {});
    });
    $('#copyp').addEventListener('click', () => copyText(`${p.title}\n${p.author}\n\n${p.text}`));
    $$('.stelle').forEach(b => b.addEventListener('click', () => {
      $$('.stelle').forEach(x => x.classList.toggle('active', x === b));
      highlightLines($('#ptext'), p.stellen[+b.dataset.i].v);
    }));
    $$('[data-ws]').forEach(b => b.addEventListener('click', () => {
      const ws = loadWS();
      ws[b.dataset.ws] = { src: id, custom: ws[b.dataset.ws].custom };
      saveWS(ws);
      location.hash = 'werkstatt';
    }));
  };

  /* ================= VERGLEICHSPAARE ================= */
  routes.paare = function () {
    view.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">Musterpaare</span>
        <h1>Vergleichspaare</h1>
        <p class="lead">Typische Kombinationen mit Vergleichsaspekt, Beispielaufgabe, Gemeinsamkeiten, Unterschieden und einer möglichen Vergleichsthese. Öffne ein Paar direkt in der Werkstatt, um selbst zu schreiben.</p>
      </div>
      <div class="grid">${window.PAIRS.map(pairCard).join('')}</div>`;
  };

  routes.paar = function (id) {
    const pr = window.PAIRS.find(x => x.id === id);
    if (!pr) { location.hash = 'paare'; return; }
    const a = POEM[pr.a], b = POEM[pr.b];
    view.innerHTML = `
      <p style="margin-bottom:18px"><a href="#paare" class="small">← Alle Vergleichspaare</a></p>
      <div class="page-head">
        <span class="eyebrow">Vergleichsaspekt: ${esc(pr.aspekt)}</span>
        <h1>${esc(a.title)} <span class="muted" style="font-style:italic;font-weight:400">und</span> ${esc(b.title)}</h1>
        <div class="callout info"><b>Beispielaufgabe:</b> ${esc(pr.aufgabe)}</div>
      </div>
      <div class="stack-lg">
        <div class="grid-3">
          ${[a, b].map((p, i) => `<article class="panel">
            <div class="poem-head"><span class="eyebrow">Gedicht ${i ? 'B' : 'A'}</span><h3>${esc(p.title)}</h3><span class="poem-meta">${esc(p.author)} · ${esc(p.yearShort)} · <span class="tag ${p.epoch}">${window.EPOCH_LABEL[p.epoch]}</span></span></div>
            <div style="max-height:420px;overflow:auto">${renderPoemText(p.text)}</div>
          </article>`).join('')}
        </div>
        <section class="stack">
          <h2>Gemeinsamkeiten</h2>
          <ul class="prose" style="margin:0;padding-left:1.2em;display:grid;gap:6px">${pr.gemeinsam.map(g => `<li>${esc(g)}</li>`).join('')}</ul>
        </section>
        <section class="stack">
          <h2>Unterschiede</h2>
          <div class="table-wrap"><table class="cmp-table">
            <thead><tr><th>Aspekt</th><th>${esc(a.title)}</th><th>${esc(b.title)}</th></tr></thead>
            <tbody>${pr.unterschiede.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody>
          </table></div>
        </section>
        <section class="panel stack">
          <span class="eyebrow">Mögliche Vergleichsthese</span>
          <p class="these">${esc(pr.these)}</p>
          <p class="small muted">Die These ist ein Vorschlag. Im Abitur zählt, dass du deine eigene These am Text belegst.</p>
        </section>
        <div class="row">
          <button class="btn primary" id="open-ws">In der Werkstatt bearbeiten</button>
          <a class="btn" href="#gedicht-${a.id}">Deutung zu „${esc(a.title)}“</a>
          <a class="btn" href="#gedicht-${b.id}">Deutung zu „${esc(b.title)}“</a>
        </div>
      </div>`;
    $('#open-ws').addEventListener('click', () => {
      const ws = loadWS();
      const hasText = Object.values(ws.fields).some(v => v && v.trim());
      if (hasText && !$('#open-ws').dataset.sure) {
        $('#open-ws').dataset.sure = '1';
        $('#open-ws').textContent = 'Werkstatt enthält Text – nochmal tippen zum Ersetzen';
        return;
      }
      const fresh = emptyWS();
      fresh.a = { src: pr.a, custom: ws.a.custom }; fresh.b = { src: pr.b, custom: ws.b.custom };
      fresh.aufgabe = pr.aufgabe; fresh.aspekt = pr.aspekt;
      fresh.matrix = pr.unterschiede.map(r => ({ aspekt: r[0], a: '', b: '', typ: 'anders' }));
      saveWS(fresh);
      location.hash = 'werkstatt';
    });
  };

  /* ================= WERKSTATT ================= */
  const WS_STEPS = [
    { id: 'aufgabe', title: 'Aufgabe', hint: 'Lies die Aufgabenstellung genau. Unterstreiche die Operatoren (interpretieren, vergleichen) und den Vergleichsaspekt.',
      tips: ['„Interpretieren“ heißt: Inhalt, Form und Sprache untersuchen und zu einer Gesamtdeutung verbinden.', '„Vergleichen“ heißt: Gemeinsamkeiten und Unterschiede unter einem Aspekt herausarbeiten und gewichten.', 'Der Vergleichsaspekt ist dein roter Faden für den gesamten zweiten Teil.'] },
    { id: 'einleitung', title: 'Einleitung', group: 'Einleitung / Basissatz', placeholder: 'Das Gedicht „…“ von …, entstanden …, thematisiert …',
      hint: 'Basissatz mit Titel, Autor, Entstehungsjahr, Textsorte und Thema – in ein bis zwei Sätzen.',
      tips: ['Keine allgemeinen Floskeln wie „Schon immer haben Menschen …“.', 'Das Thema abstrakt formulieren, nicht nacherzählen.'] , auto: true },
    { id: 'hypothese', title: 'Deutungshypothese', group: 'Deutungshypothese', placeholder: 'Es lässt sich vermuten, dass …',
      hint: 'Eine vorläufige Gesamtdeutung, die du im Hauptteil überprüfst.',
      tips: ['Sie geht über das Thema hinaus und sagt, WAS das Gedicht über das Thema aussagt.', 'Gut: „…, wobei die Natur als Spiegel der inneren Erregung fungiert.“'] },
    { id: 'inhalt', title: 'Inhalt & Aufbau A', group: 'Inhalt und Aufbau', placeholder: 'Das Gedicht besteht aus … Strophen. In der ersten Strophe …',
      hint: 'Sprechsituation (Wer spricht zu wem, wann, wo?) und gedanklicher Aufbau. Kurz und gegliedert, nicht nacherzählen.',
      tips: ['Suche nach Wendepunkten („doch“, „aber“, Tempuswechsel).', 'Fasse Strophen zu Sinnabschnitten zusammen.'] },
    { id: 'form', title: 'Form & Sprache A', group: 'Sprache und Form deuten', placeholder: 'Die Personifikation „…“ (V. x) verdeutlicht …',
      hint: 'Metrum, Reim, Kadenz, Strophenbau und Stilmittel – immer mit Zitat, Versangabe und Wirkung.',
      tips: ['Dreischritt: Beobachtung → Beleg (Zitat, V.) → Deutung.', 'Lieber fünf Stilmittel gründlich als fünfzehn aufgezählt.', 'Form und Inhalt verbinden: Was zeigt die Form über den Inhalt?'], formInfo: true },
    { id: 'deutung', title: 'Zwischenfazit A', group: 'Deutungshypothese', placeholder: 'Insgesamt zeigt sich, dass …',
      hint: 'Fasse die Interpretation von A zusammen und beziehe dich auf die Deutungshypothese.', tips: ['Ein kurzer Absatz genügt.'] },
    { id: 'ueberleitung', title: 'Überleitung zu B', group: 'Überleitung zum zweiten Gedicht', placeholder: 'Eine ganz andere Sicht auf … zeigt …',
      hint: 'Basissatz zu Gedicht B und Nennung des Vergleichsaspekts.', tips: ['Gedicht B wird nicht noch einmal komplett interpretiert, nur so weit, wie es der Vergleich braucht.'], auto: true },
    { id: 'vergleich', title: 'Vergleich', group: 'Unterschiede', placeholder: 'Während das lyrische Ich in „…“ …, …',
      hint: 'Sammle zuerst in der Tabelle, dann schreibe aspektorientiert: Aspekt für Aspekt beide Gedichte.',
      tips: ['Mit Gemeinsamkeiten beginnen, dann Unterschiede – oder umgekehrt, aber geordnet.', 'Jede Behauptung an beiden Texten belegen.', 'Vergleichswörter nutzen: während, hingegen, ebenso, im Gegensatz zu.'], matrix: true },
    { id: 'epoche', title: 'Epochenbezug', group: 'Epochenbezug', placeholder: 'Die Unterschiede lassen sich auf die Epochen zurückführen: …',
      hint: 'Erkläre zentrale Unterschiede mit Merkmalen der Epochen – nicht als Liste, sondern als Begründung.',
      tips: ['Nicht: „typisch Romantik, weil Natur“. Sondern: wie und wozu die Natur gestaltet ist.'] },
    { id: 'schluss', title: 'Schluss', group: 'Schluss', placeholder: 'Zusammenfassend lässt sich festhalten, …',
      hint: 'Ergebnis des Vergleichs bündeln, Hypothese aufgreifen, eventuell begründete Wertung oder Bezug zur Gegenwart.', tips: ['Keine neuen Argumente mehr einführen.'] }
  ];

  function emptyWS() {
    return {
      a: { src: 'willkommen', custom: { title: '', author: '', year: '', text: '' } },
      b: { src: 'mondnacht', custom: { title: '', author: '', year: '', text: '' } },
      aufgabe: '', aspekt: '', step: 0, tab: 'a',
      fields: Object.fromEntries(WS_STEPS.filter(s => s.id !== 'aufgabe').map(s => [s.id, ''])),
      matrix: [{ aspekt: '', a: '', b: '', typ: 'gleich' }]
    };
  }
  function loadWS() {
    const d = store.get('ws', null);
    const base = emptyWS();
    if (!d) return base;
    return Object.assign(base, d, { fields: Object.assign(base.fields, d.fields || {}) });
  }
  function saveWS(ws) { store.set('ws', ws); }

  function wsPoem(side) {
    if (side.src === 'eigen') {
      const c = side.custom;
      return { id: 'eigen', title: c.title || 'Eigenes Gedicht', author: c.author || '', yearShort: c.year || '', year: c.year || '', text: c.text || '', epoch: null, custom: true };
    }
    return POEM[side.src];
  }

  routes.werkstatt = function () {
    const ws = loadWS();
    const save = () => saveWS(ws);
    const poemOptions = sel => `<option value="eigen"${sel === 'eigen' ? ' selected' : ''}>Eigenes Gedicht einfügen …</option>` +
      ['aufklaerung', 'sturm', 'klassik', 'zwischen', 'romantik'].map(ep => `<optgroup label="${window.EPOCH_LABEL[ep]}">` +
        window.POEMS.filter(p => p.epoch === ep).map(p => `<option value="${p.id}"${p.id === sel ? ' selected' : ''}>${esc(p.title)} (${esc(p.author.split(' ').pop())})</option>`).join('') + '</optgroup>').join('');

    view.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">Schreibwerkstatt</span>
        <h1>Deinen Vergleich schreiben</h1>
        <p class="lead">Wähle zwei Gedichte, arbeite die zehn Schritte durch und lass deinen Text am Ende prüfen. Alles wird automatisch auf diesem Gerät gespeichert.</p>
      </div>
      <div class="split">
        <aside class="panel sticky">
          <div class="ws-tabs" role="tablist">
            <button role="tab" data-tab="a" aria-selected="${ws.tab === 'a'}">Gedicht A</button>
            <button role="tab" data-tab="b" aria-selected="${ws.tab === 'b'}">Gedicht B</button>
          </div>
          <div id="ws-poem"></div>
        </aside>
        <div class="stack">
          <nav class="ws-steps" id="ws-steps" aria-label="Schritte"></nav>
          <section class="panel stack" id="ws-body"></section>
          <div class="row" style="justify-content:space-between">
            <button class="btn" id="ws-prev">← Zurück</button>
            <button class="btn primary" id="ws-next">Weiter →</button>
          </div>
          <section class="panel stack" id="ws-check">
            <div class="row" style="justify-content:space-between">
              <h2>Gesamttext & Text-Check</h2>
              <div class="row">
                <button class="btn" id="ws-show">Gesamttext anzeigen</button>
                <button class="btn primary" id="ws-run">Text prüfen</button>
              </div>
            </div>
            <p class="small muted">Der Text-Check prüft typische Bewertungskriterien automatisch (Präsens, Zitate mit Versangabe, Vergleichswörter, Funktion der Stilmittel, Fachsprache). Er ersetzt keine Korrektur durch deine Lehrkraft.</p>
            <div id="ws-result"></div>
            <div class="row" style="justify-content:flex-end" id="ws-reset-wrap"><button class="btn ghost small" id="ws-reset">Werkstatt leeren</button></div>
          </section>
        </div>
      </div>`;

    const drawPoem = () => {
      const side = ws[ws.tab];
      const p = wsPoem(side);
      const isOwn = side.src === 'eigen';
      $('#ws-poem').innerHTML = `
        <label class="field" style="margin-bottom:12px">Gedicht ${ws.tab.toUpperCase()} auswählen
          <select id="ws-sel">${poemOptions(side.src)}</select>
        </label>
        ${isOwn ? `
          <div class="stack" style="gap:8px;margin-bottom:12px">
            <div class="row" style="flex-wrap:nowrap;gap:8px">
              <input type="text" id="c-title" placeholder="Titel" value="${esc(side.custom.title)}" aria-label="Titel">
              <input type="text" id="c-year" placeholder="Jahr" value="${esc(side.custom.year)}" style="max-width:90px" aria-label="Jahr">
            </div>
            <input type="text" id="c-author" placeholder="Autor/Autorin" value="${esc(side.custom.author)}" aria-label="Autor">
            <textarea id="c-text" placeholder="Gedichttext einfügen (Strophen durch Leerzeile trennen)" aria-label="Gedichttext">${esc(side.custom.text)}</textarea>
          </div>` : ''}
        <div class="poem-head"><h3>${esc(p.title)}</h3><span class="poem-meta">${esc(p.author)}${p.yearShort ? ' · ' + esc(p.yearShort) : ''}${p.epoch ? ` · <span class="tag ${p.epoch}">${window.EPOCH_LABEL[p.epoch]}</span>` : ''}</span></div>
        <div id="ws-ptext">${p.text ? renderPoemText(p.text, { allNumbers: true }) : '<p class="muted small">Noch kein Text.</p>'}</div>
        ${!isOwn ? `<p style="margin-top:8px"><a class="small" href="#gedicht-${p.id}">Deutung und Schlüsselstellen ansehen</a></p>` : ''}`;
      $('#ws-sel').addEventListener('change', e => { side.src = e.target.value; save(); drawPoem(); drawBody(); });
      if (isOwn) {
        const upd = () => {
          side.custom = { title: $('#c-title').value, author: $('#c-author').value, year: $('#c-year').value, text: $('#c-text').value };
          save();
          $('#ws-ptext').innerHTML = side.custom.text ? renderPoemText(side.custom.text, { allNumbers: true }) : '<p class="muted small">Noch kein Text.</p>';
        };
        ['#c-title', '#c-author', '#c-year', '#c-text'].forEach(s => $(s).addEventListener('input', upd));
      }
    };

    $$('.ws-tabs [data-tab]').forEach(b => b.addEventListener('click', () => {
      ws.tab = b.dataset.tab; save();
      $$('.ws-tabs [data-tab]').forEach(x => x.setAttribute('aria-selected', x === b));
      drawPoem();
    }));

    const stepDone = s => s.id === 'aufgabe' ? !!(ws.aufgabe.trim() || ws.aspekt.trim()) : !!(ws.fields[s.id] || '').trim();

    const drawSteps = () => {
      $('#ws-steps').innerHTML = WS_STEPS.map((s, i) =>
        `<button class="ws-step${stepDone(s) ? ' done' : ''}" data-i="${i}" ${i === ws.step ? 'aria-current="step"' : ''}><span class="n">${i + 1}</span>${s.title}</button>`).join('');
      $$('#ws-steps [data-i]').forEach(b => b.addEventListener('click', () => { ws.step = +b.dataset.i; save(); drawSteps(); drawBody(); }));
      $('#ws-prev').disabled = ws.step === 0;
      $('#ws-next').textContent = ws.step === WS_STEPS.length - 1 ? 'Zum Text-Check ↓' : 'Weiter →';
    };

    const basissatz = (p, which) => {
      const parts = [];
      if (which === 'b') parts.push(`Im Folgenden wird das Gedicht mit „${p.title}“${p.author ? ` von ${p.author}` : ''}${p.yearShort ? ` (${p.yearShort})` : ''} verglichen${ws.aspekt ? `, und zwar im Hinblick auf ${ws.aspekt.replace(/^./, c => c.toLowerCase())}` : ''}.`);
      else parts.push(`Das Gedicht „${p.title}“${p.author ? ` von ${p.author}` : ''}${p.year ? `, ${/entstanden|gedruckt|um/.test(p.year) ? p.year.split(',')[0] : 'entstanden ' + p.year}` : ''}, thematisiert ${p.theme ? p.theme.replace(/^./, c => c.toLowerCase()) : '…'}.`);
      return parts.join(' ');
    };

    const drawBody = () => {
      const s = WS_STEPS[ws.step];
      const body = $('#ws-body');
      const pa = wsPoem(ws.a), pb = wsPoem(ws.b);
      let html = `<div class="row" style="justify-content:space-between"><span class="eyebrow">Schritt ${ws.step + 1} von ${WS_STEPS.length}</span></div>
        <h2>${s.title}</h2><p>${s.hint}</p>`;
      if (s.id === 'aufgabe') {
        html += `
          <label class="field">Aufgabenstellung<textarea id="f-aufgabe" style="min-height:90px" placeholder="z. B. Interpretieren Sie das Gedicht … Vergleichen Sie es anschließend mit … im Hinblick auf …">${esc(ws.aufgabe)}</textarea></label>
          <label class="field">Vergleichsaspekt<span class="hint">Der Gesichtspunkt, unter dem du vergleichst, z. B. „das Verhältnis von Ich und Natur“.</span><input type="text" id="f-aspekt" value="${esc(ws.aspekt)}"></label>
          <div class="callout small">Schnellstart: Unter <a href="#paare">Vergleichspaare</a> findest du fertige Aufgaben, die du mit einem Klick hier übernimmst.</div>`;
      } else {
        if (s.formInfo && pa && pa.text) {
          const r = analyseRhymes(pa.text);
          html += `<div class="callout info small"><b>Hilfe zu „${esc(pa.title)}“:</b> ${r.P.strophes.length} Strophen, ${r.P.count} Verse · Reimschema (automatisch): <span class="foot-pat">${r.stropheSchemes.map(x => x.scheme).join(' ')}</span>${pa.form ? ` · ${esc(pa.form)}` : ''}. Metrum bestimmen? <a href="#metrum">Metrum-Werkzeug</a></div>`;
        }
        if (s.matrix) {
          html += `<h3>Vergleichstabelle</h3>
            <p class="small muted">Notiere pro Aspekt Beobachtungen mit Versangabe und markiere, ob es eine Gemeinsamkeit oder ein Unterschied ist.</p>
            <div class="matrix" id="matrix"></div>
            <div class="row"><button class="btn small" id="m-add">+ Aspekt</button>
              <span class="small muted">Ideen: Sprechsituation, Natur, Gefühl, Bewegung, Zeit, Form, Sprache, Epoche</span></div>
            <h3 style="margin-top:8px">Fließtext</h3>`;
        }
        html += `<label class="field"><span class="sr-only">${s.title}</span>
            <textarea id="f-text" style="min-height:${s.matrix ? 220 : 200}px" placeholder="${esc(s.placeholder || '')}">${esc(ws.fields[s.id] || '')}</textarea></label>
          <div class="row" style="justify-content:space-between"><span class="counter" id="f-count"></span>
            ${s.auto ? `<button class="btn small" id="f-auto">Basissatz-Vorschlag einfügen</button>` : ''}</div>`;
      }
      html += `<details${s.id === 'aufgabe' ? ' open' : ''}><summary class="small" style="cursor:pointer;font-weight:600">Tipps</summary><ul class="tips" style="margin-top:8px">${s.tips.map(t => `<li>${t}</li>`).join('')}</ul></details>`;
      if (s.group) {
        const grp = window.PHRASES.find(g => g.gruppe === s.group);
        const extra = s.id === 'vergleich' ? window.PHRASES.find(g => g.gruppe === 'Gemeinsamkeiten') : null;
        const items = (extra ? extra.items : []).concat(grp ? grp.items : []);
        html += `<div class="stack" style="gap:8px"><span class="eyebrow">Formulierungsbausteine – antippen zum Einfügen</span><div class="phrase-list">${items.map(t => `<button class="phrase">${esc(t)}</button>`).join('')}</div></div>`;
      }
      body.innerHTML = html;

      if (s.id === 'aufgabe') {
        $('#f-aufgabe').addEventListener('input', e => { ws.aufgabe = e.target.value; save(); drawStepsLight(); });
        $('#f-aspekt').addEventListener('input', e => { ws.aspekt = e.target.value; save(); drawStepsLight(); });
        return;
      }
      const ta = $('#f-text');
      const count = () => { const w = (ta.value.match(/\S+/g) || []).length; $('#f-count').textContent = `${w} Wörter`; };
      ta.addEventListener('input', () => { ws.fields[s.id] = ta.value; save(); count(); drawStepsLight(); });
      count();
      const insert = t => {
        const st = ta.selectionStart ?? ta.value.length, en = ta.selectionEnd ?? ta.value.length;
        const before = ta.value.slice(0, st), after = ta.value.slice(en);
        const sep = before && !/\s$/.test(before) ? ' ' : '';
        ta.value = before + sep + t + after;
        ws.fields[s.id] = ta.value; save(); count(); drawStepsLight();
        ta.focus(); const pos = (before + sep + t).length; ta.setSelectionRange(pos, pos);
      };
      $$('.phrase', body).forEach(b => b.addEventListener('click', () => insert(b.textContent)));
      if (s.auto) $('#f-auto').addEventListener('click', () => insert(basissatz(s.id === 'ueberleitung' ? pb : pa, s.id === 'ueberleitung' ? 'b' : 'a')));
      if (s.matrix) drawMatrix();
    };

    const drawStepsLight = () => {
      $$('#ws-steps [data-i]').forEach(b => b.classList.toggle('done', stepDone(WS_STEPS[+b.dataset.i])));
    };

    const drawMatrix = () => {
      const pa = wsPoem(ws.a), pb = wsPoem(ws.b);
      $('#matrix').innerHTML = ws.matrix.map((r, i) => `
        <div class="matrix-row" data-i="${i}">
          <input type="text" data-k="aspekt" placeholder="Aspekt" value="${esc(r.aspekt)}" aria-label="Aspekt">
          <textarea data-k="a" placeholder="${esc(pa.title)}: Beobachtung (V. …)" aria-label="Beobachtung Gedicht A">${esc(r.a)}</textarea>
          <textarea data-k="b" placeholder="${esc(pb.title)}: Beobachtung (V. …)" aria-label="Beobachtung Gedicht B">${esc(r.b)}</textarea>
          <div class="stack" style="gap:6px">
            <div class="seg"><button data-typ="gleich" aria-pressed="${r.typ === 'gleich'}">gleich</button><button data-typ="anders" aria-pressed="${r.typ === 'anders'}">anders</button></div>
            <button class="btn ghost small" data-del aria-label="Aspekt entfernen">Entfernen</button>
          </div>
        </div>`).join('');
      $$('#matrix .matrix-row').forEach(row => {
        const i = +row.dataset.i;
        $$('[data-k]', row).forEach(inp => inp.addEventListener('input', () => { ws.matrix[i][inp.dataset.k] = inp.value; save(); }));
        $$('[data-typ]', row).forEach(b => b.addEventListener('click', () => { ws.matrix[i].typ = b.dataset.typ; save(); $$('[data-typ]', row).forEach(x => x.setAttribute('aria-pressed', x === b)); }));
        $('[data-del]', row).addEventListener('click', () => { ws.matrix.splice(i, 1); if (!ws.matrix.length) ws.matrix.push({ aspekt: '', a: '', b: '', typ: 'gleich' }); save(); drawMatrix(); });
      });
      $('#m-add').onclick = () => { ws.matrix.push({ aspekt: '', a: '', b: '', typ: 'anders' }); save(); drawMatrix(); };
    };

    $('#ws-prev').addEventListener('click', () => { if (ws.step > 0) { ws.step--; save(); drawSteps(); drawBody(); } });
    $('#ws-next').addEventListener('click', () => {
      if (ws.step < WS_STEPS.length - 1) { ws.step++; save(); drawSteps(); drawBody(); $('#ws-steps').scrollIntoView({ block: 'nearest' }); }
      else $('#ws-check').scrollIntoView({ behavior: 'smooth' });
    });

    const fullText = () => WS_STEPS.filter(s => s.id !== 'aufgabe').map(s => (ws.fields[s.id] || '').trim()).filter(Boolean).join('\n\n');

    $('#ws-show').addEventListener('click', () => {
      const t = fullText();
      $('#ws-result').innerHTML = t ? `
        <div class="row" style="justify-content:space-between"><span class="counter">${(t.match(/\S+/g) || []).length} Wörter</span><button class="btn small" id="ws-copy">Text kopieren</button></div>
        <div class="full-text" id="ws-full">${esc(t)}</div>` : '<p class="muted">Noch kein Text geschrieben. Beginne mit Schritt 2.</p>';
      const c = $('#ws-copy'); if (c) c.addEventListener('click', () => copyText(t));
    });
    $('#ws-run').addEventListener('click', () => {
      const res = checkText(ws, wsPoem(ws.a), wsPoem(ws.b));
      const ok = res.filter(r => r.level === 'ok').length;
      const total = res.filter(r => r.level !== 'tip').length;
      $('#ws-result').innerHTML = `
        <div class="score"><b>${ok}/${total}</b><span class="muted">Kriterien erfüllt</span></div>
        <div class="progress"><span style="width:${total ? ok / total * 100 : 0}%"></span></div>
        <ul class="feedback">${res.map(r => `<li class="${r.level}"><span>${r.msg}</span></li>`).join('')}</ul>`;
    });
    $('#ws-reset').addEventListener('click', () => {
      $('#ws-reset-wrap').innerHTML = `<span class="confirm-inline">Alle Eingaben löschen? <button class="btn small" id="ws-reset-yes">Ja, löschen</button><button class="btn small ghost" id="ws-reset-no">Abbrechen</button></span>`;
      $('#ws-reset-yes').addEventListener('click', () => { saveWS(emptyWS()); routes.werkstatt(); toast('Werkstatt geleert'); });
      $('#ws-reset-no').addEventListener('click', () => routes.werkstatt());
    });

    drawPoem(); drawSteps(); drawBody();
  };

  /* ================= Text-Check ================= */
  const STILMITTEL_WORDS = ['alliteration', 'anapher', 'metapher', 'personifikation', 'vergleich', 'antithese', 'chiasmus', 'ellipse', 'inversion',
    'enjambement', 'hyperbel', 'oxymoron', 'synästhesie', 'neologismus', 'parallelismus', 'klimax', 'akkumulation', 'apostrophe', 'rhetorische frage',
    'ausruf', 'imperativ', 'symbol', 'assonanz', 'lautmalerei', 'onomatopoesie', 'diminutiv', 'paradox', 'geminatio', 'polyptoton', 'sentenz', 'konjunktiv', 'synekdoche', 'wiederholung'];
  const FUNKTION = /(verdeutlich|unterstreich|betont|veranschaulich|hebt\b.*hervor|hervorgehoben|wirkt|wirkung|verstärk|macht deutlich|spiegel|zeigt|drückt .* aus|bringt .* zum ausdruck|signalisiert|erzeugt|vermittelt|symbolisiert|steht für|bildet .* ab|deutet|lässt sich als)/gi;
  const VERGLEICH = /(\bebenso\b|\bebenfalls\b|\bähnlich\b|\bgleichermaßen\b|\bbeide[nrs]?\b|im gegensatz|\bwährend\b|\bhingegen\b|\bdagegen\b|\bdemgegenüber\b|anders als|\bwohingegen\b|\bwiederum\b|\bauch\b.*\bgedicht|unterschied|gemeinsam|vergleichbar|\bdeckt sich\b|\bentsprechend\b)/gi;

  function checkText(ws, pa, pb) {
    const F = ws.fields;
    const all = WS_STEPS.filter(s => s.id !== 'aufgabe').map(s => F[s.id] || '').join('\n\n');
    const low = all.toLowerCase();
    const out = [];
    const add = (level, msg) => out.push({ level, msg });
    const words = (all.match(/\S+/g) || []).length;

    if (words < 50) {
      add('tip', 'Dein Text ist noch sehr kurz. Der Check wird aussagekräftiger, je mehr du geschrieben hast.');
    }

    // Basissatz
    const ein = (F.einleitung || '');
    const hasTitle = pa && pa.title && ein.includes(pa.title.split(' (')[0]);
    const hasAuthor = pa && pa.author && ein.includes(pa.author.split(' ').pop().replace(/[()]/g, ''));
    const hasYear = /\b1[78]\d\d\b/.test(ein) || /\bum 1800\b/.test(ein);
    if (hasTitle && hasAuthor && hasYear) add('ok', 'Der Basissatz enthält Titel, Autor und Jahr.');
    else add('warn', `Basissatz unvollständig: ${[!hasTitle && 'Titel', !hasAuthor && 'Autor', !hasYear && 'Entstehungs- oder Erscheinungsjahr'].filter(Boolean).join(', ')} fehlt.`);

    // Deutungshypothese
    if ((F.hypothese || '').trim().split(/\s+/).length >= 10) add('ok', 'Eine Deutungshypothese ist formuliert.');
    else add('warn', 'Formuliere eine Deutungshypothese (mindestens ein vollständiger Satz), die du später im Schluss wieder aufgreifst.');

    // Zitate mit Versangaben
    const titles = [pa, pb].filter(Boolean).map(p => (p.title || '').split(' (')[0]);
    const quotes = (all.match(/[„"»][^„"»“”«]{2,}?[“"”«]/g) || []).filter(q => !titles.includes(q.slice(1, -1).trim())).length;
    const vrefs = (all.match(/\(\s*(?:vgl\.\s*)?(?:[^()]*,\s*)?V\.\s*\d+/g) || []).length;
    if (quotes === 0) add('warn', 'Keine Zitate gefunden. Belege deine Aussagen mit wörtlichen Zitaten in Anführungszeichen.');
    else if (vrefs >= Math.max(1, Math.floor(quotes * 0.7))) add('ok', `Zitate sind mit Versangaben belegt (${quotes} Zitate, ${vrefs} Versangaben).`);
    else add('warn', `Du zitierst ${quotes}-mal, gibst aber nur ${vrefs} Versangaben an. Schreibe nach jedem Zitat die Verse in Klammern, z. B. (V. 3) oder (V. 3 f.).`);

    // Stilmittel + Funktion
    const smCount = STILMITTEL_WORDS.reduce((n, w) => n + (low.split(w).length - 1), 0);
    const fnCount = (low.match(FUNKTION) || []).length;
    if (smCount === 0) add('warn', 'Es werden keine Stilmittel benannt. Untersuche sprachliche Mittel und ihre Wirkung.');
    else if (fnCount >= smCount * 0.8) add('ok', `Stilmittel werden mit Funktion verbunden (${smCount} Fachbegriffe, ${fnCount} Deutungsverben wie „verdeutlicht“, „unterstreicht“).`);
    else add('warn', `Du nennst ${smCount} Stilmittel, aber nur ${fnCount}-mal Deutungsverben. Erkläre zu jedem Stilmittel seine Wirkung („… verdeutlicht …“, „… unterstreicht …“).`);

    // Form
    if (/(metrum|jambus|jambisch|trochä|daktyl|anapäst|hebig|freie rhythmen)/.test(low) && /(reim|reimlos)/.test(low)) add('ok', 'Metrum und Reim werden untersucht.');
    else add('warn', 'Untersuche auch die Form: Metrum (z. B. vierhebiger Jambus), Reimschema, Kadenz und Strophenbau – und deren Funktion.');

    // Vergleich
    const vg = (F.vergleich || '') + ' ' + (F.ueberleitung || '');
    const vgCount = (vg.toLowerCase().match(VERGLEICH) || []).length;
    const bTitle = pb && pb.title ? pb.title.split(' (')[0] : '';
    if (vgCount >= 4) add('ok', `Der Vergleich nutzt Vergleichswörter (${vgCount}-mal z. B. „während“, „hingegen“, „ebenso“).`);
    else add('warn', `Im Vergleichsteil fehlen Vergleichswörter (gefunden: ${vgCount}). Verknüpfe beide Gedichte direkt: „Während in A …, zeigt B …“.`);
    const hasGleich = /(beide|ebenso|ebenfalls|gemeinsam|ähnlich|gleichermaßen|vergleichbar)/i.test(vg);
    const hasAnders = /(während|hingegen|dagegen|im gegensatz|anders als|demgegenüber|unterschied|wohingegen)/i.test(vg);
    if (hasGleich && hasAnders) add('ok', 'Gemeinsamkeiten und Unterschiede werden beide berücksichtigt.');
    else add('warn', `Nenne ${!hasGleich ? 'auch Gemeinsamkeiten' : 'auch Unterschiede'} der beiden Gedichte.`);
    if (bTitle && !all.includes(bTitle)) add('warn', `Der Titel von Gedicht B („${bTitle}“) wird nicht genannt.`);
    if (ws.aspekt && ws.aspekt.trim()) {
      const keys = ws.aspekt.toLowerCase().match(/[a-zäöüß]{5,}/g) || [];
      const hit = keys.filter(k => !['verhältnis', 'darstellung', 'hinblick', 'hinsichtlich', 'zwischen', 'funktion'].includes(k)).some(k => low.includes(k.slice(0, Math.max(5, k.length - 2))));
      if (hit) add('ok', 'Der Vergleichsaspekt aus der Aufgabe wird aufgegriffen.');
      else add('warn', `Greife den Vergleichsaspekt „${esc(ws.aspekt)}“ ausdrücklich auf – er ist der rote Faden des Vergleichs.`);
    }

    // Epochenbezug
    if (/(aufklärung|aufklärerisch|empfindsam|sturm und drang|klassik|klassisch|romantik|romantisch)/.test(low)) add('ok', 'Ein Epochenbezug ist vorhanden.');
    else add('warn', 'Stelle einen Epochenbezug her (Aufklärung, Sturm und Drang, Klassik, Romantik) und erkläre damit Unterschiede.');

    // Lyrisches Ich vs. Autor
    const authorNames = ['Goethe', 'Schiller', 'Eichendorff', 'Novalis', 'Brentano', 'Hölderlin', 'der Dichter', 'der Autor'];
    const verbs = '(fühlt|liebt|reitet|sehnt|denkt|ist traurig|ist glücklich|empfindet|leidet|hofft|freut sich|vermisst|spricht zu|wünscht sich|erlebt)';
    const confuse = authorNames.find(n => new RegExp(n + '\\s+' + verbs, 'i').test(all));
    if (confuse) add('warn', `„${confuse} …“ – Achtung: Nicht der Autor, sondern das lyrische Ich bzw. der Sprecher erlebt das Geschehen im Gedicht.`);
    else if (/lyrische[snm]? ich|sprecher/i.test(all)) add('ok', 'Du unterscheidest zwischen Autor und lyrischem Ich bzw. Sprecher.');
    else add('warn', 'Benenne den Sprecher im Gedicht als „lyrisches Ich“ oder „Sprecher“ und unterscheide ihn vom Autor.');

    // Tempus
    const praet = all.match(/\b(beschrieb|schrieb|verwendete|benutzte|sagte|zeigte|ritt|ging|fühlte|liebte|dachte|erlebte|stellte dar|kam|sah)\b/gi);
    if (praet && praet.length) add('warn', `Mögliche Präteritum-Formen gefunden (${[...new Set(praet.map(w => w.toLowerCase()))].slice(0, 5).join(', ')}). Interpretationen schreibt man im Präsens – außer in Zitaten.`);
    else if (words >= 50) add('ok', 'Kein Präteritum gefunden – der Text steht im Präsens.');

    // Fachsprache
    if (/\b(zeile|zeilen|absatz|absätze)\b/i.test(all)) add('warn', 'Verwende „Vers“ statt „Zeile“ und „Strophe“ statt „Absatz“.');
    const ugs = all.match(/\b(ich finde|ich glaube|ich denke|toll|krass|voll schön|halt|irgendwie|eigentlich|mega|will uns sagen|will damit sagen)\b/gi);
    if (ugs) add('warn', `Umgangssprachliche oder subjektive Wendungen: „${[...new Set(ugs.map(s => s.toLowerCase()))].join('“, „')}“. Formuliere sachlich und begründet.`);
    else if (words >= 50) add('ok', 'Keine umgangssprachlichen Wendungen gefunden.');

    // Satzlänge
    const sentences = all.split(/(?<=[.!?])\s+/).filter(s => s.trim());
    const longOnes = sentences.filter(s => (s.match(/\S+/g) || []).length > 40).length;
    if (longOnes) add('tip', `${longOnes} Satz/Sätze mit über 40 Wörtern. Lange Schachtelsätze lieber teilen.`);

    // Schluss
    if ((F.schluss || '').trim().split(/\s+/).length >= 15) add('ok', 'Ein Schluss ist vorhanden.');
    else add('warn', 'Schreibe einen Schluss, der das Ergebnis des Vergleichs bündelt und die Deutungshypothese aufgreift.');

    // Wiederholung "dann"
    const dann = (low.match(/\bdann\b/g) || []).length;
    if (dann >= 4) add('tip', `„dann“ kommt ${dann}-mal vor. Abwechslungsreichere Übergänge: „im Anschluss“, „daraufhin“, „in der folgenden Strophe“.`);

    return out;
  }

  /* ================= STILMITTEL ================= */
  routes.stilmittel = function () {
    let grp = 'Alle';
    const groups = ['Alle', 'Klang', 'Bild', 'Wort', 'Satz', 'Gedanke'];
    view.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">Sprachliche Mittel</span>
        <h1>Stilmittel mit Wirkung</h1>
        <p class="lead">${window.STILMITTEL.length} Stilmittel, jeweils mit einem echten Beispiel aus den Gedichten um 1800 und ihrer typischen Funktion. Merke: Ein Stilmittel ohne Wirkung bringt in der Klausur kaum Punkte.</p>
      </div>
      <div class="row" style="margin-bottom:18px" id="smf">
        ${groups.map(g => `<button class="chip" data-g="${g}" aria-pressed="${g === grp}">${g}</button>`).join('')}
        <input type="search" id="smq" placeholder="Stilmittel suchen" style="max-width:240px;margin-left:auto" aria-label="Stilmittel suchen">
      </div>
      <div class="grid" id="smlist"></div>
      <section class="stack" style="margin-top:36px"><h2>Erklärvideos</h2>${videoLinks(videosFor('stilmittel'))}</section>`;
    const draw = () => {
      const q = $('#smq').value.toLowerCase();
      const list = window.STILMITTEL.filter(s => (grp === 'Alle' || s.gruppe === grp) && (!q || (s.name + s.def + s.wirkung).toLowerCase().includes(q)));
      $('#smlist').innerHTML = list.map(s => {
        const p = POEM[s.ex.p];
        const lines = parsed(s.ex.p).lines.slice(s.ex.v[0] - 1, s.ex.v[1]).map(l => l.text).join(' / ');
        const marked = esc(lines).replace(esc(s.ex.q), `<mark>${esc(s.ex.q)}</mark>`);
        return `<article class="card sm-card">
          <div class="row" style="justify-content:space-between"><h3>${s.name}</h3><span class="small muted">${s.gruppe}</span></div>
          <p class="small">${s.def}</p>
          <p class="quote">„${marked}“</p>
          <a class="src" href="#gedicht-${p.id}">${esc(p.title)}, ${vref(s.ex.v)} · ${esc(p.author.split(' (')[0])}</a>
          <p class="wirk"><b>Wirkung:</b> ${s.wirkung}</p>
        </article>`;
      }).join('') || '<p class="muted">Nichts gefunden.</p>';
    };
    $('#smf').addEventListener('click', e => {
      const b = e.target.closest('[data-g]'); if (!b) return;
      grp = b.dataset.g; $$('#smf [data-g]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw();
    });
    $('#smq').addEventListener('input', draw);
    draw();
  };

  /* ================= METRUM & REIM ================= */
  routes.metrum = function () {
    view.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">Form</span>
        <h1>Metrum, Reim und Strophenform</h1>
        <p class="lead">Lies den Vers laut, betone natürlich und markiere die betonten Silben. Das Werkzeug bestimmt dann Versfuß, Hebungszahl und Kadenz.</p>
        ${videoLinks(videosFor('metrum'), { compact: true })}
      </div>
      <section class="panel stack" style="margin-bottom:32px">
        <h2>Metrum-Werkzeug</h2>
        <label class="field">Vers eingeben<input type="text" id="mv" value="Es schlug mein Herz, geschwind zu Pferde!"></label>
        <div class="row">
          <button class="btn small" id="m-j">Jambisch vorbelegen</button>
          <button class="btn small" id="m-t">Trochäisch vorbelegen</button>
          <button class="btn small" id="m-0">Alle unbetont</button>
          <span class="small muted">Dann jede Silbe antippen, die beim lauten Lesen betont ist.</span>
        </div>
        <div class="syl-wrap" id="syl" aria-label="Silben"></div>
        <div class="result-grid" id="mres"></div>
        <p class="small muted">Die Silbentrennung ist automatisch und kann bei Fremdwörtern abweichen. Wichtig: Wortbetonung geht vor Schema – zweisilbige Wörter wie „Pferde“ werden fast immer auf der ersten Silbe betont.</p>
      </section>
      <div class="grid-3" style="margin-bottom:32px">
        <section class="stack">
          <h2>Versfüße</h2>
          <div class="table-wrap"><table><thead><tr><th>Versfuß</th><th>Muster</th><th>Beispiel</th><th>Wirkung</th></tr></thead>
            <tbody>${window.METREN.map(m => `<tr><td>${m.name}</td><td class="foot-pat">${m.muster}</td><td>${m.bsp}</td><td>${m.wirkung}</td></tr>`).join('')}</tbody></table></div>
          <p class="small muted">x = unbetont, X = betont. Die Zahl der Hebungen gibt an, ob ein Vers z. B. „vierhebig“ ist.</p>
          <h3>Kadenz (Versende)</h3>
          <p class="small"><b>Männlich / stumpf:</b> letzte Silbe betont („Na<u>tur</u>“) – wirkt abgeschlossen, hart.<br><b>Weiblich / klingend:</b> letzte Silbe unbetont („<u>Pfer</u>de“) – wirkt weich, offen, fließend.</p>
        </section>
        <section class="stack">
          <h2>Reimformen</h2>
          <div class="table-wrap"><table><thead><tr><th>Reim</th><th>Schema</th><th>Wirkung</th></tr></thead>
            <tbody>${window.REIME.map(r => `<tr><td>${r[0]}</td><td class="foot-pat">${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>
          <p class="small"><b>Reiner Reim:</b> Klang ab dem letzten betonten Vokal gleich (Herz/Schmerz). <b>Unreiner Reim:</b> nur ähnlich (Eiche/Gesträuche, Himmel/Blütenschimmer) – um 1800 sehr häufig.</p>
        </section>
        <section class="stack">
          <h2>Strophen- und Gedichtformen</h2>
          ${window.FORMEN.map(f => `<div class="card"><div class="row" style="justify-content:space-between"><h3>${f.name}</h3><a class="small" href="#gedicht-${f.bsp}">Beispiel: ${esc(POEM[f.bsp].title)}</a></div><p class="small">${f.text}</p></div>`).join('')}
        </section>
      </div>
      <section class="panel stack">
        <h2>Reimschema-Werkzeug</h2>
        <p class="muted">Gedicht einfügen, Strophen mit Leerzeile trennen. Das Werkzeug schlägt für jede Strophe ein Reimschema vor.</p>
        <div class="split">
          <label class="field">Gedichttext<textarea id="rt" style="min-height:260px"></textarea></label>
          <div id="rout" class="stack"></div>
        </div>
      </section>`;

    let syls = []; let stress = [];
    const build = keep => {
      const words = $('#mv').value.trim().split(/\s+/).filter(Boolean);
      const prev = stress;
      syls = []; const wordIdx = [];
      words.forEach((w, wi) => {
        const core = w.replace(/^[^A-Za-zÄÖÜäöüß]+|[^A-Za-zÄÖÜäöüß]+$/g, '');
        const pre = w.slice(0, w.indexOf(core)), post = w.slice(w.indexOf(core) + core.length);
        const parts = core ? syllabify(core) : [w];
        parts.forEach((p, i) => { syls.push((i === 0 ? pre : '') + p + (i === parts.length - 1 ? post : '')); wordIdx.push(wi); });
      });
      stress = syls.map((_, i) => keep && prev.length === syls.length ? prev[i] : false);
      draw(wordIdx);
    };
    let lastWordIdx = [];
    const draw = wordIdx => {
      if (wordIdx) lastWordIdx = wordIdx;
      let html = '', cur = -1;
      syls.forEach((s, i) => {
        if (lastWordIdx[i] !== cur) { if (cur !== -1) html += '</span>'; html += '<span class="word">'; cur = lastWordIdx[i]; }
        html += `<button class="syl${stress[i] ? ' on' : ''}" data-i="${i}" aria-pressed="${stress[i]}">${esc(s)}</button>`;
      });
      if (cur !== -1) html += '</span>';
      $('#syl').innerHTML = html || '<span class="muted">Bitte einen Vers eingeben.</span>';
      $$('#syl .syl').forEach(b => b.addEventListener('click', () => { stress[+b.dataset.i] = !stress[+b.dataset.i]; draw(); }));
      result();
    };
    const result = () => {
      const n = stress.length;
      const heb = stress.filter(Boolean).length;
      const pat = stress.map(s => s ? 'X' : 'x').join('');
      let foot = '–';
      if (heb && n) {
        const cands = [['Jambus', i => i % 2 === 1], ['Trochäus', i => i % 2 === 0], ['Daktylus', i => i % 3 === 0], ['Anapäst', i => i % 3 === 2]];
        let lastStress = stress.lastIndexOf(true);
        const scored = cands.map(([name, f]) => {
          let miss = 0;
          for (let i = 0; i <= lastStress; i++) if (f(i) !== stress[i]) miss++;
          return [name, miss];
        }).sort((a, b) => a[1] - b[1]);
        const [best, miss] = scored[0];
        const tail = n - 1 - lastStress;
        const okTail = (best === 'Jambus' || best === 'Trochäus') ? tail <= 1 : tail <= 2;
        foot = miss === 0 && okTail ? `${heb}-hebiger ${best}` : miss <= 1 ? `überwiegend ${best} (${miss} Abweichung)` : 'unregelmäßig / freie Rhythmen';
      }
      const kad = !n ? '–' : stress[n - 1] ? 'männlich (stumpf)' : 'weiblich (klingend)';
      $('#mres').innerHTML = `
        <div class="stat"><div class="k">Muster</div><div class="v pattern">${pat || '–'}</div></div>
        <div class="stat"><div class="k">Silben / Hebungen</div><div class="v">${n} / ${heb}</div></div>
        <div class="stat"><div class="k">Metrum</div><div class="v">${foot}</div></div>
        <div class="stat"><div class="k">Kadenz</div><div class="v">${heb ? kad : '–'}</div></div>`;
    };
    $('#mv').addEventListener('input', () => build(false));
    $('#m-j').addEventListener('click', () => { stress = syls.map((_, i) => i % 2 === 1); draw(); });
    $('#m-t').addEventListener('click', () => { stress = syls.map((_, i) => i % 2 === 0); draw(); });
    $('#m-0').addEventListener('click', () => { stress = syls.map(() => false); draw(); });
    build(false);
    stress = syls.map((_, i) => i % 2 === 1); draw();

    const rt = $('#rt');
    rt.value = store.get('rt', POEM.willkommen.text.split('\n\n').slice(0, 2).join('\n\n'));
    const drawR = () => { store.set('rt', rt.value); $('#rout').innerHTML = rt.value.trim() ? analysisBlock(rt.value) : '<p class="muted">Noch kein Text.</p>'; };
    rt.addEventListener('input', drawR); drawR();
  };

  /* ================= FORMULIEREN ================= */
  routes.formulieren = function () {
    view.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">Sprache der Interpretation</span>
        <h1>Formulieren und Zitieren</h1>
        <p class="lead">Bausteine für jeden Teil des Aufsatzes. Antippen kopiert den Satzanfang. Die eckigen Klammern ersetzt du durch deine Angaben.</p>
      </div>
      <div class="grid-3" style="margin-bottom:36px">
        ${window.PHRASES.map(g => `<section class="card"><h3>${g.gruppe}</h3><div class="phrase-list">${g.items.map(t => `<button class="phrase">${esc(t)}</button>`).join('')}</div></section>`).join('')}
      </div>
      <section class="stack" style="margin-bottom:36px">
        <h2>Richtig zitieren</h2>
        <div class="table-wrap"><table><thead><tr><th>Fall</th><th>So geht's</th></tr></thead>
          <tbody>${window.ZITIEREN.map(r => `<tr><td>${r[0]}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table></div>
      </section>
      <section class="stack">
        <h2>Der Dreischritt für jede Analyse</h2>
        <div class="grid-3">
          <div class="card"><span class="eyebrow">1 · Beobachtung</span><p>Benenne, was auffällt.</p><p class="small muted">„In V. 15 f. verwendet das lyrische Ich eine Anapher …“</p></div>
          <div class="card"><span class="eyebrow">2 · Beleg</span><p>Zitiere mit Versangabe.</p><p class="small muted">„… „In meinen Adern welches Feuer! / In meinem Herzen welche Glut!“ (V. 15 f.) …“</p></div>
          <div class="card"><span class="eyebrow">3 · Deutung</span><p>Erkläre die Wirkung im Zusammenhang.</p><p class="small muted">„… die verdeutlicht, dass die innere Leidenschaft stärker ist als die bedrohliche Nacht.“</p></div>
        </div>
      </section>`;
    $$('.phrase', view).forEach(b => b.addEventListener('click', () => copyText(b.textContent)));
  };

  /* ================= TRAINING ================= */
  routes.training = function () {
    const best = store.get('best', {});
    view.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">Üben</span>
        <h1>Training</h1>
        <p class="lead">Teste dein Wissen in kurzen Runden. Nach jeder Antwort bekommst du eine Erklärung.</p>
      </div>
      <div class="row" id="tmodes" style="margin-bottom:20px">
        <button class="chip" data-m="epoche" aria-pressed="true">Epoche erkennen</button>
        <button class="chip" data-m="stil" aria-pressed="false">Stilmittel erkennen</button>
        <button class="chip" data-m="vers" aria-pressed="false">Verse zuordnen</button>
      </div>
      <section class="stack" id="quiz" style="max-width:760px"></section>`;
    let mode = 'epoche';
    const start = () => {
      let items;
      if (mode === 'epoche') items = shuffle(window.EPOCH_QUIZ).slice(0, 8).map(q => ({
        q: q.q, opts: [['aufklaerung', 'Aufklärung'], ['sturm', 'Sturm und Drang'], ['klassik', 'Weimarer Klassik'], ['romantik', 'Romantik']], a: q.a, why: q.why, prompt: 'Welcher Epoche ordnest du diese Verse zu?'
      }));
      else if (mode === 'stil') items = shuffle(window.STILMITTEL).slice(0, 8).map(s => {
        const wrong = shuffle(window.STILMITTEL.filter(x => x.name !== s.name && x.gruppe === s.gruppe)).slice(0, 2)
          .concat(shuffle(window.STILMITTEL.filter(x => x.name !== s.name && x.gruppe !== s.gruppe)).slice(0, 1));
        const lines = parsed(s.ex.p).lines.slice(s.ex.v[0] - 1, s.ex.v[1]).map(l => l.text).join(' / ');
        return {
          q: esc(lines).replace(esc(s.ex.q), `<mark>${esc(s.ex.q)}</mark>`), html: true,
          opts: shuffle([s].concat(wrong)).map(x => [x.name, x.name]), a: s.name,
          why: `${s.name}: ${s.def} Wirkung: ${s.wirkung} (${POEM[s.ex.p].title}, ${vref(s.ex.v)})`, prompt: 'Welches Stilmittel ist markiert?'
        };
      });
      else items = shuffle(window.POEMS).slice(0, 8).map(p => {
        const L = parsed(p.id).lines;
        const start = Math.floor(Math.random() * Math.max(1, L.length - 1));
        const q = L.slice(start, start + 2).map(l => l.text).join(' / ');
        const wrong = shuffle(window.POEMS.filter(x => x.id !== p.id)).slice(0, 3);
        return { q, opts: shuffle([p].concat(wrong)).map(x => [x.id, `${x.title} (${x.author.split(' (')[0].split(' ').pop()})`]), a: p.id, why: `„${p.title}“ von ${p.author}, ${vref([start + 1, Math.min(start + 2, L.length)])}. ${p.theme}.`, prompt: 'Aus welchem Gedicht stammen diese Verse?' };
      });
      let i = 0, score = 0;
      const show = () => {
        if (i >= items.length) {
          const prevBest = best[mode] || 0;
          if (score > prevBest) { best[mode] = score; store.set('best', best); }
          $('#quiz').innerHTML = `
            <div class="panel stack">
              <span class="eyebrow">Runde beendet</span>
              <div class="score"><b>${score}/${items.length}</b><span class="muted">richtig${score > prevBest ? ' · neuer Bestwert' : ` · Bestwert ${Math.max(prevBest, score)}/${items.length}`}</span></div>
              <p>${score === items.length ? 'Perfekt! Du bist bereit.' : score >= items.length * .6 ? 'Gut gemacht. Schau dir die Fehler in den Erklärungen noch einmal an.' : 'Wiederhole die Grundlagen unter Epochen und Stilmittel und versuche es erneut.'}</p>
              <div class="row"><button class="btn primary" id="again">Neue Runde</button><a class="btn" href="#${mode === 'stil' ? 'stilmittel' : mode === 'epoche' ? 'epochen' : 'gedichte'}">Nachlesen</a></div>
            </div>`;
          $('#again').addEventListener('click', start);
          return;
        }
        const it = items[i];
        $('#quiz').innerHTML = `
          <div class="row" style="justify-content:space-between"><span class="eyebrow">Frage ${i + 1} von ${items.length}</span><span class="small muted">${score} richtig</span></div>
          <div class="progress"><span style="width:${i / items.length * 100}%"></span></div>
          <p><b>${it.prompt}</b></p>
          <div class="quiz-q">„${it.html ? it.q : esc(it.q)}“</div>
          <div class="answers">${it.opts.map(([k, l]) => `<button class="answer" data-k="${esc(k)}">${esc(l)}</button>`).join('')}</div>
          <div id="why"></div>`;
        $$('.answer').forEach(b => b.addEventListener('click', () => {
          const right = b.dataset.k === it.a;
          if (right) score++;
          $$('.answer').forEach(x => { x.disabled = true; if (x.dataset.k === it.a) x.classList.add('right'); });
          if (!right) b.classList.add('wrong');
          $('#why').innerHTML = `<div class="callout ${right ? 'info' : ''}" style="margin-top:4px"><b>${right ? 'Richtig.' : 'Nicht ganz.'}</b> ${esc(it.why)}</div>
            <div class="row" style="margin-top:12px"><button class="btn primary" id="nextq">${i + 1 < items.length ? 'Nächste Frage' : 'Auswertung'}</button></div>`;
          $('#nextq').addEventListener('click', () => { i++; show(); });
          $('#nextq').focus();
        }));
      };
      show();
    };
    $('#tmodes').addEventListener('click', e => {
      const b = e.target.closest('[data-m]'); if (!b) return;
      mode = b.dataset.m; $$('#tmodes [data-m]').forEach(x => x.setAttribute('aria-pressed', x === b)); start();
    });
    start();
  };

  /* ================= MUSTERAUFSATZ ================= */
  routes.musteraufsatz = function () {
    const M = window.MUSTER;
    const pa = POEM[M.gedichtA];
    const stepTitle = id => (WS_STEPS.find(s => s.id === id) || {}).title || '';
    view.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">Kommentierter Musteraufsatz</span>
        <h1>${esc(M.titel)}</h1>
        <p class="lead">Ein echter Schüleraufsatz, unverändert übernommen – auch mit seinen Fehlern. Neben jedem Absatz steht, welche Aufgabe er im Aufsatz erfüllt, was gelingt und was du besser machen kannst.</p>
        <div class="callout info small"><b>Aufgabe:</b> ${esc(M.aufgabe)}</div>
      </div>
      <div class="grid-2" style="margin-bottom:32px">
        <section class="panel stack">
          <h2>Was gelingt</h2>
          <ul class="tick-list good">${M.staerken.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        </section>
        <section class="panel stack">
          <h2>Was Punkte kostet</h2>
          <ul class="tick-list warn">${M.verbessern.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        </section>
      </div>
      <div class="split">
        <aside class="panel sticky">
          <div class="poem-head"><span class="eyebrow">Gedicht A</span><h3>${esc(pa.title)}</h3><span class="poem-meta">${esc(pa.author)} · ${esc(pa.year)}</span></div>
          <div id="m-poem">${renderPoemText(pa.text, { allNumbers: true })}</div>
          <p class="small muted" style="margin-top:12px"><b>Gedicht B:</b> „${esc(M.gedichtB.title)}“ von ${esc(M.gedichtB.author)} (${esc(M.gedichtB.year)}) ist urheberrechtlich geschützt und deshalb nicht abgedruckt. Du findest es in deinen Unterrichtsmaterialien.</p>
          <p style="margin-top:8px"><a class="small" href="#gedicht-${pa.id}">Deutung und Schlüsselstellen zu „${esc(pa.title)}“</a></p>
        </aside>
        <div class="stack">
          <div class="row" style="justify-content:space-between">
            <span class="small muted">Tipp: Absatz antippen, um die zitierten Verse links zu markieren.</span>
            <button class="chip" id="m-notes" aria-pressed="true">Kommentare anzeigen</button>
          </div>
          <div class="muster" id="muster">
            ${M.absaetze.map((a, i) => `
              <article class="m-par" data-i="${i}">
                <div class="m-head"><span class="m-n">${i + 1}</span><span class="m-role">${esc(a.rolle)}</span><span class="tag step">${esc(stepTitle(a.step))}</span></div>
                <p class="m-text">${esc(a.text)}</p>
                <div class="m-notes">
                  <p class="m-good"><b>Gelungen:</b> ${esc(a.gut)}</p>
                  <p class="m-better"><b>Besser machen:</b> ${esc(a.besser)}</p>
                </div>
              </article>`).join('')}
          </div>
          <section class="panel stack">
            <h2>Den Aufsatz durch den Text-Check schicken</h2>
            <p class="small muted">So arbeitet der automatische Check aus der Werkstatt. Er erkennt viele, aber nicht alle der kommentierten Punkte.</p>
            <div class="row"><button class="btn primary" id="m-check">Text-Check starten</button><button class="btn" id="m-ws">In die Werkstatt laden</button></div>
            <div id="m-result"></div>
          </section>
          <section class="stack">
            <h2>Passende Erklärvideos</h2>
            ${videoLinks(videosFor('vergleich').concat(videosForPoem(pa.id)))}
          </section>
        </div>
      </div>`;

    $('#m-notes').addEventListener('click', e => {
      const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
      e.currentTarget.setAttribute('aria-pressed', on);
      $('#muster').classList.toggle('hide-notes', !on);
    });
    $$('.m-par').forEach(el => el.addEventListener('click', () => {
      $$('.m-par').forEach(x => x.classList.toggle('active', x === el));
      const par = M.absaetze[+el.dataset.i];
      const ranges = [];
      if (par.step !== 'vergleich') {
        par.text.replace(/V\.\s*(\d+)\s*(ff?\.)?/gi, (m, n, f) => {
          n = +n;
          if (n >= 1 && n <= 36) ranges.push([n, Math.min(36, f ? n + (f.toLowerCase() === 'f.' ? 1 : 3) : n)]);
          return m;
        });
      }
      $$('#m-poem .vl').forEach(v => { const n = +v.dataset.n; v.classList.toggle('on', ranges.some(r => n >= r[0] && n <= r[1])); });
      if (ranges.length && window.matchMedia('(min-width: 900px)').matches) {
        const first = $(`#m-poem .vl[data-n="${Math.min(...ranges.map(r => r[0]))}"]`);
        if (first) first.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }));

    const asFields = () => {
      const by = step => M.absaetze.filter(a => a.step === step).map(a => a.text).join('\n\n');
      return { einleitung: M.absaetze[0].text + '\n\n' + M.absaetze[1].text, hypothese: '', inhalt: by('inhalt'), form: by('form'), deutung: by('deutung'), ueberleitung: '', vergleich: by('vergleich'), epoche: '', schluss: by('schluss') };
    };
    const pbObj = { title: M.gedichtB.title, author: M.gedichtB.author };
    $('#m-check').addEventListener('click', () => {
      const ws = { fields: asFields(), aspekt: M.aspekt };
      const res = checkText(ws, pa, pbObj);
      const ok = res.filter(r => r.level === 'ok').length, total = res.filter(r => r.level !== 'tip').length;
      $('#m-result').innerHTML = `<div class="score"><b>${ok}/${total}</b><span class="muted">Kriterien erfüllt</span></div>
        <div class="progress"><span style="width:${total ? ok / total * 100 : 0}%"></span></div>
        <ul class="feedback">${res.map(r => `<li class="${r.level}"><span>${r.msg}</span></li>`).join('')}</ul>
        <p class="small muted">Hinweis: Im Musteraufsatz steht die Deutungshypothese in der Einleitung (Absatz 2); der Check sucht sie im eigenen Feld und meldet sie deshalb als fehlend.</p>`;
    });
    $('#m-ws').addEventListener('click', () => {
      const ws = emptyWS();
      ws.a = { src: pa.id, custom: ws.a.custom };
      ws.b = { src: 'eigen', custom: { title: M.gedichtB.title, author: M.gedichtB.author, year: M.gedichtB.year, text: '' } };
      ws.aufgabe = M.aufgabe; ws.aspekt = M.aspekt; ws.fields = Object.assign(ws.fields, asFields()); ws.tab = 'a';
      saveWS(ws); location.hash = 'werkstatt'; toast('Musteraufsatz in die Werkstatt geladen');
    });
  };

  /* ================= VIDEOS ================= */
  routes.videos = function () {
    view.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">Erklärvideos</span>
        <h1>Videos zum Lernen</h1>
        <p class="lead">Ausgewählte Erklärvideos auf YouTube zu Gedichtvergleich, Epochen, Metrum, Stilmitteln und einzelnen Gedichten. Die Videos öffnen sich in einem neuen Tab.</p>
        <div class="callout small">Die Videos stammen von verschiedenen Kanälen und nicht von deiner Schule. Vergleiche Inhalte immer mit dem Unterricht – Epochengrenzen und Begriffe werden manchmal unterschiedlich angegeben. Falls ein Video nicht mehr verfügbar ist, hilft der Suchlink der jeweiligen Rubrik.</div>
      </div>
      <div class="stack-lg">
        ${window.VIDEO_TOPICS.map(([key, label, q]) => {
          const list = videosFor(key);
          const withPoem = key === 'gedichte';
          return `<section class="stack">
            <div class="row" style="justify-content:space-between"><h2>${esc(label)}</h2><a class="btn small" href="${ytSearch(q)}" target="_blank" rel="noopener noreferrer">Auf YouTube suchen ↗</a></div>
            ${withPoem ? [...new Set(list.map(v => v.poem))].map(pid => `<p class="small"><a href="#gedicht-${pid}">${esc(POEM[pid].title)}</a> · ${esc(POEM[pid].author)}</p>${videoLinks(list.filter(v => v.poem === pid))}`).join('') : videoLinks(list)}
          </section>`;
        }).join('')}
      </div>`;
  };

  /* ================= CHECKLISTE ================= */
  routes.checkliste = function () {
    const checked = store.get('checks', {});
    const all = window.CHECKLIST.flatMap(g => g.items);
    view.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">Vor der Abgabe</span>
        <h1>Checkliste und häufige Fehler</h1>
        <p class="lead">Geh diese Punkte vor der Abgabe durch. Die Häkchen werden auf diesem Gerät gespeichert.</p>
      </div>
      <div class="split">
        <section class="panel stack sticky">
          <div class="row" style="justify-content:space-between"><h2>Selbstcheck</h2><span class="counter" id="ccount"></span></div>
          <div class="progress"><span id="cbar"></span></div>
          ${window.CHECKLIST.map((g, gi) => `<div><h4 style="margin-top:10px">${g.gruppe}</h4>${g.items.map((t, ii) => {
            const k = gi + '-' + ii;
            return `<label class="check"><input type="checkbox" id="chk-${k}" data-k="${k}"${checked[k] ? ' checked' : ''}><span>${t}</span></label>`;
          }).join('')}</div>`).join('')}
          <div class="row"><button class="btn small ghost" id="creset">Alle Häkchen entfernen</button></div>
        </section>
        <section class="stack">
          <h2>Typische Fehler – und wie es besser geht</h2>
          <div>${window.FEHLER.map(f => `<div class="err-row"><p class="bad">${esc(f[0])}</p><p class="good">${esc(f[1])}</p><p class="small muted">${esc(f[2])}</p></div>`).join('')}</div>
          <div class="callout info small">Der automatische <a href="#werkstatt">Text-Check in der Werkstatt</a> prüft viele dieser Punkte für dich.</div>
        </section>
      </div>`;
    const upd = () => {
      const n = Object.values(checked).filter(Boolean).length;
      $('#ccount').textContent = `${n} von ${all.length}`;
      $('#cbar').style.width = (n / all.length * 100) + '%';
    };
    $$('.check input').forEach(c => c.addEventListener('change', () => { checked[c.dataset.k] = c.checked; store.set('checks', checked); upd(); }));
    $('#creset').addEventListener('click', () => { Object.keys(checked).forEach(k => delete checked[k]); store.set('checks', checked); $$('.check input').forEach(c => { c.checked = false; }); upd(); });
    upd();
  };

  /* ================= Start ================= */
  route();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !/claude|anthropic|claudeusercontent/.test(location.hostname)) {
    try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* kein Offline-Modus */ }
  }

  // Für Tests im Node-Umfeld
  window.__vv = { syllabify, rhymeKey, analyseRhymes, checkText };
})();
