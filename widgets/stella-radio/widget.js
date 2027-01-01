// Σtella Radio, by the art direction "Tout s'emboîte": the name of the playlist in block letters that fit together. Its last letter, the O, is the record and the play button. The color is that of the day, as in the widget "Ma journée".
const PLAYLIST = "https://open.spotify.com/playlist/37i9dQZF1E4kw6HdjArmI7", ARTISTS = ["Oracle Sisters", "NEIL FRANCES", "Tutankhamun"];
const GROUND = "#000000", INK = "#FFF8BC", GRAY = "#B8B38C", RED = "#FF3833", GOLD = "#C9A455", LIME = "#B1DD00", LAVENDER = "#7981C0", GREEN = "#01AD61";
// from Sunday on, each day has 1 of the 4 light colors, never that of the day before
const DAYS = [GOLD, LIME, LAVENDER, GREEN, GOLD, LIME, LAVENDER];
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };

// THE LETTERS of the person's own typeface, on a grid 32 high: the width, then the outline in tenths, then the red discs (x, y, radius).
// A corner is x,y or x,y,radius. 6 numbers are a curve. A bar starts a new piece or a hole.
const DRAWN = {
  Σ: [26, "0,0 260,0 260,100 118,100,6 170,160 118,220,6 260,220 260,320 0,320 0,238 74,160 0,82"],
  T: [28, "0,100 280,100 280,0 0,0|60,110 78,121,90,141,90,164 90,320 190,320 190,164 190,141,202,121,220,110"],
  E: [24.5, "0,320 245,320 245,222 100,222,9 100,204,8 215,204 215,116 100,116,9 100,98,8 245,98 245,0 0,0"],
  L: [22.5, "0,320 225,320 225,220 100,220,55 100,0 0,0"],
  A: [28, "0,320 128,320 128,234,12 152,234,12 152,320 280,320 280,0,140 0,0,140|173,169,32 107,169,32 107,103,33 173,103,33"],
  R: [27, "100,109 100,249 100,234,15 130,234,15 130,320 270,320 270,165,77 145,165,5 145,155,5 260,155,77 260,0,77 100,0 100,46 131,46,31 131,109,31|0,320 90,320 90,0 0,0"],
  D: [29, "110,200 110,320 290,320,160 290,0,160 110,0 110,120 150,120,40 150,200,40|0,320 100,320 100,0 0,0"],
  i: [10, "0,320 100,320 100,110 0,110", [5, 5, 5]],
  5: [25.5, "0,320 255,320,90 255,119,66 104,119,12 104,94,12 255,94 255,0 0,0 0,201 151,201,12 151,226,12 0,226"],
  0: [27, "270,320,135 270,0,135 0,0,135 0,320,135|114,206,20 114,114,21 156,114,21 156,206,21"],
};
const LETTERS = Object.fromEntries(Object.entries(DRAWN).map(([c, [w, d, ...discs]]) => [c, { w, discs, d: d.split("|").map(part => part.split(" ").map(p => p.split(",").map(n => n / 10))) }]));
// the steps of a Path out of corners: a radius is a quarter of a circle
const cut = pts => pts.flatMap((p, i) => {
  if (p.length > 3) return [["C", ...p]];
  const [x, y, r = 0] = p, go = i ? "L" : "M"; if (r < 0.05) return [[go, x, y]];
  const before = pts[(i || pts.length) - 1], [ax, ay] = before.length > 3 ? before.slice(4) : before, [bx, by] = pts[(i + 1) % pts.length], a = Math.hypot(ax - x, ay - y) || 1, b = Math.hypot(bx - x, by - y) || 1, px = x + (ax - x) * r / a, py = y + (ay - y) * r / a, qx = x + (bx - x) * r / b, qy = y + (by - y) * r / b, k = 0.4477;
  return [[go, px, py], ["C", x + (px - x) * k, y + (py - y) * k, x + (qx - x) * k, y + (qy - y) * k, qx, qy]];
}).concat([["Z"]]);
// contours in a frame of w x h
const shape = (contours, w, h, fill, o = {}) => { const d = []; let last = "";
  for (const [c, ...v] of contours.flatMap(cut)) { const step = v.map((x, i) => Math.round(Math.min(1, Math.max(0, x / (i % 2 ? h : w))) * 1e4) / 1e4), end = step.slice(-2).join(); if (c !== "L" || end !== last) d.push([c, ...step]); last = end; }
  return Path({ d, fill, width: w, height: h, ...o }); };
// a disc, and the same turned the other way, which cuts a hole
const disc = (x, y, r) => [[x - r, y - r, r], [x + r, y - r, r], [x + r, y + r, r], [x - r, y + r, r]], hole = (x, y, r) => disc(x, y, r).reverse();
const wide = signs => [...signs].reduce((sum, c) => sum + LETTERS[c].w + 1, -1);
// signs side by side with 1 thin gap, over a width
const lettering = (signs, width, fill, o = {}) => { const w = wide(signs), size = { width, height: width * 32 / w }, body = [], rounds = []; let x = 0;
  for (const c of signs) { const sign = LETTERS[c]; for (const pts of sign.d) body.push(pts.map(p => p.map((n, i) => (p.length > 3 ? (i % 2 ? n : n + x) : i ? n : n + x)))); for (const [a, b, r] of sign.discs) rounds.push(disc(a + x, b, r)); x += sign.w + 1; }
  return ZStack({ ...size, ...o }, shape(body, w, 32, fill, { ...size, accentable: true }), rounds.length ? shape(rounds, w, 32, RED, size) : null); };
// the O: a ring, 1 thin gap, and a red disc with the play triangle cut out of it. All in 32nds of its size
const record = (d, fill, ring) => { const r = 15 - ring, s = r / 10, size = { width: d, height: d };
  return ZStack({ ...size, label: "Lancer la playlist" }, shape([disc(16, 16, 16), hole(16, 16, 16 - ring)], 32, 32, fill, { ...size, accentable: true }), shape([disc(16, 16, r), [[16 + 6.4 * s, 16, 0.8 * s], [16 - 3.4 * s, 16 - 5.6 * s, 0.8 * s], [16 - 3.4 * s, 16 + 5.6 * s, 0.8 * s]]], 32, 32, RED, size)); };

// DATES, from start.js as they are
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

const t = (s, font, weight, o = {}) => Text(s, { font, weight, color: INK, lineLimit: 1, ...o }), loud = (s, font = 13, o = {}) => t(s, font, "black", { fontWidth: "expanded", ...o }), soft = (s, o = {}) => t(s, 13, "semibold", { color: GRAY, ...o });

widget = {
  layout: 2,
  initialState: {}, refreshMinutes: 720,
  // a new color at midnight
  timeline: ctx => midnights(ctx.now),
  render(ctx) {
    const f = ctx.family, W = ctx.width - 40, H = ctx.height - 40, main = DAYS[partsOf(dayOf(ctx.now, ctx.timeZone)).weekday];
    const tall = w => w * 32 / wide("ΣTELLA") + w * 32 / wide("RADi") + 2;
    const name = w => VStack({ align: "leading", spacing: 2 }, lettering("ΣTELLA", w, INK), lettering("RADi", w, main));
    const artists = font => ARTISTS.map(a => t(a, font, "bold"));
    const page = kid => VStack({ fullBleed: true, containerBackground: { linear: [GROUND, GROUND] }, tint: RED, color: INK, ...FULL, padding: 20 }, Link(PLAYLIST, kid));

    // side by side: the name at the left, the O over the whole height
    if (f === "medium" || f === "extraWide") { const big = f === "extraWide", gap = big ? 10 : 4, w = W - H - gap;
      return page(HStack({ spacing: gap, align: "top", ...FULL }, VStack({ align: "leading", spacing: 0, width: w, height: H }, name(w), Spacer({ minLength: 0 }), big ? HStack({ align: "bottom", width: w }, VStack({ align: "leading", spacing: 8 }, loud("Avec", 15, { color: main }), artists(17)), Spacer(), VStack({ align: "trailing", spacing: 8 }, loud("50 titres", 15), soft("Spotify", { font: 15 }))) : HStack({ width: w }, loud("50 titres", 13, { color: main }), Spacer(), soft("Spotify"))), record(H, main, 5))); }
    // one under the other: the O is the last line, over the whole width in the tallest one
    if (f === "extraLarge") { const w = Math.min(W, (H - 50) / (1 + tall(1) - 2));   // so that the name, the O and the 2 lines under it have 1 width and fill the height
      return page(VStack({ spacing: 0, ...FULL }, VStack({ align: "leading", spacing: 2, width: w }, name(w), record(w, main, 4)), Spacer({ minLength: 0 }), VStack({ align: "leading", spacing: 8, width: w }, HStack({ width: w }, loud("50 titres", 13, { color: main }), Spacer(), soft("Spotify")), t(ARTISTS.join(", "), 13, "semibold")))); }
    const d = H - tall(W) - 2, small = f === "small";
    return page(VStack({ align: "leading", spacing: 2, ...FULL, frameAlign: "topLeading" }, name(W), HStack({ spacing: small ? 9 : 16, height: d }, record(d, main, small ? 6 : 5),
      small ? VStack({ align: "leading", spacing: 2 }, lettering("50", 56, INK), soft("titres")) : VStack({ align: "leading", spacing: 8 }, loud("50 titres", 15), VStack({ height: 1 }), loud("Avec", 13, { color: main }), artists(15)))));
  },
  extraWide: ctx => widget.render(ctx),
};
