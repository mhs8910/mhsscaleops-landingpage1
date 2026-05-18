const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';
pres.title = 'MHS-ScaleOps | Landing Page Intro Video Script';

// ── Color Palette ──
const BG       = "06080D";
const SURFACE  = "0B0E16";
const CARD     = "111520";
const BORDER   = "1A2030";
const TEAL     = "00E5A0";
const BLUE     = "4A9EFF";
const ORANGE   = "FF6B4A";
const TEXT     = "E8EAF0";
const MUTED    = "5A6272";
const WHITE    = "FFFFFF";

const makeShadow = () => ({ type: "outer", blur: 10, offset: 3, angle: 135, color: "000000", opacity: 0.4 });

// ── Helper: slide background ──
function darkBg(slide) {
  slide.background = { color: BG };
}

// ── Helper: top accent bar ──
function topBar(slide, color = TEAL) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 10, h: 0.06,
    fill: { color },
    line: { color, width: 0 }
  });
}

// ── Helper: card box ──
function card(slide, x, y, w, h, accentColor = TEAL) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x, y, w, h,
    fill: { color: CARD },
    line: { color: BORDER, width: 1 },
    shadow: makeShadow()
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x, y, w: 0.07, h,
    fill: { color: accentColor },
    line: { color: accentColor, width: 0 }
  });
}

// ── Helper: section eyebrow label ──
function eyebrow(slide, text, x, y, color = TEAL) {
  slide.addText(text, {
    x, y, w: 9, h: 0.28,
    fontSize: 9,
    fontFace: "Calibri",
    bold: true,
    color,
    charSpacing: 4,
    margin: 0
  });
}

// ── Helper: pill badge ──
function pill(slide, text, x, y, bgColor, textColor) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w: 1.65, h: 0.28,
    fill: { color: bgColor, transparency: 80 },
    line: { color: bgColor, width: 1 },
    rectRadius: 0.14
  });
  slide.addText(text, {
    x, y, w: 1.65, h: 0.28,
    fontSize: 8.5,
    fontFace: "Calibri",
    bold: true,
    color: textColor,
    align: "center",
    valign: "middle",
    margin: 0,
    charSpacing: 0.5
  });
}

// ═══════════════════════════════════════════
// SLIDE 1 — TITLE
// ═══════════════════════════════════════════
{
  const s = pres.addSlide();
  darkBg(s);

  // Large teal glow rectangle (decorative)
  s.addShape(pres.shapes.RECTANGLE, {
    x: -1, y: -0.5, w: 12, h: 3.5,
    fill: { color: TEAL, transparency: 94 },
    line: { color: TEAL, width: 0 }
  });

  // Bottom teal accent bar
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 5.55, w: 10, h: 0.075,
    fill: { color: TEAL },
    line: { color: TEAL, width: 0 }
  });

  // Brand mark
  s.addText([
    { text: "MHS", options: { color: TEAL, bold: true } },
    { text: "-ScaleOps", options: { color: TEXT, bold: true } }
  ], {
    x: 0.6, y: 0.5, w: 9, h: 0.65,
    fontSize: 22, fontFace: "Trebuchet MS", margin: 0
  });

  // Eyebrow
  s.addText("OFFICIAL VIDEO SCRIPT DOCUMENT", {
    x: 0.6, y: 1.25, w: 9, h: 0.3,
    fontSize: 9, fontFace: "Calibri", bold: true,
    color: TEAL, charSpacing: 4, margin: 0
  });

  // Main title
  s.addText("Landing Page Intro\nVideo Script", {
    x: 0.6, y: 1.6, w: 8.5, h: 1.6,
    fontSize: 48, fontFace: "Trebuchet MS", bold: true,
    color: TEXT, lineSpacingMultiple: 1.05, margin: 0
  });

  // Subtitle
  s.addText("The single most important 90 seconds in the MHS-ScaleOps business.\nDesigned to convert cold visitors into booked audit calls.", {
    x: 0.6, y: 3.28, w: 8, h: 0.7,
    fontSize: 13, fontFace: "Calibri",
    color: MUTED, italic: true, margin: 0
  });

  // Pills
  const pills = [
    ["⏱  90–120 Seconds", TEAL], ["🎯  Conversion-Led", BLUE],
    ["📍  Above-the-Fold", ORANGE], ["🎬  Talking Head + B-Roll", TEAL],
    ["📲  Autoplay / Muted Ready", BLUE]
  ];
  pills.forEach(([t, c], i) => {
    pill(s, t, 0.6 + i * 1.76, 4.15, c, c);
  });
}

// ═══════════════════════════════════════════
// SLIDE 2 — VIDEO BRIEF
// ═══════════════════════════════════════════
{
  const s = pres.addSlide();
  darkBg(s);
  topBar(s, TEAL);

  s.addText("VIDEO BRIEF", {
    x: 0.5, y: 0.2, w: 9, h: 0.3,
    fontSize: 9, fontFace: "Calibri", bold: true,
    color: TEAL, charSpacing: 4, margin: 0
  });
  s.addText("Purpose & Context", {
    x: 0.5, y: 0.52, w: 9, h: 0.5,
    fontSize: 26, fontFace: "Trebuchet MS", bold: true,
    color: TEXT, margin: 0
  });

  const items = [
    { label: "PRIMARY GOAL", val: "Get the visitor to click 'Book Free Audit' within 2 minutes of landing", color: TEAL },
    { label: "PLACEMENT", val: "Hero section · Lead magnet landing page · Above the fold", color: BLUE },
    { label: "VIEWER STATE", val: "Cold to warm traffic — from YouTube, Instagram, or paid ad. Seen brand 1–2× max.", color: ORANGE },
    { label: "TONE", val: "Calm. Confident. Direct. No hype. Like a surgeon explaining what they're about to do.", color: TEAL },
    { label: "VISUAL STYLE", val: "Hassan on camera. Dark branded background. Captions always on. Revenue dashboards as B-roll.", color: BLUE },
    { label: "CRITICAL RULE", val: "First compelling line within 3 seconds. No intro, no logo animation — straight into value.", color: ORANGE }
  ];

  const cols = 3, rows = 2;
  const cw = 2.9, ch = 1.55, gx = 0.15, gy = 0.18;
  const startX = 0.55, startY = 1.1;

  items.forEach((item, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = startX + col * (cw + gx);
    const y = startY + row * (ch + gy);

    card(s, x, y, cw, ch, item.color);
    s.addText(item.label, {
      x: x + 0.18, y: y + 0.12, w: cw - 0.25, h: 0.22,
      fontSize: 8.5, fontFace: "Calibri", bold: true,
      color: item.color, charSpacing: 1.5, margin: 0
    });
    s.addText(item.val, {
      x: x + 0.18, y: y + 0.36, w: cw - 0.28, h: ch - 0.5,
      fontSize: 11.5, fontFace: "Calibri",
      color: TEXT, margin: 0, wrap: true
    });
  });
}

// ═══════════════════════════════════════════
// SLIDE 3 — VIDEO STATS
// ═══════════════════════════════════════════
{
  const s = pres.addSlide();
  darkBg(s);
  topBar(s, BLUE);

  s.addText("VIDEO STATS", {
    x: 0.5, y: 0.2, w: 9, h: 0.3,
    fontSize: 9, fontFace: "Calibri", bold: true,
    color: BLUE, charSpacing: 4, margin: 0
  });
  s.addText("By The Numbers", {
    x: 0.5, y: 0.52, w: 9, h: 0.5,
    fontSize: 26, fontFace: "Trebuchet MS", bold: true,
    color: TEXT, margin: 0
  });

  const stats = [
    { num: "90–120", label: "Target Duration (sec)", color: TEAL },
    { num: "~240",   label: "Words (Clean Script)",  color: BLUE },
    { num: "7",      label: "On-Screen Text Overlays", color: ORANGE },
    { num: "5",      label: "Key Narrative Beats",   color: TEAL },
    { num: "1",      label: "Single CTA (no confusion)", color: BLUE }
  ];

  const sw = 1.7, sh = 2.0, sgap = 0.12;
  const totalW = stats.length * sw + (stats.length - 1) * sgap;
  const startX = (10 - totalW) / 2;

  stats.forEach((st, i) => {
    const x = startX + i * (sw + sgap);
    const y = 1.35;

    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: sw, h: sh,
      fill: { color: CARD },
      line: { color: BORDER, width: 1 },
      shadow: makeShadow()
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: sw, h: 0.06,
      fill: { color: st.color },
      line: { color: st.color, width: 0 }
    });
    s.addText(st.num, {
      x, y: y + 0.35, w: sw, h: 0.9,
      fontSize: 34, fontFace: "Trebuchet MS", bold: true,
      color: st.color, align: "center", valign: "middle", margin: 0
    });
    s.addText(st.label, {
      x: x + 0.1, y: y + 1.2, w: sw - 0.2, h: 0.65,
      fontSize: 10, fontFace: "Calibri",
      color: MUTED, align: "center", margin: 0, wrap: true
    });
  });

  // Context note
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 3.6, w: 9, h: 1.5,
    fill: { color: SURFACE },
    line: { color: BORDER, width: 1 }
  });
  s.addText("One CTA. No competing options. No 'or you can also...' One button, one ask.\nEvery word in this script earns its place. Nothing is decorative.", {
    x: 0.7, y: 3.7, w: 8.6, h: 1.3,
    fontSize: 13.5, fontFace: "Calibri", italic: true,
    color: TEXT, align: "center", valign: "middle", margin: 0
  });
}

// ═══════════════════════════════════════════
// SCENE SLIDE HELPER
// ═══════════════════════════════════════════
function sceneSlide(timeCode, sceneNum, title, accentColor, scriptLines, directorNote) {
  const s = pres.addSlide();
  darkBg(s);
  topBar(s, accentColor);

  // Scene badge
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 0.18, w: 0.95, h: 0.32,
    fill: { color: accentColor, transparency: 80 },
    line: { color: accentColor, width: 1 }
  });
  s.addText(`SCENE ${sceneNum}`, {
    x: 0.5, y: 0.18, w: 0.95, h: 0.32,
    fontSize: 8.5, fontFace: "Calibri", bold: true,
    color: accentColor, align: "center", valign: "middle", charSpacing: 1, margin: 0
  });

  // Timecode
  s.addShape(pres.shapes.RECTANGLE, {
    x: 1.55, y: 0.18, w: 1.15, h: 0.32,
    fill: { color: CARD },
    line: { color: BORDER, width: 1 }
  });
  s.addText(timeCode, {
    x: 1.55, y: 0.18, w: 1.15, h: 0.32,
    fontSize: 9, fontFace: "Calibri", bold: true,
    color: accentColor, align: "center", valign: "middle", margin: 0
  });

  // Title
  s.addText(title, {
    x: 0.5, y: 0.57, w: 9, h: 0.48,
    fontSize: 20, fontFace: "Trebuchet MS", bold: true,
    color: TEXT, margin: 0
  });

  // Script content box
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.12, w: 5.5, h: 3.4,
    fill: { color: SURFACE },
    line: { color: accentColor, width: 2 }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.12, w: 0.07, h: 3.4,
    fill: { color: accentColor },
    line: { color: accentColor, width: 0 }
  });
  s.addText("SCRIPT", {
    x: 0.65, y: 1.18, w: 1.5, h: 0.22,
    fontSize: 8, fontFace: "Calibri", bold: true,
    color: accentColor, charSpacing: 2, margin: 0
  });
  s.addText(scriptLines, {
    x: 0.65, y: 1.44, w: 5.2, h: 2.9,
    fontSize: 12, fontFace: "Calibri",
    color: TEXT, margin: 0, wrap: true, valign: "top"
  });

  // Director note box
  s.addShape(pres.shapes.RECTANGLE, {
    x: 6.2, y: 1.12, w: 3.3, h: 3.4,
    fill: { color: "0D1829" },
    line: { color: BLUE, width: 1, dashType: "dash" }
  });
  s.addText("DIRECTOR NOTE", {
    x: 6.35, y: 1.2, w: 3.0, h: 0.22,
    fontSize: 7.5, fontFace: "Calibri", bold: true,
    color: BLUE, charSpacing: 1.5, margin: 0
  });
  s.addText(directorNote, {
    x: 6.35, y: 1.46, w: 3.0, h: 2.9,
    fontSize: 10.5, fontFace: "Calibri", italic: true,
    color: "7BBBFF", margin: 0, wrap: true, valign: "top"
  });
}

// ═══════════════════════════════════════════
// SLIDE 4–9 — SCENES
// ═══════════════════════════════════════════
sceneSlide(
  "0:00 – 0:10", "1", "The One Truth — Open with the Problem Statement", TEAL,
  '"If you are an expert — and you do not have an online training business — you are working too hard for too little.\n\nI am going to change that.\n\nMy name is Hassan. This is MHS-ScaleOps. And I want to take 90 seconds of your time."',
  "Start mid-sentence. No title card, no music swell. Hassan is already speaking on frame one. Frame: close-up, head and shoulders. Eye contact non-negotiable. Expression: serious, certain — not aggressive, not warm. Think: a trusted advisor delivering a verdict."
);

sceneSlide(
  "0:10 – 0:28", "2", "Name the Pain — You Know Which One You Are", BLUE,
  '"You are probably here because one of two things is true.\n\nYou have tried to build an online course before — and it did not work the way you hoped.\n\nOr — you know you should be doing this, you have the knowledge, but you have never had the time, the team, or the clear path.\n\nEither way — you are in the right place."',
  "Two quick B-roll inserts between the two types: first — unfinished course dashboard (failure state); second — packed calendar or coaching call (potential state). Return to Hassan after second insert. 'You are in the right place' should feel like permission. The visitor exhales — they feel seen."
);

sceneSlide(
  "0:28 – 0:58", "3", "The Model in 30 Seconds — What We Do & Why It's Different", TEAL,
  '"Here is what we do at MHS-ScaleOps.\n\nWe build your entire online training business — the course, the sales funnel, the content engine, the marketing — from scratch.\n\nAnd we do it at zero upfront cost. No retainer. No agency fee. Nothing.\n\nWe take a percentage of revenue — only when you make money.\n\nThat is not charity. That is alignment. And it is the only way we work."',
  "This is the model pitch. Delivered like a statement of fact — not a sales pitch. Pace slows at 'That is not charity. That is alignment.' B-roll during 0:46–0:58: quick montage — max 3 clips, 3–4 seconds each. Prioritise clean dashboard screenshots over stock footage."
);

sceneSlide(
  "0:58 – 1:14", "4", "Proof — Real Result, No Hype", ORANGE,
  '"We have taken experts with no online presence, no email list, and no course — and built them a complete system that generated their first revenue within thirty days.\n\nNot a viral moment. Not luck.\n\nA system. One that keeps running after we build it."',
  "Result graphic must be clean, minimal, credible. Dark background, teal numbers, simple font. No money stack imagery. No dollar signs with exclamation points. Think: Bloomberg terminal, not motivational poster. Hassan does not get excited here. He states the result the same way he states the time."
);

sceneSlide(
  "1:14 – 1:25", "5", "Qualification — Who This Is (and Isn't) For", TEAL,
  '"This is for experts who have a proven system that works. A method. A track record. Results you have already delivered for real people.\n\nIf that is you — even if you have never been online before — we can build something real together."',
  "Hassan leans slightly forward here. Energy shifts from informational to personal. This is a direct one-to-one address. The line 'even if you have never been online before' is the most important objection-crusher in the entire video — deliver it with deliberate emphasis."
);

sceneSlide(
  "1:25 – 1:42", "6", "The Ask — One Clear CTA, No Options", BLUE,
  '"Click the button below this video. Book a free audit call.\n\nTell me about your expertise — what you do, who you serve, what results you deliver.\n\nI will come back to you with an honest assessment of what your online training business could look like.\n\nNo pitch. No obligation. Just clarity.\n\nMHS-ScaleOps. We build it. You own it. We both profit."',
  "CTA is one action only — 'click the button below.' No alternative links, no social handles. Last line delivered with deliberate pauses between each phrase. End with Hassan holding direct eye contact into lens for two full seconds before fade to logo card. The two-second hold is non-negotiable."
);

// ═══════════════════════════════════════════
// SLIDE 10 — CLEAN SCRIPT
// ═══════════════════════════════════════════
{
  const s = pres.addSlide();
  darkBg(s);
  topBar(s, TEAL);

  s.addText("CLEAN SCRIPT", {
    x: 0.5, y: 0.2, w: 9, h: 0.28,
    fontSize: 9, fontFace: "Calibri", bold: true,
    color: TEAL, charSpacing: 4, margin: 0
  });
  s.addText("Full Read-Ready Version — Word for Word", {
    x: 0.5, y: 0.5, w: 9, h: 0.45,
    fontSize: 22, fontFace: "Trebuchet MS", bold: true,
    color: TEXT, margin: 0
  });

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.05, w: 9, h: 4.4,
    fill: { color: CARD },
    line: { color: TEAL, width: 2 }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.05, w: 0.08, h: 4.4,
    fill: { color: TEAL },
    line: { color: TEAL, width: 0 }
  });

  const fullScript = `"If you are an expert — and you do not have an online training business — you are working too hard for too little. I am going to change that. My name is Hassan. This is MHS-ScaleOps. And I want to take 90 seconds of your time.

You are probably here because one of two things is true: You have tried to build an online course before and it did not work the way you hoped. Or — you know you should be doing this, you have the knowledge, you have the results for clients — but you have never had the time, the team, or the clear path. Either way — you are in the right place.

Here is what we do. We build your entire online training business — course, funnel, content engine, marketing — from scratch. Zero upfront cost. No retainer. No agency fee. We take a percentage of revenue only when you make money. That is not charity. That is alignment.

We have taken experts with no online presence, no email list, no course — and built them a complete system that generated their first revenue within thirty days. Not a viral moment. Not luck. A system. One that keeps running.

Click the button below. Book a free audit call. No pitch. No obligation. Just clarity. MHS-ScaleOps. We build it. You own it. We both profit."`;

  s.addText(fullScript, {
    x: 0.72, y: 1.15, w: 8.6, h: 4.18,
    fontSize: 11, fontFace: "Calibri", italic: true,
    color: "D4EDDE", margin: 0, wrap: true, valign: "top"
  });
}

// ═══════════════════════════════════════════
// SLIDE 11 — ON-SCREEN OVERLAY GUIDE
// ═══════════════════════════════════════════
{
  const s = pres.addSlide();
  darkBg(s);
  topBar(s, ORANGE);

  s.addText("ON-SCREEN OVERLAYS", {
    x: 0.5, y: 0.2, w: 9, h: 0.28,
    fontSize: 9, fontFace: "Calibri", bold: true,
    color: ORANGE, charSpacing: 4, margin: 0
  });
  s.addText("Text Overlay Schedule — For Editor", {
    x: 0.5, y: 0.5, w: 9, h: 0.45,
    fontSize: 22, fontFace: "Trebuchet MS", bold: true,
    color: TEXT, margin: 0
  });

  const rows = [
    ["TIMECODE", "OVERLAY TEXT / INSTRUCTION", "STYLE"],
    ["0:00–0:08", "MHS-SCALEOPS · HASSAN SHAFIQ", "Name card, bottom-third, appears at 0:05"],
    ["0:12–0:18", "TRIED BEFORE AND IT DIDN'T WORK?", "Centre, large, 1-sec fade in/out"],
    ["0:18–0:26", "NEVER STARTED?", "Centre, large, replaces previous"],
    ["0:32–0:40", "COURSE + FUNNEL + CONTENT + MARKETING", "Kinetic list reveal — each word pops in"],
    ["0:40–0:50", "ZERO UPFRONT · PAY ON RESULTS ONLY", "Bold, centred, teal colour"],
    ["0:52–1:00", "WE ONLY WIN WHEN YOU WIN", "Final phrase overlay, stays until scene cut"],
    ["1:02–1:12", "FIRST REVENUE — 30 DAYS · REAL CLIENT", "Result card, bottom-right corner, minimal styling"],
    ["1:18–1:24", "PROVEN EXPERTISE REQUIRED", "Qualifier overlay, slightly smaller, muted tone"],
    ["1:28–1:42", "FREE · NO OBLIGATION · JUST CLARITY + ↓ BOOK FREE AUDIT BELOW ↓", "Pulsing CTA overlay"],
    ["1:38–END", "MHS-ScaleOps logo card · mhs-scaleops.com", "Hold 3 seconds"]
  ];

  const tableData = rows.map((row, i) => {
    const isHeader = i === 0;
    return row.map(cell => ({
      text: cell,
      options: {
        bold: isHeader,
        fontSize: isHeader ? 9 : 9.5,
        color: isHeader ? TEAL : TEXT,
        fill: { color: isHeader ? "0D1829" : (i % 2 === 0 ? CARD : SURFACE) },
        align: "left",
        valign: "middle",
        margin: [4, 6, 4, 6]
      }
    }));
  });

  s.addTable(tableData, {
    x: 0.5, y: 1.05, w: 9, h: 4.3,
    border: { pt: 0.5, color: BORDER },
    colW: [1.0, 3.8, 4.2]
  });
}

// ═══════════════════════════════════════════
// SLIDE 12 — PRODUCTION NOTES
// ═══════════════════════════════════════════
{
  const s = pres.addSlide();
  darkBg(s);
  topBar(s, TEAL);

  s.addText("PRODUCTION & SETUP NOTES", {
    x: 0.5, y: 0.2, w: 9, h: 0.28,
    fontSize: 9, fontFace: "Calibri", bold: true,
    color: TEAL, charSpacing: 4, margin: 0
  });
  s.addText("Technical & Creative Requirements", {
    x: 0.5, y: 0.5, w: 9, h: 0.45,
    fontSize: 22, fontFace: "Trebuchet MS", bold: true,
    color: TEXT, margin: 0
  });

  const notes = [
    { label: "CAMERA", val: "Hassan slightly off-centre (60/40). Lens at eye level. Dark branded background. No ring light flare.", color: TEAL },
    { label: "LIGHTING", val: "Single key light front-left. Optional hair light from behind. Rembrandt triangle on the cheek.", color: BLUE },
    { label: "WARDROBE", val: "Smart-casual. Dark structured jacket or collar shirt. No busy patterns. Authority without distance.", color: ORANGE },
    { label: "AUDIO", val: "Lapel or shotgun mic. Zero background noise. No music under voice. Clarity of voice is priority.", color: TEAL },
    { label: "CAPTIONS", val: "Always on. Teal text. Clean sans-serif. Centred. 85% of web viewers watch silent.", color: BLUE },
    { label: "LENGTH", val: "Record clean at 90–120 seconds. Do NOT exceed 2:00. Every extra second costs a conversion.", color: ORANGE },
    { label: "ENERGY", val: "Calm confidence. Not excited. Not salesy. A surgeon explaining what they are about to do.", color: TEAL },
    { label: "POSTER FRAME", val: "Hassan mid-sentence, direct eye contact. Overlay: 'WE BUILD IT AT ZERO UPFRONT COST' — teal on dark.", color: BLUE },
    { label: "AUTOPLAY", val: "Autoplay muted on page load. Captions auto-on. First 3 seconds of captions visible before scroll.", color: ORANGE }
  ];

  const cols = 3;
  const cw = 2.8, ch = 1.22, gx = 0.15, gy = 0.15;
  const startX = 0.55, startY = 1.08;

  notes.forEach((n, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = startX + col * (cw + gx);
    const y = startY + row * (ch + gy);

    card(s, x, y, cw, ch, n.color);
    s.addText(n.label, {
      x: x + 0.18, y: y + 0.1, w: cw - 0.25, h: 0.2,
      fontSize: 8, fontFace: "Calibri", bold: true,
      color: n.color, charSpacing: 1.5, margin: 0
    });
    s.addText(n.val, {
      x: x + 0.18, y: y + 0.32, w: cw - 0.26, h: ch - 0.42,
      fontSize: 10, fontFace: "Calibri",
      color: TEXT, margin: 0, wrap: true, valign: "top"
    });
  });
}

// ═══════════════════════════════════════════
// SLIDE 13 — DEPLOYMENT LOCATIONS
// ═══════════════════════════════════════════
{
  const s = pres.addSlide();
  darkBg(s);
  topBar(s, BLUE);

  s.addText("DEPLOYMENT LOCATIONS", {
    x: 0.5, y: 0.2, w: 9, h: 0.28,
    fontSize: 9, fontFace: "Calibri", bold: true,
    color: BLUE, charSpacing: 4, margin: 0
  });
  s.addText("Where to Use This Video", {
    x: 0.5, y: 0.5, w: 9, h: 0.45,
    fontSize: 22, fontFace: "Trebuchet MS", bold: true,
    color: TEXT, margin: 0
  });

  const locations = [
    { num: "01", title: "Website Hero", desc: "MHS-ScaleOps website hero section — above the fold, autoplay muted", color: TEAL },
    { num: "02", title: "Lead Magnet Page", desc: "Free Audit landing page — primary video, above CTA button", color: TEAL },
    { num: "03", title: "Instagram / Facebook Ads", desc: "Ad creative with 'Book Free Audit' CTA button overlay", color: BLUE },
    { num: "04", title: "YouTube Pre-Roll", desc: "First 5 seconds must hook before skip button appears", color: BLUE },
    { num: "05", title: "LinkedIn Organic", desc: "Pinned to profile as intro video for organic reach", color: ORANGE },
    { num: "06", title: "Cold Email Outreach", desc: "Embedded Loom-style video link in cold outreach sequences", color: ORANGE },
    { num: "07", title: "WhatsApp / DM Follow-Up", desc: "Send to warm leads who have not booked yet", color: TEAL },
    { num: "08", title: "Discovery Call Prep", desc: "Send before audit calls to pre-qualify intent and expectations", color: BLUE }
  ];

  const cw = 4.35, ch = 1.05, gx = 0.2, gy = 0.16;
  const startX = 0.55, startY = 1.08;

  locations.forEach((loc, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = startX + col * (cw + gx);
    const y = startY + row * (ch + gy);

    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: cw, h: ch,
      fill: { color: CARD },
      line: { color: BORDER, width: 1 },
      shadow: makeShadow()
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 0.07, h: ch,
      fill: { color: loc.color },
      line: { color: loc.color, width: 0 }
    });
    s.addText(loc.num, {
      x: x + 0.18, y: y + 0.1, w: 0.42, h: 0.3,
      fontSize: 9, fontFace: "Calibri", bold: true,
      color: loc.color, charSpacing: 1, margin: 0
    });
    s.addText(loc.title, {
      x: x + 0.62, y: y + 0.1, w: cw - 0.78, h: 0.3,
      fontSize: 11.5, fontFace: "Trebuchet MS", bold: true,
      color: TEXT, margin: 0
    });
    s.addText(loc.desc, {
      x: x + 0.18, y: y + 0.44, w: cw - 0.28, h: 0.52,
      fontSize: 10, fontFace: "Calibri",
      color: MUTED, margin: 0, wrap: true
    });
  });
}

// ═══════════════════════════════════════════
// SLIDE 14 — CLOSING / BRAND PROMISE
// ═══════════════════════════════════════════
{
  const s = pres.addSlide();
  darkBg(s);

  // Glow background
  s.addShape(pres.shapes.RECTANGLE, {
    x: -1, y: 1.5, w: 12, h: 3,
    fill: { color: TEAL, transparency: 95 },
    line: { color: TEAL, width: 0 }
  });

  // Top + bottom bars
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 10, h: 0.06,
    fill: { color: TEAL }, line: { color: TEAL, width: 0 }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 5.555, w: 10, h: 0.07,
    fill: { color: TEAL }, line: { color: TEAL, width: 0 }
  });

  // Brand mark
  s.addText([
    { text: "MHS", options: { color: TEAL, bold: true } },
    { text: "-ScaleOps", options: { color: TEXT, bold: true } }
  ], {
    x: 0.6, y: 0.38, w: 9, h: 0.5,
    fontSize: 18, fontFace: "Trebuchet MS", align: "center", margin: 0
  });

  // Brand promise — 3 phrases
  const phrases = ["We build it.", "You own it.", "We both profit."];
  const colors  = [TEAL, BLUE, ORANGE];
  phrases.forEach((phrase, i) => {
    s.addText(phrase, {
      x: 0.5, y: 1.18 + i * 1.12, w: 9, h: 1.0,
      fontSize: 44, fontFace: "Trebuchet MS", bold: true,
      color: colors[i], align: "center", valign: "middle", margin: 0
    });
  });

  // Sub-line
  s.addText("Book your free audit call today. No pitch. No obligation. Just clarity.", {
    x: 1, y: 4.6, w: 8, h: 0.45,
    fontSize: 13, fontFace: "Calibri", italic: true,
    color: MUTED, align: "center", margin: 0
  });

  // URL pill
  s.addShape(pres.shapes.RECTANGLE, {
    x: 3.4, y: 5.12, w: 3.2, h: 0.36,
    fill: { color: TEAL, transparency: 85 },
    line: { color: TEAL, width: 1 }
  });
  s.addText("mhs-scaleops.com", {
    x: 3.4, y: 5.12, w: 3.2, h: 0.36,
    fontSize: 11, fontFace: "Calibri", bold: true,
    color: TEAL, align: "center", valign: "middle", margin: 0, charSpacing: 0.5
  });
}

// ═══════════════════════════════════════════
// WRITE FILE
// ═══════════════════════════════════════════
pres.writeFile({ fileName: "C:\\MHS-ScaleOps\\Website\\MHS_ScaleOps_Video_Script_Presentation.pptx" })
  .then(() => console.log("✅ Presentation saved successfully."))
  .catch(err => console.error("❌ Error:", err));
