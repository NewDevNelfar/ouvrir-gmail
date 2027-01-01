// Le petit crieur: a round newsboy tells the AI news of the morning. A tap on him brings the next story: he hops, looks elsewhere and waves his paper.
// The colors are those of the person's own art direction: black, ivory, vermilion. The character is an original one.
const BLACK = "#000000", IVORY = "#FFF8BC", RED = "#FF3833", GRAY = "#B8B38C", WELL = "#2E2C20";
const FULL = { maxWidth: "infinity", maxHeight: "infinity" }, LEFT = { textAlign: "leading", maxWidth: "infinity", frameAlign: "leading" };
const DAY = 86400000, HOUR = 3600000, OLD = 2 * DAY + HOUR, STEP = 4 * HOUR;
const str = v => (typeof v === "string" ? v.trim() : ""), safe = u => (/^https:\/\/[^\s\\@]+$/.test(u) ? u : "");
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: IVORY, lineLimit: 1, ...o }), soft = (s, o = {}) => t(s, 13, "regular", { color: GRAY, ...o });
const french = s => s.replace(/'/g, "’").replace(/ ([:;!?»])/g, "\u00a0$1");
const link = (x, kid) => (x.link ? Link(x.link, kid) : kid);
const SPRING = { curve: "bouncy", duration: 0.6 };

// THE NEWSBOY on a grid of 100 x 104. Each pose moves the same parts, so iOS plays the way from one to the next.
const POSES = [
  { hop: 0, look: [3, 1], left: 24, paper: -6, lift: 0, mouth: "smile" },
  { hop: -6, look: [0, -3], left: 140, paper: 8, lift: -14, mouth: "shout" },
  { hop: 0, look: [-3, 1], left: 60, paper: 4, lift: -4, mouth: "smile" },
  { hop: -6, look: [3, -2], left: 155, paper: -10, lift: -10, mouth: "shout" },
];
const SLEEP = { hop: 0, look: null, left: 14, paper: 0, lift: 4, mouth: "rest" };
const newsboy = (size, p, sign) => { const u = size / 100, at = (x, y, w, h, node, o = {}) => ZStack({ width: w * u, height: h * u, offset: { x: x * u, y: y * u }, animation: { ...SPRING, value: p.hop + p.left + p.lift }, ...o }, node);
  const fill = (type, color) => type({ fill: color, ...FULL }), up = p.hop;
  const eye = x => (p.look ? [at(x, 43 + up, 18, 18, fill(Circle, IVORY)), at(x + 5 + p.look[0], 48 + up + p.look[1], 8, 8, fill(Circle, BLACK))] : at(x + 1, 52 + up, 16, 4, fill(Capsule, BLACK)));
  const mouth = p.mouth === "shout" ? at(37, 65 + up, 14, 14, fill(Ellipse, BLACK)) : p.mouth === "smile" ? at(35, 66 + up, 18, 8, Path({ d: [["M", 0, 0], ["Q", 0.5, 2, 1, 0], ["Z"]], fill: BLACK, ...FULL })) : at(39, 68 + up, 10, 4, fill(Capsule, BLACK));
  return ZStack({ align: "topLeading", width: size, height: size * 1.04, frameAlign: "topLeading" },
    at(34, 74, 9, 26, fill(Rectangle, RED)), at(55, 74, 9, 26, fill(Rectangle, RED)), at(28, 97, 17, 7, fill(Capsule, IVORY)), at(53, 97, 17, 7, fill(Capsule, IVORY)),
    at(8, 46 + up, 10, 30, fill(Capsule, RED), { rotation: p.left }),
    at(15, 20 + up, 68, 68, fill(Circle, RED)),
    at(20, 8 + up, 56, 25, Path({ d: [["M", 0, 1], ["C", 0, 0.3, 0.22, 0, 0.5, 0], ["C", 0.78, 0, 1, 0.3, 1, 1], ["Z"]], fill: IVORY, ...FULL })), at(46, 29 + up, 40, 7, fill(Capsule, IVORY)),
    eye(25), eye(44), mouth,
    at(64, 48 + up + p.lift, 34, 42, ZStack({ ...FULL, background: IVORY, cornerRadius: 3 * u, border: { color: BLACK, width: 2 } },
      sign && size >= 84 ? t(sign, size > 150 ? 48 : 28, "bold", { color: BLACK, accentable: true }) : VStack({ spacing: 3 * u }, [0, 1, 2].map(i => Rectangle({ fill: BLACK, width: (i ? 16 : 18) * u, height: (i ? 2.5 : 6) * u }))))  , { rotation: p.paper }),
    at(59, 70 + up + p.lift, 11, 11, fill(Circle, RED))); };

widget = {
  layout: 2,
  initialState: { at: 0, stories: [], i: 0, pose: 0 }, refreshMinutes: 60,
  // Each morning a run writes data.json. The iPhone puts it into the storage, then runs load(). A new edition starts with its first story.
  async load(ctx) {
    const d = storage.get("data", null) ?? {}, at = Date.parse(str(d.at)), s = ctx.state, was = s.at;
    s.at = isNaN(at) ? 0 : at;
    s.stories = (Array.isArray(d.stories) ? d.stories : []).map(x => ({ title: french(str(x?.title)), why: french(str(x?.why)), source: str(x?.source), link: safe(str(x?.link)) })).filter(x => x.title).slice(0, 6);
    if (s.at !== was || s.i >= s.stories.length) s.i = 0;
  },
  // He goes on by himself: the next story every 4 hours, and a word when the edition is old.
  timeline(ctx) { const s = ctx.state, n = s.stories.length, first = (Math.floor(ctx.now / STEP) + 1) * STEP, old = s.at + Math.max(OLD, DAY);
    const all = [0, 1, 2, 3, 4, 5].map(k => ({ at: first + k * STEP, state: n ? { i: (s.i + k + 1) % n, pose: (s.pose + k + 1) % 4 } : {} }));
    return s.at && old > ctx.now ? [...all.filter(e => e.at < old), { at: old, state: {} }] : all; },
  actions: { async next(ctx) { const s = ctx.state; s.pose = (s.pose + 1) % 4; if (s.stories.length) s.i = (s.i + 1) % s.stories.length; } },
  render(ctx) {
    const f = ctx.family, H = ctx.height, W = ctx.width - 40, s = ctx.state, list = s.stories, n = list.length, i = n ? s.i % n : 0, now = list[i], old = s.at > 0 && ctx.now - s.at >= OLD, hour = new Date(ctx.now).getHours();
    const pose = !n || hour >= 23 || hour < 6 ? SLEEP : POSES[s.pose % 4], sign = n ? i + 1 : "";
    const base = { fullBleed: true, containerBackground: { linear: [BLACK, BLACK] }, tint: RED, color: IVORY, lineGap: 2, align: "leading", spacing: 0, ...FULL, padding: 20, frameAlign: "topLeading" };
    const boy = size => Button({ action: "next", label: "Nouvelle suivante" }, newsboy(size, pose, sign));
    const go = o => Button({ action: "next", label: "Nouvelle suivante" }, Icon("caret-right", { font: 17, style: "bold", color: IVORY, width: 32, height: 32, background: WELL, clip: "circle", ...o }));
    const turn = { id: "story" + i, transition: "push:trailing" };
    // what he says, in an ivory bubble with its tail at his side
    const bubble = (w, h, kid, radius = 16) => ZStack({ align: "leading", width: w, height: h }, Path({ d: [["M", 0, 0.5], ["L", 1, 0], ["L", 1, 1], ["Z"]], fill: IVORY, width: 12, height: 18, offset: { x: -10 } }), VStack({ align: "leading", spacing: 4, width: w, height: h, padding: { horizontal: 12 }, background: IVORY, cornerRadius: radius, frameAlign: "leading" }, kid));
    const dark = (x, font, weight, o) => t(x, font, weight, { color: BLACK, ...LEFT, ...o });
    const edition = old ? "Édition ancienne" : many(n);

    if (!n) { const [big, note] = s.at ? ["Rien de neuf", "À demain matin"] : ["Il dort encore", "Édition à venir"], tall = H > 300, size = tall ? Math.min(W, H - 130) * 0.8 : f === "small" ? 72 : 112;
      const words = VStack({ align: "leading", spacing: 4, ...LEFT }, t(big, tall ? 28 : f === "small" ? 15 : 20, "bold", LEFT), f === "small" ? soft("Actu IA", LEFT) : soft(note, { font: 15, ...LEFT }));
      return f === "medium" ? HStack({ ...base, align: "center", spacing: 20, frameAlign: "leading" }, newsboy(size, pose), words) : VStack(base, newsboy(size, pose), Spacer({ minLength: 0 }), words); }

    if (f === "small") return VStack(base, HStack({ align: "top", spacing: 0, height: 58, ...LEFT }, boy(56), old ? soft("Ancien", { ...LEFT, padding: { leading: 8 } }) : null), Spacer({ minLength: 0 }), VStack({ height: 63, ...LEFT, frameAlign: "bottomLeading", ...turn }, t(now.title, 13, "bold", { lineLimit: 4, lineGap: 0, ...LEFT })));

    if (f === "medium") return HStack({ ...base, align: "center", spacing: 16 }, boy(112), VStack({ align: "leading", spacing: 8, ...FULL }, link(now, bubble(W - 128, 82, dark(now.title, 15, "bold", { lineLimit: 3, lineGap: 1, ...turn }), "concentric")),
      HStack({ spacing: 8, height: 32, ...LEFT }, soft(old ? "Édition ancienne" : now.source, { ...LEFT }), go())));

    // THE TALL ONES: he says why the story matters, and the list below holds all of them. The number on his paper is that of the row.
    const xl = f === "extraLarge";
    const ROW = xl ? Math.floor((H - 182) / 5) : f === "large" ? 42 : Math.floor((H - 72) / 6);
    const row = (x, k) => link(x, HStack({ spacing: 12, height: ROW, ...LEFT }, t(k + 1, 13, "bold", { width: 24, height: 24, color: k === i ? BLACK : IVORY, background: k === i ? RED : WELL, clip: "circle" }), VStack({ align: "leading", spacing: 6, ...LEFT }, t(x.title, 13, "bold", { lineLimit: 2, lineGap: 0, ...LEFT }), xl ? soft(x.source, LEFT) : null)));
    const rows = List({ id: "stories", spacing: 0 }, Header({ height: 32 }, t(edition, 15, "bold", LEFT)), list.map(row));
    const says = (w, h, font) => bubble(w, h, VStack({ align: "leading", spacing: 8, ...LEFT }, dark(now.why, font, "bold", { lineLimit: 4, lineGap: 1, ...turn })));
    const hero = (size, w, h, font) => HStack({ align: "center", spacing: 16, height: Math.max(h, size * 1.04) }, boy(size), ZStack({ align: "bottomTrailing" }, says(w - size - 16, h, font)));
    if (f === "extraWide") { const half = (W - 32) / 2; return HStack({ ...base, align: "top", spacing: 32 }, VStack({ align: "leading", spacing: 0, width: half, maxHeight: "infinity" }, bubbleOver(half, now, dark, turn), Spacer({ minLength: 0 }), HStack({ align: "bottom", ...LEFT }, boy(190), Spacer(), go())), rows); }
    return VStack({ ...base, spacing: 8, padding: { horizontal: 20, top: 20, bottom: 14 } }, hero(104, W, 92, xl ? 17 : 15), rows);
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const n = ctx.state.stories.length; return VStack({ spacing: 0 }, Icon("newspaper", { font: 20, style: "fill", label: "Actu IA" }), Text(n ? String(n) : "IA", { font: 17, weight: "bold" })); },
    rectangular: ctx => { const s = ctx.state, x = s.stories[s.i] ?? s.stories[0]; return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text("Actu IA", { font: 15, weight: "semibold", lineLimit: 1 }), Text(x ? x.title : "Rien de neuf", { font: 13, fontWidth: "condensed", lineLimit: 2, color: "secondary" })); },
    inline: ctx => { const n = ctx.state.stories.length; return Text(n ? many(n) : "Actu IA : rien de neuf", { lineLimit: 1 }); },
  },
};
function many(n) { return n + (n > 1 ? " actus IA" : " actu IA"); }
function bubbleOver(w, x, dark, turn) { return ZStack({ align: "topLeading", width: w, height: 112 }, Path({ d: [["M", 0, 0], ["L", 1, 0], ["L", 0.3, 1], ["Z"]], fill: IVORY, width: 24, height: 14, offset: { x: 60, y: 99 } }), VStack({ align: "leading", spacing: 8, width: w, height: 100, padding: { horizontal: 16 }, background: IVORY, cornerRadius: 16, frameAlign: "leading" }, dark(x.why, 20, "bold", { lineLimit: 2, ...turn }), dark(x.source, 15, "regular", { color: "#4A4630" }))); }
