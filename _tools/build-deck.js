// Builds ../SSBT_Final_Presentation.pptx. Run from _tools: node build-deck.js
const path = require('path');
const pptxgen = require('pptxgenjs');
const { applyTheme } = require('./apply_theme.js');
const content = require('./content');

const ROOT = path.resolve(__dirname, '..');
const SHOT = f => path.join(ROOT, 'screenshots', f);
const LOGO = path.join(__dirname, 'assets', 'logo-blue.png');
const OUT = process.env.DECK_OUT || path.join(ROOT, 'SSBT_Final_Presentation.pptx'); // DECK_OUT: staging path while the deck is open in PowerPoint
const ALT = {
  '01-overview.png': 'Penny Wise Overview screen with demo data: balance RM 1,311.50, 27% of budget used',
  '02-transactions.png': 'Penny Wise Transactions screen listing six demo transactions',
  '03-budget.png': 'Penny Wise Budget screen: Food & drinks, Transport and Fun limits with progress bars',
  '04a-health-check.png': 'Financial health check card: 93 out of 100, Provisional',
  '04b-ai-fallback-message.png': 'Advisor chat fallback message: the AI advisor is unavailable right now, everything else still works',
  '00-first-time-setup-crop.png': 'Penny Wise first-time setup screen: Welcome to Penny Wise, with empty fields for starting money, a savings goal, emergency and other savings',
  '05-advisor-ai-answer.png': 'Penny Wise Advisor screen: the question about cutting food spending for a laptop goal, the start of a real AI answer, and a health score of 92 out of 100',
};
const VIDEO = path.join(ROOT, 'SSBT_Demo_Video.mp4');
const POSTER = 'data:image/png;base64,' + require('fs').readFileSync(SHOT('00-demo-video-poster.png')).toString('base64');
const mmss = x => `${Math.floor(x / 60)}:${String(Math.round(x % 60)).padStart(2, '0')}`;

const THEME = {
  name: 'Penny Wise',
  headFontFace: 'Calibri',
  bodyFontFace: 'Calibri',
  colors: {
    dk1: '1B2240', lt1: 'FFFFFF', dk2: '2B3A8C', lt2: 'F4F6FB',
    accent1: '4A63E7', accent2: '1E9E6A', accent3: 'E59A1C', accent4: 'D9434A',
    accent5: '7C5CE6', accent6: '64748B', hlink: '4A63E7', folHlink: '7C5CE6',
  },
};
const HEX = THEME.colors;

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 in
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = 'Penny Wise — Final Presentation';
pres.author = 'Team ERROR';
const C = pres.SchemeColor;

// ---------- layouts ----------
pres.defineSlideMaster({
  title: 'DARK',
  background: { color: HEX.dk1 },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: 0.7, y: 0.55, w: 11.9, h: 1.0,
      fontSize: 40, bold: true, color: C.background1, valign: 'top', align: 'left', margin: 0 }, text: '' } },
  ],
  slideNumber: { x: 12.3, y: 6.95, w: 0.6, h: 0.3, fontSize: 10, color: '9AA6D6', align: 'right' },
});
pres.defineSlideMaster({
  title: 'LIGHT',
  background: { color: HEX.lt2 },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: 0.7, y: 0.45, w: 11.9, h: 0.85,
      fontSize: 36, bold: true, color: C.text1, valign: 'top', align: 'left', margin: 0 }, text: '' } },
    { text: { text: 'Penny Wise · Team ERROR', options: { x: 0.7, y: 6.95, w: 4, h: 0.3, fontSize: 10, color: '8A94A8', margin: 0 } } },
  ],
  slideNumber: { x: 12.3, y: 6.95, w: 0.6, h: 0.3, fontSize: 10, color: '8A94A8', align: 'right' },
});

// ---------- helpers ----------
const shadow = () => ({ type: 'outer', color: '1B2240', opacity: 0.10, blur: 8, offset: 2, angle: 90 });
function card(slide, x, y, w, h, opts = {}) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w, h, rectRadius: 0.12, fill: { color: opts.fill || C.background1 },
    line: { color: opts.line || 'E3E7F2', width: 0.75 }, shadow: opts.noShadow ? undefined : shadow(),
    objectName: opts.name,
  });
}
function txt(slide, text, o) {
  slide.addText(text, Object.assign({ isTextBox: true, margin: 0, color: C.text1, fontSize: 16, valign: 'top' }, o));
}
function badge(slide, x, y, d, label, fill, fontSize = 18) {
  slide.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill } });
  txt(slide, label, { x, y, w: d, h: d, align: 'center', valign: 'middle', bold: true, color: C.background1, fontSize });
}
function arrow(slide, x1, y1, x2, y2, color = '9AA3BF') {
  slide.addShape(pres.shapes.LINE, { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1) || 0.001, h: Math.abs(y2 - y1) || 0.001,
    flipH: x2 < x1, flipV: y2 < y1, line: { color, width: 1.75, endArrowType: 'triangle' } });
}
function shot(slide, file, x, y, w, h) {
  slide.addShape(pres.shapes.RECTANGLE, { x: x - 0.04, y: y - 0.04, w: w + 0.08, h: h + 0.08, fill: { color: 'FFFFFF' }, line: { color: 'D5DAE8', width: 0.75 }, shadow: shadow() });
  slide.addImage({ path: file, x, y, w, h, altText: ALT[file.split(/[\\/]/).pop()] || 'Screenshot of the Penny Wise app' });
}
function notesFor(n) {
  const s = content.find(c => c.slide === n);
  if (!s) return '';
  const total = s.parts.reduce((a, p) => a + p.secs, 0);
  const lines = [`TIME BUDGET: ${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}  (${s.title})`, ''];
  for (const p of s.parts) {
    lines.push(`${p.speaker.toUpperCase()} (${p.secs}s${p.video ? `, video ${mmss(p.video[0])}–${mmss(p.video[1])}` : ''})`);
    if (p.cue) lines.push(`[CUE] ${p.cue}`);
    lines.push(p.say);
    if (p.handoff) lines.push(`→ hand over to ${p.handoff}`);
    lines.push('');
  }
  return lines.join('\n');
}
function slideOf(master, n, section, extra) {
  const s = pres.addSlide({ masterName: master, sectionTitle: section });
  const notes = [extra, notesFor(n)].filter(Boolean).join('\n\n');
  if (notes) s.addNotes(notes);
  return s;
}

// ---------- slides ----------
pres.addSection({ title: 'Introduction' });

// 1 · Title
{
  const s = slideOf('DARK', 1, 'Introduction');
  s.addImage({ path: LOGO, x: 0.7, y: 0.6, w: 1.25, h: 1.3, altText: 'Penny Wise logo' });
  txt(s, 'Penny Wise', { x: 2.2, y: 0.62, w: 9, h: 0.95, fontSize: 54, bold: true, color: C.background1 });
  txt(s, 'Smart Student Budget Tracker — track it, plan it, improve it', { x: 2.2, y: 1.55, w: 10, h: 0.45, fontSize: 20, color: 'C9D3FF' });
  const chips = ['Team ERROR', 'Track 8 · Fintech & Personal Finance', 'WIX1002 · FOP Hackathon 2026 · Final round'];
  let cx = 0.7;
  chips.forEach((c, i) => {
    const w = [1.9, 4.2, 5.0][i];
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: 2.45, w, h: 0.5, rectRadius: 0.25, fill: { color: i === 0 ? HEX.accent1 : '2A3360' }, line: { color: i === 0 ? HEX.accent1 : '3C4778' } });
    txt(s, c, { x: cx, y: 2.45, w, h: 0.5, align: 'center', valign: 'middle', fontSize: 15, bold: i === 0, color: C.background1 });
    cx += w + 0.25;
  });
  const team = [
    ['K', 'Khairul', 'Project leader\nF3 Financial Advisor\nBackend & integration lead', HEX.accent1],
    ['N', 'Nizar', 'Frontend owner\nJavaFX GUI\nFrontend–backend integration', HEX.accent5],
    ['F', 'Fawwaz', 'F2 Budget Planner owner\nReport coordinator', HEX.accent2],
    ['A', 'Amzar', 'F1 Financial Tracker owner\nAIHelper contributor\nPresentation & video', HEX.accent3],
  ];
  team.forEach(([i, name, role, col], k) => {
    const x = 0.7 + k * 3.03, y = 3.55;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 2.8, h: 2.75, rectRadius: 0.12, fill: { color: '252D55' }, line: { color: '3C4778', width: 0.75 } });
    badge(s, x + 0.3, y + 0.3, 0.7, i, col, 22);
    txt(s, name, { x: x + 0.3, y: y + 1.15, w: 2.3, h: 0.45, fontSize: 22, bold: true, color: C.background1 });
    txt(s, role, { x: x + 0.3, y: y + 1.65, w: 2.35, h: 1.0, fontSize: 13, color: 'C9D3FF', lineSpacingMultiple: 1.1 });
  });
  txt(s, 'Universiti Malaya · Faculty of Computer Science and Information Technology', { x: 0.7, y: 6.85, w: 9, h: 0.35, fontSize: 11, color: '9AA6D6' });
}

// 2 · Problem
{
  const s = slideOf('LIGHT', 2, 'Introduction');
  s.addText("Students can't see where their money goes", { placeholder: 'title' });
  txt(s, 'Money comes in from allowance and part-time work, and goes out on food, transport and fun — every day.', { x: 0.7, y: 1.35, w: 11.5, h: 0.5, fontSize: 18, color: C.text2 });
  const qs = [
    ['1', 'Where did my money go?', 'No single record of what came in and what went out.', HEX.accent1],
    ['2', 'Am I keeping to my budget?', 'Limits live in your head, not in a plan you can check.', HEX.accent3],
    ['3', 'Am I financially healthy?', 'No simple way to see the whole picture and what to improve.', HEX.accent2],
  ];
  qs.forEach(([n, q, d, col], k) => {
    const x = 0.7 + k * 4.05, y = 2.35;
    card(s, x, y, 3.75, 3.6);
    badge(s, x + 0.35, y + 0.4, 0.75, n, col, 24);
    txt(s, q, { x: x + 0.35, y: y + 1.45, w: 3.1, h: 1.0, fontSize: 24, bold: true });
    txt(s, d, { x: x + 0.35, y: y + 2.5, w: 3.1, h: 0.9, fontSize: 15, color: C.accent6 });
  });
}

// 3 · Solution
{
  const s = slideOf('LIGHT', 3, 'Introduction');
  s.addText('One app: track it, plan it, improve it', { placeholder: 'title' });
  const f = [
    ['F1', 'Financial Tracker', 'Track it · Amzar', ['Income and expenses by category', 'Savings goals and debts', 'Monthly history and balance corrections'], HEX.accent1],
    ['F2', 'Budget Planner', 'Plan it · Fawwaz', ['Monthly limit per category', 'Spending counted from your transactions', '"On track" and over-budget alerts'], HEX.accent2],
    ['F3', 'Financial Advisor', 'Improve it · Khairul', ['Financial health score out of 100', 'Financial goals and insights', 'AI chat for money questions'], HEX.accent5],
  ];
  f.forEach(([tag, name, sub, bullets, col], k) => {
    const x = 0.7 + k * 4.05, y = 1.5;
    card(s, x, y, 3.75, 4.3);
    badge(s, x + 0.35, y + 0.35, 0.8, tag, col, 18);
    txt(s, name, { x: x + 0.35, y: y + 1.3, w: 3.2, h: 0.5, fontSize: 24, bold: true });
    txt(s, sub, { x: x + 0.35, y: y + 1.8, w: 3.2, h: 0.35, fontSize: 14, color: C.accent6, bold: true });
    s.addText(bullets.map((b, i) => ({ text: b, options: { bullet: true, breakLine: i < bullets.length - 1 } })),
      { x: x + 0.35, y: y + 2.35, w: 3.15, h: 1.8, fontSize: 16, color: C.text1, margin: 0, paraSpaceAfter: 8, valign: 'top', isTextBox: true });
  });
  card(s, 0.7, 6.05, 11.9, 0.65, { fill: 'E8ECFB', line: 'E8ECFB', noShadow: true });
  txt(s, 'One JavaFX desktop app (GUI and integration: Nizar) · Java backend does every calculation · data saved in local .txt files',
    { x: 0.95, y: 6.05, w: 11.5, h: 0.65, valign: 'middle', fontSize: 15, color: C.text2, bold: true });
}

// 4 · Classes & inheritance
pres.addSection({ title: 'How we used Java' });
{
  const s = slideOf('LIGHT', 4, 'How we used Java');
  s.addText('Java: classes and inheritance', { placeholder: 'title' });
  // layers
  txt(s, 'Three layers', { x: 0.7, y: 1.4, w: 5.5, h: 0.4, fontSize: 18, bold: true, color: C.accent6 });
  const layers = [
    ['JavaFX screens', 'BudgetTrackerApp, HomeView, BudgetView, AdvisorView', HEX.accent5],
    ['Java services', 'TransactionService, BudgetPlannerService, AdvisoryFacade', HEX.accent1],
    ['TXT files', 'transactions.txt, f2_category_budgets.txt, …', HEX.accent2],
  ];
  layers.forEach(([h, d, col], k) => {
    const y = 1.95 + k * 1.45;
    card(s, 0.7, y, 5.4, 1.05);
    s.addShape(pres.shapes.OVAL, { x: 0.95, y: y + 0.36, w: 0.32, h: 0.32, fill: { color: col }, line: { color: col } });
    txt(s, h, { x: 1.45, y: y + 0.14, w: 4.5, h: 0.4, fontSize: 18, bold: true });
    txt(s, d, { x: 1.45, y: y + 0.55, w: 4.55, h: 0.4, fontSize: 13, color: C.accent6 });
    if (k < 2) arrow(s, 3.4, y + 1.07, 3.4, y + 1.43);
  });
  txt(s, '251 Java source files · screens never calculate money themselves', { x: 0.7, y: 6.35, w: 5.6, h: 0.35, fontSize: 13, color: C.accent6, italic: true });
  // hierarchy
  txt(s, 'Inheritance + polymorphism', { x: 6.9, y: 1.4, w: 5.5, h: 0.4, fontSize: 18, bold: true, color: C.accent6 });
  card(s, 6.9, 1.95, 5.7, 4.75);
  const px = 8.15, pw = 3.2;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px, y: 2.3, w: pw, h: 0.95, rectRadius: 0.1, fill: { color: 'E8ECFB' }, line: { color: HEX.accent1, width: 1.25 } });
  txt(s, [{ text: 'Category', options: { bold: true, fontSize: 20, breakLine: true } }, { text: 'abstract · isActive()', options: { fontSize: 13, color: C.accent6, italic: true } }],
    { x: px, y: 2.3, w: pw, h: 0.95, align: 'center', valign: 'middle' });
  const kids = [['StandardCategory', 'isActive() → always true'], ['CustomCategory', 'isActive() → its own flag']];
  kids.forEach(([n, d], k) => {
    const x = 7.15 + k * 2.75;
    arrow(s, x + 1.25, 3.9, px + pw / 2, 3.27, HEX.accent1);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 3.9, w: 2.5, h: 1.0, rectRadius: 0.1, fill: { color: C.background1 }, line: { color: 'C5CCE3', width: 1 } });
    txt(s, [{ text: n, options: { bold: true, fontSize: 16, breakLine: true } }, { text: d, options: { fontSize: 12, color: C.accent6 } }],
      { x, y: 3.9, w: 2.5, h: 1.0, align: 'center', valign: 'middle' });
  });
  txt(s, 'Both kinds sit in one Category[] array; Java calls the right isActive() for each object at run time.',
    { x: 7.2, y: 5.15, w: 5.1, h: 0.7, fontSize: 14 });
  txt(s, 'Also: FinancialRecord → BudgetCategory, CategoryBudget, IncomeAllocation (Feature 2)',
    { x: 7.2, y: 5.9, w: 5.1, h: 0.6, fontSize: 12, color: C.accent6, italic: true });
}

// 5 · Exceptions
{
  const s = slideOf('LIGHT', 5, 'How we used Java');
  s.addText('Java: exceptions', { placeholder: 'title' });
  card(s, 0.7, 1.45, 5.9, 5.2);
  txt(s, 'Custom exception family (Feature 2)', { x: 1.0, y: 1.65, w: 5.4, h: 0.4, fontSize: 18, bold: true, color: C.accent6 });
  const box = (x, y, w, t, strong) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 0.6, rectRadius: 0.08, fill: { color: strong ? 'E8ECFB' : C.background1 }, line: { color: strong ? HEX.accent1 : 'C5CCE3', width: 1 } });
    txt(s, t, { x, y, w, h: 0.6, align: 'center', valign: 'middle', fontSize: 14, bold: !!strong, fontFace: 'Courier New' });
  };
  box(2.15, 2.25, 3.0, 'RuntimeException');
  arrow(s, 3.65, 3.25, 3.65, 2.87);
  box(1.9, 3.25, 3.5, 'BudgetPlannerException', true);
  [['ValidationException', 1.0], ['AllocationExceeded…', 3.75]].forEach(([t, x]) => {
    arrow(s, x + 1.3, 4.45, 3.65, 3.87, HEX.accent1);
    box(x, 4.45, 2.6, t);
  });
  txt(s, '+ 7 more: CategoryNotFound, BudgetPeriodClosed, CorruptedDataFile, …', { x: 1.0, y: 5.25, w: 5.4, h: 0.5, fontSize: 13, color: C.accent6, italic: true });
  txt(s, 'AI: AIServiceException → AILoggingException (checked)', { x: 1.0, y: 5.8, w: 5.4, h: 0.5, fontSize: 13, color: C.accent6, italic: true });
  // flow
  txt(s, 'A bad limit, step by step (you see it in the demo)', { x: 7.1, y: 1.45, w: 5.5, h: 0.4, fontSize: 18, bold: true, color: C.accent6 });
  const flow = [
    ['1', 'You type −50 as a budget limit', HEX.accent6],
    ['2', 'Fx.parseAmount throws NumberFormatException', HEX.accent3],
    ['3', 'BudgetView catches it and shows a clear message — nothing is saved', HEX.accent2],
    ['4', 'Second check: BudgetPlannerService throws ValidationException for a negative amount', HEX.accent1],
  ];
  flow.forEach(([n, t, col], k) => {
    const y = 2.0 + k * 1.18;
    card(s, 7.1, y, 5.5, 0.98);
    badge(s, 7.3, y + 0.24, 0.5, n, col, 15);
    txt(s, t, { x: 8.0, y, w: 4.45, h: 0.98, valign: 'middle', fontSize: 15 });
  });
}

// 6 · Arrays & file I/O
{
  const s = slideOf('LIGHT', 6, 'How we used Java');
  s.addText('Java: arrays and file I/O', { placeholder: 'title' });
  txt(s, 'Plain array + separate counter (no ArrayList)', { x: 0.7, y: 1.4, w: 6.2, h: 0.4, fontSize: 18, bold: true, color: C.accent6 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.7, y: 1.95, w: 6.3, h: 3.75, rectRadius: 0.1, fill: { color: '1B2240' }, line: { color: '1B2240' } });
  const code = [
    ['// TransactionStore.java', '7F8BB5'],
    ['private Transaction[] transactions =', 'E6EAF7'],
    ['        new Transaction[INITIAL_CAPACITY];', 'E6EAF7'],
    ['private int transactionCount;', 'E6EAF7'],
    ['', 'E6EAF7'],
    ['private void ensureCapacity() {', 'E6EAF7'],
    ['  if (transactionCount == transactions.length)', 'E6EAF7'],
    ['    transactions = Arrays.copyOf(', 'E6EAF7'],
    ['        transactions, transactions.length * 2);', 'E6EAF7'],
    ['}', 'E6EAF7'],
  ];
  s.addText(code.map(([t, c], i) => ({ text: t || ' ', options: { color: c, breakLine: i < code.length - 1 } })),
    { x: 1.0, y: 2.2, w: 5.9, h: 3.8, fontFace: 'Courier New', fontSize: 14, margin: 0, valign: 'top', isTextBox: true, lineSpacingMultiple: 1.15 });
  txt(s, 'Same pattern in CategoryStore, SavingsStore and ObjectStore<T> (Feature 2).', { x: 0.7, y: 5.85, w: 6.3, h: 0.4, fontSize: 13, color: C.accent6, italic: true });
  // file save flow
  txt(s, 'Safe save to .txt (TransactionFileStore)', { x: 7.6, y: 1.4, w: 5.1, h: 0.4, fontSize: 18, bold: true, color: C.accent6 });
  const steps = [
    ['Write transactions.txt.tmp', 'Files.writeString, UTF-8'],
    ['Move it over the real file', 'Files.move(…, ATOMIC_MOVE)'],
    ['transactions.txt is replaced in one step', 'Reloaded with header + field checks on restart'],
  ];
  steps.forEach(([h, d], k) => {
    const y = 1.95 + k * 1.5;
    card(s, 7.6, y, 5.0, 1.1);
    txt(s, h, { x: 7.85, y: y + 0.15, w: 4.6, h: 0.45, fontSize: 17, bold: true });
    txt(s, d, { x: 7.85, y: y + 0.6, w: 4.6, h: 0.4, fontSize: 13, color: C.accent6, fontFace: k === 1 ? 'Courier New' : undefined });
    if (k < 2) arrow(s, 10.1, y + 1.12, 10.1, y + 1.48);
  });
  txt(s, 'A crash mid-save cannot leave a half-written file.', { x: 7.6, y: 6.3, w: 5.0, h: 0.4, fontSize: 13, color: C.accent6, italic: true });
}

// 7 · AI feature
{
  const s = slideOf('LIGHT', 7, 'How we used Java');
  s.addText('The AI feature: an advisor, not an accountant', { placeholder: 'title' });
  const nodes = [
    ['Your question', 'typed in the Advisor chat', HEX.accent6],
    ['Scope check', 'RequestScopeClassifier (Java) rejects off-topic or unsafe requests — never sent', HEX.accent3],
    ['AIHelper.ask()', 'ILMU API · 10 s connect / 30 s read timeout', HEX.accent1],
    ['Logged first', 'reply written to ai_log.txt before display', HEX.accent5],
    ['Suggestion', 'shown as advice in the chat', HEX.accent2],
  ];
  const w = 2.2, gap = 0.225;
  nodes.forEach(([h, d, col], k) => {
    const x = 0.7 + k * (w + gap), y = 1.55;
    card(s, x, y, w, 2.45);
    s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: y + 0.28, w: 0.36, h: 0.36, fill: { color: col }, line: { color: col } });
    txt(s, h, { x: x + 0.25, y: y + 0.78, w: w - 0.4, h: 0.45, fontSize: 17, bold: true });
    txt(s, d, { x: x + 0.25, y: y + 1.25, w: w - 0.4, h: 1.1, fontSize: 12.5, color: C.accent6 });
    if (k < nodes.length - 1) arrow(s, x + w + 0.02, y + 1.22, x + w + gap - 0.02, y + 1.22, HEX.accent1);
  });
  // fallback + safety
  card(s, 0.7, 4.3, 6.75, 2.4);
  txt(s, 'If anything fails → AIServiceException', { x: 0.95, y: 4.45, w: 6.3, h: 0.4, fontSize: 17, bold: true, color: C.accent4 });
  s.addImage({ path: SHOT('04b-ai-fallback-message.png'), x: 0.95, y: 4.95, w: 6.25, h: 6.25 * 76 / 585, altText: ALT['04b-ai-fallback-message.png'] });
  txt(s, 'Real fallback from our app (no API key / no internet). Everything else keeps working.', { x: 0.95, y: 5.95, w: 6.3, h: 0.7, fontSize: 13, color: C.accent6 });
  card(s, 7.75, 4.3, 4.85, 2.4, { fill: 'E6F5EE', line: 'BFE5D3' });
  txt(s, 'AI advises. Java owns the numbers.', { x: 8.0, y: 4.45, w: 4.4, h: 0.45, fontSize: 18, bold: true, color: C.accent2 });
  txt(s, 'The chat only returns text. It never edits transactions, budgets or savings. The health score is calculated in Java. Any suggested action waits for the user to review and confirm.',
    { x: 8.0, y: 5.0, w: 4.4, h: 1.6, fontSize: 14 });
}

// 8 · Real-world value
pres.addSection({ title: 'Value' });
{
  const s = slideOf('LIGHT', 8, 'Value');
  s.addText('Why it matters', { placeholder: 'title' });
  const rows = [
    ['One place for student money', 'Track spending, plan a budget and check financial health in one app.', HEX.accent1],
    ['Private by default', 'Records stay in local text files on the student\'s own computer.', HEX.accent5],
    ['Works offline', 'Only the AI chat needs the internet; tracking, budgets and the health score do not.', HEX.accent2],
  ];
  rows.forEach(([h, d, col], k) => {
    const y = 1.5 + k * 1.7;
    card(s, 0.7, y, 6.9, 1.45);
    badge(s, 0.95, y + 0.4, 0.65, String(k + 1), col, 18);
    txt(s, h, { x: 1.85, y: y + 0.2, w: 5.5, h: 0.45, fontSize: 20, bold: true });
    txt(s, d, { x: 1.85, y: y + 0.68, w: 5.55, h: 0.7, fontSize: 14.5, color: C.accent6 });
  });
  card(s, 7.95, 1.5, 4.65, 2.3, { fill: '1B2240', line: '1B2240' });
  txt(s, '1,128', { x: 8.25, y: 1.65, w: 4.1, h: 1.0, fontSize: 60, bold: true, color: C.background1 });
  txt(s, 'automated tests · 0 failures\n(mvnw test, main branch, 16 Dec 2026)', { x: 8.25, y: 2.7, w: 4.2, h: 0.9, fontSize: 14, color: 'C9D3FF' });
  card(s, 7.95, 4.1, 4.65, 2.3);
  txt(s, 'UN SDGs', { x: 8.25, y: 4.3, w: 4.1, h: 0.4, fontSize: 16, bold: true, color: C.accent6 });
  txt(s, [{ text: 'SDG 4', options: { bold: true, color: C.accent1, breakLine: false } }, { text: '  Quality Education — financial literacy', options: { breakLine: true } },
           { text: 'SDG 12', options: { bold: true, color: C.accent2 } }, { text: '  Responsible Consumption — mindful spending' }],
    { x: 8.25, y: 4.8, w: 4.2, h: 1.4, fontSize: 15, paraSpaceAfter: 8 });
}

// 9 / 10 · Demo, after the slides. Two options, chosen on the day: the unused slide is hidden
// (set-demo-mode.ps1 -Mode video|live, or right-click → Hide Slide in PowerPoint).
pres.addSection({ title: 'Demo (one option is hidden)' });
{
  const s = slideOf('DARK', 9, 'Demo (one option is hidden)', 'DEMO OPTION A: RECORDED VIDEO. Hide this slide if you run the live demo (slide 10) instead.');
  s.addText('Demo', { placeholder: 'title' });
  txt(s, 'Recorded from the real app · 1:34 · made-up demo data', { x: 4.1, y: 0.66, w: 8.5, h: 0.4, fontSize: 15, color: '9AA6D6', align: 'right' });
  const vw = 10.6, vh = vw * 9 / 16, vx = (13.333 - vw) / 2, vy = 1.35;
  s.addShape(pres.shapes.RECTANGLE, { x: vx - 0.03, y: vy - 0.03, w: vw + 0.06, h: vh + 0.06, fill: { color: '2A3360' }, line: { color: '3C4778', width: 0.75 } });
  s.addMedia({ type: 'video', path: VIDEO, cover: POSTER, x: vx, y: vy, w: vw, h: vh, objectName: 'Demo video' });
}
{
  const s = slideOf('DARK', 10, 'Demo (one option is hidden)', 'DEMO OPTION B: LIVE. Hide this slide if you play the recorded video (slide 9) instead. Setup: Demo_Runbook.md part B. Nizar drives; same speakers and steps as the video.');
  s.addText('Live demo', { placeholder: 'title' });
  txt(s, 'The real app, running now · made-up demo data', { x: 4.1, y: 0.66, w: 8.5, h: 0.4, fontSize: 15, color: '9AA6D6', align: 'right' });
  // 0 · first-time setup: done before the demo, shown as a real screenshot so no time is spent on it live
  txt(s, '0 · First-time setup (done before the demo)', { x: 0.7, y: 1.4, w: 6.4, h: 0.4, fontSize: 16, bold: true, color: 'C9D3FF' });
  const iw = 6.4, ih = iw * 560 / 980;
  s.addShape(pres.shapes.RECTANGLE, { x: 0.66, y: 1.86, w: iw + 0.08, h: ih + 0.08, fill: { color: '2A3360' }, line: { color: '3C4778', width: 0.75 } });
  s.addImage({ path: SHOT('00-first-time-setup-crop.png'), x: 0.7, y: 1.9, w: iw, h: ih, altText: ALT['00-first-time-setup-crop.png'] });
  txt(s, 'The real first screen of the app. We entered the demo starting point beforehand, so the live demo starts on the Overview.',
    { x: 0.7, y: 1.95 + ih + 0.12, w: iw, h: 0.6, fontSize: 13, color: '9AA6D6' });
  const steps = [
    ['1', 'Add a spending', 'Bubble tea, RM 8.50 · balance updates', 'Amzar', HEX.accent3],
    ['2', 'Budget counts it', 'Food & drinks goes up · −50 limit rejected', 'Fawwaz', HEX.accent2],
    ['3', 'Health check + AI', 'Score from Java · AI gives advice only', 'Khairul', HEX.accent1],
    ['4', 'Saved for next time', 'Everything is in local .txt files', 'Nizar', HEX.accent5],
  ];
  steps.forEach(([n, h, d, who, col], k) => {
    const x = 7.5, y = 1.9 + k * 0.97, w = 5.1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 0.85, rectRadius: 0.1, fill: { color: '252D55' }, line: { color: '3C4778', width: 0.75 } });
    badge(s, x + 0.2, y + 0.17, 0.5, n, col, 16);
    txt(s, h, { x: x + 0.9, y: y + 0.1, w: 2.9, h: 0.38, fontSize: 17, bold: true, color: C.background1 });
    txt(s, who, { x: x + 3.8, y: y + 0.12, w: 1.1, h: 0.35, fontSize: 12, color: '9AA6D6', italic: true, align: 'right' });
    txt(s, d, { x: x + 0.9, y: y + 0.48, w: 4.05, h: 0.32, fontSize: 13, color: 'C9D3FF' });
  });
  txt(s, 'If the AI is unavailable, the app says so and everything else keeps working.', { x: 7.5, y: 5.85, w: 5.1, h: 0.6, fontSize: 13, color: '9AA6D6' });
}

// 11 · Thank you / Questions
pres.addSection({ title: 'Close' });
{
  const s = slideOf('DARK', 11, 'Close', 'Q&A (5 minutes, not part of the 5-minute presentation). Use Q_and_A_Prep.md for who answers which question.\nIF YOU PLAYED THE VIDEO AND THE JUDGES ASK TO SEE IT LIVE: Nizar Alt+Tabs to Penny Wise (Demo_Runbook.md part B) and repeats the four steps. Slides 12-17 are backup stills.');
  s.addImage({ path: LOGO, x: 6.04, y: 1.2, w: 1.25, h: 1.3, altText: 'Penny Wise logo' });
  txt(s, 'Thank you', { x: 0.7, y: 2.75, w: 11.93, h: 1.0, fontSize: 54, bold: true, color: C.background1, align: 'center' });
  txt(s, 'Questions?', { x: 0.7, y: 3.75, w: 11.93, h: 0.6, fontSize: 28, color: 'C9D3FF', align: 'center' });
  txt(s, 'Khairul · Nizar · Fawwaz · Amzar — Team ERROR', { x: 0.7, y: 5.2, w: 11.93, h: 0.45, fontSize: 18, color: 'C9D3FF', align: 'center' });
}

// 12-17 · Backup screenshots
pres.addSection({ title: 'Backup' });
{
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle: 'Backup' });
  s.addText('Backup: the app with demo data', { placeholder: 'title' });
  const w = 3.85, h = w * 1009 / 1920;
  [['01-overview.png', '1 · Overview'], ['02-transactions.png', '2 · Transactions'], ['03-budget.png', '3 · Budget: spending counted from transactions']].forEach(([f, cap], k) => {
    const x = 0.7 + k * 4.025;
    shot(s, SHOT(f), x, 1.45, w, h);
    txt(s, cap, { x, y: 1.45 + h + 0.1, w, h: 0.3, fontSize: 12, color: C.accent6 });
  });
  const hw = 2.4, hh = hw * 330 / 380;
  shot(s, SHOT('04a-health-check.png'), 0.7, 4.3, hw, hh);
  txt(s, '4 · Health check (the score depends on the data and the date)', { x: 3.4, y: 4.3, w: 4.2, h: 0.6, fontSize: 12, color: C.accent6 });
  card(s, 7.95, 4.3, 4.65, 2.1, { fill: 'E8ECFB', line: 'E8ECFB', noShadow: true });
  txt(s, 'If the demo fails', { x: 8.2, y: 4.45, w: 4.2, h: 0.4, fontSize: 16, bold: true });
  txt(s, 'Live demo fails: type 9 and press Enter to jump to the video. Video will not play: play SSBT_Demo_Video.mp4, or walk through these stills with the same lines.',
    { x: 8.2, y: 4.9, w: 4.2, h: 1.4, fontSize: 13 });
  s.addNotes('BACKUP ONLY. Show this if neither the live demo nor the video works (see Demo_Runbook.md, recovery plan). Narrate the same demo lines while pointing at each screenshot. These are real screenshots of the latest main build with made-up demo data.');
}

const big = [
  ['01-overview.png', 'Backup 1 · Overview', 'Balance, money in and out this month, budget used, savings goal.', 1920, 1009],
  ['02-transactions.png', 'Backup 2 · Transactions', 'Every record with its category; balance updates after each entry.', 1920, 1009],
  ['03-budget.png', 'Backup 3 · Budget', 'Spending is counted from the transactions through the category links.', 1920, 1009],
  ['04a-health-check.png', 'Backup 4 · Health check', 'Score out of 100 calculated in Java (Spending 85, Budget 100 with this demo data).', 380, 330],
  ['05-advisor-ai-answer.png', 'Backup 5 · A real AI answer', 'Recorded 16 Dec 2026 from the ILMU AI service (answers vary). Advice only: it never changes the records.', 1920, 1008],
];
for (const [f, t, cap, iw, ih] of big) {
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle: 'Backup' });
  s.addText(t, { placeholder: 'title' });
  const maxW = 11.9, maxH = 5.0;
  let w = maxW, h = w * ih / iw; if (h > maxH) { h = maxH; w = h * iw / ih; }
  shot(s, SHOT(f), 0.7 + (maxW - w) / 2, 1.4, w, h);
  txt(s, cap, { x: 0.7, y: 1.4 + h + 0.15, w: maxW, h: 0.4, fontSize: 15, color: C.accent6, align: 'center' });
  s.addNotes('BACKUP ONLY. Use if the demo fails: point at the screen and say the same demo line for this step.');
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log('wrote', OUT);
})();
