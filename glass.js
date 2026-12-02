/* Glass theme: sidebar icons + profile, staggered entrances, ripple clicks, pointer sheen. */
(function () {
  const RM = matchMedia("(prefers-reduced-motion: reduce)");
  const I = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const ICONS = {
    home: I('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>'),
    info: I('<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.5h.01"/>'),
    flask: I('<path d="M9 3h6"/><path d="M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>'),
    grid: I('<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'),
    user: I('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    mail: I('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>'),
    door: I('<path d="M14 3h5v18h-5"/><path d="M3 12h11"/><path d="m10 8 4 4-4 4"/>'),
    live: I('<circle cx="12" cy="12" r="2"/><path d="M7.8 16.2a6 6 0 0 1 0-8.4"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4"/><path d="M4.9 19.1a10 10 0 0 1 0-14.2"/><path d="M19.1 4.9a10 10 0 0 1 0 14.2"/>'),
    list: I('<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3.5 6h.01"/><path d="M3.5 12h.01"/><path d="M3.5 18h.01"/>'),
    layers: I('<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/>'),
    book: I('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>'),
    video: I('<rect x="3" y="5" width="13" height="14" rx="3"/><path d="m16 10 5-3v10l-5-3"/>'),
    check: I('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8 12 3 3 5-6"/>'),
    help: I('<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17.5h.01"/>'),
    pen: I('<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'),
    chart: I('<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>'),
    folder: I('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
    lang: I('<path d="M4 5h9"/><path d="M8.5 3v2c0 4-2 7-4.5 8.5"/><path d="M6 9c1 2 3 3.5 5 4"/><path d="m13 21 4-9 4 9"/><path d="M14.5 18h5"/>'),
    sliders: I('<path d="M4 6h10"/><path d="M18 6h2"/><circle cx="16" cy="6" r="2"/><path d="M4 12h4"/><path d="M12 12h8"/><circle cx="10" cy="12" r="2"/><path d="M4 18h12"/><path d="M20 18h0"/><circle cx="18" cy="18" r="2"/>'),
    calendar: I('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4"/><path d="M16 3v4"/><path d="M3 10h18"/><path d="m9 15 2 2 4-4"/>'),
    chat: I('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),
    stats: I('<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>'),
    users: I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14a6 6 0 0 1 3.5 6"/>'),
    group: I('<circle cx="12" cy="7" r="3"/><circle cx="5" cy="10" r="2.2"/><circle cx="19" cy="10" r="2.2"/><path d="M6.5 20a5.5 5.5 0 0 1 11 0"/><path d="M1.5 19a3.8 3.8 0 0 1 4.2-3.8"/><path d="M22.5 19a3.8 3.8 0 0 0-4.2-3.8"/>'),
    gear: I('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
    db: I('<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'),
    spark: I('<path d="M12 3v4"/><path d="M12 17v4"/><path d="M3 12h4"/><path d="M17 12h4"/><path d="m6 6 2.5 2.5"/><path d="m15.5 15.5 2.5 2.5"/><path d="m6 18 2.5-2.5"/><path d="m15.5 8.5 2.5-2.5"/>'),
    logout: I('<path d="M10 3H5v18h5"/><path d="M21 12H10"/><path d="m17 8 4 4-4 4"/>'),
    words: I('<path d="M4 19 8.5 6h1L14 19"/><path d="M5.6 14.5h6.8"/><path d="M16 9.5c.8-.7 1.7-1 2.6-1 1.6 0 2.4.9 2.4 2.5V19"/><path d="M21 14c-3.5 0-5.5.6-5.5 2.6 0 1.4 1 2.4 2.6 2.4 1.7 0 2.9-1.2 2.9-3"/>'),
    gauge: I('<path d="M4 18a8 8 0 1 1 16 0"/><path d="m12 18 4-6"/><path d="M12 18h.01"/>'),
    dot: I('<circle cx="12" cy="12" r="3"/>')
  };
  const BY_KEY = {
    home: "home", about: "info", purpose: "flask", framework: "grid", portfolio: "user", contact: "mail", portals: "door", join: "live",
    thome: "home", tall: "list", tunits: "layers", tflip: "book", tvideo: "video", tassess: "check", tquiz: "help", ttasks: "pen", tlive: "live", profile: "user",
    research: "chart", library: "folder", tamil: "lang", control: "sliders", attend: "calendar", forum: "chat", stats: "stats", videos: "video", materials: "book",
    tprogress: "stats", tvocab: "words", tcefr: "gauge", cefr: "gauge", results: "stats", guestdata: "db", tests: "check", tasks: "pen", vocab: "words", media: "book",
    live: "live", overview: "users", cohort: "group", setup: "gear", data: "db", dash: "home", practice: "spark", feedback: "chat"
  };

  /* ---------- sidebar: icons and a profile card ---------- */
  function decorateNav() {
    const nav = document.getElementById("nav"); if (!nav) return;
    nav.querySelectorAll("button").forEach(b => {
      if (b.querySelector(".g-ic")) return;
      const k = (b.dataset.k || "").replace(/^app:/, "");
      const ic = b.classList.contains("nav-signout") ? "logout" : (BY_KEY[k] || "dot");
      b.insertAdjacentHTML("afterbegin", `<span class="g-ic">${ICONS[ic]}</span>`);
    });
    const header = document.querySelector("header"), brand = document.getElementById("homeLink");
    const who = (document.getElementById("who")?.textContent || "").trim();
    const signedIn = /out/i.test(document.getElementById("authBtn")?.textContent || "");
    let card = header.querySelector(".g-profile");
    if (!signedIn) { card?.remove(); return; }
    const [name, roleName] = who.split("·").map(s => s.trim());
    const first = (name || "").split(/\s+/)[0] || "there";
    const ini = (name || "?").split(/\s+/).filter(Boolean).slice(0, 2).map(s => s[0]).join("").toUpperCase();
    const html = `<span class="g-avatar" aria-hidden="true">${ini}</span><div><b>Hi, ${esc(first)}!</b><span>${esc(roleName || "")}</span></div>`;
    if (!card) { card = document.createElement("div"); card.className = "g-profile"; brand.after(card); }
    if (card.dataset.v !== html) { card.innerHTML = html; card.dataset.v = html; }
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- page content: staggered entrance + sheen targets ---------- */
  const TILES = ".card,.feature,.portal,.statbox,.auth-card,.tmx-card,.tmu-card,.tmx-hello,.tele-item,.tmx-chips>*,.tmx-skills>*,.hero,.notice,.activity,.tmx-search,.head,.tmd-band";
  const SHEEN = ".card,.feature,.portal,.tmx-card,.tmu-card,.tele-item,.tmx-chips>*,.tmx-skills>*,.statbox,.auth-card";
  let seen = new WeakSet();
  function animateApp() {
    const app = document.getElementById("app"); if (!app) return;
    let i = 0;
    app.querySelectorAll(TILES).forEach(el => {
      if (seen.has(el)) return; seen.add(el);
      if (el.closest(".g-in") && el.closest(".g-in") !== el) return;
      if (!RM.matches && i < 18) { el.style.setProperty("--i", i++); el.classList.add("g-in"); el.addEventListener("animationend", () => el.classList.remove("g-in"), { once: true }); }
    });
    app.querySelectorAll(SHEEN).forEach(el => el.classList.add("g-sheen"));
  }

  /* ---------- ripple on every button ---------- */
  document.addEventListener("pointerdown", e => {
    if (RM.matches || e.button !== 0) return;
    const b = e.target.closest("button,.big-btn,.social");
    if (!b || b.disabled || b.matches(".bell,.nav-toggle,.mswitch")) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2;
    const s = document.createElement("span"); s.className = "g-ripple";
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    if (getComputedStyle(b).position === "static") b.style.position = "relative";
    b.appendChild(s); setTimeout(() => s.remove(), 650);
  }, { passive: true });

  /* ---------- pointer-follow sheen ---------- */
  let raf = 0, last = null;
  document.addEventListener("pointermove", e => {
    last = e; if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0; const el = last.target.closest && last.target.closest(".g-sheen"); if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (last.clientX - r.left) + "px"); el.style.setProperty("--my", (last.clientY - r.top) + "px");
    });
  }, { passive: true });

  /* ---------- watch for re-renders ---------- */
  function boot() {
    const nav = document.getElementById("nav"), app = document.getElementById("app");
    if (nav) new MutationObserver(decorateNav).observe(nav, { childList: true });
    const who = document.getElementById("who");
    if (who) new MutationObserver(decorateNav).observe(who, { childList: true, characterData: true, subtree: true });
    if (app) new MutationObserver(() => { cancelAnimationFrame(boot.t); boot.t = requestAnimationFrame(animateApp); }).observe(app, { childList: true, subtree: true });
    decorateNav(); animateApp();
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", boot) : boot();
})();
