(() => {
  // ---------- Config ----------
  const THEMES = {
    garden: { name: "باغ سبز", desc: "جمع کردن سکه‌ها و اولین کلیدها", outer: "#4a7f36", floor: "#9ccc65", floor2: "#8fc15a", wall: "#2c6a2c", wallTop: "#5aa847", shadow: "rgba(20,50,10,.35)", ghost: "#ffffff", music: { base: 392, scale: [0, 2, 4, 7, 9, 12, 14], tempo: 330 } },
    temple: { name: "معبد شنی", desc: "درهای رنگی و دروازه‌های جادویی", outer: "#b58d55", floor: "#ecd6a4", floor2: "#e2c98f", wall: "#7a5733", wallTop: "#b08655", shadow: "rgba(80,50,20,.35)", ghost: "#fff3d6", music: { base: 293.66, scale: [0, 3, 5, 7, 10, 12, 15], tempo: 380 } },
    ice: { name: "غار یخی", desc: "روح‌ها در راهروها پرسه می‌زنند", outer: "#7cc0de", floor: "#e6f6fc", floor2: "#d6eef8", wall: "#2f7fb3", wallTop: "#92d2f0", shadow: "rgba(20,60,100,.3)", ghost: "#c8f0ff", music: { base: 440, scale: [0, 2, 3, 7, 8, 12, 14], tempo: 430 } },
    castle: { name: "قلعه تاریک", desc: "فقط نور مشعل تو راه را روشن می‌کند", outer: "#1b1820", floor: "#4b4454", floor2: "#433c4b", wall: "#141118", wallTop: "#625873", shadow: "rgba(0,0,0,.5)", ghost: "#ff9de2", music: { base: 220, scale: [0, 1, 5, 7, 8, 12, 13], tempo: 480 } },
  };
  const KEY_COLORS = [
    { name: "طلایی", c: "#f2b705", d: "#9a7300" },
    { name: "آبی", c: "#3a86ff", d: "#1d4fa8" },
    { name: "قرمز", c: "#ef476f", d: "#9b1e3d" },
  ];
  const PORTAL_COLORS = ["#b07cff", "#ff6fb5"];

  const L = (world, n, o = {}) => ({ world, n, coins: 0, keys: 0, tele: 0, enemies: 0, braid: 0, fog: 0, speed: 560, chase: 0, ...o });
  const LEVELS = [
    L("garden", 6, { coins: 2, tag: "آسان", tip: "سکه‌ها را جمع کن و به دروازه سبز برس" }),
    L("garden", 8, { coins: 3, tag: "آسان" }),
    L("garden", 10, { coins: 3, braid: .2, tag: "آسان", tip: "این هزارتو چند راه مختلف دارد" }),
    L("garden", 11, { coins: 4, keys: 1, tag: "متوسط", tip: "کلید را بردار تا در هم‌رنگش باز شود" }),
    L("garden", 13, { coins: 4, keys: 1, braid: .2, tag: "متوسط" }),
    L("garden", 14, { coins: 5, keys: 2, tag: "متوسط" }),

    L("temple", 15, { coins: 4, keys: 2, braid: .25, tag: "متوسط" }),
    L("temple", 16, { coins: 5, keys: 2, tele: 1, tag: "متوسط", tip: "وارد دروازه جادویی شو تا به جفتش منتقل شوی" }),
    L("temple", 17, { coins: 5, keys: 3, tele: 1, braid: .3, tag: "سخت" }),
    L("temple", 18, { coins: 6, keys: 2, tele: 2, braid: .3, tag: "سخت" }),
    L("temple", 19, { coins: 6, keys: 3, tele: 2, tag: "سخت" }),
    L("temple", 20, { coins: 6, keys: 3, tele: 2, braid: .35, tag: "سخت" }),

    L("ice", 16, { coins: 5, enemies: 1, speed: 560, tag: "سخت", tip: "مراقب روح باش! هر برخورد یک جان کم می‌کند" }),
    L("ice", 18, { coins: 5, enemies: 2, keys: 1, speed: 540, braid: .3, tag: "سخت" }),
    L("ice", 19, { coins: 6, enemies: 2, keys: 2, tele: 1, speed: 520, braid: .3, tag: "خیلی سخت" }),
    L("ice", 20, { coins: 6, enemies: 3, keys: 2, tele: 2, speed: 500, braid: .35, chase: .2, tag: "خیلی سخت", tip: "بعضی روح‌ها حالا دنبالت می‌کنند" }),
    L("ice", 22, { coins: 7, enemies: 3, keys: 3, tele: 2, speed: 480, braid: .35, chase: .25, tag: "خیلی سخت" }),
    L("ice", 24, { coins: 7, enemies: 4, keys: 3, tele: 2, speed: 460, braid: .4, chase: .3, tag: "خیلی سخت" }),

    L("castle", 16, { coins: 4, enemies: 1, fog: 3.6, speed: 560, braid: .25, tag: "کابوس", tip: "تاریک است؛ دروازه خروج از دور می‌درخشد" }),
    L("castle", 18, { coins: 5, enemies: 2, keys: 1, fog: 3.4, speed: 520, braid: .3, tag: "کابوس" }),
    L("castle", 20, { coins: 5, enemies: 2, keys: 2, tele: 1, fog: 3.2, speed: 500, braid: .3, chase: .25, tag: "کابوس" }),
    L("castle", 22, { coins: 6, enemies: 3, keys: 2, tele: 2, fog: 3, speed: 480, braid: .35, chase: .3, tag: "کابوس" }),
    L("castle", 25, { coins: 6, enemies: 4, keys: 3, tele: 2, fog: 2.9, speed: 450, braid: .4, chase: .35, tag: "کابوس" }),
    L("castle", 28, { coins: 7, enemies: 5, keys: 3, tele: 2, fog: 2.7, speed: 420, braid: .4, chase: .4, tag: "پایان کابوس" }),
  ];

  const fa = (v) => Number(v).toLocaleString("fa-IR", { useGrouping: false });
  const fmtTime = (s) => `${fa(Math.floor(s / 60))}:${fa(Math.floor(s % 60 / 10))}${fa(s % 10)}`;
  const boot = window.__MAZE_SAVE__ || {};
  const store = { set() { if (typeof window.__mazeSave === "function") window.__mazeSave(); } };
  const progress = { stars: Object.assign({}, boot.stars || {}) };
  const prefs = Object.assign({ sfx: true, music: true, hero: "boy" }, boot.prefs || {});
  window.__mazeState = { progress, prefs };

  // ---------- Audio ----------
  let ac = null, master, sfxG, musG, musicTimer = null, musicStep = 0, musicNote = 2, currentMusic = "garden";
  function ensureAudio() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ac = new AC();
      master = ac.createGain(); master.gain.value = .9; master.connect(ac.destination);
      sfxG = ac.createGain(); sfxG.connect(master);
      musG = ac.createGain(); musG.connect(master);
      applyAudio();
    }
    if (ac.state === "suspended") ac.resume();
    if (prefs.music && !musicTimer) startMusic();
  }
  function applyAudio() {
    if (!ac) return;
    sfxG.gain.value = prefs.sfx ? 1 : 0;
    musG.gain.value = prefs.music ? 1 : 0;
    if (prefs.music) startMusic(); else stopMusic();
  }
  function tone(f, dur, { type = "sine", vol = .15, to = null, delay = 0, dest } = {}) {
    if (!ac) return;
    const t = ac.currentTime + delay;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + .012);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(dest || sfxG);
    o.start(t); o.stop(t + dur + .03);
  }
  let noiseBuf = null;
  function noise(dur, vol, freq) {
    if (!ac) return;
    if (!noiseBuf) {
      noiseBuf = ac.createBuffer(1, ac.sampleRate * .5, ac.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const t = ac.currentTime;
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = 1.2;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(sfxG);
    s.start(t); s.stop(t + dur + .02);
  }
  let stepAlt = false, lastBump = 0;
  const SFX = {
    step() { stepAlt = !stepAlt; noise(.06, .18, stepAlt ? 700 : 950); },
    bump() { const n = performance.now(); if (n - lastBump < 160) return; lastBump = n; tone(120, .09, { type: "square", vol: .05, to: 70 }); },
    coin() { tone(988, .08, { type: "square", vol: .06 }); tone(1319, .22, { type: "square", vol: .06, delay: .07 }); },
    key() { [660, 880, 1100, 1320].forEach((f, i) => tone(f, .16, { type: "triangle", vol: .12, delay: i * .06 })); },
    door() { tone(200, .35, { type: "sawtooth", vol: .07, to: 80 }); noise(.3, .25, 300); tone(523, .2, { type: "triangle", vol: .1, delay: .2 }); },
    locked() { tone(160, .1, { type: "square", vol: .06 }); tone(120, .14, { type: "square", vol: .06, delay: .1 }); },
    teleport() { tone(300, .4, { vol: .14, to: 1500 }); tone(450, .4, { type: "triangle", vol: .05, to: 2400 }); },
    hurt() { tone(420, .35, { type: "sawtooth", vol: .1, to: 70 }); noise(.2, .3, 200); },
    win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .3, { type: "triangle", vol: .13, delay: i * .1 })); [523, 659, 784].forEach((f) => tone(f, .9, { vol: .06, delay: .55 })); },
    lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, .35, { type: "triangle", vol: .12, delay: i * .16 })); },
    click() { tone(720, .05, { type: "triangle", vol: .05 }); },
  };
  function startMusic() {
    if (!ac || musicTimer) return;
    const tick = () => {
      const m = THEMES[currentMusic].music;
      const t = ac.currentTime;
      if (musicStep % 8 === 0) {
        const root = [0, 5, 7, 3][(musicStep / 8 | 0) % 4];
        tone(m.base / 2 * Math.pow(2, root / 12), m.tempo / 1000 * 7, { vol: .045, dest: musG });
      }
      if (Math.random() < .72) {
        musicNote = Math.max(0, Math.min(m.scale.length - 1, musicNote + [-2, -1, -1, 1, 1, 2][Math.random() * 6 | 0]));
        tone(m.base * Math.pow(2, m.scale[musicNote] / 12), m.tempo / 1000 * 1.8, { type: "triangle", vol: .035, dest: musG });
      }
      musicStep++;
      musicTimer = setTimeout(tick, m.tempo);
    };
    tick();
  }
  function stopMusic() { clearTimeout(musicTimer); musicTimer = null; }
  function setMusic(theme) { currentMusic = theme; }
  window.addEventListener("pointerdown", ensureAudio, { passive: true });
  window.addEventListener("keydown", ensureAudio);

  // ---------- Maze ----------
  const N = 1, E = 2, S = 4, W = 8;
  const OPP = { 1: 4, 2: 8, 4: 1, 8: 2 };
  function rng(seed) {
    return () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(a, r) { for (let i = a.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function stepOf(n, w) { return w === N ? -n : w === E ? 1 : w === S ? n : -1; }
  function inBounds(n, c, w) {
    const x = c % n, y = (c / n) | 0;
    return !((w === N && y === 0) || (w === S && y === n - 1) || (w === W && x === 0) || (w === E && x === n - 1));
  }
  function generate(n, r, braid) {
    const g = new Uint8Array(n * n).fill(15);
    const seen = new Uint8Array(n * n);
    const stack = [0]; seen[0] = 1;
    while (stack.length) {
      const c = stack[stack.length - 1];
      const nb = [N, E, S, W].filter((w) => inBounds(n, c, w) && !seen[c + stepOf(n, w)]);
      if (!nb.length) { stack.pop(); continue; }
      const w = nb[(r() * nb.length) | 0], nc = c + stepOf(n, w);
      g[c] &= ~w; g[nc] &= ~OPP[w]; seen[nc] = 1; stack.push(nc);
    }
    if (braid > 0) {
      const cells = shuffle([...Array(n * n).keys()], r);
      for (const c of cells) {
        if (openCount(g[c]) !== 1 || r() > braid) continue;
        const opts = [N, E, S, W].filter((w) => (g[c] & w) && inBounds(n, c, w));
        if (!opts.length) continue;
        const dead = opts.filter((w) => openCount(g[c + stepOf(n, w)]) === 1);
        const w = (dead.length ? dead : opts)[(r() * (dead.length || opts.length)) | 0];
        g[c] &= ~w; g[c + stepOf(n, w)] &= ~OPP[w];
      }
    }
    return g;
  }
  function openCount(v) { return 4 - ((v & 1) + ((v >> 1) & 1) + ((v >> 2) & 1) + ((v >> 3) & 1)); }
  function bfs(g, n, from, passable) {
    const dist = new Int32Array(n * n).fill(-1), prev = new Int32Array(n * n).fill(-1);
    dist[from] = 0;
    const q = [from];
    for (let h = 0; h < q.length; h++) {
      const c = q[h];
      for (const w of [N, E, S, W]) {
        if (g[c] & w) continue;
        const nc = c + stepOf(n, w);
        if (dist[nc] !== -1 || (passable && !passable(nc))) continue;
        dist[nc] = dist[c] + 1; prev[nc] = c; q.push(nc);
      }
    }
    return { dist, prev };
  }
  function pathTo(prev, from, to) {
    const p = [];
    for (let c = to; c !== -1 && c !== from; c = prev[c]) p.push(c);
    p.push(from);
    return p.reverse();
  }

  function buildLevel(i) {
    const lv = LEVELS[i];
    const n = lv.n, r = rng(4242 + i * 7919);
    const g = generate(n, r, lv.braid);
    const goal = n * n - 1;
    const taken = new Set([0, goal]);
    const free = (c) => !taken.has(c);

    // doors along the solution path, keys reachable before each door
    const doors = new Map(), keys = new Map();
    const base = bfs(g, n, 0);
    const path = pathTo(base.prev, 0, goal);
    for (let k = 0; k < lv.keys; k++) {
      const target = Math.floor(path.length * (0.25 + 0.6 * (k + 1) / (lv.keys + 1)));
      let chosen = -1;
      for (let off = 0; off < 14 && chosen < 0; off++) {
        for (const s of [1, -1]) {
          const idx = target + off * s;
          const c = path[idx];
          if (idx <= 1 || idx >= path.length - 2 || !free(c)) continue;
          const test = bfs(g, n, 0, (x) => x !== c);
          if (test.dist[goal] === -1) { chosen = c; break; }
        }
      }
      if (chosen < 0) { const c = path[Math.min(path.length - 3, Math.max(2, target))]; if (free(c)) chosen = c; }
      if (chosen >= 0) { doors.set(chosen, k); taken.add(chosen); }
    }
    const doorCells = [...doors.entries()].sort((a, b) => a[1] - b[1]);
    doorCells.forEach(([, color], idx) => {
      const blocked = new Set(doorCells.slice(idx).map(([c]) => c));
      const reach = bfs(g, n, 0, (x) => !blocked.has(x));
      const cand = [];
      for (let c = 0; c < n * n; c++) if (reach.dist[c] > 0 && free(c)) cand.push(c);
      cand.sort((a, b) => (reach.dist[b] * (0.6 + r() * 0.8) + (openCount(g[b]) === 1 ? n : 0)) - (reach.dist[a] * (0.6 + r() * 0.8) + (openCount(g[a]) === 1 ? n : 0)));
      if (cand.length) { keys.set(cand[0], color); taken.add(cand[0]); }
    });

    // coins prefer dead ends
    const coins = new Set();
    const deadEnds = shuffle([...Array(n * n).keys()].filter((c) => free(c) && openCount(g[c]) === 1), r);
    const others = shuffle([...Array(n * n).keys()].filter((c) => free(c) && openCount(g[c]) !== 1), r);
    for (const c of [...deadEnds, ...others]) { if (coins.size >= lv.coins) break; if (free(c)) { coins.add(c); taken.add(c); } }

    // teleport pairs
    const portals = new Map();
    for (let p = 0; p < lv.tele; p++) {
      const cand = shuffle([...Array(n * n).keys()].filter((c) => free(c) && c > n), r);
      const a = cand[0];
      if (a === undefined) break;
      const ax = a % n, ay = (a / n) | 0;
      const b = cand.find((c) => Math.abs((c % n) - ax) + Math.abs(((c / n) | 0) - ay) >= n * 0.7);
      if (b === undefined) break;
      portals.set(a, { to: b, color: PORTAL_COLORS[p % 2] });
      portals.set(b, { to: a, color: PORTAL_COLORS[p % 2] });
      taken.add(a); taken.add(b);
    }

    // enemies spawn far from the start
    const enemies = [];
    const far = shuffle([...Array(n * n).keys()].filter((c) => base.dist[c] >= Math.max(6, n * 0.7) && !doors.has(c) && !portals.has(c) && c !== goal), r);
    for (let e = 0; e < lv.enemies && e < far.length; e++) enemies.push({ cell: far[e], prev: -1, fx: 0, fy: 0, next: 0, dir: "down", phase: r() * 6 });

    // floor decoration
    const deco = new Float32Array(n * n);
    for (let c = 0; c < n * n; c++) deco[c] = r();
    return { g, n, goal, doors, keys, coins, portals, enemies, deco, totalCoins: coins.size };
  }

  // ---------- DOM ----------
  const $ = (id) => document.getElementById(id);
  const menu = $("menu"), game = $("game"), menuBtn = $("menuBtn");
  const cv = $("cv"), ctx = cv.getContext("2d"), board = $("board");
  const overlay = $("overlay"), tipEl = $("tip");
  const bg = document.createElement("canvas"), bgx = bg.getContext("2d");

  function starsHtml(count) {
    let h = "";
    for (let i = 0; i < 3; i++) h += `<span class="${i < count ? "on" : ""}">&#9733;</span>`;
    return h;
  }
  const isUnlocked = (i) => i === 0 || progress.stars[i - 1] > 0;
  function features(lv) {
    const f = [];
    if (lv.keys) f.push("کلید");
    if (lv.tele) f.push("دروازه");
    if (lv.enemies) f.push("روح");
    if (lv.fog) f.push("تاریکی");
    return f;
  }

  function renderMenu() {
    const wrap = $("worlds");
    wrap.innerHTML = "";
    const order = ["garden", "temple", "ice", "castle"];
    order.forEach((wk) => {
      const th = THEMES[wk];
      const sec = document.createElement("section");
      sec.className = "world";
      const total = LEVELS.reduce((s, lv, i) => s + (lv.world === wk ? progress.stars[i] || 0 : 0), 0);
      const count = LEVELS.filter((lv) => lv.world === wk).length;
      sec.innerHTML = `<h2><i style="background:${th.wallTop}"></i>${th.name} <small style="font-size:13px;color:var(--muted);font-weight:600">· ${fa(total)} از ${fa(count * 3)} ستاره</small></h2><p>${th.desc}</p>`;
      const grid = document.createElement("div");
      grid.className = "grid";
      LEVELS.forEach((lv, i) => {
        if (lv.world !== wk) return;
        const unlocked = isUnlocked(i);
        const b = document.createElement("button");
        b.type = "button";
        b.className = "lvl" + (unlocked ? "" : " locked");
        b.style.borderInlineStartColor = th.wallTop;
        b.disabled = !unlocked;
        const feat = features(lv);
        b.setAttribute("aria-label", `مرحله ${fa(i + 1)}، ${lv.tag}${unlocked ? "" : "، قفل"}`);
        b.innerHTML = `<span class="num">${fa(i + 1)}</span>
          <span class="tag">${lv.tag} · ${fa(lv.n)}×${fa(lv.n)}${feat.length ? "<br>" + feat.join("، ") : ""}</span>
          <span class="stars">${unlocked ? starsHtml(progress.stars[i] || 0) : "قفل"}</span>`;
        b.addEventListener("click", () => { SFX.click(); startLevel(i); });
        grid.appendChild(b);
      });
      sec.appendChild(grid);
      wrap.appendChild(sec);
    });
  }

  function renderHeroChooser() {
    document.querySelectorAll("[data-hero]").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.hero === prefs.hero)));
  }
  document.querySelectorAll("[data-hero]").forEach((b) => b.addEventListener("click", () => {
    prefs.hero = b.dataset.hero; store.set("maze-prefs", prefs); SFX.click(); renderHeroChooser();
  }));

  function showMenu() {
    stopTimer();
    state = null;
    window.__MAZE_BETA_CONTEXT__ = { screen: "menu", stage: null, world: null, elapsedSeconds: 0 };
    game.classList.add("hidden");
    menu.classList.remove("hidden");
    menuBtn.classList.add("hidden");
    $("subtitle").textContent = "چهار سرزمین، ۲۴ مرحله، از آسان تا کابوس";
    setMusic("garden");
    renderMenu();
  }

  // ---------- State ----------
  let state = null, timerId = null, tipTimer = null;

  function startLevel(i) {
    ensureAudio();
    const lv = LEVELS[i];
    const lvl = buildLevel(i);
    state = {
      idx: i, lv, theme: THEMES[lv.world], ...lvl,
      pos: 0, trail: [[0]], moves: 0, started: false, start: 0, elapsed: 0,
      over: false, won: false, hintUntil: 0, hintPath: null, hintUsed: false,
      lives: 3, hit: false, invulnUntil: 0, shakeUntil: 0,
      held: [], coinsGot: 0, facing: "right", walk: 0, px: 0, py: 0,
      particles: [],
    };
    stopTimer();
    window.__MAZE_BETA_CONTEXT__ = { screen: "game", stage: i + 1, world: THEMES[lv.world].name, elapsedSeconds: 0 };
    menu.classList.add("hidden");
    game.classList.remove("hidden");
    menuBtn.classList.remove("hidden");
    overlay.classList.add("hidden");
    $("subtitle").textContent = `${state.theme.name} · ${lv.tag}`;
    $("sLevel").textContent = fa(i + 1);
    setMusic(lv.world);
    setTip(lv.tip || "", 0);
    updateStats();
    resize();
  }

  function setTip(text, ms = 2200) {
    clearTimeout(tipTimer);
    tipEl.textContent = text;
    if (ms && text) tipTimer = setTimeout(() => { if (tipEl.textContent === text) tipEl.textContent = ""; }, ms);
  }

  function startTimer() {
    state.started = true;
    state.start = Date.now();
    const now = performance.now();
    state.enemies.forEach((e, k) => { e.next = now + 700 + k * 120; });
    timerId = setInterval(() => {
      if (!state || state.over) return;
      state.elapsed = Math.floor((Date.now() - state.start) / 1000);
      if (window.__MAZE_BETA_CONTEXT__) window.__MAZE_BETA_CONTEXT__.elapsedSeconds = state.elapsed;
      $("sTime").textContent = fmtTime(state.elapsed);
    }, 250);
  }
  function stopTimer() { clearInterval(timerId); timerId = null; }

  function updateStats() {
    $("sTime").textContent = fmtTime(state.elapsed);
    $("sCoins").textContent = `${fa(state.coinsGot)}/${fa(state.totalCoins)}`;
    $("sLives").textContent = "♥".repeat(state.lives) + "♡".repeat(3 - state.lives);
    $("sKeys").innerHTML = state.held.length ? state.held.map((k) => `<i style="background:${KEY_COLORS[k].c}" title="کلید ${KEY_COLORS[k].name}"></i>`).join("") : "<span style='color:var(--muted)'>-</span>";
  }

  const DIRS = { up: [N, 0, -1], right: [E, 1, 0], down: [S, 0, 1], left: [W, -1, 0] };
  function move(dir) {
    if (!state || state.over) return;
    const [wall, dx, dy] = DIRS[dir];
    const n = state.n, c = state.pos;
    state.facing = dir;
    if (state.g[c] & wall || !inBounds(n, c, wall)) { SFX.bump(); return; }
    const next = (((c / n) | 0) + dy) * n + (c % n) + dx;

    if (state.doors.has(next)) {
      const color = state.doors.get(next);
      const hi = state.held.indexOf(color);
      if (hi === -1) { SFX.locked(); setTip(`این در به کلید ${KEY_COLORS[color].name} نیاز دارد`); return; }
      state.held.splice(hi, 1);
      state.doors.delete(next);
      SFX.door();
      burst(next, KEY_COLORS[color].c, 18);
      setTip(`در ${KEY_COLORS[color].name} باز شد!`, 1400);
    }

    if (!state.started) startTimer();
    const seg = state.trail[state.trail.length - 1];
    if (seg.length > 1 && seg[seg.length - 2] === next) seg.pop(); else seg.push(next);
    state.pos = next;
    state.moves++;
    SFX.step();

    if (state.coins.has(next)) {
      state.coins.delete(next); state.coinsGot++;
      SFX.coin(); burst(next, "#f4c430", 12);
      if (state.coinsGot === state.totalCoins && state.totalCoins) setTip("همه سکه‌ها جمع شد!", 1600);
    }
    if (state.keys.has(next)) {
      const k = state.keys.get(next);
      state.keys.delete(next); state.held.push(k);
      SFX.key(); burst(next, KEY_COLORS[k].c, 16);
      setTip(`کلید ${KEY_COLORS[k].name} را برداشتی`, 1600);
    }
    if (state.portals.has(next)) {
      const p = state.portals.get(next);
      SFX.teleport();
      burst(next, p.color, 20);
      state.pos = p.to;
      const cc = cellCenter(p.to);
      state.px = cc.x; state.py = cc.y;
      state.trail.push([p.to]);
      burst(p.to, p.color, 20);
    }
    updateStats();
    checkHit();
    if (!state.over && state.pos === state.goal) win();
  }

  function checkHit() {
    if (!state || state.over) return;
    const now = performance.now();
    if (now < state.invulnUntil) return;
    if (!state.enemies.some((e) => e.cell === state.pos)) return;
    state.lives--;
    state.hit = true;
    state.invulnUntil = now + 1600;
    state.shakeUntil = now + 350;
    SFX.hurt();
    burst(state.pos, "#e63946", 16);
    updateStats();
    if (state.lives <= 0) fail();
    else setTip("آخ! یک جان از دست رفت", 1400);
  }

  function stepEnemies(now) {
    if (!state.started || state.over) return;
    const n = state.n;
    for (const e of state.enemies) {
      if (now < e.next) continue;
      e.next = now + state.lv.speed;
      const opts = [];
      for (const [d, [w]] of Object.entries(DIRS)) {
        if (state.g[e.cell] & w) continue;
        const nc = e.cell + stepOf(n, w);
        if (state.doors.has(nc) || nc === 0) continue;
        opts.push([nc, d]);
      }
      if (!opts.length) continue;
      let pool = opts.length > 1 ? opts.filter(([c]) => c !== e.prev) : opts;
      let pick;
      if (Math.random() < state.lv.chase) {
        const px = state.pos % n, py = (state.pos / n) | 0;
        pick = pool.reduce((best, o) => {
          const d = Math.abs(o[0] % n - px) + Math.abs(((o[0] / n) | 0) - py);
          return !best || d < best.d ? { o, d } : best;
        }, null).o;
      } else pick = pool[(Math.random() * pool.length) | 0];
      e.prev = e.cell; e.cell = pick[0]; e.dir = pick[1];
    }
    checkHit();
  }

  function showOverlay({ title, stars = null, checks = [], info = "", primary, secondary }) {
    $("ovTitle").textContent = title;
    $("ovStars").innerHTML = stars === null ? "" : starsHtml(stars);
    $("ovStars").classList.toggle("hidden", stars === null);
    $("ovChecks").innerHTML = checks.map(([ok, t]) => `<li class="${ok ? "ok" : "no"}"><b>${ok ? "✓" : ""}</b>${t}</li>`).join("");
    $("ovInfo").textContent = info;
    const p = $("ovPrimary"), s = $("ovSecondary");
    p.textContent = primary[0]; p.onclick = () => { SFX.click(); primary[1](); };
    s.textContent = secondary[0]; s.onclick = () => { SFX.click(); secondary[1](); };
    setTimeout(() => { overlay.classList.remove("hidden"); p.focus(); }, 450);
  }

  function win() {
    state.over = true; state.won = true;
    stopTimer();
    state.elapsed = Math.floor((Date.now() - state.start) / 1000);
    updateStats();
    SFX.win();
    for (let k = 0; k < 4; k++) setTimeout(() => state && burst(state.goal, ["#f4c430", "#2a9d8f", "#e4572e", "#b07cff"][k], 26, 1.6), k * 120);
    const allCoins = state.coinsGot === state.totalCoins;
    const clean = !state.hit && !state.hintUsed;
    const stars = 1 + (allCoins ? 1 : 0) + (clean ? 1 : 0);
    progress.stars[state.idx] = Math.max(progress.stars[state.idx] || 0, stars);
    store.set("maze-progress-v2", progress);
    const last = state.idx === LEVELS.length - 1;
    const idx = state.idx;
    showOverlay({
      title: last ? "قهرمان هزارتو شدی!" : "آفرین!",
      stars,
      checks: [
        [true, "رسیدن به خروجی"],
        [allCoins, `جمع کردن همه سکه‌ها (${fa(state.coinsGot)} از ${fa(state.totalCoins)})`],
        [clean, state.lv.enemies ? "بدون برخورد با روح و بدون راهنما" : "بدون استفاده از راهنما"],
      ],
      info: `${fa(state.moves)} حرکت · زمان ${fmtTime(state.elapsed)}`,
      primary: last ? ["بازگشت به مراحل", showMenu] : ["مرحله بعد", () => startLevel(idx + 1)],
      secondary: ["دوباره", () => startLevel(idx)],
    });
  }

  function fail() {
    state.over = true;
    stopTimer();
    SFX.lose();
    const idx = state.idx;
    showOverlay({
      title: "روح‌ها گیرت انداختند!",
      info: "جان‌هایت تمام شد. دوباره تلاش کن؛ این بار مسیر روح‌ها را زیر نظر بگیر.",
      primary: ["دوباره", () => startLevel(idx)],
      secondary: ["مراحل", showMenu],
    });
  }

  // ---------- Particles ----------
  function burst(cell, color, count, power = 1) {
    if (!state) return;
    const { x, y } = cellCenter(cell);
    const { cs } = geom();
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, sp = (0.6 + Math.random()) * cs * 0.08 * power;
      state.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - cs * 0.03, life: 1, decay: 0.02 + Math.random() * 0.02, color, r: Math.max(1.5, cs * (0.05 + Math.random() * 0.06)) });
    }
  }

  // ---------- Rendering ----------
  let size = 0, dpr = 1;
  function resize() {
    if (!state) return;
    const rect = board.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    size = rect.width;
    cv.width = bg.width = Math.round(size * dpr);
    cv.height = bg.height = Math.round(size * dpr);
    const { x, y } = cellCenter(state.pos);
    state.px = x; state.py = y;
    state.enemies.forEach((e) => { const p = cellCenter(e.cell); e.fx = p.x; e.fy = p.y; });
    drawStatic();
  }
  window.addEventListener("resize", resize);

  function geom() {
    const pad = Math.max(16, size * 0.045);
    return { pad, cs: (size - pad * 2) / state.n };
  }
  function cellCenter(c) {
    const { pad, cs } = geom();
    return { x: pad + (c % state.n + 0.5) * cs, y: pad + (((c / state.n) | 0) + 0.5) * cs };
  }

  function drawStatic() {
    const { pad, cs } = geom();
    const { n, g, theme: th, deco, goal } = state;
    const c2 = bgx;
    c2.setTransform(dpr, 0, 0, dpr, 0, 0);
    c2.fillStyle = th.outer;
    c2.fillRect(0, 0, size, size);

    // floor tiles
    for (let c = 0; c < n * n; c++) {
      const x = pad + (c % n) * cs, y = pad + ((c / n) | 0) * cs, d = deco[c];
      const alt = ((c % n) + ((c / n) | 0)) % 2;
      c2.fillStyle = alt ? th.floor2 : th.floor;
      c2.fillRect(x, y, cs + 0.5, cs + 0.5);
      if (state.lv.world === "garden") {
        c2.fillStyle = "rgba(40,90,20,.18)";
        for (let k = 0; k < 3; k++) c2.fillRect(x + cs * ((d * 7 + k * .31) % 1), y + cs * ((d * 13 + k * .47) % 1), Math.max(1, cs * .05), Math.max(2, cs * .12));
        if (d > .9) { c2.fillStyle = d > .95 ? "#fff6" : "#ffe06688"; c2.beginPath(); c2.arc(x + cs * .7, y + cs * .3, Math.max(1.2, cs * .07), 0, 7); c2.fill(); }
      } else if (state.lv.world === "temple") {
        c2.strokeStyle = "rgba(90,60,20,.12)"; c2.lineWidth = 1;
        c2.strokeRect(x + 1, y + 1, cs - 2, cs - 2);
        if (d > .85) { c2.strokeStyle = "rgba(90,60,20,.18)"; c2.beginPath(); c2.moveTo(x + cs * .2, y + cs * .3); c2.lineTo(x + cs * .5, y + cs * .5); c2.lineTo(x + cs * .45, y + cs * .8); c2.stroke(); }
      } else if (state.lv.world === "ice") {
        if (d > .6) { c2.strokeStyle = "rgba(255,255,255,.8)"; c2.lineWidth = Math.max(1, cs * .05); c2.beginPath(); c2.moveTo(x + cs * .2, y + cs * .75); c2.lineTo(x + cs * .55, y + cs * .35); c2.stroke(); }
      } else {
        c2.fillStyle = `rgba(0,0,0,${0.05 + d * 0.15})`;
        c2.fillRect(x, y, cs, cs);
        c2.strokeStyle = "rgba(0,0,0,.25)"; c2.lineWidth = 1;
        c2.strokeRect(x + .5, y + .5, cs - 1, cs - 1);
      }
    }

    // goal tile
    const gc = cellCenter(goal);
    c2.fillStyle = "rgba(42,157,143,.25)";
    c2.fillRect(gc.x - cs / 2, gc.y - cs / 2, cs, cs);

    // walls
    const ww = Math.max(2.5, Math.min(9, cs * 0.24));
    const wallPath = new Path2D();
    for (let c = 0; c < n * n; c++) {
      const x = pad + (c % n) * cs, y = pad + ((c / n) | 0) * cs, w = g[c];
      if (w & N) { wallPath.moveTo(x, y); wallPath.lineTo(x + cs, y); }
      if (w & W && c !== 0) { wallPath.moveTo(x, y); wallPath.lineTo(x, y + cs); }
      if ((c % n) === n - 1 && w & E && c !== goal) { wallPath.moveTo(x + cs, y); wallPath.lineTo(x + cs, y + cs); }
      if (((c / n) | 0) === n - 1 && w & S) { wallPath.moveTo(x, y + cs); wallPath.lineTo(x + cs, y + cs); }
    }
    c2.lineCap = "round"; c2.lineJoin = "round";
    c2.save(); c2.translate(ww * .35, ww * .55); c2.strokeStyle = th.shadow; c2.lineWidth = ww; c2.stroke(wallPath); c2.restore();
    c2.strokeStyle = th.wall; c2.lineWidth = ww; c2.stroke(wallPath);
    c2.save(); c2.translate(-ww * .12, -ww * .18); c2.strokeStyle = th.wallTop; c2.lineWidth = ww * .5; c2.stroke(wallPath); c2.restore();

    // entrance / exit arrows
    const arrow = (x, y, color) => {
      const s = Math.min(9, pad * 0.38);
      c2.fillStyle = color;
      c2.beginPath(); c2.moveTo(x - s, y - s * .8); c2.lineTo(x + s * .6, y); c2.lineTo(x - s, y + s * .8); c2.closePath(); c2.fill();
    };
    arrow(pad * .45, cellCenter(0).y, "#ffffffcc");
    arrow(size - pad * .45, gc.y, "#7dffe0");
  }

  function drawCoin(x, y, cs, t) {
    const r = cs * .2, sx = Math.abs(Math.cos(t * 3 + x));
    ctx.fillStyle = "#b8860b";
    ctx.beginPath(); ctx.ellipse(x, y + 1, r * Math.max(.15, sx), r, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "#f4c430";
    ctx.beginPath(); ctx.ellipse(x, y, r * Math.max(.12, sx) * .92, r * .92, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.7)";
    ctx.beginPath(); ctx.ellipse(x - r * .25 * sx, y - r * .3, r * .18 * sx, r * .25, 0, 0, 7); ctx.fill();
  }
  function drawKey(x, y, cs, color, t) {
    const s = cs * .3, by = y + Math.sin(t * 3 + x) * cs * .05;
    ctx.save();
    ctx.translate(x, by); ctx.rotate(-0.5);
    ctx.shadowColor = color.c; ctx.shadowBlur = cs * .4;
    ctx.strokeStyle = color.c; ctx.fillStyle = color.c; ctx.lineWidth = Math.max(1.5, s * .32); ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(-s * .5, 0, s * .4, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-s * .1, 0); ctx.lineTo(s * .95, 0); ctx.moveTo(s * .6, 0); ctx.lineTo(s * .6, s * .35); ctx.moveTo(s * .9, 0); ctx.lineTo(s * .9, s * .3); ctx.stroke();
    ctx.restore();
  }
  function drawDoor(x, y, cs, color, t, canOpen) {
    const i = cs * .1, s = cs - i * 2;
    ctx.fillStyle = color.d;
    roundRect(x - s / 2, y - s / 2, s, s, cs * .12); ctx.fill();
    ctx.fillStyle = color.c;
    roundRect(x - s / 2 + 2, y - s / 2 + 2, s - 4, s - 4, cs * .1); ctx.fill();
    ctx.strokeStyle = color.d; ctx.lineWidth = Math.max(1, cs * .04);
    ctx.beginPath(); ctx.moveTo(x - s * .3, y - s * .15); ctx.lineTo(x + s * .3, y - s * .15); ctx.moveTo(x - s * .3, y + s * .2); ctx.lineTo(x + s * .3, y + s * .2); ctx.stroke();
    ctx.fillStyle = "#1c1b19";
    ctx.beginPath(); ctx.arc(x, y - cs * .02, cs * .08, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - cs * .05, y + cs * .02); ctx.lineTo(x + cs * .05, y + cs * .02); ctx.lineTo(x, y + cs * .15); ctx.fill();
    if (canOpen) {
      ctx.strokeStyle = `rgba(255,255,255,${.5 + Math.sin(t * 6) * .4})`; ctx.lineWidth = 2;
      roundRect(x - s / 2, y - s / 2, s, s, cs * .12); ctx.stroke();
    }
  }
  function drawPortal(x, y, cs, color, t) {
    const r = cs * .38;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, "#ffffffcc"); grad.addColorStop(.4, color + "aa"); grad.addColorStop(1, color + "00");
    ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.strokeStyle = color; ctx.lineWidth = Math.max(1.5, cs * .06);
    for (let k = 0; k < 2; k++) {
      ctx.beginPath(); ctx.arc(x, y, r * (.55 + k * .3), t * (k ? -3 : 4), t * (k ? -3 : 4) + 4); ctx.stroke();
    }
  }
  function drawExit(x, y, cs, t) {
    const r = cs * .48 * (1 + Math.sin(t * 3) * .06);
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, "#ffffff"); grad.addColorStop(.35, "#7dffe0"); grad.addColorStop(1, "rgba(42,157,143,0)");
    ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.save(); ctx.translate(x, y); ctx.rotate(t);
    ctx.strokeStyle = "#2a9d8f"; ctx.lineWidth = Math.max(1.2, cs * .05);
    for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.arc(0, 0, r * .6, 0, .9); ctx.stroke(); }
    ctx.restore();
  }
  function drawGhost(e, cs, t, color) {
    const s = cs * .36, x = e.fx, y = e.fy + Math.sin(t * 4 + e.phase) * cs * .05;
    ctx.fillStyle = "rgba(0,0,0,.2)";
    ctx.beginPath(); ctx.ellipse(e.fx, e.fy + s * 1.05, s * .7, s * .2, 0, 0, 7); ctx.fill();
    ctx.fillStyle = color; ctx.globalAlpha = .92;
    ctx.beginPath();
    ctx.arc(x, y - s * .1, s * .8, Math.PI, 0);
    ctx.lineTo(x + s * .8, y + s * .75);
    for (let k = 0; k < 4; k++) {
      const x1 = x + s * .8 - (k + .5) * s * .4, x2 = x + s * .8 - (k + 1) * s * .4;
      ctx.quadraticCurveTo(x1, y + s * (k % 2 ? .95 : .45) + Math.sin(t * 8 + k) * s * .08, x2, y + s * .75);
    }
    ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    const [ex, ey] = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[e.dir];
    for (const sx of [-1, 1]) {
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(x + sx * s * .3, y - s * .15, s * .2, s * .26, 0, 0, 7); ctx.fill();
      ctx.fillStyle = "#1c1b19"; ctx.beginPath(); ctx.arc(x + sx * s * .3 + ex * s * .08, y - s * .15 + ey * s * .1, s * .11, 0, 7); ctx.fill();
    }
  }

  function drawHero(c, x, y, s, facing, walk, moving, hero) {
    const skin = "#f2c39b", hair = hero === "girl" ? "#6b3a1e" : "#2b1b12", shirt = hero === "girl" ? "#9b5de5" : "#e4572e", pants = "#2b3a67", shoe = "#1c1b19";
    const sw = moving ? Math.sin(walk) : 0;
    const bob = moving ? Math.abs(Math.sin(walk)) * s * .07 : Math.sin(performance.now() / 400) * s * .02;
    c.save();
    c.translate(x, y);
    c.fillStyle = "rgba(0,0,0,.25)";
    c.beginPath(); c.ellipse(0, s * .95, s * .5, s * .15, 0, 0, 7); c.fill();
    c.translate(0, -bob);
    const side = facing === "left" || facing === "right";
    if (facing === "left") c.scale(-1, 1);
    c.lineCap = "round";

    // legs
    c.strokeStyle = pants; c.lineWidth = s * .2;
    if (side) {
      c.beginPath(); c.moveTo(-s * .05, s * .38); c.lineTo(-s * .05 + sw * s * .28, s * .85); c.stroke();
      c.beginPath(); c.moveTo(s * .05, s * .38); c.lineTo(s * .05 - sw * s * .28, s * .85); c.stroke();
      c.fillStyle = shoe;
      c.beginPath(); c.ellipse(-s * .02 + sw * s * .28, s * .9, s * .14, s * .08, 0, 0, 7); c.fill();
      c.beginPath(); c.ellipse(s * .08 - sw * s * .28, s * .9, s * .14, s * .08, 0, 0, 7); c.fill();
    } else {
      for (const k of [-1, 1]) {
        c.beginPath(); c.moveTo(k * s * .15, s * .38); c.lineTo(k * s * .16, s * .82 - (k * sw > 0 ? sw * k * s * .12 : 0)); c.stroke();
        c.fillStyle = shoe; c.beginPath(); c.ellipse(k * s * .17, s * .88 - (k * sw > 0 ? sw * k * s * .12 : 0), s * .11, s * .08, 0, 0, 7); c.fill();
      }
    }

    // girl hair (back part)
    if (hero === "girl" && facing !== "up") {
      c.fillStyle = hair;
      c.beginPath(); c.ellipse(side ? -s * .08 : 0, -s * .3, s * .42, s * .5, 0, 0, 7); c.fill();
    }

    // back arm (side view)
    c.strokeStyle = skin; c.lineWidth = s * .15;
    if (side) { c.beginPath(); c.moveTo(0, -s * .02); c.lineTo(-sw * s * .3, s * .32); c.stroke(); }

    // body
    c.fillStyle = shirt;
    if (hero === "girl") {
      c.beginPath(); c.moveTo(-s * .26, -s * .1); c.lineTo(s * .26, -s * .1); c.lineTo(s * .38, s * .5); c.lineTo(-s * .38, s * .5); c.closePath(); c.fill();
    } else {
      roundRectOn(c, -s * .3, -s * .12, s * .6, s * .56, s * .15); c.fill();
    }

    // arms
    c.strokeStyle = skin;
    if (side) { c.beginPath(); c.moveTo(0, -s * .02); c.lineTo(sw * s * .3, s * .32); c.stroke(); }
    else {
      c.beginPath(); c.moveTo(-s * .3, -s * .02); c.lineTo(-s * .4, s * .3 + sw * s * .08); c.stroke();
      c.beginPath(); c.moveTo(s * .3, -s * .02); c.lineTo(s * .4, s * .3 - sw * s * .08); c.stroke();
    }

    // head
    c.fillStyle = skin;
    c.beginPath(); c.arc(0, -s * .45, s * .34, 0, 7); c.fill();
    c.fillStyle = hair;
    if (facing === "up") {
      c.beginPath(); c.arc(0, -s * .47, s * .36, 0, 7); c.fill();
      if (hero === "girl") { c.beginPath(); c.ellipse(0, -s * .15, s * .3, s * .3, 0, 0, 7); c.fill(); }
    } else if (side) {
      c.beginPath(); c.arc(-s * .03, -s * .52, s * .35, Math.PI * .85, Math.PI * 2.05); c.fill();
      c.fillStyle = "#1c1b19"; c.beginPath(); c.arc(s * .17, -s * .43, s * .05, 0, 7); c.fill();
      c.strokeStyle = "#a0522d"; c.lineWidth = s * .04; c.beginPath(); c.arc(s * .17, -s * .32, s * .07, .2, 1.4); c.stroke();
    } else {
      c.beginPath(); c.arc(0, -s * .52, s * .36, Math.PI * 1.02, Math.PI * 1.98); c.fill();
      c.beginPath(); c.ellipse(0, -s * .72, s * .3, s * .12, 0, 0, 7); c.fill();
      if (facing === "down") {
        c.fillStyle = "#1c1b19";
        c.beginPath(); c.arc(-s * .12, -s * .43, s * .05, 0, 7); c.arc(s * .12, -s * .43, s * .05, 0, 7); c.fill();
        c.fillStyle = "rgba(230,110,110,.5)";
        c.beginPath(); c.arc(-s * .2, -s * .33, s * .05, 0, 7); c.arc(s * .2, -s * .33, s * .05, 0, 7); c.fill();
        c.strokeStyle = "#a0522d"; c.lineWidth = s * .04;
        c.beginPath(); c.arc(0, -s * .36, s * .08, .3, Math.PI - .3); c.stroke();
      }
    }
    c.restore();
  }

  function roundRectOn(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  const roundRect = (x, y, w, h, r) => roundRectOn(ctx, x, y, w, h, r);

  function draw() {
    requestAnimationFrame(draw);
    drawAvatar();
    if (!state || !size) return;
    const now = performance.now(), t = now / 1000;
    const { cs } = geom();
    stepEnemies(now);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (now < state.shakeUntil) ctx.translate((Math.random() - .5) * cs * .3, (Math.random() - .5) * cs * .3);
    ctx.drawImage(bg, 0, 0, size, size);

    // trail
    ctx.strokeStyle = "rgba(255,255,255,.35)";
    ctx.lineWidth = Math.max(2, cs * .14); ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.setLineDash([cs * .05, cs * .3]);
    state.trail.forEach((seg, si) => {
      if (seg.length < 2) return;
      ctx.beginPath();
      seg.forEach((c, i) => { const p = cellCenter(c); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); });
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // hint
    if (now < state.hintUntil && state.hintPath) {
      ctx.strokeStyle = `rgba(255,214,10,${.5 + Math.sin(t * 8) * .3})`;
      ctx.lineWidth = Math.max(2, cs * .16);
      ctx.setLineDash([cs * .2, cs * .2]); ctx.lineDashOffset = -t * cs;
      ctx.beginPath();
      state.hintPath.forEach((c, i) => { const p = cellCenter(c); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); });
      ctx.stroke(); ctx.setLineDash([]);
    }

    const gc = cellCenter(state.goal);
    drawExit(gc.x, gc.y, cs, t);
    for (const [c, p] of state.portals) { const q = cellCenter(c); drawPortal(q.x, q.y, cs, p.color, t); }
    for (const c of state.coins) { const q = cellCenter(c); drawCoin(q.x, q.y, cs, t); }
    for (const [c, k] of state.keys) { const q = cellCenter(c); drawKey(q.x, q.y, cs, KEY_COLORS[k], t); }
    for (const [c, k] of state.doors) { const q = cellCenter(c); drawDoor(q.x, q.y, cs, KEY_COLORS[k], t, state.held.includes(k)); }

    // enemies
    for (const e of state.enemies) {
      const p = cellCenter(e.cell);
      e.fx += (p.x - e.fx) * .18; e.fy += (p.y - e.fy) * .18;
      drawGhost(e, cs, t, state.theme.ghost);
    }

    // hero
    const target = cellCenter(state.pos);
    const dist = Math.hypot(target.x - state.px, target.y - state.py);
    state.px += (target.x - state.px) * .3;
    state.py += (target.y - state.py) * .3;
    const moving = dist > cs * .04;
    if (moving) state.walk += .45;
    const blink = now < state.invulnUntil && Math.floor(now / 90) % 2 === 0;
    if (!blink) drawHero(ctx, state.px, state.py - cs * .05, cs * .46, state.facing, state.walk, moving, prefs.hero);

    // particles
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx; p.y += p.vy; p.vy += cs * .004; p.life -= p.decay;
      if (p.life <= 0) { state.particles.splice(i, 1); continue; }
      ctx.globalAlpha = p.life; ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.life + .5, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // darkness with flickering torch light
    if (state.lv.fog && !state.won) {
      const r = state.lv.fog * cs * (1 + Math.sin(t * 9) * .02 + Math.sin(t * 23) * .015);
      const grad = ctx.createRadialGradient(state.px, state.py, r * .25, state.px, state.py, r);
      grad.addColorStop(0, "rgba(255,170,60,.12)");
      grad.addColorStop(.5, "rgba(10,6,14,.35)");
      grad.addColorStop(1, "rgba(10,6,14,1)");
      ctx.fillStyle = grad;
      ctx.fillRect(-20, -20, size + 40, size + 40);
      drawExit(gc.x, gc.y, cs * .8, t);
      for (const e of state.enemies) {
        if (Math.hypot(e.fx - state.px, e.fy - state.py) > r * 1.4) continue;
        ctx.fillStyle = "#ff4d6d";
        ctx.beginPath(); ctx.arc(e.fx - cs * .1, e.fy - cs * .05, cs * .05, 0, 7); ctx.arc(e.fx + cs * .1, e.fy - cs * .05, cs * .05, 0, 7); ctx.fill();
      }
    }
  }

  const avatar = $("avatar"), avx = avatar.getContext("2d");
  let avWalk = 0;
  function drawAvatar() {
    if (menu.classList.contains("hidden")) return;
    avWalk += .15;
    avx.setTransform(2, 0, 0, 2, 0, 0);
    avx.clearRect(0, 0, 44, 44);
    drawHero(avx, 22, 22, 18, "down", avWalk, true, prefs.hero);
  }
  requestAnimationFrame(draw);

  // ---------- Input ----------
  const KEYS = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", w: "up", s: "down", a: "left", d: "right", W: "up", S: "down", A: "left", D: "right" };
  window.addEventListener("keydown", (e) => {
    if (!state) return;
    const dir = KEYS[e.key];
    if (dir) { e.preventDefault(); move(dir); }
    else if ((e.key === "r" || e.key === "R") && !state.over) startLevel(state.idx);
  });

  document.querySelectorAll(".pad button").forEach((b) => {
    let rep = null;
    const stop = () => { clearInterval(rep); rep = null; };
    b.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      move(b.dataset.dir);
      stop();
      rep = setInterval(() => move(b.dataset.dir), 150);
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => b.addEventListener(ev, stop));
    b.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); move(b.dataset.dir); } });
  });

  let swipe = null;
  board.addEventListener("pointerdown", (e) => { if (e.target === cv) swipe = { x: e.clientX, y: e.clientY }; });
  board.addEventListener("pointermove", (e) => {
    if (!swipe || !state) return;
    const th = Math.max(16, geom().cs * .6);
    const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
    if (Math.abs(dx) < th && Math.abs(dy) < th) return;
    move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up"));
    swipe = { x: e.clientX, y: e.clientY };
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach((ev) => board.addEventListener(ev, () => { swipe = null; }));

  $("hintBtn").addEventListener("click", () => {
    if (!state || state.over) return;
    SFX.click();
    const passable = (c) => !state.doors.has(c) || state.held.includes(state.doors.get(c));
    const res = bfs(state.g, state.n, state.pos, passable);
    let target = state.goal;
    if (res.dist[target] === -1) {
      let best = -1;
      for (const [c] of state.keys) if (res.dist[c] > 0 && (best < 0 || res.dist[c] < res.dist[best])) best = c;
      target = best;
      if (best >= 0) setTip("اول باید کلید را پیدا کنی", 1800);
    }
    if (target < 0) return;
    state.hintPath = pathTo(res.prev, state.pos, target);
    state.hintUsed = true;
    state.hintUntil = performance.now() + 2200;
  });
  $("restartBtn").addEventListener("click", () => { if (state) { SFX.click(); startLevel(state.idx); } });
  menuBtn.addEventListener("click", () => { SFX.click(); showMenu(); });

  function syncToggles() {
    $("sfxBtn").setAttribute("aria-pressed", String(prefs.sfx));
    $("musicBtn").setAttribute("aria-pressed", String(prefs.music));
  }
  $("sfxBtn").addEventListener("click", () => { prefs.sfx = !prefs.sfx; store.set("maze-prefs", prefs); syncToggles(); ensureAudio(); applyAudio(); SFX.click(); });
  $("musicBtn").addEventListener("click", () => { prefs.music = !prefs.music; store.set("maze-prefs", prefs); syncToggles(); ensureAudio(); applyAudio(); });

  syncToggles();
  renderHeroChooser();
  renderMenu();
  // ---------- Beta feedback (local report; no data is sent automatically) ----------
  const feedbackModal = $("feedbackModal");
  const feedbackForm = $("feedbackForm");
  const feedbackText = $("feedbackText");
  const feedbackStatus = $("feedbackStatus");
  const feedbackDownload = $("feedbackDownload");
  let latestFeedbackReport = "";
  function openFeedback() {
    const ctx = window.__MAZE_BETA_CONTEXT__ || { screen: "menu", stage: null, world: null, elapsedSeconds: 0 };
    $("feedbackContext").textContent = ctx.stage ? `مرحله ${fa(ctx.stage)} · ${ctx.world || ""} · زمان بازی ${fa(Math.floor((ctx.elapsedSeconds || 0) / 60))}:${fa((ctx.elapsedSeconds || 0) % 60).padStart(2, "۰")}` : "از منوی انتخاب مرحله";
    feedbackModal.classList.remove("hidden");
    feedbackStatus.textContent = "";
    feedbackDownload.classList.add("hidden");
    feedbackText.focus();
  }
  function closeFeedback() { feedbackModal.classList.add("hidden"); }
  $("feedbackBtn").addEventListener("click", openFeedback);
  $("feedbackClose").addEventListener("click", closeFeedback);
  feedbackModal.addEventListener("click", (e) => { if (e.target === feedbackModal) closeFeedback(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !feedbackModal.classList.contains("hidden")) closeFeedback(); });
  feedbackForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const ctx = window.__MAZE_BETA_CONTEXT__ || {};
    const typeLabels = { bug: "باگ / مشکل", idea: "پیشنهاد", gameplay: "روند یا سختی بازی", other: "سایر" };
    const report = [
      "گزارش بازخورد بازی هزارتو (نسخه آزمایشی)",
      `نوع: ${typeLabels[$("feedbackType").value] || "سایر"}`,
      `مرحله: ${ctx.stage ?? "از منو"}`,
      `دنیا: ${ctx.world || "—"}`,
      `زمان بازی: ${ctx.elapsedSeconds ?? 0} ثانیه`,
      `صفحه: ${ctx.screen || "—"}`,
      `مرورگر/دستگاه: ${navigator.userAgent}`,
      `تاریخ: ${new Date().toLocaleString("fa-IR")}`,
      "", "شرح:", feedbackText.value.trim()
    ].join("\n");
    latestFeedbackReport = report;
    try {
      await navigator.clipboard.writeText(report);
      feedbackStatus.textContent = "گزارش کپی شد؛ آن را در پیام برای سازنده بفرست.";
    } catch {
      feedbackStatus.textContent = "گزارش ساخته شد. اگر کپی خودکار نشد، از دکمه دانلود استفاده کن.";
    }
    feedbackDownload.classList.remove("hidden");
  });
  feedbackDownload.addEventListener("click", () => {
    if (!latestFeedbackReport) return;
    const blob = new Blob([latestFeedbackReport], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `maze-feedback-${Date.now()}.txt`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

})();
