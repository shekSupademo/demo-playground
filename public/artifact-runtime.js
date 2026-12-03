// The admin page owns the version: each page's module script resolves it and calls __setVersion, and #check alone reveals which target a click hit.
(() => {
  var setVersion;
  window.__versionReady = new Promise((resolve) => {
    setVersion = resolve;
  });
  window.__setVersion = (v) => {
    window.__version = v;
    setVersion(v);
  };

  var LEVEL = { baseline: 0, level1: 1, level2: 2, level3: 3 };
  var opts,
    L = 0,
    lastL = -1,
    screen = "",
    check = false,
    ready = false;
  var infos = [];

  var CSS =
    ":root{--bg:#f6f7f9;--panel:#fff;--ink:#1c2330;--muted:#667085;--line:#e3e6ec;--accent:#3559e0;--accent-ink:#fff;--danger:#c0362c;--ok:#1d7a46}" +
    "@media (prefers-color-scheme:dark){:root{--bg:#12151b;--panel:#1b2029;--ink:#e8ebf1;--muted:#98a2b3;--line:#2c3340;--accent:#7a95ff;--accent-ink:#0d1220;--danger:#ff8a80;--ok:#5fd08f}}" +
    '*{box-sizing:border-box}body{margin:0;font:14px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;background:var(--bg);color:var(--ink)}' +
    "#bench-toast{position:fixed;right:16px;bottom:16px;z-index:99999;background:var(--ink);color:var(--bg);padding:10px 14px;border-radius:8px;opacity:0;transition:opacity .2s;pointer-events:none;font-weight:600;max-width:80vw}" +
    "#bench-toast.show{opacity:1}";

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function $(id) {
    return document.getElementById(id);
  }

  function parseHash() {
    var h = (location.hash || "").replace(/^#/, "");
    var m = /^check(?:-(.*))?$/.exec(h);
    check = !!m;
    screen = m ? m[1] || "" : h;
  }
  function buildHash(s) {
    return check ? "check" + (s ? "-" + s : "") : s || "";
  }
  function setHash(h) {
    if ((location.hash || "").replace(/^#/, "") === h) return false;
    location.hash = h;
    return true;
  }

  function draw() {
    if (!ready) return;
    if (L !== lastL) {
      lastL = L;
      if (opts.reset) opts.reset();
    }
    infos = [];
    var ctx = {
      L: L,
      screen: screen,
      esc: esc,
      reg: (info) => {
        infos.push(info);
        return ' data-k="' + (infos.length - 1) + '"';
      },
      go: go,
      rerender: draw,
    };
    var root = $("app-root");
    root.innerHTML = opts.render(ctx);
    Array.prototype.forEach.call(root.querySelectorAll("[data-k]"), (el) => {
      el._info = infos[+el.getAttribute("data-k")];
      el.removeAttribute("data-k");
    });
  }

  function go(s) {
    screen = s || "";
    if (!setHash(buildHash(screen))) draw();
  }

  var toastTimer;
  function toast(msg) {
    if (!check) return;
    var el = $("bench-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "bench-toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    void el.offsetWidth;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("show");
    }, 2400);
  }

  window.Bench = {
    hashFor: (s) => buildHash(s || ""),
    init: (o) => {
      opts = o;
      var st = document.createElement("style");
      st.textContent = CSS;
      document.head.appendChild(st);
      var root = document.createElement("div");
      root.id = "app-root";
      document.body.insertBefore(root, document.body.firstChild);
      root.addEventListener("click", (e) => {
        var el = e.target;
        while (el && el !== root && !el._info) el = el.parentNode;
        if (!el || el === root || !el._info) return;
        var i = el._info;
        if (el.tagName === "A" || el.tagName === "BUTTON") e.preventDefault();
        toast(
          (i.t ? "Target " + i.t + ": " : "Not a target: ") +
            i.label +
            (i.where ? ", " + i.where : ""),
        );
        if (i.run) i.run();
      });
      root.addEventListener("submit", (e) => {
        e.preventDefault();
      });
      window.addEventListener("hashchange", () => {
        parseHash();
        draw();
      });
      window.__versionReady.then((v) => {
        L = LEVEL[v] || 0;
        ready = true;
        parseHash();
        draw();
      });
    },
  };
})();
