/* Viral Video Studio by Sushil Kumar Sah — one header/footer/theme on every page. */
(() => {
  const root = document.documentElement;
  const KEY = "evs-theme";
  const applyTheme = (t) => {
    root.dataset.theme = t;
    root.classList.toggle("g-dark", t === "dark");
    root.classList.toggle("g-light", t === "light");
    root.classList.toggle("ev", t === "dark");
    try { localStorage.setItem(KEY, t); } catch (e) {}
  };
  let theme = "dark";
  try { theme = new URLSearchParams(location.search).get("theme") || localStorage.getItem(KEY) || root.dataset.theme || "dark"; } catch (e) {}
  applyTheme(theme === "light" ? "light" : "dark");

  const path = location.pathname;
  const isHome = /(^|\/)(index\.html)?$/.test(path) && !/\/(guides|resources|mcp|sound|zh)\//.test(path);
  const zh = /\/zh\//.test(path) || document.documentElement.lang.startsWith("zh");
  // depth below site root, from the script's own URL so it works on any host/path
  const script = document.currentScript;
  const rootUrl = script ? new URL(".", script.src) : new URL("/", location.href);
  const rel = (p) => new URL(p, rootUrl).pathname + (p.includes("#") ? "" : "");
  const guidesHref = rel(zh ? "zh/guides/" : "guides/");
  const soundHref = rel(zh ? "zh/sound/" : "sound/");

  const sun = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const gh = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>';
  const ico = {
    videos: '<svg viewBox="0 0 20 20"><rect x="1.8" y="3.25" width="16.4" height="13.5" rx="3"/><path d="M8 7l5 3-5 3z" fill="currentColor"/></svg>',
    thumbs: '<svg viewBox="0 0 20 20"><rect x="1.8" y="3.25" width="16.4" height="13.5" rx="3"/><path d="M2 14l5-5 4 4 3-3 4 4"/><circle cx="13.5" cy="7" r="1"/></svg>',
    guides: '<svg viewBox="0 0 20 20"><path d="M10 5Q6 2 1.7 3.5v12Q6 14 10 17q4-3 8.3-1.5v-12Q14 2 10 5v12"/></svg>'
  };
  const L = zh
    ? { videos: "视频", thumbs: "缩略图", studio: "工作室缩略图", skills: "视频技能", guides: "指南", sound: "声音与署名", tag: "Sushil 制作 · 133 种风格" }
    : { videos: "Videos", thumbs: "Thumbnails", studio: "Studio Thumbnails", skills: "Video Skills", guides: "Guides", sound: "Sound & Credits", tag: "By Sushil · 133 styles" };

  const headerHTML = (active, langHref, langLabel) => `
  <div class="topbar-wrap"><header class="topbar">
    <a class="brand" href="${rel("")}${zh ? "?lang=zh-CN" : ""}" aria-label="Viral Video Studio">
      <span class="brand-mark"><svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M4.5 2.8a1 1 0 0 1 1.52-.85l8 5.2a1 1 0 0 1 0 1.7l-8 5.2A1 1 0 0 1 4.5 13.2V2.8Z"/></svg></span>
      <span>Viral Video Studio</span><span class="brand-tag">${L.tag}</span>
    </a>
    <nav id="media-tabs">
      <a class="media-tab${active === "videos" ? " active" : ""}" data-sec="videos" href="${rel("")}#videos">${ico.videos}<span>${L.videos}</span></a>
      <a class="media-tab${active === "thumbnails" ? " active" : ""}" data-sec="thumbnails" href="${rel("")}#thumbnails">${ico.thumbs}<span>${L.thumbs}</span></a>
      <a class="media-tab${active === "studio-thumbnails" ? " active" : ""}" data-sec="studio-thumbnails" href="${rel("")}#studio-thumbnails"><span>${L.studio}</span></a>
      <a class="media-tab${active === "skills" ? " active" : ""}" data-sec="skills" href="${rel("")}#skills"><span>${L.skills}</span></a>
      <a class="media-tab${active === "guides" ? " active" : ""}" data-sec="guides" href="${guidesHref}">${ico.guides}<span>${L.guides}</span></a>
      <a class="media-tab${active === "sound" ? " active" : ""}" data-sec="sound" href="${soundHref}"><span>${L.sound}</span></a>
    </nav>
    <div class="nav-actions">
      <a class="lang-link" href="${langHref}">${langLabel}</a>
      <button class="icon-btn" id="theme-btn-unified" type="button" aria-label="Toggle theme">${sun}</button>
      <a class="gh-btn" aria-label="GitHub" href="https://github.com/Sushil25742/explainer-video-studio" target="_blank" rel="noopener">${gh}<span>GitHub</span></a>
    </div>
  </header></div>`;

  if (!isHome) {
    const oldSwitch = document.querySelector(".g-switch, .tools a:last-child");
    let langHref = oldSwitch ? oldSwitch.getAttribute("href") : (zh ? rel("guides/") : rel("zh/guides/"));
    const langLabel = zh ? "EN" : "中文";
    const active = /\/sound\//.test(path) ? "sound" : /\/guides\//.test(path) ? "guides" : "";
    const tpl = document.createElement("template");
    tpl.innerHTML = headerHTML(active, langHref, langLabel).trim();
    const target = document.querySelector("nav.g-nav") || document.querySelector("body > header") || document.querySelector("header");
    if (target) target.replaceWith(tpl.content.firstElementChild);
    else document.body.prepend(tpl.content.firstElementChild);
    const btn = document.getElementById("theme-btn-unified");
    if (btn) btn.onclick = () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
  } else {
    // homepage keeps its own header DOM (ids wired to gallery JS) — same classes,
    // unified.css makes it identical; just persist theme + scrollspy + hash modes.
    const btn = document.getElementById("theme-btn");
    if (btn) btn.addEventListener("click", () => applyTheme(root.dataset.theme));
    const tabs = [...document.querySelectorAll("#media-tabs .media-tab")];
    const setActive = (sec) => tabs.forEach(t => {
      const id = t.id === "go-video" ? "videos" : t.id === "go-thumb" ? "thumbnails"
        : (t.getAttribute("href") || "").replace("#", "");
      t.classList.toggle("active", id === sec);
    });
    const goMode = (hash) => {
      if (hash === "#thumbnails") { const b = document.getElementById("go-thumb"); if (b) b.click(); }
      if (hash === "#videos") { const b = document.getElementById("go-video"); if (b) b.click(); }
    };
    if (location.hash) { goMode(location.hash); setActive(location.hash.slice(1)); }
    window.addEventListener("hashchange", () => { goMode(location.hash); setActive(location.hash.slice(1)); });
    const secs = [["works", null], ["make-other", "skills"], ["studio-thumbnails", "studio-thumbnails"], ["skills", "skills"]];
    const io = new IntersectionObserver((es) => {
      es.forEach(e => {
        if (!e.isIntersecting) return;
        if (e.target.id === "works") {
          const covers = document.getElementById("go-thumb");
          setActive(covers && covers.classList.contains("active") ? "thumbnails" : "videos");
        } else setActive(secs.find(s => s[0] === e.target.id)[1]);
      });
    }, { rootMargin: "-30% 0px -55% 0px" });
    secs.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  // one footer everywhere
  const foot = document.querySelector("footer.footer, footer.g-foot, body > footer");
  const footHTML = `<span>Viral Video Studio by Sushil Kumar Sah · 133 styles · Skills library · $0 core cost</span>
    <div class="u-foot-links">
      <a href="${rel("")}#videos">${L.videos}</a><a href="${rel("")}#skills">${L.skills}</a>
      <a href="${guidesHref}">${L.guides}</a><a href="${soundHref}">${L.sound}</a><a href="${rel("resources/")}">Resources</a>
      <a href="https://github.com/Sushil25742/explainer-video-studio" target="_blank" rel="noopener">github.com/Sushil25742/explainer-video-studio ↗</a>
    </div>`;
  if (foot) { foot.className = "footer"; foot.innerHTML = footHTML; }
  else { const f = document.createElement("footer"); f.className = "footer"; f.innerHTML = footHTML; document.body.appendChild(f); }
})();
