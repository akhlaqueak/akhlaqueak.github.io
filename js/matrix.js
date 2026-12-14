// Live adjacency matrix for the Research section.
// A 64-vertex graph with planted communities. Each research theme sets a "scene":
//  0 shuffled order · 1 reordered, densest block highlighted · 2 GPU tiles
//  3 out-of-core page band · 4 active-learning queries
(function () {
  const canvas = document.getElementById("matrix");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const N = 64, K = 5;
  const C = { empty: "#1C2330", edge: "#C9D0DC", blue: "#6F8BFF", soft: "rgba(111,139,255,.24)", mint: "#2BC4A8", grid: "#161C26" };

  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  // planted communities; community 0 is the densest
  const comm = Array.from({ length: N }, (_, v) => v % K);
  const adj = Array.from({ length: N }, () => new Uint8Array(N));
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const p = comm[i] === comm[j] ? (comm[i] === 0 ? 0.9 : 0.5) : 0.05;
    if (rnd() < p) adj[i][j] = adj[j][i] = 1;
  }
  // shuffled order vs. community order
  const shuffled = Array.from({ length: N }, (_, i) => i);
  for (let i = N - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; }
  const byComm = Array.from({ length: N }, (_, i) => i).sort((a, b) => comm[a] - comm[b] || a - b);
  const slotOf = order => { const s = new Float32Array(N); order.forEach((v, k) => (s[v] = k)); return s; };
  const SHUF = slotOf(shuffled), SORT = slotOf(byComm);
  const denseSize = comm.filter(c => c === 0).length;

  const pos = Float32Array.from(SHUF);
  let target = SHUF, scene = 0, t0 = performance.now();
  // a sample of cells the "active learner" asks to have labelled
  const queries = [];
  for (let q = 0; q < 26; q++) queries.push([Math.floor(rnd() * N), Math.floor(rnd() * N)]);

  function setScene(s) {
    if (s === scene) return;
    scene = s; t0 = performance.now();
    target = s === 0 ? SHUF : SORT;
    if (reduce) { pos.set(target); draw(performance.now()); }
  }

  function draw(now) {
    const W = canvas.width, cell = W / N, t = (now - t0) / 1000;
    for (let v = 0; v < N; v++) pos[v] += (target[v] - pos[v]) * (reduce ? 1 : 0.08);

    ctx.fillStyle = C.empty; ctx.fillRect(0, 0, W, W);

    // scene backgrounds
    if (scene === 1) {
      ctx.fillStyle = C.soft; ctx.fillRect(0, 0, denseSize * cell, denseSize * cell);
    }
    const TILE = 16, tiles = N / TILE;
    let activeTiles = new Set();
    if (scene === 2) {
      const step = reduce ? 0 : Math.floor(t * 3);
      for (let k = 0; k < 3; k++) activeTiles.add((step * 3 + k * 5) % (tiles * tiles));
      activeTiles.forEach(id => {
        const r = Math.floor(id / tiles), c = id % tiles;
        ctx.fillStyle = C.soft; ctx.fillRect(c * TILE * cell, r * TILE * cell, TILE * cell, TILE * cell);
      });
    }
    let band0 = 0, BAND = 12;
    if (scene === 3) {
      band0 = reduce ? 0 : Math.floor((t * 10) % (N + BAND)) - BAND;
      ctx.fillStyle = C.soft; ctx.fillRect(0, Math.max(0, band0) * cell, W, BAND * cell);
    }

    // edges
    const g = cell > 5 ? 1 : 0.5;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      if (!adj[i][j]) continue;
      const x = pos[j] * cell, y = pos[i] * cell;
      let col = C.edge, alpha = 0.85;
      if (scene === 1 && comm[i] === 0 && comm[j] === 0) col = C.blue;
      if (scene === 3) { const row = pos[i]; alpha = row >= band0 && row < band0 + BAND ? 1 : 0.22; }
      if (scene === 2) {
        const id = Math.floor(pos[i] / TILE) * tiles + Math.floor(pos[j] / TILE);
        if (activeTiles.has(id)) col = C.blue;
      }
      ctx.globalAlpha = alpha; ctx.fillStyle = col;
      ctx.fillRect(x + g / 2, y + g / 2, cell - g, cell - g);
    }
    ctx.globalAlpha = 1;

    // overlays
    if (scene === 2) {
      ctx.strokeStyle = C.grid; ctx.lineWidth = 3;
      for (let k = 1; k < tiles; k++) {
        ctx.beginPath(); ctx.moveTo(k * TILE * cell, 0); ctx.lineTo(k * TILE * cell, W); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, k * TILE * cell); ctx.lineTo(W, k * TILE * cell); ctx.stroke();
      }
    }
    if (scene === 1) {
      ctx.strokeStyle = C.blue; ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, denseSize * cell - 1, denseSize * cell - 1);
    }
    if (scene === 4) {
      const shown = reduce ? queries.length : Math.min(queries.length, Math.floor(t * 6) % (queries.length + 12));
      ctx.fillStyle = C.mint;
      for (let q = 0; q < shown; q++) {
        const [i, j] = queries[q];
        ctx.beginPath(); ctx.arc((pos[j] + 0.5) * cell, (pos[i] + 0.5) * cell, cell * 0.9, 0, 6.283); ctx.fill();
      }
    }
  }

  function loop(now) { draw(now); requestAnimationFrame(loop); }

  function fit() {
    const px = Math.round(canvas.getBoundingClientRect().width * Math.min(window.devicePixelRatio || 1, 2));
    const s = Math.max(256, Math.floor(px / N) * N);
    if (canvas.width !== s) { canvas.width = canvas.height = s; if (reduce) draw(performance.now()); }
  }
  window.addEventListener("resize", fit);
  fit();
  if (reduce) draw(performance.now()); else requestAnimationFrame(loop);

  window.Matrix = { setScene };
})();
