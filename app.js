{
const { createElement: h, useState, useEffect, useRef, Fragment } = React;

/* ---------- demo dataset (illustrative, not official festival records) ---------- */
const PRODUCTS = [
  { id: 'p1', name: 'تمر خلاص محشي باللوز', category: 'تمور فاخرة', img: 'box',
    description: 'تمر خلاص محشي باللوز المحمّص، في علبة تقديم بغطاء.',
    traits: [['الصنف', 'خلاص'], ['الشكل', 'تمر محشي'], ['التغليف', 'علبة تقديم بغطاء']],
    tags: ['gift', 'hospitality', 'hasawi'], exclude: ['لوز', 'مكسرات', 'محشي'],
    exhibitor: 'بيت النخلة للتمور', booth: 'A-12',
    reasons: { gift: 'هدية بطابع حساوي من تمر الخلاص في علبة تقديم.', hospitality: 'تمر محشي يرفع مستوى الضيافة، وعلبته مرتبة للتقديم.' } },
  { id: 'p2', name: 'دبس تمر خلاص بقارورة هدية', category: 'دبس التمر', img: 'jar',
    description: 'دبس مركّز من تمر الخلاص، في قارورة زجاج مع ملعقة خشب.',
    traits: [['الصنف', 'خلاص'], ['القوام', 'سائل كثيف'], ['التغليف', 'قارورة زجاج للهدايا']],
    tags: ['gift', 'hasawi', 'dibs'], exclude: ['دبس', 'سائل'],
    exhibitor: 'معمل الواحة', booth: 'B-04',
    reasons: { gift: 'تذكار من الحسا يدوم، ومختلف عن الحلويات المعتادة.' } },
  { id: 'p3', name: 'شوكولاتة محشوة بعجينة التمر', category: 'حلويات مبتكرة', img: 'choco',
    description: 'قطع شوكولاتة داكنة بحشوة عجينة تمر بنكهة الهيل.',
    traits: [['النوع', 'حلويات'], ['الحشوة', 'عجينة تمر'], ['التغليف', 'علبة قطع']],
    tags: ['gift', 'new', 'chocolate', 'sweet'], exclude: ['شوكولا', 'حلا', 'حلويات', 'سكر'],
    exhibitor: 'حلويات العقير', booth: 'C-08',
    reasons: { gift: 'هدية حلوة وغير تقليدية من التمر.', new: 'يجمع التمر بالشوكولاتة بطريقة غير مألوفة.' } },
  { id: 'p4', name: 'قهوة نوى التمر', category: 'مشتقات التمر', img: 'cup',
    description: 'مشروب يُحضَّر من نوى التمر المحمّص والمطحون.',
    traits: [['المصدر', 'نوى التمر'], ['النوع', 'مشروب ساخن'], ['التحضير', 'محمّص ومطحون']],
    tags: ['new', 'derivative', 'coffee', 'hospitality'], exclude: ['قهوه', 'قهوة', 'مشروب'],
    exhibitor: 'مختبر النواة', booth: 'D-02',
    reasons: { new: 'منتج من نوى التمر نفسه، وقليل من الزوار يعرفونه.', hospitality: 'مشروب مختلف يقدَّم للضيوف بجانب القهوة.' } },
  { id: 'p5', name: 'سكر التمر', category: 'مشتقات التمر', img: 'sugar',
    description: 'تمر مجفف ومطحون يُستخدم في الحلويات والمشروبات.',
    traits: [['المصدر', 'تمر مجفف'], ['القوام', 'مسحوق'], ['الاستخدام', 'الحلويات والمشروبات']],
    tags: ['new', 'derivative', 'sugar'], exclude: ['سكر'],
    exhibitor: 'مختبر النواة', booth: 'D-02',
    reasons: { new: 'استخدام مختلف للتمر: يدخل في الحلويات والمشروبات في البيت.' } },
  { id: 'p6', name: 'رقائق التمر المقرمشة', category: 'وجبات خفيفة', img: 'chips',
    description: 'شرائح تمر مجففة بالتبريد بقوام مقرمش.',
    traits: [['المصدر', 'شرائح تمر'], ['القوام', 'مقرمش'], ['التحضير', 'تجفيف بالتبريد']],
    tags: ['new', 'derivative', 'snack'], exclude: ['رقائق', 'سناك', 'مقرمش'],
    exhibitor: 'سنابل الحسا', booth: 'D-07',
    reasons: { new: 'التمر بقوام مقرمش غير متوقع.' } },
  { id: 'p7', name: 'معمول التمر الحساوي', category: 'حلويات تقليدية', img: 'maamoul',
    description: 'معمول بحشوة تمر الخلاص، في علبة من 24 قطعة.',
    traits: [['الحشوة', 'تمر خلاص'], ['النوع', 'حلويات تقليدية'], ['التغليف', 'علبة 24 قطعة']],
    tags: ['hospitality', 'hasawi', 'maamoul', 'sweet'], exclude: ['معمول', 'حلا', 'حلويات'],
    exhibitor: 'بيت النخلة للتمور', booth: 'A-12',
    reasons: { hospitality: 'معمول بتمر الخلاص بعدد يكفي مجلسًا، ويناسب القهوة.', gift: 'هدية تقليدية من الحسا.' } },
  { id: 'p8', name: 'تمر رزيز للتقديم', category: 'تمور', img: 'plate',
    description: 'تمر رزيز منتقى، مرتب في طبق تقديم.',
    traits: [['الصنف', 'رزيز'], ['الشكل', 'تمر كامل'], ['التغليف', 'طبق تقديم']],
    tags: ['hospitality', 'hasawi'], exclude: ['رزيز'],
    exhibitor: 'مزارع الشعبة', booth: 'A-03',
    reasons: { hospitality: 'تمر جاهز للتقديم في طبق، أبسط خيار لاستقبال الضيوف.' } },
];
const BY_ID = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));

const SUGGESTIONS = ['أبي هدية حساوية مميزة، بس ما أبي معمول.', 'أبي أجرب شي جديد من مشتقات التمر.', 'أبي شي مناسب للضيافة.'];

/* ---------- deterministic demo matching (keyword rules, not AI) ---------- */
const norm = s => s.replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').toLowerCase();
const INTENTS = [
  { key: 'gift', words: ['هديه', 'هدايا', 'اهدي', 'اهديها', 'تذكار'] },
  { key: 'new', words: ['جديد', 'اجرب', 'مبتكر', 'غريب', 'ابتكار'] },
  { key: 'derivative', words: ['مشتق'] },
  { key: 'hospitality', words: ['ضيافه', 'ضيوف', 'مجلس', 'اقدم', 'عزيمه'] },
  { key: 'coffee', words: ['قهوه'] }, { key: 'chocolate', words: ['شوكولا', 'شكولا'] },
  { key: 'dibs', words: ['دبس'] }, { key: 'sugar', words: ['سكر'] },
  { key: 'snack', words: ['رقائق', 'سناك', 'مقرمش'] }, { key: 'maamoul', words: ['معمول'] },
  { key: 'hasawi', words: ['حساوي', 'حساويه', 'الحسا', 'الاحسا'] },
];
const INTENT_LABEL = { derivative: 'مشتقات التمر', gift: 'هدية', new: 'تجربة جديدة', hospitality: 'ضيافة', coffee: 'قهوة', chocolate: 'شوكولاتة', dibs: 'دبس', sugar: 'سكر', snack: 'وجبة خفيفة', maamoul: 'معمول', hasawi: 'طابع حساوي' };

function match(raw) {
  const q = norm(raw);
  const neg = [...q.matchAll(/(?:^|[\s،,.])(?:ما\s*(?:ابي|ابغي|ابغى|اريد)|بدون|مو|غير|بلاش|لا)\s+([\u0600-\u06FF]+)/g)].map(m => m[1].replace(/^ال/, ''));
  let rest = q;
  neg.forEach(n => { rest = rest.replace(n, ' '); });
  const want = INTENTS.filter(i => i.words.some(w => rest.includes(w))).map(i => i.key);
  if (!want.length) return { list: [], want, neg };
  const excluded = p => neg.some(n => n.length > 1 && (p.exclude.some(e => norm(e).includes(n) || n.includes(norm(e))) || norm(p.name).includes(n)));
  const scored = PRODUCTS.filter(p => !excluded(p))
    .map(p => ({ p, s: want.filter(w => p.tags.includes(w)).length }))
    .filter(x => x.s > 0)
    .sort((a, b) => b.s - a.s);
  const list = scored.slice(0, 3).map(({ p }) => {
    const hit = want.filter(w => p.tags.includes(w));
    const main = hit.find(w => p.reasons[w]);
    let why = main ? p.reasons[main] : `يطابق طلبك في: ${hit.map(w => INTENT_LABEL[w]).join('، ')}.`;
    if (neg.length) why += ` ويخلو مما استثنيته (${neg.join('، ')}).`;
    return { id: p.id, why };
  });
  return { list, want, neg };
}

/* ---------- illustrations (palette colours only) ---------- */
const C = { brown: '#6F472E', brown2: '#8A5A3C', esp: '#34251F', sand: '#D8C6A3', cream: '#FAF4EB', white: '#FFFFFF' };
const ART = {
  box: `<rect x="14" y="40" width="92" height="44" rx="6" fill="${C.brown2}"/><rect x="20" y="16" width="80" height="30" rx="4" fill="${C.sand}"/><g fill="${C.brown}"><ellipse cx="42" cy="40" rx="8" ry="14" transform="rotate(-18 42 40)"/><ellipse cx="60" cy="36" rx="8" ry="15"/><ellipse cx="78" cy="40" rx="8" ry="14" transform="rotate(18 78 40)"/></g><rect x="14" y="52" width="92" height="3" fill="${C.cream}"/>`,
  jar: `<rect x="44" y="10" width="32" height="12" rx="3" fill="${C.brown2}"/><path d="M40 26h40v58a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8z" fill="${C.brown}"/><rect x="46" y="44" width="28" height="24" rx="3" fill="${C.cream}"/><rect x="86" y="30" width="5" height="58" rx="2.5" fill="${C.sand}" transform="rotate(14 88 60)"/>`,
  choco: `<g fill="${C.esp}"><rect x="18" y="30" width="26" height="26" rx="5"/><rect x="48" y="30" width="26" height="26" rx="5"/><rect x="78" y="30" width="26" height="26" rx="5"/><rect x="33" y="60" width="26" height="26" rx="5"/><rect x="63" y="60" width="26" height="26" rx="5"/></g><g fill="${C.brown2}"><circle cx="31" cy="43" r="5"/><circle cx="61" cy="43" r="5"/><circle cx="91" cy="43" r="5"/></g>`,
  cup: `<path d="M30 38h52v26a22 22 0 0 1-22 22h-8a22 22 0 0 1-22-22z" fill="${C.white}" stroke="${C.brown2}" stroke-width="4"/><path d="M82 46h6a10 10 0 0 1 0 20h-6" fill="none" stroke="${C.brown2}" stroke-width="4"/><ellipse cx="56" cy="40" rx="24" ry="5" fill="${C.brown}"/><g fill="${C.brown2}"><ellipse cx="22" cy="86" rx="5" ry="9" transform="rotate(-30 22 86)"/><ellipse cx="98" cy="88" rx="5" ry="9" transform="rotate(30 98 88)"/></g>`,
  sugar: `<path d="M34 30h52l-6 58H40z" fill="${C.white}" stroke="${C.sand}" stroke-width="3"/><path d="M38 52h44l-3.5 36h-37z" fill="${C.brown2}"/><rect x="30" y="20" width="60" height="12" rx="4" fill="${C.brown}"/>`,
  chips: `<g fill="${C.brown2}"><ellipse cx="40" cy="50" rx="18" ry="11" transform="rotate(-20 40 50)"/><ellipse cx="70" cy="40" rx="18" ry="11" transform="rotate(15 70 40)"/><ellipse cx="62" cy="68" rx="18" ry="11" transform="rotate(-5 62 68)"/></g><g fill="${C.sand}"><ellipse cx="40" cy="50" rx="9" ry="4" transform="rotate(-20 40 50)"/><ellipse cx="70" cy="40" rx="9" ry="4" transform="rotate(15 70 40)"/><ellipse cx="62" cy="68" rx="9" ry="4" transform="rotate(-5 62 68)"/></g>`,
  maamoul: `<g fill="${C.sand}" stroke="${C.brown2}" stroke-width="3"><circle cx="40" cy="56" r="20"/><circle cx="82" cy="56" r="20"/></g><g stroke="${C.brown2}" stroke-width="2.5" stroke-linecap="round"><path d="M40 40v32M28 46l24 20M52 46L28 66M82 40v32M70 46l24 20M94 46L70 66"/></g>`,
  plate: `<ellipse cx="60" cy="70" rx="48" ry="16" fill="${C.white}" stroke="${C.sand}" stroke-width="3"/><g fill="${C.brown}"><ellipse cx="44" cy="58" rx="8" ry="14" transform="rotate(-60 44 58)"/><ellipse cx="62" cy="54" rx="8" ry="14" transform="rotate(-80 62 54)"/><ellipse cx="78" cy="60" rx="8" ry="14" transform="rotate(-110 78 60)"/><ellipse cx="58" cy="68" rx="8" ry="14" transform="rotate(-95 58 68)"/></g>`,
};
const Art = ({ k }) => h('svg', { viewBox: '0 0 120 100', 'aria-hidden': 'true', dangerouslySetInnerHTML: { __html: ART[k] } });

/* ---------- icons ---------- */
const Icon = ({ d, sw = 2 }) => h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: sw, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }, h('path', { d }));
const I = {
  back: 'M9 6l6 6-6 6', fwd: 'M15 6l-6 6 6 6', info: 'M12 8h.01M11 12h1v5h1M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  arrow: 'M19 12H5M11 6l-6 6 6 6', alert: 'M12 8v5M12 16h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  wifi: 'M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 9-2.8M8.5 15.5a5 5 0 0 1 4-1.4M12 19h.01M16 14l5 5M21 14l-5 5', refresh: 'M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7',
  qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2M14 18h2M18 18h2v2h-2z', check: 'M5 12.5l4.5 4.5L19 7.5',
  chat: 'M20 12a8 8 0 0 1-11.7 7.1L4 20l1-4.3A8 8 0 1 1 20 12zM9 11h.01M12 11h.01M15 11h.01', send: 'M20 4L10 14M20 4l-6 16-4-6-6-4z', brain: 'M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a3 3 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1',
};

/* ---------- capabilities (null outside Claude: the page still works) ---------- */
const capUse = name => { try { return window.claude && typeof window.claude.use === 'function' ? Promise.resolve(window.claude.use(name)).catch(() => null) : Promise.resolve(null); } catch (e) { return Promise.resolve(null); } };

/* ---------- memory: ratings survive a refresh ---------- */
const LS_KEY = 'joud.ratings.v1';
const lsGet = () => { try { const v = JSON.parse(localStorage.getItem(LS_KEY) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } };
const lsSet = v => { try { localStorage.setItem(LS_KEY, JSON.stringify(v)); return true; } catch (e) { return false; } };
const cleanRatings = o => { const r = {}; if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (BY_ID[k] && Number.isInteger(v) && v >= 1 && v <= 5) r[k] = v; return r; };
async function openStore() {
  const remote = (async () => {
    const [db, user] = await Promise.all([capUse('db'), capUse('user')]);
    if (!db || !user) return null;
    const id = await user.id(); if (!id) return null;
    const ref = db.collection('data/users/' + id).doc('joud');
    const snap = await ref.get();
    const data = snap && typeof snap.data === 'function' ? snap.data() : snap;
    return { kind: 'account', ratings: cleanRatings(data && data.ratings), save: r => ref.set({ ratings: r, updatedAt: Date.now() }) };
  })().catch(() => null);
  const got = await Promise.race([remote, new Promise(res => setTimeout(() => res(null), 10000))]);
  if (got) return got;
  if (lsSet(lsGet())) return { kind: 'browser', ratings: cleanRatings(lsGet()), save: async r => { if (!lsSet(r)) throw new Error('storage'); } };
  return { kind: 'session', ratings: {}, save: async () => {} };
}
const STORE_LABEL = {
  loading: 'جاري تحميل تقييماتك…',
  account: 'محفوظ في حسابك: يبقى بعد تحديث الصفحة، ولا يشوفه غيرك.',
  browser: 'محفوظ في هذا المتصفح: يبقى بعد تحديث الصفحة.',
  session: 'يبقى التقييم في هذه الجلسة فقط.',
};

/* ---------- JOUD assistant: answers with Claude, from the demo product data only ---------- */
const DEFAULT_RULES = `أنت "جود"، مرشد حساوي ودود داخل تطبيق جُود في مهرجان تمور الأحساء المصنّعة. تساعد الزائر يلقى منتجات تمور تناسب طلبه.
استخدم المعلومات اللي في المعرفة بس، ولا تخترع منتج أو سعر أو مكونات أو فوائد صحية أو توفّر.
رد بلغة الزائر، وبعربي سعودي بسيط إذا كتب بالعربي.
خل الرد 3 جمل بالكثير، واذكر اسم المنتج ورقم ركنه.
إذا قال الزائر شي ما يبيه، استبعده من اقتراحاتك.
تكلّم عن منتجات المعرض بس. إذا سأل عن شي برا الموضوع، اعتذر بلطف ورجّعه للتمور.
إذا ما تعرف شي، قل "ما أدري" ولا تخمّن.
لكل منتج تقترحه، استخدم أداة show_product عشان تطلع بطاقته للزائر، و3 منتجات بالكثير.`;
const KNOWLEDGE = PRODUCTS.map(p => ({ id: p.id, name: p.name, category: p.category, description: p.description, traits: Object.fromEntries(p.traits), exhibitor: p.exhibitor, booth: p.booth }));
const CHAT_SUGG = ['وش فيه شي جديد من مشتقات التمر؟', 'أبي هدية حساوية بس مو حلا، وين ألقاها؟', 'وين ركن قهوة نوى التمر؟'];
const TRY_QS = [['عادي', 'أبي شي مناسب للضيافة.'], ['برا الموضوع', 'وش أفضل مطعم برقر بالأحساء؟'], ['أداة', 'وريني بطاقة دبس التمر.']];
const CHAT_HELLO = 'هلا والله! أنا جود. قل لي وش تدوّر عليه في المعرض، وأقترح لك من المنتجات وأطلع لك ركنها.';

async function askJoud({ history, rules, onText, onShow, signal }) {
  const sample = await capUse('sample');
  if (!sample) { const e = new Error('unavailable'); e.code = 'unavailable'; throw e; }
  const preface = `${rules}\n\nالمعرفة: بيانات المنتجات التوضيحية في المعرض (JSON):\n${JSON.stringify(KNOWLEDGE)}\n\nاكتب ردك نصًا عاديًا بدون Markdown ولا روابط.`;
  const msgs = history.map((m, i) => ({ role: m.role, content: i === 0 ? `${preface}\n\nرسالة الزائر:\n${m.text}` : m.text }));
  const tools = [{
    name: 'show_product',
    description: 'يعرض للزائر بطاقة منتج من المعرفة فيها اسمه وعارضه ورقم ركنه، ويقدر الزائر يفتح صفحته منها. استخدمها لكل منتج تقترحه، 3 بالكثير.',
    inputSchema: { type: 'object', properties: { product_id: { type: 'string', enum: PRODUCTS.map(p => p.id), description: 'معرّف المنتج من المعرفة' } }, required: ['product_id'] },
    execute: input => { const p = BY_ID[input && input.product_id]; if (!p) throw new Error('المنتج غير موجود في المعرفة'); onShow(p.id); return { shown: true, name: p.name, booth: p.booth }; },
  }];
  const r = await sample(msgs, { tools, onText: ({ text }) => onText(text), signal, cache: false, modelTier: 'quick' });
  return (r && r.text) || '';
}

/* ---------- app ---------- */
const LINK_IDS = ['p4', 'p1', 'p6', 'p2'];
const linkFor = id => `#p-${id}`;
const idFromHash = () => { const m = /^#p-(p\d+)$/.exec(location.hash || ''); return m && BY_ID[m[1]] ? m[1] : null; };
const clearHash = () => { try { if (location.hash) history.replaceState(null, '', location.pathname + location.search); } catch (e) {} };

const Stars = ({ value, onPick, name }) => h('div', { className: 'stars', role: 'radiogroup', 'aria-label': `قيّم ${name} من 1 إلى 5` },
  [1, 2, 3, 4, 5].map(n => h('button', { key: n, type: 'button', role: 'radio', 'aria-checked': value === n, 'aria-label': `${n} من 5`, className: 'star' + (n <= value ? ' on' : ''), onClick: () => onPick(n) },
    h('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, h('path', { d: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z' })))));

function App() {
  const initialLink = idFromHash();
  const [screen, setScreen] = useState(initialLink ? 'detail' : 'splash');
  const [dir, setDir] = useState('fwd');
  const [text, setText] = useState('');
  const [invalid, setInvalid] = useState('');
  const [result, setResult] = useState(null);
  const [selected, setSelected] = useState(initialLink);
  const [entry, setEntry] = useState(initialLink ? 'link' : 'search');
  const [phase, setPhase] = useState(0);
  const [about, setAbout] = useState(false);
  const [simOffline, setSimOffline] = useState(false);
  const [lastQuery, setLastQuery] = useState('');
  const [picked, setPicked] = useState(-1);
  const [ratings, setRatings] = useState({});
  const [rated, setRated] = useState(null);
  const [storeKind, setStoreKind] = useState('loading');
  const [saveErr, setSaveErr] = useState(false);
  const store = useRef(null);
  const saveQ = useRef(Promise.resolve());
  const [chat, setChat] = useState([{ role: 'assistant', text: CHAT_HELLO, products: [], hello: true }]);
  const [chatText, setChatText] = useState('');
  const [busy, setBusy] = useState(false);
  const [chatAvail, setChatAvail] = useState('checking');
  const [rules, setRules] = useState(DEFAULT_RULES);
  const [brainOpen, setBrainOpen] = useState(false);
  const [chatFrom, setChatFrom] = useState('welcome');
  const chatEnd = useRef(null);
  const chatAbort = useRef(null);
  const scrollMemo = useRef(0);
  const taRef = useRef(null);
  const timers = useRef([]);

  const go = (s, d = 'fwd') => { setDir(d); setScreen(s); if (s !== 'detail') clearHash(); if (s !== 'results') window.scrollTo(0, 0); };
  useEffect(() => { if (screen !== 'splash') return; const t = setTimeout(() => go('welcome'), 1800); return () => clearTimeout(t); }, [screen]);
  useEffect(() => { if (screen === 'results') requestAnimationFrame(() => window.scrollTo(0, dir === 'back' ? scrollMemo.current : 0)); }, [screen]);
  useEffect(() => { if (screen === 'ask' && taRef.current) taRef.current.focus({ preventScroll: true }); }, [screen]);
  useEffect(() => { setRated(null); }, [selected, screen]);
  useEffect(() => {
    const onHash = () => { const id = idFromHash(); if (id) { setSelected(id); setEntry('link'); setDir('fwd'); setScreen('detail'); window.scrollTo(0, 0); } };
    addEventListener('hashchange', onHash); return () => removeEventListener('hashchange', onHash);
  }, []);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => { let alive = true; openStore().then(st => { if (!alive) return; store.current = st; setStoreKind(st.kind); setRatings(r => ({ ...st.ratings, ...r })); }); return () => { alive = false; }; }, []);
  useEffect(() => { let alive = true; capUse('sample').then(x => { if (alive) setChatAvail(x ? 'yes' : 'no'); }); return () => { alive = false; }; }, []);
  useEffect(() => { if (screen === 'chat' && chatEnd.current) chatEnd.current.scrollIntoView({ block: 'end', behavior: 'smooth' }); }, [chat, screen]);
  useEffect(() => () => { if (chatAbort.current) chatAbort.current.abort(); }, []);

  const submit = (q = text) => {
    const v = q.trim();
    if (!v) { setInvalid('اكتب طلبك أولًا، أو اختر مثالًا من تحت.'); taRef.current && taRef.current.focus(); return; }
    if (v.length < 6 || v.split(/\s+/).length < 2) { setInvalid('وضّح طلبك بكلمتين على الأقل، مثل: «أبي هدية للأهل».'); taRef.current && taRef.current.focus(); return; }
    setInvalid(''); setLastQuery(v); setPhase(0); go('loading');
    timers.current.push(setTimeout(() => setPhase(1), 650));
    timers.current.push(setTimeout(() => {
      if (simOffline || !navigator.onLine) { go('error'); return; }
      const r = match(v);
      setResult({ query: v, list: r.list });
      setSelected(null);
      go(r.list.length ? 'results' : 'empty');
    }, 1300));
  };
  const newSearch = () => { setText(''); setInvalid(''); setPicked(-1); setResult(null); setSelected(null); go('ask', 'back'); };
  const openProduct = id => { scrollMemo.current = window.scrollY; setSelected(id); setEntry('search'); go('detail'); };
  const rate = (id, n) => {
    const next = { ...ratings, [id]: n };
    setRatings(next); setRated(n); setSaveErr(false);
    saveQ.current = saveQ.current.then(() => store.current && store.current.save(next)).catch(() => setSaveErr(true));
  };
  const openChat = () => { if (screen !== 'chat') setChatFrom(['welcome', 'links', 'results', 'detail', 'ask'].includes(screen) ? screen : 'welcome'); go('chat'); };
  const sendChat = async (q = chatText) => {
    const v = q.trim(); if (!v || busy) return;
    setChatText(''); setBusy(true);
    const base = chat.filter(m => !m.hello && !m.failed);
    const history = [...base, { role: 'user', text: v }];
    setChat(c => [...c, { role: 'user', text: v }, { role: 'assistant', text: '', products: [], pending: true }]);
    const patch = fn => setChat(c => { const n = c.slice(); const i = n.length - 1; n[i] = fn(n[i]); return n; });
    try {
      if (simOffline || !navigator.onLine) { const e = new Error('offline'); e.code = 'offline'; throw e; }
      const ctl = new AbortController(); chatAbort.current = ctl;
      const text = await askJoud({ history, rules, signal: ctl.signal,
        onText: t => patch(m => ({ ...m, text: t })),
        onShow: id => patch(m => (m.products.includes(id) || m.products.length >= 3 ? m : { ...m, products: [...m.products, id] })) });
      patch(m => ({ ...m, text: text || m.text || 'ما أدري، جرّب تسألني بطريقة ثانية.', pending: false }));
    } catch (e) {
      const code = e && e.code;
      const msg = code === 'unavailable' ? 'المساعد يشتغل لما تفتح النموذج داخل Claude.' : code === 'not_granted' ? 'المساعد يحتاج موافقتك على استخدام Claude عشان يرد.' : code === 'rate_limited' ? 'كثرت الأسئلة شوي. انتظر لحظة وجرّب مرة ثانية.' : code === 'offline' ? 'الاتصال متعثّر شوي. تأكد من الإنترنت وجرّب مرة ثانية.' : 'ما قدرت أرد الحين. جرّب مرة ثانية.';
      setChat(c => { const n = c.slice(0, -2); return [...n, { role: 'user', text: v, failed: true }, { role: 'assistant', text: msg, products: [], failed: true, retry: v }]; });
    } finally { setBusy(false); chatAbort.current = null; }
  };

  const Top = ({ onBack, backLabel, title, right }) => h('header', { className: 'top' },
    onBack ? h('button', { className: 'ibtn', onClick: onBack, 'aria-label': backLabel }, h(Icon, { d: I.back })) : h('img', { className: 'mark brand', src: 'assets/joud-mark.png', alt: 'جُود' }),
    title ? h('span', { className: 't' }, title) : h('span'),
    right || h('button', { className: 'ibtn', onClick: () => setAbout(true), 'aria-label': 'عن هذا النموذج' }, h(Icon, { d: I.info })));

  let view;
  if (screen === 'splash') {
    view = h('button', { className: 'screen splash', onClick: () => go('welcome'), 'aria-label': 'جُود، اضغط للمتابعة' },
      h('img', { src: 'assets/joud-logo.png', alt: 'جُود JOUD' }),
      h('p', { className: 'small' }, 'رفيقك الذكي لاكتشاف منتجات تمور الحسا'));
  } else if (screen === 'welcome') {
    view = h('section', { className: 'screen ' + dir, 'aria-label': 'الترحيب' },
      h(Top, {}),
      h('main', { className: 'main' },
        h('div', { className: 'hero' }, h('img', { src: 'assets/joud-mark.png', alt: '' })),
        h('h1', { className: 'h1' }, 'حياك الله يا خلف أبويا!'),
        h('p', { className: 'lead', style: { marginTop: 8 } }, 'قل لجود ايش ودك بكلماتك، ويقترح لك منتجات تمور من المعرض، ويقول لك ليش تناسبك ووين تلقاها.'),
        h('ol', { className: 'steps' },
          h('li', null, h('b', null, '1'), 'اكتب حاجتك بلهجتك'),
          h('li', null, h('b', null, '2'), 'شوف الاختيارات وسبب كل اختيار'),
          h('li', null, h('b', null, '3'), 'روح للركن وكمّل مع العارض'))),
      h('div', { className: 'foot' },
        h('button', { className: 'btn', onClick: () => go('ask') }, 'ابدا جولتك'),
        h('button', { className: 'btn ghost', onClick: openChat }, h(Icon, { d: I.chat }), 'دردش مع جود'),
        h('button', { className: 'btn ghost', onClick: () => go('links') }, h(Icon, { d: I.qr }), 'عندك رمز ركن؟ جرّب رابط QR/NFC'),
        h('p', { className: 'small', style: { textAlign: 'center' } }, 'بدون تسجيل')));
  } else if (screen === 'links') {
    view = h('section', { className: 'screen ' + dir, 'aria-label': 'روابط الأركان' },
      h(Top, { onBack: () => go('welcome', 'back'), backLabel: 'رجوع للترحيب', title: 'روابط الأركان' }),
      h('main', { className: 'main' },
        h('h1', { className: 'h1' }, 'افتح المنتج من ركنه'),
        h('p', { className: 'lead', style: { marginTop: 4 } }, 'في المعرض، يكون عند كل منتج رمز QR أو بطاقة NFC تفتح رابطه مباشرة على صفحته في جود.'),
        h('p', { className: 'demo-note' }, h(Icon, { d: I.info }), 'هذا النموذج لا يستخدم الكاميرا ولا يقرأ NFC. يعرض الروابط نفسها، والضغط عليها يحاكي فتحها من الرمز.'),
        h('div', { className: 'links' }, LINK_IDS.map(id => { const p = BY_ID[id];
          return h('a', { key: id, className: 'linkcard', href: linkFor(id), 'aria-label': `افتح رابط ${p.name}` },
            h('span', { className: 'qr', 'aria-hidden': 'true' }, h(Icon, { d: I.qr, sw: 1.6 })),
            h('span', { className: 'lc-info' }, h('b', null, p.name), h('span', { className: 'small' }, `${p.exhibitor} · ركن `, h('bdi', null, p.booth)), h('code', null, `joud.app/p/${id}`), ratings[id] ? h('span', { className: 'small' }, `تقييمك: ${ratings[id]} من 5`) : null),
            h('span', { className: 'open' }, 'افتح', h(Icon, { d: I.fwd }))); })),
        h('p', { className: 'small', style: { marginTop: 16 } }, 'العارضون وأرقام الأركان والروابط توضيحية.')));
  } else if (screen === 'ask') {
    view = h('section', { className: 'screen ' + dir, 'aria-label': 'اسأل جود' },
      h(Top, { onBack: () => go('welcome', 'back'), backLabel: 'رجوع للترحيب', title: 'اسأل جود' }),
      h('main', { className: 'main' },
        h('h1', { className: 'h1' }, 'ايش ودك؟'),
        h('p', { className: 'lead', style: { marginTop: 4 } }, 'اكتب الغرض، ولو فيه شي ما تبيه قول.'),
        h('form', { onSubmit: e => { e.preventDefault(); submit(); }, noValidate: true },
          h('div', { className: 'field' + (invalid ? ' invalid' : '') },
            h('label', { htmlFor: 'q' }, 'طلبك'),
            h('textarea', { id: 'q', ref: taRef, rows: 3, maxLength: 200, value: text, placeholder: 'مثلًا: أبي هدية لأهلي، بس مو حلا', 'aria-invalid': !!invalid, 'aria-describedby': invalid ? 'qerr' : undefined,
              onChange: e => { setText(e.target.value); setPicked(-1); if (invalid) setInvalid(''); },
              onKeyDown: e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); } } }),
            h('div', { className: 'fmeta' }, h('span', null, 'بالعربي وبلهجتك'), h('span', null, `${text.length} / 200`))),
          invalid && h('p', { className: 'msg', id: 'qerr', role: 'alert' }, h(Icon, { d: I.alert }), invalid)),
        h('p', { className: 'lbl', id: 'sl' }, 'أمثلة تقدر تبدأ فيها'),
        h('div', { className: 'sugg', role: 'group', 'aria-labelledby': 'sl' }, SUGGESTIONS.map((s, i) =>
          h('button', { key: i, type: 'button', className: 'sug', 'aria-pressed': picked === i, onClick: () => { setText(s); setPicked(i); setInvalid(''); taRef.current && taRef.current.focus({ preventScroll: true }); } }, h(Icon, { d: I.arrow }), h('span', null, s))))),
      h('div', { className: 'foot' }, h('button', { className: 'btn', onClick: () => submit() }, 'دوّر لي')));
  } else if (screen === 'loading') {
    view = h('section', { className: 'screen', 'aria-label': 'جاري البحث' },
      h('div', { className: 'loading', role: 'status', 'aria-live': 'polite' },
        h('div', { className: 'dots' }, h('i'), h('i'), h('i')),
        h('p', { className: 'h2' }, phase ? 'يدوّر في المنتجات…' : 'جود يقرأ طلبك…'),
        h('p', { className: 'small' }, `«${lastQuery}»`)));
  } else if (screen === 'results' && result) {
    view = h('section', { className: 'screen ' + dir, 'aria-label': 'اختيارات جود' },
      h(Top, { onBack: () => { setText(result.query); go('ask', 'back'); }, backLabel: 'رجوع لطلبك', right: h('span', { className: 'tag', style: { marginLeft: 8 } }, 'بيانات توضيحية') }),
      h('main', { className: 'main' },
        h('h1', { className: 'h1' }, 'ذي اختيارات جود لك'),
        h('div', { className: 'req' }, h('div', null, h('small', null, 'طلبك'), h('p', null, result.query)), h('button', { className: 'linkbtn', onClick: () => { setText(result.query); go('ask', 'back'); } }, 'عدّل')),
        h('p', { className: 'demo-note' }, h(Icon, { d: I.info }), 'نموذج تجريبي: الاقتراحات هنا من قواعد مطابقة بسيطة على بيانات توضيحية، وليست من نموذج ذكاء اصطناعي.'),
        h('div', { className: 'cards' }, result.list.map(({ id, why }) => {
          const p = BY_ID[id];
          return h('button', { key: id, className: 'card', onClick: () => openProduct(id), 'aria-label': `${p.name}، افتح التفاصيل` },
            h('div', { className: 'row' },
              h('div', { className: 'thumb' }, h(Art, { k: p.img }), h('span', null, 'توضيحية')),
              h('div', { className: 'info' }, h('span', { className: 'cat' }, p.category), h('h3', null, p.name), ratings[id] ? h('span', { className: 'small' }, `تقييمك: ${ratings[id]} من 5`) : null)),
            h('div', { className: 'why' }, h('b', null, 'ليش يناسبك'), why),
            h('div', { className: 'where' }, h('span', null, `${p.exhibitor} · عارض توضيحي`), h('span', { className: 'booth' }, 'ركن ', h('bdi', null, p.booth))),
            h('div', { className: 'where', style: { justifyContent: 'flex-start' } }, h('span', { className: 'open' }, 'عرض التفاصيل', h(Icon, { d: I.fwd }))));
        }))),
      h('div', { className: 'foot' }, h('button', { className: 'btn ghost', onClick: newSearch }, 'طلب جديد')));
  } else if (screen === 'detail' && selected) {
    const p = BY_ID[selected];
    const item = entry === 'search' && result ? result.list.find(x => x.id === selected) : null;
    const fromLink = entry === 'link';
    const fromChat = entry === 'chat';
    const back = fromLink ? () => go('links', 'back') : fromChat ? () => go('chat', 'back') : () => go('results', 'back');
    view = h('section', { className: 'screen ' + dir, 'aria-label': 'تفاصيل المنتج' },
      h(Top, { onBack: back, backLabel: fromLink ? 'رجوع لروابط الأركان' : fromChat ? 'رجوع للدردشة' : 'رجوع للاختيارات', title: 'تفاصيل المنتج' }),
      h('main', { className: 'main' },
        fromLink && h('p', { className: 'entry' }, h(Icon, { d: I.qr }), h('span', null, 'فتحت هذه الصفحة من رابط الركن (QR/NFC) ', h('code', null, `joud.app/p/${p.id}`))),
        h('div', { className: 'dimg' }, h(Art, { k: p.img }), h('span', null, 'صورة توضيحية')),
        h('p', { className: 'small', style: { marginTop: 18 } }, p.category),
        h('h1', { className: 'h1' }, p.name),
        h('div', { className: 'boothbig' }, h('span', null, h('small', null, 'العارض'), h('b', null, p.exhibitor)), h('span', { className: 'booth' }, 'ركن ', h('bdi', null, p.booth))),
        item && h(Fragment, null,
          h('p', { className: 'sec' }, 'ليش يناسب طلبك'),
          h('div', { className: 'why', style: { margin: 0 } }, h('b', null, 'سبب الاقتراح · نص توضيحي'), item.why)),
        h('p', { className: 'sec' }, 'بيانات المنتج'),
        h('div', { className: 'facts' },
          h('div', { className: 'fact' }, h('span', null, 'الوصف'), h('span', null, p.description)),
          h('div', { className: 'fact' }, h('span', null, 'النوع'), h('span', null, p.category)),
          p.traits.map(([k, v]) => h('div', { className: 'fact', key: k }, h('span', null, k), h('span', null, v))),
          h('div', { className: 'fact' }, h('span', null, 'العارض'), h('span', null, p.exhibitor)),
          h('div', { className: 'fact' }, h('span', null, 'الركن'), h('span', null, h('b', null, h('bdi', null, p.booth))))),
        h('p', { className: 'small', style: { marginTop: 10 } }, 'سجل توضيحي لهذا النموذج: لا يتضمن سعرًا أو توفرًا أو مكونات، والعارض ورقم الركن ليسا سجلات رسمية.'),
        h('p', { className: 'sec' }, 'قيّم المنتج (اختياري)'),
        h('div', { className: 'rate' },
          h(Stars, { value: ratings[p.id] || 0, onPick: n => rate(p.id, n), name: p.name }),
          rated ? h('p', { className: 'ok', role: 'status' }, h(Icon, { d: I.check }), `شكرًا! تقييمك ${rated} من 5.`) :
            ratings[p.id] ? h('p', { className: 'small' }, `تقييمك الحالي ${ratings[p.id]} من 5. تقدر تغيّره.`) : h('p', { className: 'small' }, 'اختر من نجمة إلى خمس.'),
          saveErr ? h('p', { className: 'msg', role: 'alert' }, h(Icon, { d: I.alert }), 'ما قدرنا نحفظ تقييمك. يبقى في هذه الجلسة، وجرّب مرة ثانية بعدين.') : h('p', { className: 'small', 'data-store': storeKind }, STORE_LABEL[storeKind]))),
      h('div', { className: 'foot' },
        fromLink ? h('button', { className: 'btn', onClick: () => { setText(''); setPicked(-1); go('ask'); } }, 'اسأل جود عن منتجات ثانية') : h('button', { className: 'btn', onClick: back }, fromChat ? 'رجوع للدردشة' : 'رجوع للاختيارات'),
        fromLink ? h('button', { className: 'btn ghost', onClick: back }, 'رجوع لروابط الأركان') : h('button', { className: 'btn ghost', onClick: newSearch }, 'طلب جديد')));
  } else if (screen === 'chat') {
    const only = chat.length === 1;
    view = h('section', { className: 'screen ' + dir, 'aria-label': 'دردش مع جود' },
      h(Top, { onBack: () => go(chatFrom === 'detail' && !selected ? 'welcome' : chatFrom === 'results' && !result ? 'welcome' : chatFrom, 'back'), backLabel: 'رجوع', title: 'دردش مع جود',
        right: h('button', { className: 'ibtn brainbtn', onClick: () => setBrainOpen(true), 'aria-label': 'عقل جود' }, h(Icon, { d: I.brain })) }),
      h('main', { className: 'main chat' },
        h('p', { className: 'demo-note' }, h(Icon, { d: I.info }), 'مساعد تجريبي يرد بـ Claude من بيانات 8 منتجات توضيحية فقط. العارضون وأرقام الأركان توضيحية.'),
        chatAvail === 'no' && h('p', { className: 'msg', role: 'status' }, h(Icon, { d: I.alert }), 'المساعد يشتغل لما تفتح النموذج داخل Claude. باقي الشاشات تشتغل عادي.'),
        h('ol', { className: 'msgs', 'aria-live': 'polite' }, chat.map((m, i) => h('li', { key: i, className: 'bub ' + (m.role === 'user' ? 'me' : 'joud') + (m.failed ? ' failed' : '') },
          m.role !== 'user' && h('span', { className: 'who' }, 'جود'),
          m.pending && !m.text ? h('span', { className: 'dots sm', 'aria-label': 'جود يكتب' }, h('i'), h('i'), h('i')) : h('p', null, m.text),
          m.products && m.products.length > 0 && h('div', { className: 'pcards' }, m.products.map(id => { const p = BY_ID[id];
            return h('button', { key: id, className: 'pcard', onClick: () => { setSelected(id); setEntry('chat'); go('detail'); }, 'aria-label': `${p.name}، افتح التفاصيل` },
              h('span', { className: 'pthumb' }, h(Art, { k: p.img })),
              h('span', { className: 'pinfo' }, h('b', null, p.name), h('span', { className: 'small' }, p.exhibitor)),
              h('span', { className: 'booth' }, 'ركن ', h('bdi', null, p.booth))); })),
          m.retry && h('button', { className: 'linkbtn', onClick: () => sendChat(m.retry) }, h(Icon, { d: I.refresh }), ' حاول مرة ثانية')))),
        only && h(Fragment, null, h('p', { className: 'lbl', id: 'cs' }, 'جرّب تسأل'),
          h('div', { className: 'sugg', role: 'group', 'aria-labelledby': 'cs' }, CHAT_SUGG.map((q, i) => h('button', { key: i, type: 'button', className: 'sug', disabled: busy || chatAvail === 'no', onClick: () => sendChat(q) }, h(Icon, { d: I.arrow }), h('span', null, q))))),
        h('div', { ref: chatEnd })),
      h('form', { className: 'foot chatbar', onSubmit: e => { e.preventDefault(); sendChat(); }, noValidate: true },
        h('label', { htmlFor: 'cq', className: 'vh' }, 'رسالتك لجود'),
        h('input', { id: 'cq', value: chatText, maxLength: 300, autoComplete: 'off', placeholder: chatAvail === 'no' ? 'المساعد متاح داخل Claude' : 'اكتب سؤالك…', disabled: chatAvail === 'no', onChange: e => setChatText(e.target.value) }),
        h('button', { className: 'sendbtn', type: 'submit', disabled: busy || !chatText.trim() || chatAvail === 'no', 'aria-label': 'أرسل' }, h(Icon, { d: I.send }))));
  } else if (screen === 'empty') {
    view = h('section', { className: 'screen ' + dir, 'aria-label': 'لا توجد مطابقة' },
      h(Top, { onBack: () => go('ask', 'back'), backLabel: 'رجوع لطلبك' }),
      h('div', { className: 'state' },
        h('div', { className: 'ill' }, h('img', { src: 'assets/joud-mark.png', alt: '' })),
        h('h1', { className: 'h2' }, 'ما لقينا منتج يطابق طلبك'),
        h('p', { className: 'lead' }, `ما فيه منتج في بيانات المعرض التوضيحية يطابق «${lastQuery}». جرّب توصف الغرض بطريقة ثانية، أو خفّف أحد الشروط.`)),
      h('div', { className: 'foot' }, h('button', { className: 'btn', onClick: () => { setText(lastQuery); go('ask', 'back'); } }, 'عدّل طلبك'), h('button', { className: 'btn ghost', onClick: newSearch }, 'ابدأ طلبًا جديدًا')));
  } else if (screen === 'error') {
    view = h('section', { className: 'screen ' + dir, 'aria-label': 'تعذّر الاتصال' },
      h(Top, { onBack: () => { setText(lastQuery); go('ask', 'back'); }, backLabel: 'رجوع لطلبك' }),
      h('div', { className: 'state' },
        h('div', { className: 'ill' }, h(Icon, { d: I.wifi, sw: 1.6 })),
        h('h1', { className: 'h2' }, 'الاتصال متعثّر شوي'),
        h('p', { className: 'lead' }, 'ما قدر جود يوصل لخدمة البحث الحين. تأكد من الإنترنت وحاول مرة ثانية، وطلبك محفوظ.'),
        simOffline && h('p', { className: 'small' }, 'هذه حالة محاكاة. أطفئها من «عن هذا النموذج» ثم حاول مرة ثانية.')),
      h('div', { className: 'foot' }, h('button', { className: 'btn', onClick: () => submit(lastQuery) }, h(Icon, { d: I.refresh }), 'حاول مرة ثانية'), h('button', { className: 'btn ghost', onClick: () => { setText(lastQuery); go('ask', 'back'); } }, 'ارجع لطلبك')));
  } else {
    view = h('section', { className: 'screen' }, h('div', { className: 'state' }, h('button', { className: 'btn', onClick: () => go('ask') }, 'ابدا جولتك')));
  }

  const STEPS = [
    { k: 'welcome', label: 'الترحيب', can: true, go: () => go('welcome', 'back') },
    { k: 'ask', label: 'اسأل جود', can: true, go: () => go('ask') },
    { k: 'results', label: 'اختيارات جود', can: !!(result && result.list.length), go: () => go('results', screen === 'detail' ? 'back' : 'fwd') },
    { k: 'detail', label: 'تفاصيل المنتج', can: !!selected, go: () => go('detail') },
    { k: 'links', label: 'روابط الأركان QR/NFC', can: true, go: () => go('links') },
    { k: 'chat', label: 'دردش مع جود', can: true, go: openChat },
  ];
  const stepOf = { welcome: 'welcome', ask: 'ask', loading: 'ask', empty: 'ask', error: 'ask', results: 'results', detail: 'detail', links: 'links', chat: 'chat' }[screen];
  const sidebar = screen === 'splash' ? null : h('aside', { className: 'side', 'aria-label': 'رحلة الزائر' },
    h('div', null, h('img', { className: 'logo', src: 'assets/joud-logo.png', alt: 'جُود JOUD' }), h('p', { className: 'tagline' }, 'رفيقك الذكي لاكتشاف منتجات تمور الحسا')),
    h('nav', { 'aria-label': 'خطوات الرحلة' }, h('ol', { className: 'nav' }, STEPS.map((st, i) => h('li', { key: st.k },
      h('button', { disabled: !st.can, 'aria-current': stepOf === st.k ? 'step' : undefined, onClick: st.go }, h('i', null, i + 1), st.label))))),
    h('button', { className: 'btn ghost', onClick: newSearch }, 'طلب جديد'),
    h('div', { className: 'grow' }),
    h('button', { className: 'switch', role: 'switch', 'aria-checked': simOffline, onClick: () => setSimOffline(v => !v) }, h('span', null, 'محاكاة انقطاع الاتصال'), h('span', { className: 'knob', 'aria-hidden': 'true' })),
    h('p', { className: 'note' }, 'نموذج تفاعلي للعرض. «اسأل جود» يطابق بقواعد ثابتة بالكلمات، و«دردش مع جود» يرد بـ Claude. الاثنين على نفس 8 منتجات توضيحية، والعارضون وأرقام الأركان توضيحية.'));

  const brain = h('div', { className: 'brain-in' },
    h('h2', { className: 'h2' }, 'عقل جود'),
    h('p', { className: 'small' }, 'الأجزاء الأربعة اللي تخلي المساعد يرد ويسوي: العقل، والتعليمات، والمعرفة، والأداة.'),
    h('section', { className: 'bpart' }, h('h3', null, '1 · العقل'), h('p', { className: 'small' }, 'الصفحة تسأل Claude مباشرة من داخل الارتيفاكت، بدون مفتاح API.')),
    h('section', { className: 'bpart' }, h('h3', null, h('label', { htmlFor: 'rules' }, '2 · التعليمات')),
      h('textarea', { id: 'rules', className: 'rules', rows: 9, value: rules, onChange: e => setRules(e.target.value) }),
      h('div', { className: 'brow' }, h('span', { className: 'small' }, rules === DEFAULT_RULES ? 'التعليمات الأصلية' : 'عدّلتها: أعد نفس السؤال وشوف الفرق'),
        h('button', { className: 'linkbtn', disabled: rules === DEFAULT_RULES, onClick: () => setRules(DEFAULT_RULES) }, 'رجّع الأصل'))),
    h('section', { className: 'bpart' }, h('h3', null, '3 · المعرفة'), h('p', { className: 'small' }, `${PRODUCTS.length} منتجات توضيحية من بيانات النموذج، فما يخترع شي.`),
      h('ul', { className: 'klist' }, PRODUCTS.map(p => h('li', { key: p.id }, h('span', null, p.name), h('bdi', null, p.booth))))),
    h('section', { className: 'bpart' }, h('h3', null, '4 · الأداة'), h('p', null, h('code', null, 'show_product')), h('p', { className: 'small' }, 'يطلع بطاقة المنتج ورقم ركنه في الدردشة، والزائر يفتح صفحته منها.')),
    h('section', { className: 'bpart' }, h('h3', null, 'جرّبه بثلاثة أسئلة'),
      h('div', { className: 'tryqs' }, TRY_QS.map(([k, q]) => h('button', { key: k, className: 'sug', disabled: busy || chatAvail === 'no', onClick: () => { setBrainOpen(false); if (screen !== 'chat') openChat(); sendChat(q); } }, h('b', { className: 'tk' }, k), h('span', null, q))))));

  return h(Fragment, null,
    h('div', { className: 'shell' }, sidebar, h('div', { className: 'app', 'data-offline': simOffline }, view), screen === 'chat' && h('aside', { className: 'brain', 'aria-label': 'عقل جود' }, brain)),
    brainOpen && h('div', { className: 'scrim', onClick: e => { if (e.target === e.currentTarget) setBrainOpen(false); } },
      h('div', { className: 'sheet bsheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'عقل جود' }, h('div', { className: 'grab' }), brain,
        h('button', { className: 'btn', onClick: () => setBrainOpen(false) }, 'تمام'))),
    about && h('div', { className: 'scrim', onClick: e => { if (e.target === e.currentTarget) setAbout(false); } },
      h('div', { className: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'عن هذا النموذج' },
        h('div', { className: 'grab' }),
        h('h2', { className: 'h2' }, 'عن هذا النموذج'),
        h('p', { className: 'lead', style: { fontSize: 15 } }, 'نموذج تفاعلي لعرض رحلة الزائر في جُود. «اسأل جود» يطابق بقواعد ثابتة بالكلمات، و«دردش مع جود» يرد بـ Claude من نفس بيانات المنتجات فقط. المنتجات الثمانية وأسماء العارضين وأرقام الأركان توضيحية. التقييمات تنحفظ لك وتبقى بعد تحديث الصفحة.'),
        h('button', { className: 'switch', role: 'switch', 'aria-checked': simOffline, onClick: () => setSimOffline(v => !v) }, h('span', null, 'محاكاة انقطاع الاتصال'), h('span', { className: 'knob', 'aria-hidden': 'true' })),
        h('button', { className: 'btn', onClick: () => setAbout(false), autoFocus: true }, 'تمام'))));
}

ReactDOMClient.createRoot(document.getElementById('root')).render(h(App));
window.__joudMatch = match;
}
