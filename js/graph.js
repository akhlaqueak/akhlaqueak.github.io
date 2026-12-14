// Live graph background. Each page section switches the graph to a new "scene":
// node positions ease toward new targets, and edges are recomputed every frame.
(function () {
  const canvas = document.getElementById("graph");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const INK = [214, 220, 232], ACC = [111, 139, 255], TEAL = [43, 196, 168];
  const SCENES = [
    { name: "G₀ — random geometric graph", r: 0.115 },
    { name: "G₁ — communities · densest one highlighted", r: 0.085 },
    { name: "G₂ — lattice · one tile per thread block", r: 0.075 },
    { name: "G₃ — spatial join · pairs within ε", r: 0.06 },
    { name: "G₄ — a single dense core", r: 0.1 },
  ];

  let W = 0, H = 0, DPR = 1, N = 0, nodes = [], scene = 0, hot = 0;
  let mouse = { x: -9999, y: -9999 };
  const hudScene = document.querySelector("[data-hud-scene]");
  const hudStats = document.querySelector("[data-hud-stats]");

  // deterministic random so layouts stay stable between resizes
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  function size() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const want = W < 700 ? 70 : W < 1100 ? 120 : 170;
    if (want !== N) {
      N = want; const r = rng(7);
      nodes = Array.from({ length: N }, (_, i) => ({
        i, x: r() * W, y: r() * H, tx: 0, ty: 0,
        u: r(), v: r(), w: r(),                 // stable per-node randoms
        p1: r() * 6.28, p2: r() * 6.28, s: 0.4 + r() * 0.8,
        c: 0, set: i % 2,
      }));
    }
    targets(scene);
  }

  // region where the graph lives: full screen on the hero, right side elsewhere
  function region(s) {
    if (W < 960 || s === 0) return { x0: 0.04 * W, x1: 0.96 * W, y0: 0.1 * H, y1: 0.92 * H };
    return { x0: 0.5 * W, x1: 0.97 * W, y0: 0.14 * H, y1: 0.9 * H };
  }

  function targets(s) {
    const R = region(s), w = R.x1 - R.x0, h = R.y1 - R.y0;
    const cx = R.x0 + w / 2, cy = R.y0 + h / 2;
    if (s === 0) {
      nodes.forEach(n => { n.tx = R.x0 + n.u * w; n.ty = R.y0 + n.v * h; });
    } else if (s === 1) {
      const K = 5, centers = [];
      for (let k = 0; k < K; k++) {
        const a = k / K * 6.28 + 0.6;
        centers.push([cx + Math.cos(a) * w * 0.3, cy + Math.sin(a) * h * 0.3]);
      }
      nodes.forEach(n => {
        n.c = Math.floor(n.w * K);
        // the "hot" community is tighter, so it becomes the densest subgraph
        const spread = (n.c === hot ? 0.07 : 0.12) * Math.min(w, h);
        const a = n.u * 6.28, d = Math.sqrt(n.v) * spread;
        n.tx = centers[n.c][0] + Math.cos(a) * d; n.ty = centers[n.c][1] + Math.sin(a) * d;
      });
    } else if (s === 2) {
      const cols = Math.ceil(Math.sqrt(N * w / h)), rows = Math.ceil(N / cols);
      nodes.forEach((n, k) => {
        const c = k % cols, r = Math.floor(k / cols);
        n.tx = R.x0 + (c + 0.5) / cols * w; n.ty = R.y0 + (r + 0.5) / rows * h;
      });
    } else if (s === 3) {
      nodes.forEach(n => {
        // two point sets, A and B, with overlapping extents
        const off = n.set ? 0.12 : -0.12;
        n.tx = cx + (n.u - 0.5 + off) * w * 0.8; n.ty = R.y0 + n.v * h;
      });
    } else {
      nodes.forEach(n => {
        const a = n.u * 6.28, d = Math.pow(n.v, 0.7) * Math.min(w, h) * 0.36;
        n.tx = cx + Math.cos(a) * d; n.ty = cy + Math.sin(a) * d;
      });
    }
    if (reduce) nodes.forEach(n => { n.x = n.tx; n.y = n.ty; });
  }

  function setScene(s) {
    if (s === scene || s < 0 || s >= SCENES.length) return;
    scene = s;
    if (s === 1) hot = (hot + 1) % 5;
    targets(s);
    if (hudScene) hudScene.textContent = SCENES[s].name;
    if (reduce) draw(0);
  }

  function rgba(c, a) { return `rgba(${c[0]},${c[1]},${c[2]},${a})`; }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    const amp = reduce ? 0 : 6;
    for (const n of nodes) {
      n.x += (n.tx - n.x) * 0.045; n.y += (n.ty - n.y) * 0.045;
      n.px = n.x + Math.sin(t * 0.0004 * n.s + n.p1) * amp;
      n.py = n.y + Math.cos(t * 0.00035 * n.s + n.p2) * amp;
    }
    const r = SCENES[scene].r * Math.min(W, H) * (W < 700 ? 1.3 : 1), r2 = r * r;
    let m = 0, hotEdges = 0;
    ctx.lineWidth = 1;
    for (let a = 0; a < N; a++) {
      const A = nodes[a];
      for (let b = a + 1; b < N; b++) {
        const B = nodes[b];
        if (scene === 3 && A.set === B.set) continue;       // join edges only across sets
        const dx = A.px - B.px, dy = A.py - B.py, d2 = dx * dx + dy * dy;
        if (d2 > r2) continue;
        m++;
        const f = 1 - d2 / r2;
        let col = INK, al = 0.16 * f;
        if (scene === 1 && A.c === hot && B.c === hot) { col = ACC; al = 0.55 * f; hotEdges++; }
        else if (scene === 3) { col = ACC; al = 0.35 * f; }
        else if (scene === 4) { al = 0.12 * f; }
        ctx.strokeStyle = rgba(col, al);
        ctx.beginPath(); ctx.moveTo(A.px, A.py); ctx.lineTo(B.px, B.py); ctx.stroke();
      }
      // links to the cursor
      const dx = A.px - mouse.x, dy = A.py - mouse.y, d2 = dx * dx + dy * dy, mr = 140 * 140;
      if (d2 < mr) {
        ctx.strokeStyle = rgba(ACC, 0.45 * (1 - d2 / mr));
        ctx.beginPath(); ctx.moveTo(A.px, A.py); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }
    for (const n of nodes) {
      let col = INK, al = 0.55, rad = 1.6;
      if (scene === 1 && n.c === hot) { col = ACC; al = 0.95; rad = 2.4; }
      if (scene === 3) { col = n.set ? ACC : TEAL; al = 0.85; rad = 2; }
      ctx.fillStyle = rgba(col, al);
      ctx.beginPath(); ctx.arc(n.px, n.py, rad, 0, 6.283); ctx.fill();
    }
    if (hudStats) {
      let s = `n = ${N} · m = ${m}`;
      if (scene === 1) {
        const k = nodes.filter(n => n.c === hot).length;
        const dens = k > 1 ? (2 * hotEdges / (k * (k - 1))).toFixed(2) : "0";
        s += ` · densest |S| = ${k}, density ${dens}`;
      }
      hudStats.textContent = s;
    }
  }

  function loop(t) { draw(t); requestAnimationFrame(loop); }

  window.addEventListener("resize", () => { size(); if (reduce) draw(0); });
  window.addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  window.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });

  size();
  nodes.forEach(n => { n.x = n.tx; n.y = n.ty; });
  if (hudScene) hudScene.textContent = SCENES[0].name;
  if (reduce) draw(0); else requestAnimationFrame(loop);

  window.GraphField = { setScene };
})();
