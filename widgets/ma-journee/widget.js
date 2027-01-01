// Ma journée, by the art direction "Tout s'emboîte": the date is the big title, cut into pieces. The word of the sky fits right under it, in the color of the day. Every disc is red.
const GROUND = "#000000", INK = "#FFF8BC", GRAY = "#B8B38C", RED = "#FF3833", GOLD = "#C9A455", LIME = "#B1DD00", LAVENDER = "#7981C0", GREEN = "#01AD61";
// each weekday has 1 of the 4 light colors, never that of the day before
const DAYS = [["DiM", GOLD], ["LUN", LIME], ["MAR", LAVENDER], ["MER", GREEN], ["JEU", GOLD], ["VEN", LIME], ["SAM", LAVENDER]];
const FULL = { maxWidth: "infinity", maxHeight: "infinity" }, LEFT = { textAlign: "leading", maxWidth: "infinity", frameAlign: "leading" }, PRIV = { privacy: true };
// The public copy shows the weather of Paris: put your own coordinates here
const SKY = "https://api.open-meteo.com/v1/forecast?latitude=48.86&longitude=2.35&hourly=temperature_2m,weather_code,precipitation_probability&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=Europe%2FParis&timeformat=unixtime&forecast_days=3";

// THE LETTERS of the person's own typeface, on a grid 32 high: the width, then the outline in tenths, then the red discs (x, y, radius).
// A corner is x,y or x,y,radius. 6 numbers are a curve. A bar starts a new piece or a hole. a, b and c are 1, 4 and 7. Whole words are linked.
const DRAWN = {
  A: [28, "0,320 128,320 128,234,12 152,234,12 152,320 280,320 280,0,140 0,0,140|173,169,32 107,169,32 107,103,33 173,103,33"],
  D: [29, "110,200 110,320 290,320,160 290,0,160 110,0 110,120 150,120,40 150,200,40|0,320 100,320 100,0 0,0"],
  E: [24.5, "0,320 245,320 245,222 100,222,9 100,204,8 215,204 215,116 100,116,9 100,98,8 245,98 245,0 0,0"],
  J: [21.5, "215,320 215,0 115,0 115,200,60 0,200 0,320,105"],
  L: [22.5, "0,320 225,320 225,220 100,220,55 100,0 0,0"],
  M: [39, "0,320 110,320 110,125,12 135,125,12 135,320 255,320 255,125,12 280,125,12 280,320 390,320 390,0,90 0,0"],
  N: [27, "0,320 118,320 118,152 118,147,121,143,125,141 125,0 0,0|135,141 139,143,142,147,142,152 142,320 270,320 270,0,135 135,0"],
  R: [27, "100,109 100,249 100,234,15 130,234,15 130,320 270,320 270,165,77 145,165,5 145,155,5 260,155,77 260,0,77 100,0 100,46 131,46,31 131,109,31|0,320 90,320 90,0 0,0"],
  S: [25.5, "0,320 255,320,90 255,119,66 104,119,12 104,94,12 255,94 255,0 0,0,90 0,201,66 151,201,12 151,226,12 0,226"],
  U: [27, "130,320 130,179 126,177,122,173,122,168 122,0 0,0 0,185 0,258,58,317,130,320|140,179 140,320 212,317,270,258,270,185 270,0 148,0 148,168 148,173,144,177,140,179"],
  V: [28, "0,45 0,156,53,254,135,316 135,179 131,177,128,173,128,168 128,0 0,0|145,179 145,316 227,254,280,156,280,45 280,0 152,0 152,168 152,173,149,177,145,179"],
  i: [10, "0,320 100,320 100,110 0,110", [5, 5, 5]],
  0: [27, "270,320,135 270,0,135 0,0,135 0,320,135|114,206,20 114,114,21 156,114,21 156,206,21"],
  2: [25.5, "0,320 255,320 255,226 104,226,12 104,201,12 255,201,66 255,0,90 0,0 0,94 151,94,12 151,119,12 0,119,66"],
  3: [26, "0,320 260,320,77 260,165,77 169,165 169,155 246,155,77 246,0,77 0,0 0,68 136,68,9 136,87,9 0,87 0,155 120,155 120,165 0,165 0,233 136,233,9 136,252,9 0,252"],
  5: [25.5, "0,320 255,320,90 255,119,66 104,119,12 104,94,12 255,94 255,0 0,0 0,201 151,201,12 151,226,12 0,226"],
  6: [27, "270,320,105 270,215 270,192,263,171,250,153 250,110 100,110,12 100,85,12 250,85 250,0 0,0,110 0,320,105|171,251,36 99,251,35 99,179,36 171,179,36"],
  8: [27, "270,320,79 270,237 270,194,237,160,196,157 231,149,258,118,258,80 258,0,79 12,0,79 12,80 12,118,39,149,74,157 33,160,0,194,0,237 0,320,79|160,266,24 110,265,24 110,216,25 160,216,25|160,105,24 110,104,24 110,55,25 160,55,25"],
  9: [27, "0,0,105 0,105 0,128,7,149,20,167 20,210 170,210,12 170,235,12 20,235 20,320 270,320,110 270,0,105|99,69,36 171,69,36 171,141,36 99,141,36"],
  a: [17.5, "75,320 175,320 175,0 75,0|65,74 65,0 0,0 0,38,28,69,65,74"],
  b: [27, "152,240 152,129 148,127,145,123,145,118 145,0 0,0 0,240,90|162,129 162,240 170,240 170,320 270,320 270,0 170,0 170,118 170,123,167,127,162,129"],
  c: [24.5, "0,100 245,100 245,0 0,0|115,110 133,121,145,141,145,164 145,320 245,320 245,110"],
  MAiL: [107, "0,320 110,320 110,100,12 135,100,12 135,320 255,320 255,100,12 280,100,12 280,320 540,320 540,226,15 570,226,15 570,320 1070,320 1070,220 945,220,55 945,0 845,0 845,270,12 820,270,12 820,110 720,110 720,270,12 695,270,12 695,0,140 415,0,140 415,270,12 390,270,12 390,0,90 0,0|599,168 511,168 511,124,44 599,124,44", [77, 5, 5]],
  SOLEiL: [143.6, "0,320 255,320,90 255,202 273,270,336,320,409,320 487,320,552,264,566,191 566,320 1436,320 1436,220 1311,220,55 1311,0 1211,0 1211,270,12 1186,270,12 1186,110 1086,110 1086,270,12 1061,270,12 1061,222 916,222,8 916,204,8 1031,204 1031,116 916,116,8 916,98,8 1061,98 1061,0 816,0 816,270,12 791,270,12 791,220 666,220,55 666,0 566,0 566,129 552,56,487,0,409,0 322,0,250,71,249,159 239,135,216,119,189,119 104,119,12 104,94,12 255,94 255,0 0,0,90 0,201,66 151,201,12 151,226,12 0,226|489,240,80 329,240,80 329,80,80 489,80,80", [40.9, 16, 7], [113.6, 5, 5]],
  CLAiR: [125.6, "306,320 681,320 681,226,15 711,226,15 711,320 1086,320 1086,234,15 1116,234,15 1116,320 1256,320 1256,165,77 1086,165 1086,155 1246,155,77 1246,0,77 986,0 986,270,12 961,270,12 961,110 861,110 861,270,12 836,270,12 836,0,140 556,0,140 556,270,12 531,270,12 531,220 406,220,55 406,0 306,0 306,200 205,200 194,212,178,220,160,220 100,220,60 100,100,60 284,100 284,59 255,23,210,0,160,0 0,0,160 0,320,160 160,320 225,320,281,281,306,225|740,168 652,168 652,124,44 740,124,43|1086,109 1086,46 1117,46,30 1117,108,30", [91.1, 5, 5]],
  NUAGES: [167.4, "0,320 119,320 119,100,12 144,100,12 144,320 270,320 270,205 280,270,336,320,403,320 471,320,527,271,537,206 537,320 662,320 662,226,15 692,226,15 692,320 817,320 817,191 831,264,896,320,974,320 1674,320,90 1674,119,65 1523,119,12 1523,94,12 1674,94 1674,0 1419,0,90 1419,201,65 1570,201,12 1570,226,12 1419,226 1419,270,12 1394,270,12 1394,222 1249,222,9 1249,204,9 1364,204 1364,116 1249,116,9 1249,98,9 1394,98 1394,0 1149,0 1149,270,12 1124,270,12 1124,160 1028,160 1028,214,54 920,214,54 920,106,54 1088,106 1088,48 1059,18,1019,0,974,0 895,0,830,56,817,131 812,58,751,0,677,0 607,0,549,51,538,119 538,0 416,0 416,220,12 391,220,12 391,0 268,0 268,115 259,50,203,0,135,0 0,0|721,168 633,168 633,124,43 721,124,44"],
  COUVERT: [202.1, "885,320,135 885,50,12 910,50,12 910,62 910,62 916,168,970,261,1050,320 1131,261,1184,168,1190,62 1190,50,12 1215,50,12 1215,320 1585,320 1585,234,15 1615,234,15 1615,320 1755,320 1755,165,77 1585,165 1585,155 1668,155 1703,155,1732,132,1742,100 1831,100,64 1831,320 1931,320 1931,100,64 2021,100 2021,0 1741,0 1741,54 1731,23,1702,0,1668,0 1485,0 1485,270,12 1460,270,12 1460,222 1315,222,9 1315,204,9 1430,204 1430,116 1315,116,9 1315,98,9 1460,98 1460,0 1063,0 1063,205,12 1038,205,12 1038,0 763,0 763,220,12 738,220,12 738,0 615,0 615,129 601,56,536,0,458,0 298,0,160 298,160 298,174,300,187,303,200 205,200 194,212,178,220,160,220 100,220,60 100,100,60 284,100 284,59 255,23,210,0,160,0 0,0,160 0,320,160 160,320 228,320,286,278,309,218 332,278,390,320,458,320 536,320,601,264,615,190 618,262,677,320,750,320|538,240,79 378,240,80 378,80,80 538,80,79|1585,109 1585,46 1616,46,30 1616,108,30", [45.8, 16, 7]],
  BRUME: [148, "0,320 192,320 227,320,256,297,266,266 266,320 366,320 366,234,15 396,234,15 396,320 536,320 536,242 536,241,536,240,536,239 557,287,605,320,660,320 795,320,135 795,50,12 820,50,12 820,320 930,320 930,100,12 955,100,12 955,320 1075,320 1075,100,12 1100,100,12 1100,320 1480,320 1480,222 1335,222,9 1335,204,9 1450,204 1450,116 1335,116,9 1335,98,9 1480,98 1480,0 1235,0 1235,270,12 1210,270,12 1210,0,90 672,0 672,220,12 647,220,12 647,0 525,0 525,62 518,27,486,0,449,0 266,0 266,219 256,188,227,165,192,165 100,165 100,155 254,155,77 254,0,77 0,0|526,204 513,181,488,165,459,165 366,165 366,155 449,155 486,155,518,128,525,93 525,185 525,191,525,198,526,204|100,273 100,212 131,212,31 131,274,31|100,109 100,46 131,46,31 131,109,31|366,109 366,46 397,46,31 397,109,31"],
  PLUiE: [113.8, "0,320 100,320 100,205,60 162,205 210,205,250,173,262,129 262,320 487,320 487,244 509,289,555,320,608,320 613,320,617,320,622,319 622,320 1138,320 1138,222 993,222,9 993,204,9 1108,204 1108,116 993,116,9 993,98,9 1138,98 1138,0 893,0 893,270,12 868,270,12 868,110 768,110 768,270,12 743,270,12 743,188 743,187,743,186,743,185 743,0 621,0 621,220,12 596,220,12 596,0 473,0 473,185 473,197,475,209,478,220 362,220,55 362,0 262,0 262,76 250,32,210,0,162,0 0,0|100,134 100,71 131,71,31 131,134,31", [81.8, 5, 5]],
  NEiGE: [124.2, "0,320 119,320 119,100,12 144,100,12 144,320 665,320 665,191 679,264,744,320,822,320 1242,320 1242,222 1097,222,9 1097,204,9 1212,204 1212,116 1097,116,9 1097,98,9 1242,98 1242,0 997,0 997,270,12 972,270,12 972,160 876,160 876,214,53 768,214,54 768,106,54 936,106 936,48 907,18,867,0,822,0 744,0,679,56,665,129 665,110 565,110 565,270,12 540,270,12 540,222 395,222,8 395,204,8 510,204 510,116 395,116,9 395,98,8 540,98 540,0 295,0 295,270,12 270,270,12 270,0,135 0,0", [61.5, 5, 5]],
  ORAGE: [146.9, "317,320 417,320 417,234,15 447,234,15 447,320 737,320 737,226,15 767,226,15 767,320 892,320 892,191 906,264,971,320,1049,320 1469,320 1469,222 1324,222,9 1324,204,9 1439,204 1439,116 1324,116,9 1324,98,9 1469,98 1469,0 1224,0 1224,270,12 1199,270,12 1199,160 1103,160 1103,214,54 995,214,54 995,106,54 1163,106 1163,48 1134,18,1094,0,1049,0 971,0,905,56,892,131 887,58,826,0,752,0 612,0,140 612,270,12 587,270,12 587,165,77 417,165 417,155 577,155,77 577,0,77 317,0 317,129 303,56,238,0,160,0 0,0,160 0,320,160 160,320 238,320,303,264,317,191|240,240,80 80,240,80 80,80,80 240,80,80|796,168 708,168 708,124,44 796,124,43|417,109 417,46 448,46,31 448,109,31", [16, 16, 7]],
};
const LETTERS = Object.fromEntries(Object.entries(DRAWN).map(([c, [w, d, ...discs]]) => [c, { w, discs, d: d ? d.split("|").map(part => part.split(" ").map(p => p.split(",").map(n => n / 10))) : [] }]));
// the steps of a Path out of corners: a radius is a quarter of a circle
const cut = pts => pts.flatMap((p, i) => {
  if (p.length > 3) return [["C", ...p]];
  const [x, y, r = 0] = p, go = i ? "L" : "M"; if (r < 0.05) return [[go, x, y]];
  const before = pts[(i || pts.length) - 1], [ax, ay] = before.length > 3 ? before.slice(4) : before, [bx, by] = pts[(i + 1) % pts.length], a = Math.hypot(ax - x, ay - y) || 1, b = Math.hypot(bx - x, by - y) || 1, px = x + (ax - x) * r / a, py = y + (ay - y) * r / a, qx = x + (bx - x) * r / b, qy = y + (by - y) * r / b, k = 0.4477;
  return [[go, px, py], ["C", x + (px - x) * k, y + (py - y) * k, x + (qx - x) * k, y + (qy - y) * k, qx, qy]];
}).concat([["Z"]]);
// contours in a frame of w x h. All pictures of a day together have 400,000 characters at most: so no step of no length, and 3 decimals where the frame is narrow
const shape = (contours, w, h, fill, o = {}) => { const n = (o.width ?? w) > 170 ? 1e4 : 1e3, d = []; let last = "";
  for (const [c, ...v] of contours.flatMap(cut)) { const step = v.map((x, i) => Math.round(Math.min(1, Math.max(0, x / (i % 2 ? h : w))) * n) / n), end = step.slice(-2).join(); if (c !== "L" || end !== last) d.push([c, ...step]); last = end; }
  return Path({ d, fill, width: w, height: h, ...o }); };
const disc = (x, y, r) => [[x - r, y - r, r], [x + r, y - r, r], [x + r, y + r, r], [x - r, y + r, r]];
// signs side by side with 1 thin gap, at their true proportions: a string, or [a whole word]
const wide = signs => [...signs].reduce((sum, c) => sum + LETTERS[c].w + 1, -1);
const lettering = (signs, tall, fill, o = {}) => { const w = wide(signs), size = { width: w * tall / 32, height: tall }, body = [], rounds = []; let x = 0;
  for (const c of signs) { const sign = LETTERS[c]; for (const pts of sign.d) body.push(pts.map(p => p.map((n, i) => (p.length > 3 ? (i % 2 ? n : n + x) : i ? n : n + x)))); for (const [a, b, r] of sign.discs) rounds.push(disc(a + x, b, r)); x += sign.w + 1; }
  return ZStack({ ...size, ...o }, shape(body, w, 32, fill, { ...size, accentable: true }), rounds.length ? shape(rounds, w, 32, RED, size) : null); };
const pieces = digits => digits.replace(/[147]/g, c => ({ 1: "a", 4: "b", 7: "c" })[c]);

// DATES, from start.js as they are
const DAY = 86400000, HOUR = 3600000, MIN = 60000;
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
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));
const hourOf = (day, hour) => { const p = partsOf(day); return new Date(p.year, p.month - 1, p.n, hour).getTime(); };
const clockOf = (ctx, ms) => formatOf(ctx.locale, { hour: "numeric", minute: "2-digit", hour12: ctx.units?.hours === 12, timeZone: ctx.timeZone }).format(new Date(ms)).replace(/^0(?=\d)/, "");
const tight = s => s.replace(/\s?([AP])\.?M\.?$/i, (_, half) => half.toLowerCase());   // 2:00p in a row

// words: t for titles, loud for hours and captions, wide and black as beside the letters, soft for the rest
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o }), loud = (s, font = 13, o = {}) => t(s, font, "black", { fontWidth: "expanded", ...o }), soft = (s, o = {}) => t(s, 13, "semibold", { color: GRAY, ...o });
const str = v => (typeof v === "string" ? v.trim() : ""), list = v => (Array.isArray(v) ? v : []), many = (n, one, more = one + "s") => n + " " + (n > 1 ? more : one);
const safe = u => (/^https:\/\/mail\.google\.com\/mail\/[^\s\\]*$/.test(u) ? String(u) : "");
const link = (x, kid) => (x?.link ? Link(x.link, kid) : kid);
// typographic apostrophes, and a short word with a hyphen (rendez-vous) stays on 1 line
const whole = s => s.replace(/(\p{L})'(?=\p{L})/gu, "$1’").replace(/(?<![\p{L}-])\p{L}{1,8}-\p{L}{1,8}(?![\p{L}-])/gu, x => (x.length < 13 ? x.replace("-", "\u2011") : x));
// about the width of a text in 13 bold, and the lines that it takes in a room: a title that does not fit gets narrower letters, never dots
const span = s => [...s].reduce((n, c) => n + (/[ ijlîïI'’.,:;!]/.test(c) ? 4.3 : /[ftr()/]/.test(c) ? 5.8 : /[mwMWœ%&]/.test(c) ? 12.8 : /[A-Z0-9]/.test(c) ? 9.3 : 8.3), 0);
const linesOf = (s, room) => { let n = 1, x = 0; for (const w of s.split(" ").map(span)) { if (w > room) return 9; if (x && x + 4.3 + w > room) { n++; x = w; } else x += (x ? 4.3 : 0) + w; } return n; };
const NARROW = { fontWidth: "condensed" }, slim = (all, room, lines) => { const long = k => all.some(x => linesOf(whole(x.title), (room - 4) / k) > lines); return !long(1) ? {} : long(0.84) ? { fontWidth: "compressed" } : NARROW; };
const OLD = 2 * DAY + HOUR;   // 2 runs missed, and 1 hour

// THE SKY. The values of an hour, or null
const skyAt = (s, ms) => { const i = s.sky ? Math.floor((ms - s.sky.from) / HOUR) : -1, x = i >= 0 ? s.sky.hours[i] : null; return x && x[0] !== null ? x : null; };
const sunOf = (s, day, zone) => s.sky?.days.find(d => dayOf(d.rise, zone) === day);
const isNight = (s, ms, zone, z = sunOf(s, dayOf(ms, zone), zone)) => !z || ms < z.rise || ms > z.set;
const isSnow = code => (code >= 71 && code <= 77) || code === 85 || code === 86;
const skyIcon = (code, night) => (code <= 1 ? (night ? "moon" : "sun") : code === 2 ? (night ? "cloud-moon" : "cloud-sun") : code === 3 ? "cloud" : code < 50 ? "cloud-fog" : code >= 95 ? "cloud-lightning" : isSnow(code) ? "cloud-snow" : "cloud-rain");
const skyName = { moon: "Nuit claire", sun: "Soleil", "cloud-moon": "Nuages", "cloud-sun": "Nuages", cloud: "Couvert", "cloud-fog": "Brume", "cloud-lightning": "Orage", "cloud-snow": "Neige", "cloud-rain": "Pluie" };
const wordOf = (code, night) => (code >= 95 ? "ORAGE" : isSnow(code) ? "NEiGE" : code >= 51 ? "PLUiE" : code >= 45 ? "BRUME" : code === 3 ? "COUVERT" : code === 2 ? "NUAGES" : night ? "CLAiR" : "SOLEiL");
// The day in 1 word, from now to 22 h, late in the evening for the next 4 hours: rain, snow or a storm as soon as one is likely, with its hour, else the sky that stays longest while it is light.
const outlook = (s, now, night) => {
  const first = Math.floor(now / HOUR) * HOUR, end = new Date(now).setHours(22, 0, 0, 0), ahead = Array.from({ length: Math.max(4, Math.round((end - first) / HOUR)) }, (_, i) => first + i * HOUR).map(ms => ({ ms, x: skyAt(s, ms) })).filter(h => h.x);
  if (!ahead.length) return null;
  const wet = ahead.find(({ x }) => x[1] >= 51 && x[2] >= 40); if (wet) return { word: wordOf(wet.x[1]), wet: true, from: wet.ms > now ? wet.ms : 0 };
  const light = ahead.filter(h => !night(h.ms)), count = {}; for (const { ms, x } of light.length ? light : ahead) { const word = wordOf(x[1] >= 51 ? 3 : x[1], night(ms)); count[word] = (count[word] ?? 0) + 1; }
  return { word: Object.keys(count).reduce((a, b) => (count[b] > count[a] ? b : a)), wet: false, from: 0 };
};
const hourTag = (ctx, x, gap = "") => (ctx.units?.hours === 12 ? ((x + 11) % 12) + 1 + (x < 12 ? "a" : "p") : x + gap + "h");
const rainOf = (ctx, view) => (view?.wet ? { PLUiE: "Pluie", NEiGE: "Neige", ORAGE: "Orage" }[view.word] + (view.from ? " vers " + hourTag(ctx, new Date(view.from).getHours(), " ") : "") : "");
// for the Lock Screen: the sky now, what comes, and the mails that wait
const glance = ctx => { const s = ctx.state, zone = ctx.timeZone, today = dayOf(ctx.now, zone), now = skyAt(s, ctx.now), info = sunOf(s, today, zone), icon = now && skyIcon(now[1], isNight(s, ctx.now, zone)); return { today, ok: s.at > 0 && today <= dayOf(s.at, zone) + 1, open: s.mails.filter(m => !s.done[m.id]), now, icon, range: info ? info.min + "° à " + info.max + "°C" : "", rain: rainOf(ctx, outlook(s, ctx.now, ms => isNight(s, ms, zone))) }; };

widget = {
  layout: 2,
  initialState: { at: 0, day: "", mails: [], done: {}, sky: null }, refreshMinutes: 60,
  leftOut: { small: ["done"] },
  // Each morning a run writes data.json. The iPhone puts it into the storage, then runs load().
  async load(ctx) {
    const d = storage.get("data", null) ?? {}, at = Date.parse(str(d.at)), s = ctx.state;
    delete s.events; delete s.summary;   // the agenda that this widget once had
    s.at = isNaN(at) ? 0 : at; s.day = str(d.day);
    s.mails = list(d.mails).map(m => ({ id: safe(m?.link) || str(m?.title), title: str(m?.title), note: str(m?.note), link: safe(m?.link) })).filter(m => m.title).slice(0, 5);
    s.done = Object.fromEntries(Object.entries(s.done).filter(([id]) => s.mails.some(m => m.id === id)));
    // With no weather the day still shows: the last forecast stays, for 3 days at most
    try {
      const r = await fetch(SKY); if (!r.ok) throw new Error("HTTP " + r.status + " for the weather");
      const j = await r.json(), h = j.hourly, y = j.daily, num = v => (typeof v === "number" ? Math.round(v) : null);
      s.sky = { from: h.time[0] * 1000, hours: h.time.map((_, i) => [num(h.temperature_2m?.[i]), num(h.weather_code?.[i]) ?? 3, num(h.precipitation_probability?.[i]) ?? 0]), days: y.time.map((_, i) => ({ rise: y.sunrise[i] * 1000, set: y.sunset[i] * 1000, max: num(y.temperature_2m_max?.[i]), min: num(y.temperature_2m_min?.[i]) })) };
    } catch (e) { console.log(String(e.message)); }
  },
  // A new picture each hour for the temperature, at midnight for the date and its color, and when the data gets old. load() makes the list anew each hour.
  timeline(ctx) {
    const s = ctx.state, first = Math.floor(ctx.now / HOUR) * HOUR, night = hourOf(dayOf(ctx.now, ctx.timeZone) + 1, 0) + 1000, old = s.at + OLD;
    const all = [...[1, 2, 3].map(i => first + i * HOUR).filter(x => x > ctx.now + 5 * MIN && Math.abs(x - night) > 10 * MIN), night].sort((a, b) => a - b);
    return (s.at && old > ctx.now ? [...all.filter(x => x < old), old] : all).map(at => ({ at, state: {} }));
  },
  actions: {
    // A tick stays on this iPhone: it changes nothing in the mailbox. A second tap takes it back.
    async done(ctx, a) { const s = ctx.state; if (s.done[a.id]) delete s.done[a.id]; else if (s.mails.some(m => m.id === a.id)) s.done[a.id] = dayOf(ctx.now, ctx.timeZone); },
  },
  render(ctx) {
    const H = ctx.height, W = ctx.width - 40, f = ctx.family, s = ctx.state, zone = ctx.timeZone, small = f === "small", medium = f === "medium", large = f === "large", wideOne = f === "extraWide";
    const today = dayOf(ctx.now, zone), ok = s.at > 0 && today <= dayOf(s.at, zone) + 1, old = s.at > 0 && ctx.now - s.at >= OLD, mails = s.mails;
    const [name, main] = DAYS[partsOf(today).weekday], date = pieces(String(partsOf(today).n).padStart(2, "0")), shortDay = name[0] + name.slice(1).toLowerCase() + " " + partsOf(today).n;
    const night = ms => isNight(s, ms, zone), now = skyAt(s, ctx.now), info = sunOf(s, today, zone), view = outlook(s, ctx.now, night);
    const base = { fullBleed: true, containerBackground: { linear: [GROUND, GROUND] }, tint: RED, color: INK, lineGap: 2, align: "leading", spacing: 0, ...FULL, frameAlign: "topLeading" }, air = () => Spacer({ minLength: 0 });
    const range = info ? info.min + "° à " + info.max + "°C" : "", rain = rainOf(ctx, view);

    // THE BIG TITLE: letters in ivory, digits in the color of the day, a red disc with the temperature. In 1 line over the whole width, or in 2 lines of the same width
    // in large the disc says the sky of this hour too
    const warm = d => { const say = now ? now[0] + "°" : "", icon = large && now ? skyIcon(now[1], night(ctx.now)) : null; return VStack({ width: d, height: d, spacing: icon ? -1 : 0, background: RED, clip: "circle" }, icon ? Icon(icon, { style: "fill", color: GROUND, font: 17, label: skyName[icon] }) : null, say ? loud(say, icon ? 15 : [34, 28, 20, 17, 15].find(x => x <= d * (say.length > 2 ? 0.36 : 0.42)) ?? 13, { color: GROUND, minScale: 0.7, maxWidth: d * 0.86 }) : null); };
    const lineTall = w => w * 32 / (wide(name) + wide(date) + 34);
    const line = w => { const tall = lineTall(w); return HStack({ spacing: tall / 32, width: w, height: tall, label: "Date du jour et température à Paris" }, lettering(name, tall, INK), lettering(date, tall, main), warm(tall)); };
    const poster = (most, room, keep) => { const a = 32 / wide(name), b = 32 / (wide(date) + 33), w = keep ? most : Math.min(most, (room - 2) / (a + b)), low = keep ? Math.max(1, Math.min(w * b, room - 2 - w * a)) : w * b; return { w, tall: w * a + 2 + low, gap: w - low / b, node: VStack({ spacing: w > 200 ? 2 : 1.6, align: "leading", width: w, label: "Date du jour et température à Paris" }, lettering(name, w * a, INK), HStack({ spacing: 0, width: w, height: low }, lettering(date, low, main), Spacer({ minLength: 0 }), warm(low))) }; };
    // THE SKY OF THE DAY in 1 word, as wide as the date
    const wordTall = w => (view ? w * 32 / LETTERS[view.word].w : 0), sky = w => (view ? lettering([view.word], wordTall(w), main, { label: "Ciel du jour" }) : null), stack = (...kids) => VStack({ spacing: 2, align: "leading" }, kids);
    // its hours: 6 times, 2 hours apart, from now on
    const start = Math.max(8, new Date(ctx.now).getHours() - new Date(ctx.now).getHours() % 2), sun = !info ? null : ctx.now > info.set || ctx.now < info.rise ? ["Lever", (ctx.now < info.rise ? info : sunOf(s, today + 1, zone))?.rise] : ["Coucher", info.set];
    const tallOf = list => (list.some(i => skyAt(s, hourOf(today, start + i * 2))?.[2] >= 30) ? 60 : 40);   // with a line for the rain, or without it
    const cell = (i, tall) => { const ms = hourOf(today, start + i * 2), x = skyAt(s, ms), icon = x && skyIcon(x[1], night(ms)); return VStack({ align: "leading", spacing: 4, width: 46, height: tall, frameAlign: "topLeading" }, loud(hourTag(ctx, (start + i * 2) % 24)), HStack({ spacing: 2, height: 20 }, x ? Icon(icon, { style: "fill", color: INK, label: skyName[icon], font: 17 }) : null, t(x ? x[0] + "°" : "–", 13, "bold", { fixedSize: true })), x && x[2] >= 30 ? soft(x[2] + "%") : null); };
    const SIX = [0, 1, 2, 3, 4, 5], cells = list => HStack({ spacing: 0, align: "top", ...LEFT }, list.map((i, k) => [k ? air() : null, cell(i, tallOf(list))])), HOURS = tallOf(SIX), WEATHER = HOURS + 22;
    const weather = (head = true) => (head ? VStack({ align: "leading", spacing: 6, ...LEFT }, HStack({ ...LEFT }, loud("Météo", 13, { color: main }), Spacer(), rain ? soft(rain, { fixedSize: true }) : sun?.[1] ? soft(sun[0] + " " + tight(clockOf(ctx, sun[1])), { fixedSize: true }) : null, Spacer(), range ? soft(range, { fixedSize: true }) : null), cells(SIX)) : cells(SIX));

    // THE TO-DOS: the mails that wait for an answer, each with a ring to tick
    const from = m => { const who = m.note.split(",")[0].trim(), one = who.length > 9 ? who.split(/\s/)[0] : who; return (one.length > 9 ? one.split(/[.@_-]/)[0] : one).slice(0, 14); };
    const ring = (m, w, tall, side = "leading") => { const on = !!s.done[m.id]; return Button({ action: "done", args: { id: m.id }, label: on ? "Fait" : "À faire" }, ZStack({ width: w, height: tall, frameAlign: side }, shape([disc(9, 9, 9), on ? [[4.1, 10.2, 0.6], [8, 14, 0.6], [14, 7.5, 0.6], [12.2, 5.9, 0.6], [7.9, 10.6], [5.7, 8.5, 0.6]] : [[4, 4, 5], [4, 14, 5], [14, 14, 5], [14, 4, 5]]], 18, 18, RED))); };
    const titleOf = (m, lines, form) => t(whole(m.title), 13, "bold", { lineLimit: lines, lineGap: 0, ...form, ...LEFT, ...PRIV }), left = mails.filter(m => !s.done[m.id]).length, mailWord = old ? "Résumé ancien" : left ? many(left, "mail") + " à traiter" : "Mails traités";
    const rows = (id, word, tall, one) => List({ id, spacing: 0 }, Header({ height: 32 }, loud(word, 13, { color: main, minScale: 0.8, ...LEFT })), mails.map(m => one(m, tall)));

    if (small) { const card = m => VStack({ align: "leading", spacing: 0, height: 95, ...LEFT }, VStack({ align: "leading", height: 38, frameAlign: "topLeading" }, lettering(["MAiL"], Math.min(38, W * 32 / LETTERS.MAiL.w), main, { label: "Mail à traiter" })), link(m, VStack({ align: "leading", spacing: 4, height: 57, ...LEFT, frameAlign: "bottomLeading" }, t(whole(m.title), m.title.length > 14 ? 13 : 15, "bold", { lineLimit: 2, lineGap: 0, ...LEFT, ...PRIV }), soft(old ? "Résumé ancien" : from(m), { ...LEFT, ...PRIV }))));
      if (mails.length) return VStack({ ...base, padding: { horizontal: 20, top: 15, bottom: 20 } }, List({ id: "small", spacing: 0 }, Header({ height: 32 }, HStack({ ...LEFT, height: 32 }, loud(shortDay, 15, { minScale: 0.8, ...LEFT }))), mails.map(card)));
      return VStack({ ...base, padding: { horizontal: 20, top: 20, bottom: 18 } }, poster(W, 100).node, air(), HStack({ spacing: 5, height: 20, ...LEFT }, old || rain || !now ? null : Icon(skyIcon(now[1], night(ctx.now)), { style: "fill", color: INK, label: skyName[skyIcon(now[1], night(ctx.now))], font: 17 }), t(old ? "Résumé ancien" : rain || range || (ok ? "Aucun mail" : "Vers 7 h"), 13, "bold", LEFT))); }

    if (medium) { const { w, node } = poster(119, 104), side = W - w - 16, one = mails.length === 1 && view, col = 32, form = slim(mails, side - col, 2);
      const tallRow = (m, tall) => HStack({ spacing: 0, height: tall, ...LEFT }, ring(m, col, tall), link(m, VStack({ align: "leading", spacing: 3, height: tall, ...LEFT, opacity: s.done[m.id] ? 0.5 : 1 }, titleOf(m, 2, form), linesOf(whole(m.title), side - col) < 2 ? soft(from(m), PRIV) : null)));
      const column = (...kids) => VStack({ align: "leading", spacing: 0, ...FULL, padding: { top: 18 } }, kids);
      return HStack({ ...base, align: "top", spacing: 16, padding: { horizontal: 20, bottom: 18 } }, VStack({ align: "leading", spacing: 0, width: w, maxHeight: "infinity", padding: { top: 18 } }, node, air(), t(old ? "Résumé ancien" : rain || range || "Sans météo", 13, "black", { color: main, minScale: 0.8, ...LEFT })),
        one ? column(sky(side), air(), tallRow(mails[0], 48)) : mails.length ? VStack({ align: "leading", spacing: 0, ...FULL, padding: { top: 12 } }, rows("all", old ? "Ancien" : "À faire", Math.floor((H - 64) / 2), tallRow))
          : view ? column(sky(side), air(), cells([0, 2, 4])) : column(loud("À faire", 13, { color: main }), VStack({ height: 8 }), t(ok && !old ? "Aucun mail" : "Vers 7 h", 15, "bold"))); }

    // THE TALL ONES: the date and the word of the sky, the hours, then the to-dos. They have 1 column for names, and 1 width of letters for all titles
    const named = Math.max(0, ...mails.map(m => span(from(m)) * 1.06)), col = Math.max(64, Math.ceil(named > 78 ? Math.min(92, named * 0.84) : named)), form = slim(mails, (wideOne ? 335 : W) - col - 42, 1);
    const row = (m, tall) => HStack({ spacing: 0, height: tall, ...LEFT }, link(m, HStack({ spacing: 6, height: tall, ...LEFT, opacity: s.done[m.id] ? 0.5 : 1 }, t(from(m), 13, "black", { width: col, frameAlign: "leading", ...(named > 78 ? NARROW : {}), ...PRIV }), titleOf(m, 1, form))), ring(m, 36, tall, "trailing"));
    const n = Math.min(4, mails.length), low = n ? 32 + n * 32 : 40, end = n ? 12 : 20;
    const todo = n ? VStack({ align: "leading", spacing: 0, height: low, ...LEFT }, rows("todo", mailWord, 32, row)) : VStack({ align: "leading", spacing: 8, height: low, ...LEFT }, loud("À faire", 13, { color: main }), t(old ? "Résumé ancien" : ok ? "Aucun mail à traiter" : "Au prochain résumé", 13, "bold"));
    if (wideOne) { const across = Math.min(335, (H - 44) / (32 / wide(name) + 32 / (wide(date) + 33) + wordTall(1))); return HStack({ ...base, align: "top", spacing: 32, padding: { horizontal: 20, top: 20, bottom: end } }, stack(poster(across, 999).node, sky(across)), VStack({ align: "leading", spacing: 0, ...FULL, frameAlign: "topLeading" }, info ? weather() : null, air(), todo)); }
    const page = (...kids) => VStack({ ...base, padding: { horizontal: 20, top: 20, bottom: end } }, kids), room = H - 20 - end - low;
    if (large) { const big = poster(W, 999), top = lineTall(W) + 2 + wordTall(W), rest = room - top, cloud = !info ? 0 : rest >= WEATHER + 18 ? 2 : rest >= HOURS + 14 ? 1 : 0;
      return page(view ? stack(line(W), sky(W)) : room - big.tall >= 12 ? big.node : line(W), air(), cloud ? [weather(cloud > 1), air()] : null, todo); }
    const two = poster(W, room - WEATHER - 30 - wordTall(W) - 2, true);
    return page(stack(two.gap < W * 0.28 ? two.node : line(W), sky(W)), air(), info ? [weather(), air()] : null, todo);
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const { ok, open, now, icon } = glance(ctx); return !ok ? Icon("hourglass", { font: 28, style: "bold", label: "Résumé en attente" }) : open.length ? VStack({ spacing: 0 }, Icon("envelope", { font: 15, style: "fill", label: "Mails à traiter" }), Text(String(open.length), { font: 20, weight: "black" })) : now ? VStack({ spacing: 0 }, Icon(icon, { font: 17, style: "fill", label: skyName[icon] }), Text(now[0] + "°", { font: 17, weight: "black" })) : Icon("check", { font: 28, style: "bold", label: "Aucun mail" }); },
    rectangular: ctx => { const { today, ok, open, now, range, rain } = glance(ctx), [name] = DAYS[partsOf(today).weekday];
      return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text(name[0] + name.slice(1).toLowerCase() + " " + partsOf(today).n + (now ? ", " + now[0] + "°" : ""), { font: 15, weight: "black", lineLimit: 1 }), Text(open.length ? whole(open[0].title) : rain || range || "Ma journée", { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.7, ...(open.length && span(open[0].title) > 170 ? NARROW : {}), ...PRIV }), Text(!ok ? "Résumé en attente" : open.length ? many(open.length, "mail") + " à traiter" : "Aucun mail", { font: 15, color: "secondary", lineLimit: 1 })); },
    inline: ctx => { const { open, now, icon, rain } = glance(ctx); return Text(open.length ? many(open.length, "mail") + " à traiter" : now ? now[0] + "° " + (rain || skyName[icon]) : "Aucun mail", { lineLimit: 1 }); },
  },
};
