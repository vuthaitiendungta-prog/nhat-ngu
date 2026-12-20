// Nhật ngữ mỗi ngày — phần mềm học tiếng Nhật 30 phút/ngày, từ Kana đến N1.
{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const today = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return today(new Date(y, m - 1, d + n)); };
const toHira = s => s.replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
const toKata = s => s.replace(/[\u3041-\u3096]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
const norm = s => toHira(String(s || '').normalize('NFKC').replace(/[\s\[\]。、，,.！!？?「」『』…・〜~ー\-]/g, ''));

/* ---------- Biểu tượng (SVG nét) ---------- */
const I = {
  sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',
  path: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20 10 4l4 10 2-4 4 10"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 6V4h14v14h-4"/></svg>',
  test: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6M8 4H6v16h12V4h-2"/><path d="m9 12 2 2 4-4"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>'
};

/* ---------- Bảng chữ Kana (sinh tự động) ---------- */
const ROWS = ['あa いi うu えe おo','かka きki くku けke こko','さsa しshi すsu せse そso','たta ちchi つtsu てte とto','なna にni ぬnu ねne のno','はha ひhi ふfu へhe ほho','まma みmi むmu めme もmo','やya ゆyu よyo','らra りri るru れre ろro','わwa をwo んn',
  'がga ぎgi ぐgu げge ごgo','ざza じji ずzu ぜze ぞzo','だda ぢji づzu でde どdo','ばba びbi ぶbu べbe ぼbo','ぱpa ぴpi ぷpu ぺpe ぽpo',
  'きゃkya きゅkyu きょkyo','しゃsha しゅshu しょsho','ちゃcha ちゅchu ちょcho','にゃnya にゅnyu にょnyo','ひゃhya ひゅhyu ひょhyo','みゃmya みゅmyu みょmyo','りゃrya りゅryu りょryo','ぎゃgya ぎゅgyu ぎょgyo','じゃja じゅju じょjo','びゃbya びゅbyu びょbyo','ぴゃpya ぴゅpyu ぴょpyo']
  .map(r => r.split(' ').map(x => { const m = x.match(/^([^a-z]+)([a-z]+)$/); return [m[1], m[2]]; }));
const KG = [[0, 3], [3, 6], [6, 10], [10, 15], [15, 26]];
const KW = [
  ['あい|tình yêu','あお|màu xanh','いえ|ngôi nhà','かお|khuôn mặt','あさ|buổi sáng','すし|sushi','いす|cái ghế','かさ|cái ô'],
  ['いぬ|con chó','ねこ|con mèo','はな|hoa, cái mũi','ひと|người','なつ|mùa hè','ふね|con thuyền','て|tay','うた|bài hát'],
  ['やま|núi','ゆめ|giấc mơ','みみ|tai','くるま|xe ô tô','はる|mùa xuân','わたし|tôi','ほん|sách','にほん|Nhật Bản'],
  ['かぎ|chìa khóa','まど|cửa sổ','そば|mì soba','かぜ|gió','でんわ|điện thoại','ごはん|cơm','ひざ|đầu gối','ぶた|con lợn'],
  ['しゃしん|bức ảnh','りょこう|du lịch','がっこう|trường học','きって|con tem','おかあさん|mẹ','とうきょう|Tokyo','ちょっと|một chút','きゅうり|dưa chuột']];
const KWK = [
  ['アイス|kem','ケーキ|bánh ngọt','スキー|trượt tuyết','ココア|ca cao','ソース|nước sốt','キス|nụ hôn'],
  ['テニス|quần vợt','ノート|quyển vở','ホテル|khách sạn','ナイフ|con dao','タイ|Thái Lan','ネクタイ|cà vạt'],
  ['メモ|ghi chú','ミルク|sữa','ラーメン|mì ramen','カメラ|máy ảnh','ワイン|rượu vang','ホーム|sân ga'],
  ['テレビ|ti vi','バス|xe buýt','ゲーム|trò chơi','デパート|cửa hàng bách hóa','ピザ|bánh pizza','ドア|cửa'],
  ['ジュース|nước ép','チョコレート|sô cô la','パーティー|bữa tiệc','シャツ|áo sơ mi','メニュー|thực đơn','コンピューター|máy tính']];
const KN = [
  'Tiếng Nhật dùng 3 loại chữ: Hiragana (chữ mềm, cho trợ từ, đuôi động từ, từ thuần Nhật), Katakana (cho từ mượn nước ngoài) và Kanji (chữ Hán). Mỗi chữ kana là một âm tiết.\nHàng あ là 5 nguyên âm: a, i, u (môi không tròn, gần "ư"), e, o. Ghép phụ âm k, s vào thì được hàng か, さ. Chú ý し đọc "shi".\nMẹo nhớ: nhìn hình chữ, đọc to, rồi tập viết 3 lần mỗi chữ.',
  'Hàng た: ち đọc "chi", つ đọc "tsu". Hàng な đọc như tiếng Việt. Hàng は: ふ đọc nhẹ giữa "fu" và "hu", bật hơi bằng môi.\nKhi は làm trợ từ chủ đề thì đọc "wa"; へ làm trợ từ chỉ hướng thì đọc "e".',
  'Hàng ま, や (chỉ có や ゆ よ), ら (âm r Nhật nằm giữa r và l), わ. を đọc "o" và chỉ dùng làm trợ từ. ん là âm mũi "n" đứng cuối âm tiết.\nĐến đây em đã đủ 46 chữ Hiragana cơ bản.',
  'Dấu ゛(hai chấm, gọi là dakuten) biến âm trong thành âm đục: か→が, さ→ざ, た→だ, は→ば. Dấu ゜(vòng tròn nhỏ, handakuten) chỉ dùng cho hàng は: は→ぱ.\nぢ, づ ít dùng, đọc giống じ, ず.',
  'Âm ghép: chữ hàng い + ゃ ゅ ょ viết nhỏ: き+ゃ = きゃ (kya).\nっ nhỏ = ngắt hơi, phụ âm sau gấp đôi: きって (kitte).\nTrường âm: nguyên âm kéo dài gấp đôi, ví dụ おかあさん, とうきょう. Kéo dài hay không sẽ đổi nghĩa từ, nên nghe kỹ.'];
const KNK = [
  'Katakana đọc giống hệt Hiragana nhưng nét thẳng, cứng hơn; dùng cho từ mượn (コーヒー cà phê), tên nước ngoài (ベトナム), tiếng động. Trường âm trong Katakana viết bằng gạch ngang ー.\nCặp dễ nhầm: シ (shi) và ツ (tsu); ソ (so) và ン (n).',
  'Hàng タ ナ ハ. Chú ý チ (chi), ツ (tsu), フ (fu). Từ mượn tiếng Anh thường thêm nguyên âm: ナイフ (knife).',
  'Hàng マ ヤ ラ ワ ン. Cặp dễ nhầm: ン (n, nét chéo đi lên từ dưới) và ソ (so, nét đi xuống); ラ và ウ.',
  'Dakuten và handakuten giống Hiragana: カ→ガ, ハ→バ→パ. Rất nhiều từ mượn có âm đục: テレビ, ゲーム.',
  'Âm ghép キャ, シュ, チョ... như Hiragana. Katakana còn có âm mở rộng để phiên âm tiếng nước ngoài: ティ (ti), ファ (fa), ウィ (wi), ジェ (je). Ví dụ: パーティー, ファイル.'];
const kanaLessons = [];
['Hiragana', 'Katakana'].forEach((nm, s) => KG.forEach(([a, b], gi) => {
  const rows = ROWS.slice(a, b).map(r => r.map(([k, ro]) => [s ? toKata(k) : k, ro]));
  const t = nm + ' ' + (gi + 1) + ': ' + (gi === 3 ? 'âm đục ゛゜' : gi === 4 ? 'âm ghép, っ, trường âm' : rows.map(r => r[0][0]).join(' ') + ' …');
  kanaLessons.push({ t, kana: true, rows, n: (s ? KNK : KN)[gi], v: rows.flat().map(([k, ro]) => k + '|' + ro), w: (s ? KWK : KW)[gi] });
}));
LV.unshift({ id: 'kana', name: 'Kana', title: 'Nhập môn: bảng chữ cái', months: 'khoảng 3 tuần',
  books: 'Phần bảng chữ của Minna no Nihongo và Genki I; ứng dụng chỉ cần thêm vở ô ly để tập viết',
  goal: 'Đọc và viết thuộc 46 chữ Hiragana, 46 chữ Katakana, âm đục, âm ghép, trường âm.', lessons: kanaLessons });

/* ---------- Chuẩn hóa dữ liệu bài học ---------- */
const parseEx = s => {
  const p = s.split('|'); const raw = p[0];
  const blank = (raw.match(/\[([^\]]+)\]/) || [])[1] || '';
  const chunks = raw.replace(/[\[\]]/g, '').split(/\s+/).filter(Boolean);
  return { raw, blank, chunks, jp: raw.replace(/[\[\]]/g, '').replace(/\s+/g, ''), spaced: raw.replace(/[\[\]]/g, ''), kana: p.length > 2 ? p[1] : '', vn: p[p.length - 1] };
};
const parseV = s => { const p = s.split('|'); return p.length > 2 ? { w: p[0], r: p[1], m: p[2] } : { w: p[0], r: '', m: p[1] }; };
const parseK = s => { const [c, r, m, x] = s.split('|'); return { c, r, m, x: x || '' }; };
const ALL = [];
LV.forEach((lv, li) => {
  lv.idx = li;
  lv.lessons = lv.lessons.map((L, i) => {
    const o = { id: lv.id + '-' + i, lv, i, t: L.t, kana: !!L.kana, rows: L.rows, n: L.n || '',
      g: (L.g || []).map(g => ({ p: g.p, m: g.m, n: g.n, e: g.e.map(parseEx) })),
      v: (L.v || []).map(parseV), w: (L.w || []).map(parseV), k: (L.k || []).map(parseK), r: L.r ? parseEx(L.r) : null };
    o.ex = o.g.flatMap(g => g.e);
    ALL.push(o); return o;
  });
});
const keepSpace = L => ['kana', 'n5', 'n4', 'n3'].includes(L.lv.id);
const showJp = (L, e) => keepSpace(L) ? e.spaced : e.jp;

/* ---------- Lưu trạng thái ---------- */
const KEY = 'nhatNguMoiNgay.v1';
const DEF = { cur: 0, done: {}, best: {}, srs: {}, days: {}, streak: { last: '', n: 0 }, rate: 0.9, voice: '', name: '', goal: 30, srsToday: { d: '', n: 0 } };
let S;
try { S = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = Object.assign({}, DEF); }
let saveOK = true;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { saveOK = false; } };

/* ---------- Thời gian học & chuỗi ngày ---------- */
let lastAct = Date.now();
['pointerdown', 'keydown', 'scroll'].forEach(ev => addEventListener(ev, () => lastAct = Date.now(), { passive: true, capture: true }));
const tick = () => {
  if (document.visibilityState !== 'visible' || Date.now() - lastAct > 120000) return;
  const d = today(); S.days[d] = Math.round(((S.days[d] || 0) + 0.25) * 100) / 100;
  if (S.streak.last !== d) { S.streak.n = S.streak.last === addDays(d, -1) ? S.streak.n + 1 : 1; S.streak.last = d; }
  save();
  const m = $('#mins'); if (m) m.textContent = Math.floor(S.days[d]);
  const b = $('#minbar'); if (b) b.style.width = Math.min(100, S.days[d] / S.goal * 100) + '%';
};
setInterval(tick, 15000);
const streakNow = () => (S.streak.last === today() || S.streak.last === addDays(today(), -1)) ? S.streak.n : 0;

/* ---------- Đọc tiếng Nhật ---------- */
const synth = window.speechSynthesis;
let voices = [];
const loadVoices = () => { try { voices = synth.getVoices().filter(v => /^ja/i.test(v.lang)); } catch (e) {} };
if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }
const voice = () => voices.find(v => v.name === S.voice) || voices.find(v => /Kyoko|O-Ren|Hattori|Otoya|Nanami/i.test(v.name)) || voices[0];
const speakText = t => String(t).replace(/[\[\]\s]/g, '').replace(/〜/g, '');
let speakId = 0;
const speak = (t, rate) => new Promise(res => {
  if (!synth) { toast('Máy này chưa có giọng đọc tiếng Nhật.'); return res(); }
  try {
    synth.cancel(); const id = ++speakId;
    const u = new SpeechSynthesisUtterance(speakText(t)); u.lang = 'ja-JP';
    const v = voice(); if (v) u.voice = v; u.rate = rate || S.rate;
    let done = false; const fin = () => { if (!done) { done = true; res(); } };
    u.onend = fin; u.onerror = fin;
    setTimeout(fin, 1500 + speakText(t).length * 400 / (rate || S.rate));
    synth.speak(u);
  } catch (e) { res(); }
});
const stopSpeak = () => { try { synth && synth.cancel(); } catch (e) {} };

/* ---------- Nghe giọng nói (nhận dạng) & ghi âm ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let dict = null;
try { window.claude?.use?.('dictation').then(d => dict = d).catch(() => {}); } catch (e) {}
const canListen = () => !!SR || !!dict;
const listen = () => new Promise((res, rej) => {
  if (SR) {
    try {
      const r = new SR(); r.lang = 'ja-JP'; r.interimResults = false; r.maxAlternatives = 3;
      let out = ''; r.onresult = e => { out = Array.from(e.results[0]).map(a => a.transcript).join('|'); };
      r.onerror = e => rej(e.error || 'loi'); r.onend = () => res(out); r.start();
      setTimeout(() => { try { r.stop(); } catch (e) {} }, 9000);
    } catch (e) { rej(e); }
  } else if (dict) {
    let out = ''; dict.onFinal(({ text }) => out += text);
    dict.start().catch(rej);
    setTimeout(async () => { try { await dict.stop(); } catch (e) {} res(out); }, 6000);
  } else rej('khong-ho-tro');
});
const lcs = (a, b) => { const m = Array(b.length + 1).fill(0); for (const ca of a) { let p = 0; for (let j = 1; j <= b.length; j++) { const t = m[j]; m[j] = ca === b[j - 1] ? p + 1 : Math.max(m[j], m[j - 1]); p = t; } } return m[b.length]; };
const sim = (said, targets) => { let best = 0; for (const s of said.split('|')) for (const t of targets) { const a = norm(s), b = norm(t); if (b) best = Math.max(best, lcs(a, b) / Math.max(a.length, b.length)); } return Math.round(best * 100); };
const canRec = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
let rec = null;
const recStart = async () => {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const mr = new MediaRecorder(stream); const ch = [];
  mr.ondataavailable = e => e.data.size && ch.push(e.data); mr.start();
  rec = { stream, mr, ch };
};
const recStop = () => new Promise(res => {
  if (!rec) return res('');
  const { stream, mr, ch } = rec; rec = null;
  mr.onstop = () => { stream.getTracks().forEach(t => t.stop()); res(URL.createObjectURL(new Blob(ch, { type: mr.mimeType || 'audio/mp4' }))); };
  try { mr.stop(); } catch (e) { res(''); }
});

/* ---------- Thẻ ôn (lặp lại ngắt quãng) ---------- */
const cardsOf = L => [...(L.kana ? [] : L.v.map((v, i) => ({ id: L.id + ':v' + i, f: v.w, r: v.r, m: v.m }))),
  ...L.k.map((k, i) => ({ id: L.id + ':k' + i, f: k.c, r: k.r, m: k.m + (k.x ? ' — ví dụ: ' + k.x : '') })),
  ...(L.kana ? L.v.map((v, i) => ({ id: L.id + ':c' + i, f: v.w, r: '', m: v.m })).concat(L.w.map((v, i) => ({ id: L.id + ':w' + i, f: v.w, r: '', m: v.m }))) : [])];
const CARD = {}; ALL.forEach(L => cardsOf(L).forEach(c => CARD[c.id] = c));
const addCards = L => { let n = 0; cardsOf(L).forEach(c => { if (!S.srs[c.id]) { S.srs[c.id] = { due: today(), iv: 0, ef: 2.5, n: 0 }; n++; } }); save(); return n; };
const dueCards = () => Object.keys(S.srs).filter(id => CARD[id] && S.srs[id].due <= today()).sort((a, b) => S.srs[a].due < S.srs[b].due ? -1 : 1);
const grade = (id, g) => {
  const c = S.srs[id];
  if (g === 0) { c.n = 0; c.iv = 0; c.ef = Math.max(1.3, c.ef - 0.2); c.due = today(); }
  else {
    c.n++; c.ef = Math.max(1.3, c.ef + (g === 1 ? -0.15 : g === 3 ? 0.15 : 0));
    c.iv = c.n === 1 ? (g === 3 ? 3 : 1) : c.n === 2 ? (g === 1 ? 2 : 4) : Math.round(c.iv * (g === 1 ? 1.2 : g === 3 ? c.ef * 1.3 : c.ef));
    c.due = addDays(today(), c.iv);
  }
  if (S.srsToday.d !== today()) S.srsToday = { d: today(), n: 0 };
  S.srsToday.n++; save();
};

/* ---------- Các phần của một bài ---------- */
const SEC = { ly: ['Lý thuyết', 12], tv: ['Từ vựng & Kanji', 10], bt: ['Bài tập', 8], ng: ['Nghe', 7], doc: ['Đọc', 6], noi: ['Nói & Shadowing', 12], viet: ['Viết', 8] };
const secsOf = L => L.kana ? ['ly', 'viet', 'bt', 'ng', 'noi'] : ['ly', 'tv', 'bt', 'ng', 'doc', 'noi', 'viet'];
const chunksOf = L => L.kana ? [['ly', 'viet'], ['bt', 'ng', 'noi']] : [['ly', 'tv'], ['bt', 'ng', 'doc'], ['noi', 'viet']];
const isDone = (L, s) => !!(S.done[L.id] && S.done[L.id][s]);
const lessonDone = L => secsOf(L).every(s => isDone(L, s));
const markDone = (L, s) => {
  (S.done[L.id] = S.done[L.id] || {})[s] = today();
  if (s === 'tv' || (L.kana && s === 'ly')) addCards(L);
  if (lessonDone(L) && ALL[S.cur] === L && S.cur < ALL.length - 1) { S.cur++; toast('Xong bài! Đã chuyển sang bài tiếp theo.'); }
  save();
};
const curLesson = () => ALL[Math.min(S.cur, ALL.length - 1)];

/* ---------- Khung giao diện ---------- */
let view = 'today', stack = [];
const TABS = [['today', 'Hôm nay', I.home], ['path', 'Lộ trình', I.path], ['srs', 'Ôn thẻ', I.cards], ['test', 'Luyện thi', I.test], ['set', 'Cài đặt', I.gear]];
const nav = () => { $('#tabs').innerHTML = TABS.map(([k, l, ic]) => `<button data-tab="${k}" ${view === k && !stack.length ? 'aria-current="page"' : ''}>${ic}<span>${l}</span></button>`).join(''); };
const top = (title, back) => { $('#top').innerHTML = (back ? `<button class="back" data-back aria-label="Quay lại">${I.back}</button>` : '') + `<h1>${esc(title)}</h1>` + (back ? '' : `<span class="pill">${streakNow()} ngày liên tiếp</span>`); };
const app = $('#app');
let cleanup = null;
const show = (fn, title, back) => { if (cleanup) { cleanup(); cleanup = null; } stopSpeak(); top(title, back); app.innerHTML = ''; fn(app); nav(); scrollTo(0, 0); };
const go = v => { view = v; stack = []; render(); };
const push = (fn, title) => { stack.push([fn, title]); show(fn, title, true); };
const back = () => { stack.pop(); if (stack.length) { const [f, t] = stack[stack.length - 1]; show(f, t, true); } else render(); };
const render = () => ({ today: () => show(Today, 'Nhật ngữ mỗi ngày'), path: () => show(Path, 'Lộ trình N5 → N1'), srs: () => show(Srs, 'Ôn thẻ từ'), test: () => show(Test, 'Luyện thi'), set: () => show(Settings, 'Cài đặt') })[view]();
document.addEventListener('click', e => {
  const t = e.target.closest('[data-tab]'); if (t) return go(t.dataset.tab);
  if (e.target.closest('[data-back]')) return back();
  const sp = e.target.closest('[data-say]'); if (sp) { e.stopPropagation(); speak(sp.dataset.say); }
});
let tt;
const toast = m => { let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); } el.textContent = m; clearTimeout(tt); tt = setTimeout(() => el.remove(), 2600); };
const sayBtn = (t, red) => `<button class="ic${red ? ' red' : ''}" data-say="${esc(speakText(t))}" aria-label="Nghe đọc">${I.sound}</button>`;
const h = (html) => { const d = document.createElement('div'); d.innerHTML = html; return d; };

/* ---------- Màn hình Hôm nay ---------- */
function planToday(L) {
  const ch = chunksOf(L);
  const startedToday = ch.find(c => c.some(s => S.done[L.id]?.[s] === today()) && c.some(s => !isDone(L, s)));
  const chunk = startedToday || ch.find(c => c.some(s => !isDone(L, s))) || ch[ch.length - 1];
  return chunk;
}
function Today(el) {
  const L = curLesson(), lv = L.lv, mins = Math.floor(S.days[today()] || 0);
  const due = dueCards().length, srsN = S.srsToday.d === today() ? S.srsToday.n : 0;
  const chunk = planToday(L), dayNo = chunksOf(L).findIndex(c => c.join() === chunk.join()) + 1;
  const sun = L.k[0]?.c || (L.rows ? L.rows[0][0][0] : '日');
  const steps = [{ k: 'srs', l: 'Ôn thẻ từ đã học', d: due ? `${due} thẻ đến hạn` : 'Không có thẻ đến hạn', m: 8, done: !due || srsN >= 20 }]
    .concat(chunk.map(s => ({ k: s, l: SEC[s][0], d: L.t, m: SEC[s][1], done: isDone(L, s) })));
  const nextI = steps.findIndex(s => !s.done);
  const lvDone = lv.lessons.filter(lessonDone).length;
  el.innerHTML = `
  <section class="hero">
    <div class="sun" aria-hidden="true">${esc(sun)}</div>
    <svg class="wave" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60 Q50 20 100 60 T200 60 T300 60 T400 60 V120 H0Z" fill="#fff"/><path d="M0 90 Q50 50 100 90 T200 90 T300 90 T400 90 V120 H0Z" fill="#fff"/></svg>
    <p class="small">${esc(lv.name)} · Bài ${L.i + 1}/${lv.lessons.length} · Ngày ${dayNo}/${chunksOf(L).length} của bài</p>
    <h2>${esc(L.t)}</h2>
    <div class="stats">
      <div><b id="mins">${mins}</b><span>/ ${S.goal} phút hôm nay</span></div>
      <div><b>${streakNow()}</b><span>ngày liên tiếp</span></div>
      <div><b>${due}</b><span>thẻ cần ôn</span></div>
    </div>
    <div class="bar"><i id="minbar" style="width:${Math.min(100, mins / S.goal * 100)}%"></i></div>
  </section>
  <section class="card">
    <div class="row"><h3 class="grow">Kế hoạch 30 phút hôm nay</h3><span class="tag">${steps.reduce((a, s) => a + s.m, 0)} phút</span></div>
    <ul class="steps">${steps.map((s, i) => `<li><span class="dot ${s.done ? 'done' : i === nextI ? 'now' : ''}">${s.done ? I.check.replace('<svg', '<svg width="16" height="16"') : i + 1}</span>
      <div class="grow"><b>${esc(s.l)}</b><span class="small mute">${esc(s.d)} · ${s.m} phút</span></div>
      <button class="btn small ${i === nextI ? '' : 'alt'}" data-step="${s.k}">${s.k === 'srs' ? 'Mở' : s.done ? 'Làm lại' : 'Học'}</button></li>`).join('')}</ul>
    ${nextI < 0 ? `<p class="fb ok">Xong kế hoạch hôm nay rồi. Mai học tiếp nhé! Muốn học thêm thì mở lại bài ở mục Lộ trình.</p>` : `<button class="btn wide" data-step="${steps[nextI].k}">Bắt đầu: ${esc(steps[nextI].l)}</button>`}
  </section>
  <section class="card">
    <div class="row"><h3 class="grow">Tiến độ cấp ${esc(lv.name)}</h3><span class="small mute">${lvDone}/${lv.lessons.length} bài</span></div>
    <div class="bar" style="margin-top:10px"><i style="width:${lvDone / lv.lessons.length * 100}%"></i></div>
    <p class="small mute" style="margin:10px 0 0">Mục tiêu cấp này: ${esc(lv.goal)}</p>
  </section>
  ${saveOK ? '' : '<p class="fb no">Trình duyệt này không cho lưu tiến độ. Hãy mở ứng dụng bằng Safari và thêm vào Màn hình chính.</p>'}`;
  el.onclick = e => { const b = e.target.closest('[data-step]'); if (!b) return; const k = b.dataset.step; k === 'srs' ? go('srs') : openLesson(L, k); };
}

/* ---------- Lộ trình ---------- */
function Path(el) {
  const cur = curLesson();
  el.innerHTML = `<p class="mute" style="margin-top:0">Mỗi bài chia thành ${'2–3'} buổi, mỗi buổi khoảng 30 phút: ôn thẻ từ, học lý thuyết và từ mới, làm bài tập, nghe, đọc, nói theo (shadowing) và tập viết. Có thể mở bất kỳ bài nào để học trước hoặc ôn lại.</p>` +
    LV.map(lv => {
      const d = lv.lessons.filter(lessonDone).length, days = lv.lessons.reduce((a, L) => a + chunksOf(L).length, 0);
      return `<button class="card lv ${cur.lv === lv ? 'cur' : ''}" data-lv="${lv.idx}" style="width:100%;text-align:left">
        <span class="badge">${esc(lv.name)}</span>
        <span class="grow"><b style="font-size:18px">${esc(lv.title)}</b><br><span class="small mute">${lv.lessons.length} bài · khoảng ${Math.round(days / 7)} tuần trong ứng dụng · ${d} bài đã xong</span>
        <span class="bar" style="display:block;margin-top:8px"><i style="width:${d / lv.lessons.length * 100}%"></i></span></span></button>`;
    }).join('') +
    `<details class="card"><summary>Vì sao lộ trình chia như vậy?</summary>
    <p>Thứ tự bài N5, N4 bám theo bộ <b>Minna no Nihongo</b> (bài 1–50), giáo trình được các trường và trung tâm tiếng Nhật ở Việt Nam dùng nhiều nhất, có đối chiếu <b>Genki</b>. Từ N3 trở lên, các mẫu ngữ pháp chọn theo bộ ôn thi <b>Soumatome</b> và <b>Shin Kanzen Master</b>.</p>
    <p>Thời gian "trong ứng dụng" là thời gian học hết phần cốt lõi. Để thi đỗ thật, mỗi cấp nên học kèm sách luyện thi ghi ở từng cấp; tổng thời gian ôn thi ước tính: N5 khoảng 4 tháng, N4 5 tháng, N3 7 tháng, N2 9 tháng, N1 12 tháng (với 30 phút/ngày đều đặn, mỗi người sẽ khác nhau).</p>
    <p class="small mute">Số chữ Hán và số từ ghi ở từng cấp là con số ước lượng các giáo trình hay dùng; kỳ thi JLPT không công bố danh sách chính thức từ năm 2010. Mô tả trình độ tham khảo trang chính thức jlpt.jp.</p></details>`;
  el.onclick = e => { const b = e.target.closest('[data-lv]'); if (b) push(x => Level(x, LV[+b.dataset.lv]), 'Cấp ' + LV[+b.dataset.lv].name); };
}
function Level(el, lv) {
  const cur = curLesson();
  el.innerHTML = `<section class="card"><h2 style="font-size:26px">${esc(lv.name)} · ${esc(lv.title)}</h2>
    <p>${esc(lv.goal)}</p><p class="small"><b>Giáo trình nên học kèm:</b> ${esc(lv.books)}</p><p class="small mute">Thời gian ôn thi ước tính: ${esc(lv.months)} (30 phút/ngày).</p></section>
    <ul class="lessons card">${lv.lessons.map(L => `<li><button data-l="${ALL.indexOf(L)}"><span class="num ${lessonDone(L) ? 'done' : L === cur ? 'cur' : ''}">${L.i + 1}</span>
      <span class="grow"><b>${esc(L.t)}</b><br><span class="small mute">${L.kana ? L.v.length + ' chữ' : L.g.length + ' mẫu ngữ pháp · ' + L.v.length + ' từ · ' + L.k.length + ' chữ Hán'} · ${secsOf(L).filter(s => isDone(L, s)).length}/${secsOf(L).length} phần</span></span></button></li>`).join('')}</ul>`;
  el.onclick = e => { const b = e.target.closest('[data-l]'); if (b) openLesson(ALL[+b.dataset.l]); };
}

/* ---------- Bài học ---------- */
function openLesson(L, sec) {
  push(el => Lesson(el, L, sec || secsOf(L).find(s => !isDone(L, s)) || 'ly'), L.lv.name + ' · Bài ' + (L.i + 1));
}
function Lesson(el, L, sec) {
  const secs = secsOf(L);
  el.innerHTML = `<h2 style="font-size:26px;margin-bottom:12px">${esc(L.t)}</h2>
    <div class="sectabs" role="toolbar" aria-label="Các phần của bài">${secs.map(s => `<button data-sec="${s}" aria-pressed="${s === sec}">${isDone(L, s) ? `<span class="ck">${I.check}</span>` : ''}${SEC[s][0]}</button>`).join('')}</div>
    <div id="sec"></div>
    ${ALL.indexOf(L) !== S.cur ? `<button class="btn ghost wide" id="setcur" style="margin-top:8px">Đặt bài này làm bài đang học</button>` : ''}`;
  const box = el.querySelector('#sec');
  const run = s => {
    if (cleanup) { cleanup(); cleanup = null; } stopSpeak();
    el.querySelectorAll('[data-sec]').forEach(b => b.setAttribute('aria-pressed', b.dataset.sec === s));
    box.innerHTML = '';
    const finish = (msg) => {
      markDone(L, s);
      const i = secs.indexOf(s), nx = secs.slice(i + 1).find(x => !isDone(L, x)) || secs.find(x => !isDone(L, x));
      el.querySelectorAll('[data-sec]').forEach(b => { if (b.dataset.sec === s && !b.querySelector('.ck')) b.insertAdjacentHTML('afterbegin', `<span class="ck">${I.check}</span>`); });
      const f = h(`<div class="fb ok">${esc(msg || 'Đã xong phần ' + SEC[s][0] + '.')}</div><div class="row" style="margin-top:10px">${nx ? `<button class="btn grow" data-next="${nx}">Tiếp: ${SEC[nx][0]}</button>` : ''}<button class="btn alt grow" data-home>Về Hôm nay</button></div>`);
      f.onclick = e => { if (e.target.closest('[data-next]')) run(e.target.closest('[data-next]').dataset.next); if (e.target.closest('[data-home]')) go('today'); };
      box.append(f); f.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    ({ ly: Theory, tv: Vocab, bt: Exercise, ng: Listening, doc: Reading, noi: Speaking, viet: Writing })[s](box, L, finish);
  };
  el.querySelector('.sectabs').onclick = e => { const b = e.target.closest('[data-sec]'); if (b) run(b.dataset.sec); };
  const sc = el.querySelector('#setcur'); if (sc) sc.onclick = () => { S.cur = ALL.indexOf(L); save(); sc.remove(); toast('Đã đặt làm bài đang học.'); };
  run(sec);
}
const doneBtn = (box, label, fin) => { const b = h(`<button class="btn wide" style="margin-top:6px">${label}</button>`).firstChild; b.onclick = () => { b.remove(); fin(); }; box.append(b); };
const nl = s => esc(s).replace(/\n/g, '<br>');

function Theory(box, L, fin) {
  if (L.kana) {
    box.innerHTML = `<div class="note">${nl(L.n)}</div>` + L.rows.map(r => `<div class="kana ${r.length === 3 ? 'y' : ''}" style="margin-bottom:8px">${r.map(([k, ro]) => `<button data-say="${esc(k)}"><span class="c">${esc(k)}</span><span class="r">${ro}</span></button>`).join('')}</div>`).join('') +
      `<p class="small mute">Chạm vào từng chữ để nghe. Đọc to theo, rồi sang phần Viết để tập viết.</p>`;
    return doneBtn(box, 'Đã thuộc mặt chữ', () => fin('Các chữ này đã được thêm vào Ôn thẻ.'));
  }
  box.innerHTML = L.g.map((g, gi) => `<section class="card"><div class="gp">${esc(g.p)}</div><b>${esc(g.m)}</b>
    ${g.n ? `<div class="note">${esc(g.n)}</div>` : ''}
    ${g.e.map(e => `<div class="ex">${sayBtn(e.jp)}<div class="grow"><div class="t">${esc(showJp(L, e)).replace(/\[/g, '').replace(/\]/g, '').replace(esc(e.blank), `<mark>${esc(e.blank)}</mark>`)}</div>${e.kana ? `<div class="k">${esc(e.kana)}</div>` : ''}<div class="v">${esc(e.vn)}</div></div></div>`).join('')}</section>`).join('') +
    `<p class="small mute">Cách học: đọc nghĩa mẫu câu, nghe từng ví dụ 2–3 lần, che phần tiếng Việt và tự dịch, rồi tự đặt một câu mới với mẫu đó.</p>`;
  doneBtn(box, 'Đã hiểu lý thuyết', fin);
}

function Vocab(box, L, fin) {
  box.innerHTML = `<section class="card"><h3>Từ vựng</h3><table class="vocab"><tbody>${L.v.map(v => `<tr><td style="width:52px">${sayBtn(v.r && !/[〜\/]/.test(v.r) ? v.r : v.w)}</td><td><span class="w">${v.r ? `<ruby>${esc(v.w)}<rt>${esc(v.r)}</rt></ruby>` : esc(v.w)}</span></td><td>${esc(v.m)}</td></tr>`).join('')}</tbody></table></section>
  <section class="card"><h3 style="margin-bottom:10px">Chữ Hán</h3><div class="kgrid">${L.k.map(k => `<div class="kc"><div class="c">${esc(k.c)}</div><b>${esc(k.m)}</b><div class="small mute jp">${esc(k.r)}</div>${k.x ? `<div class="small jp" style="margin-top:4px">${esc(k.x)}</div>` : ''}</div>`).join('')}</div>
  <p class="small mute">Âm On (chữ Katakana) là âm Hán, thường dùng trong từ ghép; âm Kun (chữ Hiragana) là âm thuần Nhật, thường đứng một mình.</p></section>`;
  doneBtn(box, 'Đưa vào thẻ ôn và hoàn thành', () => fin(`Đã thêm từ và chữ Hán của bài vào Ôn thẻ. Ngày mai thẻ sẽ hiện ra để ôn.`));
}

/* ---------- Ngân hàng câu hỏi ---------- */
const levelPool = lv => lv.lessons.flatMap(L => L.kana ? L.v.concat(L.w) : L.v);
const opts = (right, pool, key, n = 4) => { const o = [right]; for (const x of shuffle(pool)) { if (o.length >= n) break; if (x[key] && !o.some(y => y[key] === x[key])) o.push(x); } return shuffle(o); };
function makeQuiz(Ls, n, kinds) {
  const qs = [];
  Ls.forEach(L => {
    const pool = levelPool(L.lv), words = L.kana ? L.v.concat(L.w) : L.v;
    const exs = L.ex, blanks = L.lv.lessons.flatMap(x => x.ex).map(e => e.blank).filter(Boolean);
    if (kinds.includes('v')) words.forEach(v => {
      const o = opts(v, pool, 'm');
      qs.push(Math.random() < .5 ? { t: 'mc', p: v.w, say: v.r && !/[〜\/]/.test(v.r) ? v.r : v.w, jp: true, o: o.map(x => x.m), a: o.indexOf(v), ex: v.w + (v.r ? ' (' + v.r + ')' : '') + ' = ' + v.m, h: 'Nghĩa của từ này là gì?' }
        : { t: 'mc', p: v.m, vn: true, o: o.map(x => x.w), oj: true, a: o.indexOf(v), ex: v.m + ' = ' + v.w, h: 'Chọn từ tiếng Nhật đúng' });
    });
    if (kinds.includes('k')) L.k.forEach(k => { const o = opts(k, L.lv.lessons.flatMap(x => x.k), 'm'); qs.push({ t: 'mc', p: k.c, jp: true, o: o.map(x => x.m), a: o.indexOf(k), ex: k.c + ': ' + k.m + ' (' + k.r + ')', h: 'Chữ Hán này nghĩa là gì?' }); });
    if (kinds.includes('g')) exs.forEach(e => {
      if (!e.blank) return;
      const o = shuffle([e.blank, ...pick([...new Set(blanks.filter(b => b !== e.blank))], 3)]);
      qs.push({ t: 'mc', p: (keepSpace(L) ? e.raw : e.raw.replace(/\s+/g, '')).replace(/\[[^\]]*\]/, '（＿＿）'), jp: true, o, oj: true, a: o.indexOf(e.blank), ex: e.jp + ' — ' + e.vn, h: 'Điền vào chỗ trống: ' + e.vn });
    });
    if (kinds.includes('o')) exs.concat(L.r ? [] : []).forEach(e => { if (e.chunks.length >= 3 && e.chunks.length <= 8) qs.push({ t: 'order', p: e.vn, ch: e.chunks, ans: e.jp, ex: e.jp, sp: keepSpace(L) }); });
    if (kinds.includes('kr')) words.filter(v => v.r && !/[〜\/(]/.test(v.r) && /[\u4e00-\u9fff]/.test(v.w)).forEach(v => { const o = opts(v, pool.filter(x => x.r && !/[〜\/(]/.test(x.r)), 'r'); qs.push({ t: 'mc', p: v.w, jp: true, o: o.map(x => x.r), oj: true, a: o.indexOf(v), ex: v.w + ' đọc là ' + v.r + ' (' + v.m + ')', h: 'Cách đọc đúng là?' }); });
  });
  return pick(qs, n);
}
function makeListen(Ls, n, dictN) {
  const qs = [];
  Ls.forEach(L => {
    const pool = levelPool(L.lv), sentPool = L.lv.lessons.flatMap(x => x.ex);
    (L.kana ? L.v.concat(L.w) : L.v).forEach(v => { const o = opts(v, pool, 'm'); qs.push({ t: 'mc', p: '', say: v.r && !/[〜\/(]/.test(v.r) ? v.r : v.w, auto: true, o: o.map(x => x.m), a: o.indexOf(v), ex: v.w + ' = ' + v.m, h: 'Nghe và chọn nghĩa đúng' }); });
    L.ex.forEach(e => { const o = opts(e, sentPool, 'vn'); qs.push({ t: 'mc', p: '', say: e.jp, auto: true, o: o.map(x => x.vn), a: o.indexOf(e), ex: e.jp + ' — ' + e.vn, h: 'Nghe câu và chọn nghĩa đúng' }); });
  });
  const out = pick(qs, n);
  const dic = pick(Ls.flatMap(L => L.kana ? L.w.map(w => ({ jp: w.w, kana: '', vn: w.m })) : L.ex.filter(e => e.jp.length <= 26)), dictN);
  dic.forEach(e => out.push({ t: 'type', say: e.jp, ans: [e.jp, e.kana].filter(Boolean), ex: e.jp + (e.kana ? ' (' + e.kana + ')' : '') + ' — ' + e.vn, h: 'Nghe và viết lại (gõ bằng bàn phím tiếng Nhật)' }));
  return out;
}

/* ---------- Bộ chạy câu hỏi ---------- */
function runQuiz(box, qs, onEnd) {
  let i = 0, right = 0; const wrong = [];
  const next = () => {
    if (i >= qs.length) return end();
    const q = qs[i];
    box.innerHTML = `<div class="card q"><div class="prog"><span>Câu ${i + 1}/${qs.length}</span><span>Đúng ${right}</span></div><div class="bar"><i style="width:${i / qs.length * 100}%"></i></div>
      <p class="mute small" style="margin:12px 0 0">${esc(q.h || 'Sắp xếp thành câu đúng: ')}</p>
      ${q.t === 'order' ? `<div class="prompt vn">${esc(q.p)}</div>` : q.p ? `<div class="prompt ${q.vn ? 'vn' : ''}">${esc(q.p)}</div>` : ''}
      ${q.say ? `<div class="row" style="margin:8px 0 14px"><button class="btn alt" data-play>${I.sound} Nghe</button><button class="btn ghost small" data-slow>Nghe chậm</button></div>` : ''}
      <div id="qa"></div><div id="fb"></div></div>`;
    const qa = box.querySelector('#qa'), fb = box.querySelector('#fb');
    if (q.say) { box.querySelector('[data-play]').onclick = () => speak(q.say); box.querySelector('[data-slow]').onclick = () => speak(q.say, 0.6); if (q.auto || q.t === 'type') speak(q.say); }
    const after = (ok, msg) => {
      if (ok) right++; else wrong.push(q);
      fb.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? 'Đúng rồi!' : 'Chưa đúng.'} ${esc(msg || q.ex || '')}</div><button class="btn wide" style="margin-top:10px" data-n>${i + 1 < qs.length ? 'Câu tiếp' : 'Xem kết quả'}</button>`;
      fb.querySelector('[data-n]').onclick = () => { i++; next(); }; fb.querySelector('[data-n]').focus();
    };
    if (q.t === 'mc') {
      qa.innerHTML = `<div class="opts">${q.o.map((o, k) => `<button class="${q.oj ? 'jp' : ''}" data-o="${k}">${esc(o)}</button>`).join('')}</div>`;
      qa.onclick = e => { const b = e.target.closest('[data-o]'); if (!b || qa.dataset.x) return; qa.dataset.x = 1; const k = +b.dataset.o; qa.querySelectorAll('[data-o]')[q.a].classList.add('right'); if (k !== q.a) b.classList.add('wrong'); after(k === q.a); };
    } else if (q.t === 'order') {
      const pieces = shuffle(q.ch.map((c, k) => ({ c, k }))); const got = [];
      const draw = () => { qa.innerHTML = `<div class="slot chips jp" id="got">${got.map((p, k) => `<button data-g="${k}">${esc(p.c)}</button>`).join('') || '<span class="mute small" style="padding:10px">Chạm các cụm từ bên dưới theo đúng thứ tự</span>'}</div><div class="chips">${pieces.map((p, k) => got.includes(p) ? '' : `<button data-p="${k}">${esc(p.c)}</button>`).join('')}</div><button class="btn wide" style="margin-top:12px" data-chk ${got.length < q.ch.length ? 'disabled' : ''}>Kiểm tra</button>`; };
      draw();
      qa.onclick = e => {
        if (qa.dataset.x) return;
        const p = e.target.closest('[data-p]'), g = e.target.closest('[data-g]');
        if (p) { got.push(pieces[+p.dataset.p]); draw(); } else if (g) { got.splice(+g.dataset.g, 1); draw(); }
        else if (e.target.closest('[data-chk]')) { qa.dataset.x = 1; const s = got.map(x => x.c).join(''); after(norm(s) === norm(q.ans), 'Đáp án: ' + q.ex); }
      };
    } else {
      qa.innerHTML = `<input class="txt jp" lang="ja" autocomplete="off" autocapitalize="off" placeholder="Gõ câu nghe được…" aria-label="Câu nghe được"><div class="row" style="margin-top:10px"><button class="btn grow" data-chk>Kiểm tra</button><button class="btn ghost" data-skip>Xem đáp án</button></div>`;
      const inp = qa.querySelector('input');
      qa.onclick = e => {
        if (qa.dataset.x) return;
        if (e.target.closest('[data-chk]')) { qa.dataset.x = 1; const sc = Math.max(...q.ans.map(a => { const x = norm(inp.value), y = norm(a); return y ? lcs(x, y) / Math.max(x.length, y.length) : 0; })); after(sc >= 0.85, `Giống ${Math.round(sc * 100)}%. Đáp án: ${q.ex}`); }
        if (e.target.closest('[data-skip]')) { qa.dataset.x = 1; after(false, 'Đáp án: ' + q.ex); }
      };
    }
  };
  const end = () => {
    const pct = Math.round(right / qs.length * 100);
    box.innerHTML = `<div class="card" style="text-align:center"><div class="big">${pct}%</div><p>Đúng ${right}/${qs.length} câu. ${pct >= 80 ? 'Rất tốt!' : pct >= 60 ? 'Khá tốt, ôn lại các câu sai nhé.' : 'Cần ôn lại lý thuyết và làm lại.'}</p>
      ${wrong.length ? `<details style="text-align:left"><summary>Xem lại ${wrong.length} câu sai</summary><ul class="ol">${wrong.map(q => `<li class="jp">${esc(q.ex)}</li>`).join('')}</ul></details>` : ''}
      <button class="btn alt wide" data-again style="margin-top:10px">Làm lại đề khác</button></div>`;
    box.querySelector('[data-again]').onclick = () => onEnd(pct, true);
    onEnd(pct, false);
  };
  if (!qs.length) { box.innerHTML = '<p class="mute">Chưa có câu hỏi cho phần này.</p>'; return onEnd(100, false); }
  next();
}

function Exercise(box, L, fin) {
  const start = () => runQuiz(box, makeQuiz([L], L.kana ? 12 : 12, L.kana ? ['v'] : ['v', 'k', 'g', 'o', 'kr']), (pct, again) => {
    if (again) return start();
    S.best[L.id + ':bt'] = Math.max(S.best[L.id + ':bt'] || 0, pct); save();
    if (pct >= 60) fin('Đạt ' + pct + '%. Đã hoàn thành phần Bài tập.'); else toast('Cần đạt từ 60% để hoàn thành. Bấm "Làm lại đề khác".');
  });
  start();
}
function Listening(box, L, fin) {
  const start = () => runQuiz(box, makeListen([L], L.kana ? 8 : 6, 2), (pct, again) => {
    if (again) return start();
    if (pct >= 50) fin('Nghe đạt ' + pct + '%.'); else toast('Nghe lại và làm đề khác nhé.');
  });
  box.innerHTML = `<div class="card"><p style="margin-top:0">Phần Nghe gồm câu nghe chọn nghĩa và câu nghe chép lại (chính tả). Nên đeo tai nghe. Nghe lần đầu không nhìn chữ; nghe chưa ra thì bấm "Nghe chậm".</p><p class="small mute">Câu chép lại: gõ bằng bàn phím tiếng Nhật (trên iPhone: Cài đặt > Cài đặt chung > Bàn phím > Thêm bàn phím > Tiếng Nhật – Kana hoặc Romaji).</p><button class="btn wide">Bắt đầu nghe</button></div>`;
  box.querySelector('button').onclick = start;
}

function Reading(box, L, fin) {
  const r = L.r; if (!r) { box.innerHTML = '<p>Bài này chưa có bài đọc.</p>'; return doneBtn(box, 'Bỏ qua', fin); }
  box.innerHTML = `<div class="card"><div class="row"><h3 class="grow">Bài đọc</h3><button class="btn alt small" data-p>${I.sound} Nghe cả bài</button><button class="btn ghost small" data-s>Chậm</button></div>
    <p class="read" lang="ja">${esc(showJp(L, r))}</p>${r.kana ? `<p class="small mute jp">${esc(r.kana)}</p>` : ''}
    <details><summary>Xem bản dịch</summary><p>${esc(r.vn)}</p></details>
    <ol class="ol small"><li>Đọc thầm, đoán ý chính trước khi xem dịch.</li><li>Nghe cả bài, dò theo chữ.</li><li>Đọc to 2 lần. Từ nào chưa biết thì xem lại phần Từ vựng.</li><li>Tóm tắt lại bằng 1–2 câu tiếng Nhật (nói hoặc viết ra vở).</li></ol></div>`;
  box.querySelector('[data-p]').onclick = () => speak(r.jp); box.querySelector('[data-s]').onclick = () => speak(r.jp, 0.65);
  doneBtn(box, 'Đã đọc hiểu bài này', fin);
}

/* ---------- Nói & Shadowing ---------- */
function Speaking(box, L, fin) {
  const items = L.kana ? L.w.map(w => ({ jp: w.w, kana: '', vn: w.m, spaced: w.w })) : L.ex.concat(L.r ? [L.r] : []);
  let speed = S.rate, hide = false, reps = 2, mode = 'lap', running = false, audioURL = '';
  box.innerHTML = `<div class="card"><h3>Shadowing là gì?</h3><p style="margin-bottom:6px">Shadowing ("nói đuổi") là nghe câu mẫu và nói lặp lại ngay theo, bắt chước cả ngữ điệu, tốc độ. Đây là cách luyện phát âm, nghe và phản xạ nói hiệu quả nhất khi tự học.</p>
    <ol class="ol small"><li>Nghe câu mẫu 1–2 lần, hiểu nghĩa.</li><li>Nghe và nhẩm thầm theo.</li><li>Chế độ <b>Nghe rồi nhắc lại</b>: máy đọc, dừng cho mình nói lại.</li><li>Chế độ <b>Nói đuổi</b>: nói cùng lúc với máy, chậm hơn nửa nhịp.</li><li>Ẩn chữ, ghi âm giọng mình, nghe lại để so sánh.</li></ol></div>
  <div class="stage" id="stage"><div class="cue" id="cue">Sẵn sàng</div><div class="s" id="sline" lang="ja">${esc(showJp(L, items[0]))}</div><div class="small" id="svn" style="opacity:.75">${esc(items[0].vn)}</div></div>
  <div class="card" style="margin-top:14px">
    <div class="row"><label class="grow small" for="spd">Tốc độ: <b id="spdv">${speed.toFixed(2)}</b></label><input id="spd" class="sl" type="range" min="0.5" max="1.2" step="0.05" value="${speed}"></div>
    <div class="row" style="margin-top:10px">
      <select id="mode" class="txt grow" aria-label="Chế độ"><option value="lap">Nghe rồi nhắc lại</option><option value="sha">Nói đuổi (cùng lúc)</option></select>
      <select id="reps" class="txt" style="width:auto" aria-label="Số lần lặp"><option value="1">1 lần/câu</option><option value="2" selected>2 lần/câu</option><option value="3">3 lần/câu</option></select></div>
    <div class="row" style="margin-top:10px"><label class="row small"><input type="checkbox" id="hide" style="width:22px;height:22px"> Ẩn chữ</label>
      ${canRec() ? `<label class="row small"><input type="checkbox" id="recck" style="width:22px;height:22px"> Ghi âm giọng mình</label>` : ''}</div>
    <button class="btn wide" id="go" style="margin-top:12px">${I.play} Bắt đầu shadowing ${items.length} câu</button>
    <div id="myrec"></div>
    <p class="small mute">Mẹo: đeo tai nghe khi ghi âm để tiếng máy không lẫn vào giọng mình.</p></div>
  <div class="card"><h3>Luyện nói từng câu</h3><p class="small mute">${canListen() ? 'Bấm micro rồi đọc câu; máy sẽ chấm độ giống.' : 'Máy này chưa cho phép nhận giọng nói tại đây. Hãy nghe, đọc to và tự đánh giá.'}</p>
    <div id="lines">${items.map((e, k) => `<div class="ex">${sayBtn(e.jp)}<div class="grow"><div class="t">${esc(showJp(L, e))}</div><div class="v">${esc(e.vn)}</div><div class="small" id="res${k}"></div></div>${canListen() ? `<button class="ic red" data-mic="${k}" aria-label="Nói câu này">${I.mic}</button>` : ''}</div>`).join('')}</div></div>`;
  const $$ = s => box.querySelector(s);
  $$('#spd').oninput = e => { speed = +e.target.value; $$('#spdv').textContent = speed.toFixed(2); };
  $$('#mode').onchange = e => mode = e.target.value;
  $$('#reps').onchange = e => reps = +e.target.value;
  $$('#hide').onchange = e => { hide = e.target.checked; $$('#sline').classList.toggle('hid', hide); $$('#svn').classList.toggle('hid', hide); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const stopAll = async () => { running = false; stopSpeak(); if (rec) { audioURL = await recStop(); showRec(); } $$('#go').innerHTML = I.play + ' Bắt đầu lại'; };
  const showRec = () => { if (audioURL) $$('#myrec').innerHTML = `<p class="small" style="margin:12px 0 4px"><b>Giọng của mình:</b></p><audio controls src="${audioURL}" style="width:100%"></audio>`; };
  cleanup = () => { running = false; if (rec) recStop(); };
  $$('#go').onclick = async () => {
    if (running) return stopAll();
    running = true; $$('#go').innerHTML = I.stop + ' Dừng';
    if ($$('#recck')?.checked) { try { await recStart(); } catch (e) { toast('Không mở được micro. Vẫn luyện bình thường.'); } }
    for (let k = 0; k < items.length && running; k++) {
      const e = items[k]; $$('#sline').textContent = showJp(L, e); $$('#svn').textContent = e.vn;
      for (let r = 0; r < reps && running; r++) {
        $$('#cue').textContent = mode === 'lap' ? `Nghe kỹ (${r + 1}/${reps})` : `Nói cùng máy (${r + 1}/${reps})`;
        await speak(e.jp, speed);
        if (!running) break;
        if (mode === 'lap') { $$('#cue').textContent = 'Đến lượt mình nói!'; await wait(Math.max(1800, speakText(e.jp).length * 260 / speed + 600)); }
        else await wait(700);
      }
    }
    if (running) { await stopAll(); $$('#cue').textContent = 'Xong một lượt. Thử ẩn chữ và làm lại!'; markOk(); }
  };
  let said = 0; const markOk = () => { if (!isDone(L, 'noi')) doneOnce(); };
  let doneFlag = false; const doneOnce = () => { if (doneFlag) return; doneFlag = true; fin('Đã luyện nói xong bài này. Ngày mai shadowing lại 1 lượt để nhớ lâu.'); };
  $$('#lines').onclick = async e => {
    const b = e.target.closest('[data-mic]'); if (!b) return;
    const k = +b.dataset.mic, it = items[k], out = $$('#res' + k);
    out.textContent = 'Đang nghe… hãy đọc câu'; b.disabled = true;
    try {
      const s = await listen(); const sc = sim(s, [it.jp, it.kana].filter(Boolean));
      out.innerHTML = s ? `<span class="tag ${sc >= 75 ? 'ok' : sc >= 50 ? '' : 'red'}">Giống ${sc}%</span> <span class="mute jp">Máy nghe được: ${esc(s.split('|')[0])}</span>` : 'Chưa nghe rõ, thử lại gần micro hơn.';
      if (sc >= 60 && ++said >= Math.min(3, items.length)) doneOnce();
    } catch (err) { out.textContent = 'Chưa nhận được giọng nói. Hãy cho phép dùng micro hoặc tự đánh giá.'; }
    b.disabled = false;
  };
  doneBtn(box, 'Đã luyện nói xong', doneOnce);
}

/* ---------- Viết ---------- */
function Writing(box, L, fin) {
  const chars = L.kana ? L.rows.flat().map(([k, r]) => ({ c: k, m: r })) : L.k.map(k => ({ c: k.c, m: k.m + ' · ' + k.r }));
  let i = 0, ghost = true;
  box.innerHTML = `<div class="card"><div class="row"><h3 class="grow">Tập viết chữ</h3><span class="small mute" id="wi"></span></div>
    <p class="small mute">Viết theo nét mờ bằng ngón tay 3 lần, rồi tắt "Hiện chữ mẫu" và viết lại theo trí nhớ. Thứ tự nét chuẩn: trên trước dưới sau, trái trước phải sau, ngang trước sổ sau.</p>
    <div class="pad"><canvas id="bg"></canvas><canvas id="fg" aria-label="Ô tập viết"></canvas></div>
    <p style="text-align:center;margin:8px 0" id="wm"></p>
    <div class="row"><button class="btn ghost small" id="prev">Chữ trước</button><button class="btn alt small grow" id="clr">Xóa</button><button class="btn ghost small" id="gh">Ẩn chữ mẫu</button><button class="btn small" id="nx">Chữ sau</button></div></div>
    ${L.kana ? '' : `<div class="card"><h3>Viết câu</h3><p class="small mute">Đọc câu tiếng Việt, tự viết câu tiếng Nhật ra vở hoặc gõ vào ô, rồi xem đáp án.</p><div id="sent"></div></div>`}`;
  const bg = box.querySelector('#bg'), fg = box.querySelector('#fg');
  const setup = () => {
    if (!fg.isConnected) return;
    const r = fg.getBoundingClientRect(), dpr = devicePixelRatio || 1;
    [bg, fg].forEach(c => { c.width = r.width * dpr; c.height = r.height * dpr; c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); });
    drawBg();
  };
  const drawBg = () => {
    const c = bg.getContext('2d'), w = bg.getBoundingClientRect().width; c.clearRect(0, 0, w, w);
    c.strokeStyle = 'rgba(128,128,128,.35)'; c.setLineDash([6, 6]); c.lineWidth = 1;
    c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, w); c.moveTo(0, w / 2); c.lineTo(w, w / 2); c.stroke(); c.setLineDash([]);
    if (ghost) { c.fillStyle = 'rgba(215,55,43,.18)'; c.font = `${w * 0.78}px "Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(chars[i].c, w / 2, w / 2 + w * 0.03); }
    box.querySelector('#wi').textContent = `${i + 1}/${chars.length}`; box.querySelector('#wm').innerHTML = `<b class="jp" style="font-size:22px">${esc(chars[i].c)}</b> <span class="mute">${esc(chars[i].m)}</span> ` + sayBtn(chars[i].c);
  };
  const clear = () => { const w = fg.getBoundingClientRect().width; fg.getContext('2d').clearRect(0, 0, w, w); };
  let drawing = false, last = null;
  const pos = e => { const r = fg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  fg.onpointerdown = e => { drawing = true; last = pos(e); fg.setPointerCapture(e.pointerId); };
  fg.onpointermove = e => { if (!drawing) return; const p = pos(e), c = fg.getContext('2d'); c.strokeStyle = getComputedStyle(document.body).color; c.lineWidth = 9; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(...last); c.lineTo(...p); c.stroke(); last = p; };
  fg.onpointerup = fg.onpointercancel = () => drawing = false;
  box.querySelector('#clr').onclick = clear;
  box.querySelector('#gh').onclick = e => { ghost = !ghost; e.target.textContent = ghost ? 'Ẩn chữ mẫu' : 'Hiện chữ mẫu'; drawBg(); };
  box.querySelector('#nx').onclick = () => { i = (i + 1) % chars.length; clear(); drawBg(); };
  box.querySelector('#prev').onclick = () => { i = (i - 1 + chars.length) % chars.length; clear(); drawBg(); };
  requestAnimationFrame(setup);
  const ro = new ResizeObserver(() => setup()); ro.observe(fg);
  cleanup = () => ro.disconnect();
  if (!L.kana) {
    const sent = box.querySelector('#sent');
    sent.innerHTML = pick(L.ex, 3).map((e, k) => `<div class="ex"><div class="grow"><b>${esc(e.vn)}</b><input class="txt jp" lang="ja" style="margin-top:8px" aria-label="Câu tiếng Nhật" autocomplete="off"><details><summary class="small">Xem đáp án</summary><div class="t">${esc(e.jp)}</div>${e.kana ? `<div class="k">${esc(e.kana)}</div>` : ''}</details></div></div>`).join('');
  }
  doneBtn(box, 'Đã tập viết xong', fin);
}

/* ---------- Ôn thẻ ---------- */
function Srs(el) {
  const due = dueCards(), total = Object.keys(S.srs).length;
  if (!due.length) {
    el.innerHTML = `<div class="card" style="text-align:center"><div class="big">${total}</div><p>thẻ đang được ôn. Hôm nay không còn thẻ đến hạn.</p><p class="small mute">Thẻ mới được thêm khi học xong phần "Từ vựng & Kanji" (hoặc phần Lý thuyết của bài Kana). Máy tự xếp lịch: nhớ tốt thì thẻ cách lâu mới gặp lại, quên thì gặp lại ngay.</p><button class="btn wide" data-tab="today">Về Hôm nay</button></div>`;
    return;
  }
  const queue = due.slice(0, 30); let k = 0;
  const draw = () => {
    if (k >= queue.length) { el.innerHTML = `<div class="card" style="text-align:center"><div class="big">Xong</div><p>Đã ôn ${queue.length} thẻ. ${dueCards().length ? 'Vẫn còn ' + dueCards().length + ' thẻ, có thể ôn tiếp.' : ''}</p><div class="row"><button class="btn grow" data-tab="today">Về Hôm nay</button>${dueCards().length ? '<button class="btn alt grow" data-tab="srs">Ôn tiếp</button>' : ''}</div></div>`; return; }
    const c = CARD[queue[k]];
    el.innerHTML = `<div class="prog"><span>Thẻ ${k + 1}/${queue.length}</span><span>${due.length} thẻ đến hạn</span></div><div class="bar"><i style="width:${k / queue.length * 100}%"></i></div>
      <div class="card flash" style="margin-top:12px"><div class="f">${esc(c.f)}</div><div id="bk" hidden><div class="jp mute">${esc(c.r)}</div><div class="b">${esc(c.m)}</div></div>${sayBtn(c.r && !/[〜\/(・]/.test(c.r) ? c.r : c.f)}</div>
      <button class="btn wide" id="flip">Lật thẻ (tự nhớ nghĩa trước)</button>
      <div class="grade" id="gr" hidden><button class="g0" data-g="0">Quên<br><small>gặp lại ngay</small></button><button class="g1" data-g="1">Khó</button><button class="g2" data-g="2">Nhớ</button><button class="g3" data-g="3">Dễ</button></div>`;
    el.querySelector('#flip').onclick = e => { el.querySelector('#bk').hidden = false; el.querySelector('#gr').hidden = false; e.target.remove(); if (c.r || /[\u3040-\u30ff]/.test(c.f)) speak(c.r && !/[〜\/(・]/.test(c.r) ? c.r : c.f); };
    el.querySelector('#gr').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; const g = +b.dataset.g; grade(queue[k], g); if (g === 0) queue.push(queue[k]); k++; draw(); };
  };
  draw();
}

/* ---------- Luyện thi tổng hợp ---------- */
function Test(el) {
  el.innerHTML = `<p class="mute" style="margin-top:0">Đề trộn ngẫu nhiên từ các bài của một cấp, giống dạng đề JLPT: từ vựng, chữ Hán, ngữ pháp, sắp xếp câu, nghe hiểu. Làm sau mỗi 5 bài hoặc khi học xong cả cấp.</p>` +
    LV.map(lv => { const b = S.best['test:' + lv.id]; return `<div class="card"><div class="row"><span class="tag ${b >= 80 ? 'ok' : ''}">${esc(lv.name)}</span><b class="grow">${esc(lv.title)}</b>${b != null ? `<span class="small mute">Cao nhất ${b}%</span>` : ''}</div>
      <div class="row" style="margin-top:10px"><button class="btn small grow" data-t="${lv.idx}:q">Đề 20 câu</button><button class="btn alt small grow" data-t="${lv.idx}:l">Nghe 10 câu</button></div></div>`; }).join('');
  el.onclick = e => {
    const b = e.target.closest('[data-t]'); if (!b) return;
    const [li, kind] = b.dataset.t.split(':'), lv = LV[+li];
    const learned = lv.lessons.filter(L => secsOf(L).some(s => isDone(L, s)));
    const Ls = learned.length >= 2 ? learned : lv.lessons;
    push(box => {
      const go2 = () => runQuiz(box, kind === 'q' ? makeQuiz(Ls, 20, lv.id === 'kana' ? ['v'] : ['v', 'k', 'g', 'o', 'kr']) : makeListen(Ls, 8, 2), (pct, again) => {
        if (again) return go2(); S.best['test:' + lv.id] = Math.max(S.best['test:' + lv.id] || 0, pct); save();
      });
      box.insertAdjacentHTML('beforebegin', '');
      go2();
    }, (kind === 'q' ? 'Đề ' : 'Nghe ') + lv.name + (learned.length >= 2 ? ' · các bài đã học' : ' · cả cấp'));
  };
}

/* ---------- Cài đặt ---------- */
function Settings(el) {
  const vs = voices.map(v => `<option ${v.name === S.voice ? 'selected' : ''}>${esc(v.name)}</option>`).join('');
  const totalMin = Math.round(Object.values(S.days).reduce((a, b) => a + b, 0)), daysN = Object.keys(S.days).length;
  el.innerHTML = `
  <section class="card"><h3>Thống kê</h3><div class="row" style="margin-top:10px;gap:22px"><div><div class="big">${daysN}</div><span class="small mute">ngày đã học</span></div><div><div class="big">${totalMin}</div><span class="small mute">phút tổng cộng</span></div><div><div class="big">${ALL.filter(lessonDone).length}</div><span class="small mute">bài đã xong</span></div></div></section>
  <section class="card"><h3>Giọng đọc</h3>
    <label class="small" for="vc">Giọng tiếng Nhật</label><select id="vc" class="txt"><option value="">Tự chọn</option>${vs}</select>
    ${voices.length ? '' : '<p class="small mute">Chưa thấy giọng tiếng Nhật. Trên iPhone: Cài đặt > Trợ năng > Nội dung được đọc > Giọng nói > Tiếng Nhật, tải giọng Kyoko (Nâng cao).</p>'}
    <label class="small" for="rt" style="display:block;margin-top:10px">Tốc độ đọc mặc định: <b id="rtv">${S.rate}</b></label><input id="rt" class="sl" type="range" min="0.5" max="1.2" step="0.05" value="${S.rate}">
    <button class="btn alt" style="margin-top:10px" data-say="こんにちは。いっしょに にほんご を べんきょう しましょう。">${I.sound} Nghe thử</button>
    <label class="small" for="gl" style="display:block;margin-top:14px">Mục tiêu mỗi ngày (phút)</label><select id="gl" class="txt">${[15, 20, 30, 45, 60].map(n => `<option ${n === S.goal ? 'selected' : ''}>${n}</option>`).join('')}</select></section>
  <section class="card"><h3>Cài lên iPhone như một ứng dụng</h3><ol class="ol"><li>Mở trang này bằng <b>Safari</b>.</li><li>Bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên lên) ở thanh dưới.</li><li>Chọn <b>Thêm vào MH chính</b>, rồi bấm <b>Thêm</b>.</li><li>Biểu tượng "Nhật ngữ" hiện trên màn hình chính; mở từ đó để học hằng ngày, tiến độ được lưu ngay trên máy.</li></ol></section>
  <section class="card"><h3>Sao lưu tiến độ</h3><p class="small mute">Tiến độ lưu trên máy này. Thỉnh thoảng sao chép mã sao lưu, dán vào Ghi chú để phòng khi đổi máy.</p>
    <div class="row"><button class="btn alt grow" id="cp">Sao chép mã sao lưu</button></div>
    <textarea id="bk" class="txt" rows="3" style="margin-top:10px;font-size:14px" placeholder="Dán mã sao lưu vào đây để khôi phục"></textarea><button class="btn ghost wide" id="rs" style="margin-top:8px">Khôi phục từ mã</button></section>
  <section class="card"><h3>Phương pháp học trong ứng dụng</h3>
    <details><summary>Lặp lại ngắt quãng (thẻ ôn)</summary><p>Từ và chữ Hán được nhắc lại đúng lúc sắp quên: nhớ tốt thì giãn 1, 3, 7, 15… ngày; quên thì ôn lại ngay. Đây là cách các ứng dụng như Anki dùng để nhớ từ lâu dài với ít thời gian.</p></details>
    <details><summary>Chủ động nhớ lại</summary><p>Luôn tự nhớ nghĩa trước khi lật thẻ, tự dịch trước khi xem đáp án. Việc cố nhớ ra giúp nhớ lâu hơn đọc lại nhiều lần.</p></details>
    <details><summary>Shadowing</summary><p>Nghe câu mẫu và nói đuổi theo để luyện phát âm, ngữ điệu, phản xạ nghe nói. Mỗi bài nên shadowing ít nhất 2 lượt, lượt sau ẩn chữ.</p></details>
    <details><summary>Học theo cụm 30 phút</summary><p>Mỗi buổi: 8 phút ôn thẻ, phần còn lại học mới theo thứ tự Lý thuyết → Từ vựng → Bài tập → Nghe → Đọc → Nói → Viết. Học đều mỗi ngày quan trọng hơn học dồn.</p></details>
    <details><summary>Giáo trình tham khảo</summary><ul class="ol small"><li>Minna no Nihongo Sơ cấp I, II (3A Corporation) — N5, N4</li><li>Genki I, II (The Japan Times) — N5, N4</li><li>Soumatome N5–N1 (Ask Publishing)</li><li>Shin Kanzen Master N3–N1 (3A Corporation)</li><li>Mimikara Oboeru N3–N1 (Sanshusha)</li><li>Try! N5–N1 (Ask Publishing)</li><li>Mô tả các cấp độ: trang chính thức jlpt.jp</li></ul></details>
    <p class="small mute">Câu ví dụ và bài đọc do ứng dụng biên soạn theo các mẫu ngữ pháp của giáo trình trên, không chép nguyên văn từ sách.</p></section>
  <section class="card"><button class="btn ghost wide" id="rsall">Học lại từ đầu</button></section>`;
  const $$ = s => el.querySelector(s);
  $$('#vc').onchange = e => { S.voice = e.target.value; save(); speak('こんにちは'); };
  $$('#rt').oninput = e => { S.rate = +e.target.value; $$('#rtv').textContent = S.rate; save(); };
  $$('#gl').onchange = e => { S.goal = +e.target.value; save(); };
  $$('#cp').onclick = async () => { const code = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); try { await navigator.clipboard.writeText(code); toast('Đã sao chép mã. Dán vào Ghi chú để giữ.'); } catch (e) { $$('#bk').value = code; $$('#bk').select(); toast('Hãy sao chép đoạn mã trong ô bên dưới.'); } };
  $$('#rs').onclick = () => { try { const o = JSON.parse(decodeURIComponent(escape(atob($$('#bk').value.trim())))); if (!o.srs) throw 0; S = Object.assign({}, DEF, o); save(); toast('Đã khôi phục tiến độ.'); render(); } catch (e) { toast('Mã sao lưu không đúng.'); } };
  let armed = false;
  $$('#rsall').onclick = e => { if (!armed) { armed = true; e.target.textContent = 'Bấm lần nữa để xóa toàn bộ tiến độ'; e.target.style.color = 'var(--bad)'; return; } S = Object.assign({}, DEF); save(); toast('Đã đặt lại.'); go('today'); };
}

/* ---------- Khởi động ---------- */
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude|anthropic/.test(location.hostname)) {
  try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
}
render();
}
