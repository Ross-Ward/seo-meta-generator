/* FOUNDRY-BUILT · SEO Meta — shared core engine (pure, zero dependencies).
   Build a complete <head> meta block: standard + Open Graph + Twitter Card + JSON-LD.
   UMD: window.SeoCore / require. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.SeoCore = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function generate(o) {
    o = o || {};
    const title = o.title || "", desc = o.description || "", url = o.url || "",
      image = o.image || "", site = o.siteName || "", type = o.type || "website",
      card = o.twitterCard || "summary_large_image", handle = o.twitter || "";
    const L = [];
    const m = (k, v, attr) => { if (v) L.push(`<meta ${attr || "name"}="${esc(k)}" content="${esc(v)}">`); };
    if (title) L.push(`<title>${esc(title)}</title>`);
    m("description", desc);
    if (url) L.push(`<link rel="canonical" href="${esc(url)}">`);
    L.push("<!-- Open Graph -->");
    m("og:title", title, "property"); m("og:description", desc, "property");
    m("og:type", type, "property"); m("og:url", url, "property");
    m("og:image", image, "property"); m("og:site_name", site, "property");
    L.push("<!-- Twitter -->");
    m("twitter:card", card); m("twitter:title", title); m("twitter:description", desc);
    m("twitter:image", image); m("twitter:site", handle);
    if (title || desc) {
      const ld = { "@context": "https://schema.org", "@type": "WebSite", name: title, description: desc };
      if (url) ld.url = url;
      L.push('<script type="application/ld+json">' + JSON.stringify(ld) + "<\/script>");
    }
    return L.join("\n");
  }

  function analyze(o) {
    o = o || {};
    const notes = [];
    const t = (o.title || "").length, d = (o.description || "").length;
    notes.push(t === 0 ? ["err", "Title is empty"] : t < 30 ? ["warn", `Title short (${t}); aim 50–60`] : t > 60 ? ["warn", `Title long (${t}); aim 50–60`] : ["ok", `Title length good (${t})`]);
    notes.push(d === 0 ? ["err", "Description empty"] : d < 120 ? ["warn", `Description short (${d}); aim 150–160`] : d > 160 ? ["warn", `Description long (${d}); aim 150–160`] : ["ok", `Description length good (${d})`]);
    notes.push(o.image ? ["ok", "Has social image"] : ["warn", "No og:image — links won't show a preview image"]);
    notes.push(o.url ? ["ok", "Canonical URL set"] : ["warn", "No canonical URL"]);
    return notes;
  }

  return { generate, analyze };
});
