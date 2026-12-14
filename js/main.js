(function () {
  const S = window.SITE;
  const $ = (q, el = document) => el.querySelector(q);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const me = s => esc(s).replace(/A\. Ahmad/g, "<strong>A. Ahmad</strong>");

  // News (text may contain <b> from data.js, which is our own content)
  $("[data-news]").innerHTML = S.news.map(n => `<li class="rise"><time>${esc(n.when)}</time><span>${n.text}</span></li>`).join("");

  // Research themes + matrix scenes
  const cap = $("[data-viz-caption]"), defaultCap = cap.textContent;
  $("[data-themes]").innerHTML = S.themes.map((t, i) => `
    <li class="theme rise" data-scene="${i + 1}">
      <div class="theme__head"><span class="theme__n">0${i + 1}</span><h3>${esc(t.title)}</h3></div>
      <p>${esc(t.text)}</p>
      <ul class="chips">${t.tags.map(g => `<li>${esc(g)}</li>`).join("")}</ul>
    </li>`).join("");
  const cards = [...document.querySelectorAll(".theme")];
  function activate(card) {
    cards.forEach(c => c.classList.toggle("is-active", c === card));
    const s = card ? Number(card.dataset.scene) : 0;
    if (window.Matrix) window.Matrix.setScene(s);
    cap.textContent = card ? S.themes[s - 1].caption : defaultCap;
  }
  cards.forEach(c => {
    c.addEventListener("mouseenter", () => activate(c));
    c.addEventListener("focusin", () => activate(c));
    c.tabIndex = 0;
  });
  const narrow = window.matchMedia("(max-width: 1000px)").matches;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!narrow) {
    // wide screens: the card nearest the middle of the screen drives the matrix
    const mid = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) activate(e.target); }), { rootMargin: "-48% 0px -48% 0px" });
    cards.forEach(c => mid.observe(c));
    new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) activate(null); }), { threshold: 0 }).observe($("#research"));
  } else {
    // phones and tablets: the matrix sits above the cards, so cycle the scenes while it is visible
    let timer = null, k = 0;
    const step = () => { activate(cards[k % cards.length]); k++; };
    new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && !timer) { step(); if (!still) timer = setInterval(step, 4500); }
      else if (!e.isIntersecting && timer) { clearInterval(timer); timer = null; }
    }), { threshold: 0.5 }).observe($(".viz"));
    cards.forEach(c => c.addEventListener("click", () => { if (timer) { clearInterval(timer); timer = null; } activate(c); }));
  }

  // Publications with filters
  const groups = [
    { key: "all", label: "All", test: () => true },
    { key: "recent", label: "Since 2023", test: p => p.y >= 2023 },
    { key: "first", label: "First author", test: p => p.a.startsWith("A. Ahmad") },
    { key: "award", label: "Awards", test: p => !!p.award },
  ];
  const filt = $("[data-filters]"), list = $("[data-pubs]");
  function renderPubs(key) {
    const g = groups.find(x => x.key === key);
    list.innerHTML = S.pubs.filter(g.test).map(p => `
      <li class="pub">
        <div class="pub__venue">${p.v.map(esc).join("<br>")}</div>
        <div>
          <p class="pub__t">${esc(p.t)}</p>
          <p class="pub__a">${me(p.a)}</p>
          ${p.award ? `<span class="award">${esc(p.award)}</span>` : ""}
        </div>
      </li>`).join("");
    filt.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.k === key)));
  }
  filt.innerHTML = groups.map(g => `<button type="button" data-k="${g.key}">${g.label}<span>${S.pubs.filter(g.test).length}</span></button>`).join("");
  filt.addEventListener("click", e => { const b = e.target.closest("button"); if (b) renderPubs(b.dataset.k); });
  renderPubs("all");

  // Experience and education tables
  const rows = arr => arr.map(x => `
    <tr class="${x.now ? "now" : ""}">
      <td class="when">${esc(x.when)}</td>
      <td><div class="role">${esc(x.what)}</div><div class="place">${esc(x.where)}</div>${x.note ? `<div class="note">${esc(x.note)}</div>` : ""}</td>
    </tr>`).join("");
  $("[data-jobs]").innerHTML = rows(S.jobs);
  $("[data-edu]").innerHTML = rows(S.edu);

  $("[data-year]").textContent = new Date().getFullYear();

  // Header border once scrolled; active menu link
  const top = $(".top");
  addEventListener("scroll", () => top.classList.toggle("is-scrolled", scrollY > 8), { passive: true });
  const links = [...document.querySelectorAll(".menu a")];
  const so = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => so.observe(s));

  // Background graph: each section sets its own scene
  const bg = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && window.GraphField) window.GraphField.setScene(Number(e.target.dataset.bg));
  }), { rootMargin: "-45% 0px -45% 0px" });
  document.querySelectorAll("section[data-bg]").forEach(s => bg.observe(s));

  // Gentle rise-in for list items
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".rise").forEach(el => io.observe(el));
})();
