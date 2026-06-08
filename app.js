/* FOUNDRY-BUILT · SEO Meta Tag Generator — Foundry Tools (web). Uses SeoCore.
   Live meta/OG/Twitter/JSON-LD output + a Google/social preview + length checks. */
(function () {
  "use strict";
  const { el, copy } = RW;
  const app = document.getElementById("app");
  const F = ["title", "description", "url", "image", "siteName", "twitter"];

  function field(id, label, ph, area) {
    const c = area ? el("textarea", { id, style: { minHeight: "70px" }, oninput: run })
      : el("input", { id, type: "text", placeholder: ph || "", oninput: run });
    return el("div.rw-field", null, el("label.rw-label", null, label), c);
  }
  function render() {
    app.replaceChildren(
      el("div.rw-card", null,
        field("title", "Page title", "Foundry Tools — 100 free tools"),
        field("description", "Meta description", "", true),
        el("div.rw-grid.cols-2", null, field("url", "Canonical URL", "https://tools.rossward.dev"), field("image", "Social image URL", "https://.../og.png")),
        el("div.rw-grid.cols-2", null, field("siteName", "Site name", "Foundry Tools"), field("twitter", "Twitter @handle", "@rossward"))),
      el("div.rw-card", null, el("label.rw-label", null, "Checks"), el("div", { id: "checks" })),
      el("div.rw-card", null, el("label.rw-label", null, "Search preview"), el("div", { id: "serp" })),
      el("div.rw-card", null,
        el("div.rw-row", { style: { marginBottom: ".5rem" } }, el("label.rw-label", { style: { margin: 0, flex: 1 } }, "Generated tags"),
          el("button.rw-btn.ghost", { onclick: () => copy(document.getElementById("out").value) }, "Copy")),
        el("textarea", { id: "out", readonly: "", style: { minHeight: "220px" } })));
    document.getElementById("title").value = "Foundry Tools — 100 free, private, in-browser utilities";
    document.getElementById("description").value = "Convert, calculate, generate and edit — 100 fast tools that run entirely in your browser. Files never leave your device. Free, no signup.";
    document.getElementById("url").value = "https://tools.rossward.dev";
    document.getElementById("rw-year").textContent = new Date().getFullYear();
    run();
  }
  function vals() { const o = {}; F.forEach(k => o[k] = document.getElementById(k).value); return o; }
  function run() {
    const o = vals();
    document.getElementById("out").value = SeoCore.generate(o);
    document.getElementById("checks").replaceChildren(...SeoCore.analyze(o).map(([k, m]) =>
      el("div", { class: "rw-" + (k === "err" ? "err" : k === "warn" ? "warn" : "ok"), style: { fontSize: ".88rem" } }, (k === "ok" ? "✓ " : k === "warn" ? "▲ " : "✕ ") + m)));
    document.getElementById("serp").replaceChildren(
      el("div", { style: { fontFamily: "arial,sans-serif" } },
        el("div", { style: { color: "#1a0dab", fontSize: "1.1rem" } }, o.title || "Page title"),
        el("div", { style: { color: "#006621", fontSize: ".82rem" } }, o.url || "https://example.com"),
        el("div", { style: { color: "#545454", fontSize: ".85rem" } }, (o.description || "Meta description preview…").slice(0, 160))));
  }
  render();
})();
