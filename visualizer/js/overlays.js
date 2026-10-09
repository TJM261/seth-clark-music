/* Platform length guidance, and the model for free-standing text overlays. */
window.Viz = window.Viz || {};

/* Checked October 2026. Platforms move these constantly and several of them
   vary by account, so treat anything not marked `firm` as a hint and check
   the upload screen. Edit this one list to update the notes. */
Viz.PLATFORMS = [
  { name: "Spotify Canvas", min: 3, max: 8, firm: true,
    note: "Hard spec: 3–8s, loops, vertical 9:16." },
  { name: "Snapchat Spotlight", min: 5, max: 60, firm: false,
    note: "Commonly 5–60s; some sources now say up to 3 min." },
  { name: "YouTube Shorts", min: 0, max: 180, firm: true,
    note: "Up to 3 min, vertical or square." },
  { name: "Instagram Reels", min: 0, max: 180, firm: false,
    note: "Usually up to 3 min, but varies by account." },
  { name: "TikTok", min: 0, max: 600, firm: false,
    note: "10 min in app; longer uploads on some accounts." }
];

/* Which platforms a clip of this length suits. */
Viz.platformFit = function (seconds) {
  return Viz.PLATFORMS.map((pf) => ({
    name: pf.name,
    firm: pf.firm,
    note: pf.note,
    ok: seconds >= pf.min && seconds <= pf.max,
    why: seconds < pf.min ? "too short" : seconds > pf.max ? "too long" : ""
  }));
};

Viz.CLIP_LENGTHS = [8, 15, 30, 45, 60, 90];

/* ---------- text overlays ---------- */

Viz.FONTS = [
  ["system", "System sans", '-apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Helvetica, Arial, sans-serif'],
  ["grotesk", "Grotesque", '"Helvetica Neue", Helvetica, Arial, sans-serif'],
  ["condensed", "Condensed", '"Arial Narrow", "Helvetica Neue", Impact, sans-serif'],
  ["serif", "Serif", 'Georgia, "Times New Roman", Times, serif'],
  ["slab", "Slab serif", 'Rockwell, "Courier New", Georgia, serif'],
  ["mono", "Monospace", '"SF Mono", Menlo, Consolas, "Liberation Mono", monospace'],
  ["display", "Display", 'Impact, "Haettenschweiler", "Arial Black", sans-serif']
];

Viz.fontStack = function (key) {
  const f = Viz.FONTS.find((x) => x[0] === key);
  return f ? f[2] : Viz.FONTS[0][2];
};

Viz.newText = function (content) {
  return {
    id: "t" + Math.random().toString(36).slice(2, 9),
    on: true,
    content: content || "Your text",
    /* Type */
    font: "system", size: 0.07, weight: "700", italic: false,
    caps: false, tracking: 0, lineHeight: 1.15,
    /* Colour and placement, normalised to the frame */
    color: "#ffffff", opacity: 1,
    align: "left", x: 0.08, y: 0.82, rot: 0,
    /* Effects */
    strokeWidth: 0, strokeColor: "#000000",
    shadow: 0.45, shadowColor: "#000000",
    boxOn: false, boxColor: "#000000", boxOpacity: 0.55, boxPad: 0.4, boxRadius: 0.25,
    pulse: false,
    /* Timing, in seconds of the track */
    timed: false, from: 0, to: 15
  };
};
