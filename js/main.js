{
const $ = (s, k = document) => k.querySelector(s);
const $$ = (s, k = document) => [...k.querySelectorAll(s)];
const az = matchMedia('(prefers-reduced-motion:reduce)').matches;
const tl = n => n.toLocaleString('tr-TR') + '\u00a0TL';
const sinir = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));

/* ---------- Standınızı tasarlayın ---------- */
const d = { tur: 'Restoran', stil: 'sade', sablon: 'kemer', renk: 'Gece', ad: '', tel: '', paket: 'Masa Menü' };
const ornekAd = () => d.ad.trim() || TUR[d.tur][3];
const cizim = s => standCiz({ ...d, ad: ornekAd(), sablon: s });
$$('[data-turler]').forEach(k => k.innerHTML = Object.keys(TUR).map(t => `<button type="button" data-t="${t}">${t}</button>`).join(''));
const bas = (k, f) => $$('button', k).forEach(b => b.setAttribute('aria-pressed', f(b)));
let sonSablon = '';
let gorseller = []; // { url, ad, blob }

// uzun isimler sığana kadar küçülür
function sigdir(st) {
  const a = $('.s-ad', st), w = st.clientWidth; if (!a || !w) return;
  let b = parseFloat(a.style.fontSize);
  while (b > 4.500 && (a.offsetHeight > w * ($('.s-dar', st) ? .19 : .27) || a.scrollWidth > a.clientWidth + 1)) { b -= .4; a.style.fontSize = b + 'cqw'; }
}
function tutarCiz() {
  const n = Math.max(1, +$('#adet').value || 1), masa = d.paket === 'Masa Menü';
  const f = masa ? AYAR.kademeler.find(k => n >= k.enAz).fiyat : AYAR.paketler[d.paket], t = n * f + (masa ? AYAR.menuSayfasi : 0);
  $('#o-tutar').textContent = tl(t);
  const satir = (a, b) => `<div><span>${a}</span><b>${tl(b)}</b></div>`;
  $('#o-dokum').innerHTML = satir(`${n} stand × ${tl(f)}`, n * f) + (masa ? satir('Menü sayfası, 1 yıllık', AYAR.menuSayfasi) : '');
  $('#adet-not').textContent = masa ? 'Her masaya 1 stand' : 'Tek kasa için 1 stand yeter';
  $('#form').tahmini_tutar.value = tl(t);
}
function sablonlariCiz() { adSayi(); // türe ve tarza uyan şablonlar
  const l = TUR[d.tur][d.stil === 'desenli' ? 2 : 1];
  if (!l.includes(d.sablon)) d.sablon = l[0];
  $('#sablonlar').hidden = d.stil === 'ozel'; $('#renkler').hidden = d.stil !== 'sade'; $('#ozel-alani').hidden = d.stil !== 'ozel';
  $('#sablonlar').innerHTML = l.map(s => `<button type="button" data-s="${s}" aria-label="${SADE[s]?.ad || DESENLI[s][0]} şablonu"><span class="stand"></span><small>${SADE[s]?.ad || DESENLI[s][0]}</small></button>`).join('');
  $('#renkler').innerHTML = Object.entries(RENK).map(([r, [z, , v]]) => `<button type="button" data-r="${r}" aria-label="${r}" style="--z:${z};--v:${v}"></button>`).join('');
  tasarimCiz();
}
function tasarimCiz() {
  $$('#sablonlar button').forEach(b => { $('.stand', b).innerHTML = cizim(b.dataset.s); });
  const buyuk = $('#buyuk'), anahtar = d.sablon + d.renk;
  const ozelGorsel = d.stil === 'ozel' && gorseller[0]?.url;
  buyuk.innerHTML = $('#kucuk').innerHTML = standCiz({ ...d, ad: ornekAd(), gorsel: ozelGorsel });
  if (sonSablon && sonSablon !== anahtar) { buyuk.classList.remove('don'); void buyuk.offsetWidth; buyuk.classList.add('don'); }
  sonSablon = anahtar;
  bas($('#sablonlar'), b => b.dataset.s === d.sablon); bas($('#renkler'), b => b.dataset.r === d.renk); bas($('#stiller'), b => b.dataset.s === d.stil); bas($('#paket-sec'), b => b.dataset.p === d.paket);
  $$('[data-turler]').forEach(k => bas(k, b => b.dataset.t === d.tur));
  $$('.paketler article').forEach(a => a.classList.toggle('onerilen', a.dataset.p === TUR[d.tur][0]));
  $('#hesap').hidden = TUR[d.tur][0] !== 'Masa Menü';
  const tasarim = d.stil === 'ozel' ? 'Size özel çizim' : (SADE[d.sablon] ? `${SADE[d.sablon].ad}, ${d.renk}` : `${DESENLI[d.sablon][0]} deseni`);
  $('#o-ad').textContent = ornekAd(); $('#o-tur').textContent = d.tur; $('#o-tasarim').textContent = tasarim; $('#o-paket').textContent = d.paket;
  $$('#tasarimlar .stand,#kucuk').forEach(sigdir); tutarCiz();
  const f = $('#form'); f.isletme_turu.value = d.tur; f.paket.value = d.paket; f.tasarim.value = tasarim; f.standda_yazan.value = [d.ad, d.tel].filter(Boolean).join(' / ');
}
function turSec(t) { d.tur = t; d.paket = TUR[t][0]; d.sablon = ''; sablonlariCiz(); }
$$('[data-turler]').forEach(k => k.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  turSec(b.dataset.t);
  const p = $('.paketler'), o = $('.onerilen'); p.scrollTo({ left: o.offsetLeft - p.offsetLeft - (p.clientWidth - o.offsetWidth) / 2, behavior: az ? 'auto' : 'smooth' });
}));
$('#stiller').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { d.stil = b.dataset.s; sablonlariCiz(); } });
$('#sablonlar').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { d.sablon = b.dataset.s; tasarimCiz(); } });
$('#renkler').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { d.renk = b.dataset.r; tasarimCiz(); } });
$('#paket-sec').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { d.paket = b.dataset.p; tasarimCiz(); } });
$('#ad').addEventListener('input', e => { d.ad = e.target.value; $('#isletme').value = d.ad; if ($('#isletme').classList.contains('hata')) uyar($('#isletme'), hataBul($('#isletme'))); adSayi(); tasarimCiz(); });
$('#isletme').addEventListener('input', e => { d.ad = e.target.value; $('#ad').value = d.ad; adSayi(); tasarimCiz(); });
/* örnek görsel: telefonda küçültülür, önizlemede standın arkasına yerleşir */
async function kucult(f) {
  const r = await createImageBitmap(f), o = Math.min(1, 1600 / Math.max(r.width, r.height)), k = document.createElement('canvas');
  k.width = r.width * o; k.height = r.height * o;
  const c = k.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, k.width, k.height); c.drawImage(r, 0, 0, k.width, k.height);
  return new Promise(t => k.toBlob(t, 'image/jpeg', .85));
}
function gorselleriCiz() {
  $('#gorseller').innerHTML = gorseller.map((g, i) => `<figure><img src="${g.url}" alt="Eklediğiniz görsel ${i + 1}"><button type="button" data-i="${i}" aria-label="Görseli kaldır">×</button></figure>`).join('');
  $('#gorsel-not').textContent = gorseller.length && !AYAR.gorselGonder ? 'Görsel şimdilik yalnızca önizlemede görünür. Sizi aradığımızda görselleri de isteriz.' : '';
  $('#form').gorsel_notu.value = gorseller.length ? `${gorseller.length} örnek görseli var: ${gorseller.map(g => g.ad).join(', ')}` : '';
  tasarimCiz();
}
$('#gorsel').addEventListener('change', async e => {
  const l = [...e.target.files]; e.target.value = '';
  for (const f of l) {
    if (gorseller.length >= 3) { bildir('En çok 3 görsel ekleyebilirsiniz'); break; }
    try { const blob = await kucult(f); gorseller.push({ blob, ad: f.name, url: URL.createObjectURL(blob) }); }
    catch { bildir('Bu dosya açılamadı, JPG ya da PNG deneyin'); }
  }
  gorselleriCiz();
});
$('#gorseller').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { URL.revokeObjectURL(gorseller[b.dataset.i].url); gorseller.splice(b.dataset.i, 1); gorselleriCiz(); } });
$('#stand-tel').addEventListener('input', e => { d.tel = e.target.value; tasarimCiz(); });
$('#stand-tel').addEventListener('change', e => { if (!$('#telefon').value) $('#telefon').value = telDuzen(e.target.value); });
$('#buyuk').onclick = () => bildir({ 'Tek Bağlantı': 'Google yorum ya da Instagram sayfanız açılır', 'Hepsi Bir Arada': 'Bütün bağlantılarınız tek sayfada açılır', 'Masa Menü': 'Dijital menünüz açılır' }[d.paket]);

/* ---------- Alan kontrolleri: telefona yalnız rakam girer, isim 2 ile 40 karakter arası ---------- */
const TELLER = ['telefon', 'stand-tel'];
function telDuzen(v) { // harfleri atar, 0532 000 00 00 biçimine getirir; yurt dışı için 00 ile başlanır
  let r = v.replace(/\D/g, ''), g;
  if (r.startsWith('00')) return r.slice(0, 15);
  if (r.startsWith('90')) { r = r.slice(0, 12); g = [2, 3, 3, 2, 2]; }
  else if (r[0] === '0') { r = r.slice(0, 11); g = [4, 3, 2, 2]; }
  else { r = r.slice(0, 10); g = [3, 3, 2, 2]; }
  let i = 0; return g.map(n => r.slice(i, i += n)).filter(Boolean).join(' ');
}
function telTamam(v) {
  const r = v.replace(/\D/g, '');
  return r.length === (r.startsWith('90') ? 12 : r[0] === '0' ? 11 : 10) || (r.startsWith('00') && r.length >= 11);
}
function hataBul(x) {
  const v = x.value.trim();
  if (x.id === 'isletme') return !v ? 'İşletmenizin adını yazın' : v.length < 2 || !/[\p{L}\d]/u.test(v) ? 'En az 2 karakter yazın' : '';
  if (x.id === 'telefon') return !v ? 'Telefon numaranızı yazın' : telTamam(v) ? '' : 'Numara eksik görünüyor, örnek: 0532 000 00 00';
  if (x.id === 'stand-tel') return !v || telTamam(v) ? '' : 'Numara eksik görünüyor, örnek: 0532 000 00 00';
  if (x.id === 'adet') return x.checkValidity() ? '' : '1 ile 500 arasında bir sayı yazın';
  if (x.id === 'email') return x.checkValidity() ? '' : 'E-posta adresini kontrol edin';
  return '';
}
function uyar(x, yazi) {
  const kutu = x.closest('.alan,.grup'); let u = $('.uyari', kutu);
  if (!u) { u = document.createElement('p'); u.className = 'uyari'; u.id = x.id + '-uyari'; kutu.append(u); x.setAttribute('aria-describedby', u.id); }
  u.textContent = yazi; x.classList.toggle('hata', !!yazi); x.setAttribute('aria-invalid', !!yazi);
}
const KONTROL = ['isletme', 'telefon', 'adet', 'email', 'stand-tel'];
document.addEventListener('input', e => {
  const x = e.target;
  if (TELLER.includes(x.id)) {
    const sonda = x.selectionStart === x.value.length, yeni = sonda ? telDuzen(x.value) : x.value.replace(/[^\d ]/g, '');
    if (yeni !== x.value) { const k = x.selectionStart - (x.value.length - yeni.length); x.value = yeni; if (!sonda) x.setSelectionRange(k, k); }
  }
  if (KONTROL.includes(x.id) && x.classList.contains('hata')) uyar(x, hataBul(x));
}, true);
document.addEventListener('focusout', e => {
  const x = e.target; if (!KONTROL.includes(x.id)) return;
  if (TELLER.includes(x.id)) x.value = telDuzen(x.value);
  if (x.value) uyar(x, hataBul(x));
});
const adSayi = () => { const n = $('#ad').value.length; $('#ad-sayi').textContent = n > 24 ? `${n}/40 karakter, kısa isim standda daha büyük görünür` : ''; };

/* ---------- Dokunma hissi: basılan yerden NFC halkaları yayılır, telefon hafifçe titrer ---------- */
const titre = n => { try { navigator.vibrate?.(n); } catch {} };
document.addEventListener('pointerdown', e => {
  if (!e.target.closest('a,button,.btn') || az) return;
  titre(12);
  const h = document.createElement('span'); h.className = 'halka'; h.style.left = e.clientX + 'px'; h.style.top = e.clientY + 'px'; h.innerHTML = '<i></i><i></i>';
  document.body.append(h); setTimeout(() => h.remove(), 750);
});

const bildirim = $('#bildirim'); let bz;
function bildir(t) { bildirim.textContent = t; bildirim.classList.add('on'); clearTimeout(bz); bz = setTimeout(() => bildirim.classList.remove('on'), 2600); }

/* ---------- Görünce gelen öğeler ---------- */
$$('.paketler .gel,.ikili .gel').forEach((e, i) => e.style.setProperty('--g', (i % 3) * .13 + 's'));
const gozcu = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.add('geldi'); gozcu.unobserve(x.target); } }), { threshold: .12 });
$$('.gel').forEach(e => gozcu.observe(e));

/* ---------- Hikâye: kaydırma konumuna göre ---------- */
const hikaye = $('#hikaye'), kap = $('.yapiskan'), masa = $('.masa'), tel = $('.masa .tel');
const parca = { yazi: $$('.anlat article'), stand: $$('.standlar figure'), sayfa: $$('.masa .sayfa'), cizgi: $$('.ilerleme i') };
const ZEMIN = [['#16382a', '#f8f2e7'], ['#e6d8c1', '#33251d'], ['#5a2036', '#f7e3dc'], ['#0e4147', '#f3e8d2']];
let bolum = -1, acikti = false;
function hikayeCiz() {
  const r = hikaye.getBoundingClientRect(), yol = r.height - innerHeight;
  const p = sinir(-r.top / yol, 0, .9999) * 4, b = Math.floor(p), i = p - b;
  if (b !== bolum) {
    bolum = b;
    for (const k of ['yazi', 'stand']) parca[k].forEach((e, n) => { e.classList.toggle('on', n === b); e.classList.toggle('gecti', n < b); });
    kap.style.setProperty('--zemin', ZEMIN[b][0]); kap.style.setProperty('--yazi', ZEMIN[b][1]);
  }
  // telefon: yatık gelir, üst kenarıyla NFC noktasına dokunur, sonra doğrulup standın yanına geçer
  const son = b === 3, yum = (a, z) => { const t = sinir((i - a) / (z - a)); return t * t * (3 - 2 * t); };
  const W = masa.clientWidth, sh = parca.stand[0].offsetHeight, tw = tel.offsetWidth, th = tel.offsetHeight;
  const uzak = [tw * .7, sh * .25, -20], dokun = [W * .03 + sh * .262 - (W - tw / 2), sh * .19, -56], yan = [0, -th * .47, -5];
  const kar = (a, z, t) => a.map((v, n) => v + (z[n] - v) * t);
  let k = i < .46 ? kar(uzak, dokun, yum(0, .28)) : kar(dokun, yan, yum(.46, .62));
  if (i > .86 && !son) k = kar(yan, uzak, yum(.86, 1));
  if (az) k = yan;
  masa.style.setProperty('--tx', k[0].toFixed(1) + 'px'); masa.style.setProperty('--ty', k[1].toFixed(1) + 'px'); masa.style.setProperty('--ta', k[2].toFixed(1) + 'deg');
  const acik = az || (i > .3 && (i < .9 || son));
  if (acik !== acikti) { acikti = acik; masa.classList.toggle('dokundu', acik); if (acik) titre(25); }
  parca.sayfa.forEach((e, n) => e.classList.toggle('ac', acik && n === b));
  parca.cizgi.forEach((e, n) => e.style.setProperty('--d', n < b ? 1 : n === b ? i : 0));
}

/* ---------- Üst menü, film perdesi ---------- */
const ust = $('#ust'), perde = $('.perde');
let bekle = false;
function ciz() {
  bekle = false;
  ust.classList.toggle('dolu', scrollY > 60);
  $('#ilerle').style.setProperty('--p', sinir(scrollY / (document.documentElement.scrollHeight - innerHeight), 0, 1).toFixed(4));
  hikayeCiz();
  if (az) return;
  const h = innerHeight, t = perde.getBoundingClientRect().top;
  perde.style.setProperty('--b', (.72 + .28 * sinir((h - t) / (h * .75))).toFixed(3));
}
const iste = () => { if (!bekle) { bekle = true; requestAnimationFrame(ciz); } };
addEventListener('scroll', iste, { passive: true }); addEventListener('resize', iste); ciz();

/* ---------- Hikâye kendi kendine de ilerler: kaydırmayı bırakınca yazının uzunluğuna göre 5-7 saniyede bir geçer ---------- */
if (!az) {
  const SURE = parca.yazi.map(e => sinir(e.textContent.trim().split(/\s+/).length * .3, 5, 7) * 1000);
  const BEKLE = 900; // elle kaydırma bittikten sonra beklenen süre
  let gorunur = false, kare = 0, onceki = 0, yer = 0, parmak = false, sonEl = 0;
  const el = () => { sonEl = performance.now(); };
  const yuru = an => {
    kare = gorunur ? requestAnimationFrame(yuru) : 0;
    const gecen = Math.min(an - onceki, 50); onceki = an;
    if (parmak || an - sonEl < BEKLE) { yer = scrollY; return; }
    const r = hikaye.getBoundingClientRect(), yol = r.height - innerHeight, p = -r.top / yol * 4;
    if (r.top > innerHeight * .12 || p >= 3.99) { yer = scrollY; return; } // bölüme gelmeden başlamaz, son adımda durur
    yer = Math.min(yer + yol / 4 / SURE[sinir(Math.floor(p), 0, 3)] * gecen, scrollY + r.top + yol * .998);
    scrollTo({ top: yer, behavior: 'instant' });
  };
  addEventListener('scroll', () => { if (Math.abs(scrollY - yer) > 3) { yer = scrollY; el(); } }, { passive: true });
  addEventListener('touchstart', () => { parmak = true; }, { passive: true });
  ['touchend', 'touchcancel'].forEach(o => addEventListener(o, e => { parmak = e.touches.length > 0; el(); }, { passive: true }));
  ['wheel', 'keydown', 'pointerdown'].forEach(o => addEventListener(o, el, { passive: true }));
  new IntersectionObserver(([x]) => { gorunur = x.isIntersecting; if (gorunur && !kare) { onceki = performance.now(); yer = scrollY; kare = requestAnimationFrame(yuru); } }).observe(hikaye);
}

const film = $('#tanitim');
const filmGozcu = new IntersectionObserver(([x]) => { if (x.isIntersecting && !az) film.play().catch(() => {}); else film.pause(); }, { threshold: .35 });
filmGozcu.observe(film);
const sesDugme = $('#ses'); // tarayıcılar kendiliğinden başlayan videoyu sessiz ister, sesi izleyen açar
sesDugme.onclick = () => { film.muted = !film.muted; if (!film.muted) { film.currentTime = 0; film.play().catch(() => {}); } };
film.addEventListener('volumechange', () => { const k = film.muted || !film.volume; sesDugme.setAttribute('aria-label', k ? 'Sesi aç' : 'Sesi kapat'); sesDugme.setAttribute('aria-pressed', !k); });

/* ---------- Çalışan örnek menü ---------- */
// r: img klasöründeki fotoğraf adı, k: kategori, f: fiyat, tr/en: ad, açıklama, içindekiler, alerjen, porsiyon
const MENU = [
  { r: 'menemen', k: 'Kahvaltı', f: 185, cok: 1, tr: ['Menemen', 'Bakır sahanda, ekmekle', 'Yumurta, domates, sivri biber, tereyağı, pul biber', 'Yumurta, süt, gluten', '1 kişilik, 12 dakika'], en: ['Menemen', 'In a copper pan, with bread', 'Eggs, tomato, green pepper, butter, chilli flakes', 'Egg, milk, gluten', 'Serves 1, 12 min'] },
  { r: 'serpme', k: 'Kahvaltı', f: 420, tr: ['Serpme kahvaltı', 'Köy peyniri, bal kaymak, zeytin', 'Beyaz peynir, siyah ve yeşil zeytin, bal, kaymak, domates, salatalık, ekmek', 'Süt, gluten', '2 kişilik, 15 dakika'], en: ['Turkish breakfast', 'Village cheese, honey, olives', 'White cheese, black and green olives, honey, clotted cream, tomato, cucumber, bread', 'Milk, gluten', 'Serves 2, 15 min'] },
  { r: 'gozleme', k: 'Kahvaltı', f: 190, tr: ['Otlu gözleme', 'Ispanak, beyaz peynir', 'El açması yufka, ıspanak, beyaz peynir, tereyağı', 'Gluten, süt', '1 kişilik, 10 dakika'], en: ['Herb gözleme', 'Spinach, white cheese', 'Hand-rolled dough, spinach, white cheese, butter', 'Gluten, milk', 'Serves 1, 10 min'] },
  { r: 'simit', k: 'Kahvaltı', f: 140, tr: ['Peynirli simit', 'Domates ve beyaz peynirle', 'Susamlı simit, beyaz peynir, domates', 'Gluten, susam, süt', '1 adet, 5 dakika'], en: ['Simit with cheese', 'Tomato and white cheese', 'Sesame simit, white cheese, tomato', 'Gluten, sesame, milk', '1 piece, 5 min'] },
  { r: 'avokado', k: 'Kahvaltı', f: 230, tr: ['Avokadolu tost', 'Poşe yumurtalı', 'Ekşi mayalı ekmek, avokado, poşe yumurta, turp, filiz, limon', 'Gluten, yumurta', '1 kişilik, 10 dakika'], en: ['Avocado toast', 'With a poached egg', 'Sourdough bread, avocado, poached egg, radish, sprouts, lemon', 'Gluten, egg', 'Serves 1, 10 min'] },
  { r: 'mercimek', k: 'Yemekler', f: 120, tr: ['Mercimek çorbası', 'Limon ve naneyle', 'Kırmızı mercimek, soğan, havuç, tereyağı, nane, pul biber', 'Süt', '1 kâse, 5 dakika'], en: ['Lentil soup', 'With lemon and mint', 'Red lentils, onion, carrot, butter, mint, chilli flakes', 'Milk', '1 bowl, 5 min'] },
  { r: 'kofte', k: 'Yemekler', f: 340, cok: 1, tr: ['Izgara köfte', 'Pilav, közlenmiş biber', 'Dana kıyma, soğan, baharat, şehriyeli pilav, domates, biber', 'Gluten, süt', '1 kişilik, 20 dakika'], en: ['Grilled köfte', 'Rice, roasted pepper', 'Minced beef, onion, spices, rice with orzo, tomato, pepper', 'Gluten, milk', 'Serves 1, 20 min'] },
  { r: 'manti', k: 'Yemekler', f: 290, tr: ['El mantısı', 'Sarımsaklı yoğurtla', 'Hamur, dana kıyma, sarımsaklı yoğurt, tereyağı, pul biber, nane', 'Gluten, yumurta, süt', '1 kişilik, 18 dakika'], en: ['Turkish mantı', 'With garlic yogurt', 'Dough, minced beef, garlic yogurt, butter, chilli flakes, mint', 'Gluten, egg, milk', 'Serves 1, 18 min'] },
  { r: 'salata', k: 'Yemekler', f: 260, tr: ['Tavuklu salata', 'Izgara tavuk, mevsim yeşilliği', 'Izgara tavuk, marul, kiraz domates, salatalık, zeytinyağı, limon', 'Bilinen alerjen yok', '1 kişilik, 12 dakika'], en: ['Chicken salad', 'Grilled chicken, greens', 'Grilled chicken, lettuce, cherry tomato, cucumber, olive oil, lemon', 'No listed allergens', 'Serves 1, 12 min'] },
  { r: 'burger', k: 'Yemekler', f: 360, tr: ['Nar burger', 'Çedarlı, patatesle', 'Dana köfte, çedar peyniri, marul, domates, burger ekmeği, patates', 'Gluten, süt, yumurta', '1 kişilik, 18 dakika'], en: ['Nar burger', 'Cheddar, with fries', 'Beef patty, cheddar, lettuce, tomato, burger bun, fries', 'Gluten, milk, egg', 'Serves 1, 18 min'] },
  { r: 'baklava', k: 'Tatlılar', f: 240, tr: ['Baklava', 'Antep fıstıklı, 3 dilim', 'İnce yufka, Antep fıstığı, tereyağı, şerbet', 'Gluten, fıstık, süt', '3 dilim'], en: ['Baklava', 'Pistachio, 3 pieces', 'Thin pastry, pistachio, butter, syrup', 'Gluten, pistachio, milk', '3 pieces'] },
  { r: 'cheesecake', k: 'Tatlılar', f: 210, tr: ['Cheesecake', 'Yanık üstlü', 'Krem peynir, yumurta, krema, şeker', 'Süt, yumurta', '1 dilim'], en: ['Cheesecake', 'Basque style', 'Cream cheese, eggs, cream, sugar', 'Milk, egg', '1 slice'] },
  { r: 'kahve', k: 'İçecekler', f: 95, cok: 1, tr: ['Türk kahvesi', 'Yanında lokumla', 'İnce çekilmiş kahve, su. Şekerini siz seçersiniz: sade, orta, şekerli. Yanında güllü lokum.', 'Bilinen alerjen yok', '1 fincan, 6 dakika'], en: ['Turkish coffee', 'With Turkish delight', 'Finely ground coffee, water. Choose plain, medium or sweet. Served with rose Turkish delight.', 'No listed allergens', '1 cup, 6 min'] },
  { r: 'portakal', k: 'İçecekler', f: 130, tr: ['Portakal suyu', 'Taze sıkılmış', 'Portakal. Şeker ve su eklenmez.', 'Bilinen alerjen yok', '1 bardak, 4 dakika'], en: ['Orange juice', 'Freshly squeezed', 'Oranges. No added sugar or water.', 'No listed allergens', '1 glass, 4 min'] }
];
const KAT = { Hepsi: 'All', 'Kahvaltı': 'Breakfast', Yemekler: 'Mains', 'Tatlılar': 'Desserts', 'İçecekler': 'Drinks' };
const YAZI = {
  tr: { cok: 'Çok sevilen', masa: 'Masa 7', oneri: 'Bugünün önerisi', yok: 'Bu aramada ürün yok', ara: 'Menüde ara', ic: 'İçindekiler', al: 'Alerjen', por: 'Porsiyon ve süre', kapat: 'Kapat' },
  en: { cok: 'Popular', masa: 'Table 7', oneri: "Today's pick", yok: 'Nothing found', ara: 'Search the menu', ic: 'Ingredients', al: 'Allergens', por: 'Portion and time', kapat: 'Close' }
};
const GUNUN = MENU.find(u => u.r === 'manti');
let dil = 'tr', kat = 'Hepsi', sonUrun = null;
const kucuk = s => s.toLocaleLowerCase('tr'), detay = $('#urun-detay');
const fiyat = u => `<b data-f="${u.r}">${tl(u.f)}</b>`;
function menuCiz() {
  $('#kategoriler').innerHTML = Object.keys(KAT).map(k => `<button type="button" data-k="${k}" aria-pressed="${k === kat}">${dil === 'tr' ? k : KAT[k]}</button>`).join('');
  $('#masa-no').textContent = YAZI[dil].masa;
  urunCiz();
}
function urunCiz() {
  const y = YAZI[dil], q = kucuk($('#ara').value.trim());
  const l = MENU.filter(u => (kat === 'Hepsi' || u.k === kat) && kucuk([...u.tr.slice(0, 3), ...u.en.slice(0, 3)].join(' ')).includes(q));
  let h = '', son = '';
  if (kat === 'Hepsi' && !q) h = `<button type="button" class="gunun" data-r="${GUNUN.r}"><img src="img/${GUNUN.r}.jpg" alt=""><span><small>${y.oneri}</small><strong>${GUNUN[dil][0]}</strong>${fiyat(GUNUN)}</span></button>`;
  l.forEach((u, i) => {
    if (u.k !== son) { son = u.k; h += `<h4 class="kbas">${dil === 'tr' ? u.k : KAT[u.k]}</h4>`; }
    h += `<button type="button" class="urun" data-r="${u.r}" style="--i:${Math.min(i, 6) * .05}s"><span class="foto"><img src="img/${u.r}.jpg" alt="" loading="lazy">${u.cok ? `<em>${y.cok}</em>` : ''}</span><strong>${u[dil][0]}</strong><small>${u[dil][1]}</small>${fiyat(u)}</button>`;
  });
  $('#urunler').innerHTML = h || `<p class="bos-sonuc">${y.yok}</p>`;
}
function detayAc(u) {
  const y = YAZI[dil], d = u[dil]; sonUrun = u;
  detay.innerHTML = `<div class="kart"><button type="button" class="kapat" aria-label="${y.kapat}">×</button><img src="img/${u.r}.jpg" alt=""><div class="bilgi"><h4>${d[0]}</h4>${fiyat(u)}<p>${d[1]}</p><dl><dt>${y.ic}</dt><dd>${d[2]}</dd><dt>${y.al}</dt><dd>${d[3]}</dd><dt>${y.por}</dt><dd>${d[4]}</dd></dl></div></div>`;
  detay.setAttribute('aria-label', d[0]); detay.hidden = false; $('.kapat', detay).focus({ preventScroll: true });
}
function detayKapat() {
  if (detay.hidden) return;
  detay.hidden = true; const b = $(`#urunler .urun[data-r=${sonUrun.r}]`); if (b) b.focus({ preventScroll: true });
}
$('#urunler').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) detayAc(MENU.find(u => u.r === b.dataset.r)); });
detay.addEventListener('click', e => { if (e.target === detay || e.target.closest('.kapat')) detayKapat(); });
$('#demo').addEventListener('keydown', e => { if (e.key === 'Escape') detayKapat(); });
$('#kategoriler').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { kat = b.dataset.k; $$('#kategoriler button').forEach(x => x.setAttribute('aria-pressed', x === b)); urunCiz(); $('#urunler').scrollTop = 0; } });
$('#ara').addEventListener('input', () => { if (kat !== 'Hepsi') { kat = 'Hepsi'; menuCiz(); } else urunCiz(); }); // arama bütün kategorilerde
$('#dil').onclick = () => { dil = dil === 'tr' ? 'en' : 'tr'; $('#dil').textContent = dil === 'tr' ? 'EN' : 'TR'; $('#ara').placeholder = YAZI[dil].ara; menuCiz(); };
menuCiz();
// kullanıcı menüde gezmeye başlayınca "Kaydırın" etiketi kaybolur
['scroll', 'pointerdown', 'input'].forEach(o => $('#demo').addEventListener(o, e => { if (o !== 'scroll' || (e.target.id === 'urunler' && e.target.scrollTop > 8)) $('#demo').classList.add('gezdi'); }, { capture: true, passive: true }));
$('#fiyatlar').innerHTML = ['menemen', 'serpme', 'kahve'].map(r => MENU.find(u => u.r === r)).map(u => `<div class="fsatir"><span>${u.tr[0]}</span><button type="button" data-u="${u.r}" data-y="-5" aria-label="${u.tr[0]} fiyatını düşür">−</button><output>${tl(u.f)}</output><button type="button" data-u="${u.r}" data-y="5" aria-label="${u.tr[0]} fiyatını artır">+</button></div>`).join('');
$('#fiyatlar').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const u = MENU.find(x => x.r === b.dataset.u); u.f = Math.max(5, u.f + +b.dataset.y);
  $('output', b.parentNode).textContent = tl(u.f);
  if (sonUrun !== u) detay.hidden = true;
  if (!$(`.urun[data-r=${u.r}]`)) { kat = 'Hepsi'; $('#ara').value = ''; menuCiz(); }
  $$(`[data-f=${u.r}]`).forEach(f => { f.textContent = tl(u.f); f.classList.remove('oynadi'); void f.offsetWidth; f.classList.add('oynadi'); });
  const kutu = $('#urunler'), k = $(`.urun[data-r=${u.r}]`); // değişen ürün telefonda görünsün
  kutu.scrollTo({ top: kutu.scrollTop + k.getBoundingClientRect().top - kutu.getBoundingClientRect().top - 60, behavior: az ? 'auto' : 'smooth' });
});

/* ---------- Fiyat hesabı ---------- */
const masaSayisi = $('#masa-sayisi');
function hesapla() {
  const n = +masaSayisi.value, f = AYAR.kademeler.find(k => n >= k.enAz).fiyat;
  $('#masa-yazi').textContent = n + ' masa';
  $('#kademe').textContent = `Bu adette stand başı ${tl(f)}. 10 ve 20 masada fiyat düşer.`;
  $('#toplam').textContent = tl(AYAR.menuSayfasi + n * f);
  $('#dokum').innerHTML = `<span>${n} stand <b>${tl(n * f)}</b></span><span>Menü sayfası <b>${tl(AYAR.menuSayfasi)}</b></span>`;
}
hesapla();
let sonMasa = masaSayisi.value;
masaSayisi.addEventListener('input', () => { // her sayıda ince bir tık: titreşim ve rakamda küçük bir oynama
  if (masaSayisi.value === sonMasa) return;
  sonMasa = masaSayisi.value; hesapla(); titre(12);
  if (!az) $('#masa-yazi').animate([{ transform: 'scale(1.06)' }, { transform: 'none' }], { duration: 130, easing: 'ease-out' });
});
$$('[data-paket]').forEach(a => a.addEventListener('click', () => { d.paket = a.dataset.paket; $('#adet').value = d.paket === 'Masa Menü' ? masaSayisi.value : 1; tasarimCiz(); bildir(d.paket + ' seçildi, şimdi standınızı tasarlayın'); }));

/* ---------- Adet sayacı ---------- */
$('.sayac').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { const x = $('#adet'); x.value = sinir((+x.value || 0) + +b.dataset.a, 1, 500); x.classList.remove('hata'); tutarCiz(); } });
$('#adet').addEventListener('input', tutarCiz);

/* ---------- Referans: telefonda canlı Jovanotti menüsü ---------- */
const jov = $('#jov'), jovAc = $('#jov-ac');
function jovOlcu() { // menü gerçek telefon genişliğinde (390) çizilir, çerçeveye sığdırılır
  const c = $('iframe', jov); if (!c) return;
  const o = jov.clientWidth / 390, kaydirma = innerWidth - document.documentElement.clientWidth;
  c.style.width = 390 + kaydirma + 'px'; c.style.height = jov.clientHeight / o + 'px'; c.style.transform = `scale(${o})`;
}
new IntersectionObserver(([g], gozcu) => {
  if (!g.isIntersecting) return;
  gozcu.disconnect();
  const c = document.createElement('iframe');
  c.title = 'Trattoria Jovanotti canlı menüsü'; c.src = 'https://speiseklick.com/jovanotti/';
  c.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups'); c.tabIndex = -1;
  c.onload = () => setTimeout(() => c.classList.add('geldi'), 2500); // sitenin giriş animasyonu bitsin
  document.addEventListener('securitypolicyviolation', e => { if (e.blockedURI.includes('speiseklick')) { c.remove(); $('span', jovAc).textContent = 'Canlı menüyü açın'; } });
  jovAc.before(c); jovOlcu();
}, { rootMargin: '900px 0px' }).observe(jov);
addEventListener('resize', jovOlcu);
function jovKilit(ac) {
  const c = $('iframe', jov); if (!c) return;
  jov.classList.toggle('acik', ac); c.tabIndex = ac ? 0 : -1;
  if (ac) c.classList.add('geldi');
}
jovAc.onclick = () => { if ($('iframe', jov)) jovKilit(true); else open('https://speiseklick.com/jovanotti/', '_blank', 'noopener'); };
// Sayfa kayarken menü kilitlidir, geçerken takılınmaz. Telefon ekranda durunca menü kendiliğinden kaydırılabilir olur.
let jovSaat;
function jovBak() {
  if (jov.classList.contains('acik')) jovKilit(false);
  clearTimeout(jovSaat);
  jovSaat = setTimeout(() => {
    const c = $('iframe', jov), r = jov.getBoundingClientRect(), gorunen = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
    if (c && gorunen > r.height * .7) { if (c.classList.contains('geldi')) jovKilit(true); else jovBak(); }
  }, 300);
}
addEventListener('scroll', jovBak, { passive: true });

/* ---------- Alt sekme çubuğu ---------- */
const sekmeler = $$('#sekmeler a'), hedefler = sekmeler.map(a => $(a.hash));
function sekmeCiz() {
  let n = 0, en = -1e9;
  hedefler.forEach((h, i) => { const t = h.getBoundingClientRect().top - innerHeight * .45; if (t <= 0 && t > en) { en = t; n = i; } });
  sekmeler.forEach((a, i) => { a.classList.toggle('on', i === n); i === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
}
// sekmeye basınca uzun uzun kaydırmaz, ekran değişir gibi geçer
$('#sekmeler').addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a) return; e.preventDefault();
  const git = () => { $(a.hash).scrollIntoView({ behavior: 'instant' }); ciz(); sekmeCiz(); };
  document.startViewTransition && !az ? document.startViewTransition(git) : git();
});
addEventListener('scroll', sekmeCiz, { passive: true }); sekmeCiz();
// klavye açıkken çubuk çekilir
const yaziAlani = e => e.target.matches?.('input:not([type=radio]):not([type=range]),textarea');
// Alt çubuk yalnız klavye gerçekten açıkken gizlenir. Klavye geri tuşuyla kapanınca alan seçili kalsa da geri gelir.
const gorus = window.visualViewport;
let enBoy = 0, enEn = 0;
function cubukBak() {
  if (!gorus) return;
  if (innerWidth !== enEn) { enEn = innerWidth; enBoy = 0; }
  const buyutulmus = gorus.scale > 1.02;
  if (!buyutulmus) enBoy = Math.max(enBoy, gorus.height);
  const klavye = !buyutulmus && enBoy - gorus.height > 150;
  document.body.classList.toggle('yaziyor', klavye && !!yaziAlani({ target: document.activeElement }));
}
gorus?.addEventListener('resize', cubukBak);
['focusin', 'focusout', 'resize', 'pageshow', 'orientationchange'].forEach(o => addEventListener(o, () => requestAnimationFrame(cubukBak), { passive: true }));
document.addEventListener('visibilitychange', cubukBak);
// video tam ekrandan çıkınca ölçü baştan alınır
['fullscreenchange', 'webkitfullscreenchange', 'webkitendfullscreen'].forEach(o => document.addEventListener(o, () => { enBoy = 0; setTimeout(cubukBak, 60); setTimeout(cubukBak, 500); }, true));
cubukBak();

/* ---------- En altta gerilen bölüm: parmak zorladıkça direnerek uzar, yeterince çekilirse açılır ---------- */
const cek = $('#cek'), ayakAlt = $('footer');
let cekBoy = 0, cekAcik = false, cekKare = 0, cekBas = null, cekTeker = 0, cekSaat = 0, cekEsik = false, cekOturdu = false;
const cekTam = () => $('.cek-ic').offsetHeight, dipte = () => scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
function cekCiz(boy, dibeIn) {
  cekBoy = Math.max(0, boy); ayakAlt.style.setProperty('--c', cekBoy.toFixed(1) + 'px'); ayakAlt.style.setProperty('--g', sinir(cekBoy / 170).toFixed(3));
  if (dibeIn) scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
}
function cekYay(hedef, kapaniyor) { // yay gibi oturur
  cancelAnimationFrame(cekKare); let hiz = 0;
  const adim = () => {
    hiz = (hiz + (hedef - cekBoy) * .09) * .74; const y = cekBoy + hiz;
    if (Math.abs(hiz) < .3 && Math.abs(hedef - y) < .5) { cekOturdu = cekAcik; return cekCiz(hedef, hedef > 0); }
    cekCiz(y, hedef > 0 || !kapaniyor); cekKare = requestAnimationFrame(adim);
  };
  adim();
}
function cekGer(yol) { // yol uzadıkça direnç artar
  cancelAnimationFrame(cekKare);
  cekCiz(230 * (1 - 1 / (yol / 330 + 1)), true);
  const gecti = yol > 260;
  if (gecti !== cekEsik) { cekEsik = gecti; titre(gecti ? 18 : 8); ayakAlt.classList.toggle('hazir', gecti); }
}
function cekAc() { cekAcik = true; ayakAlt.classList.add('acildi'); titre([20, 60, 30]); cekYay(cekTam()); }
function cekBirak() {
  if (cekEsik) cekAc();
  else cekYay(0);
  cekEsik = false; ayakAlt.classList.remove('hazir');
}
function cekKapat(yumusak) { cekAcik = cekOturdu = false; ayakAlt.classList.remove('acildi'); cancelAnimationFrame(cekKare); yumusak ? cekYay(0, true) : cekCiz(0); }
if (az) ayakAlt.classList.add('sabit'); // hareket istemeyenlere hep açık durur
else {
  const son = ayakAlt;
  cek.addEventListener('focusin', () => { if (!cekAcik) cekAc(); }); // klavyeyle gezenlere açılır
  const dipBak = () => ayakAlt.classList.toggle('dipte', scrollY + innerHeight >= document.documentElement.scrollHeight - 24); // en alttayken işaret görünür
  addEventListener('scroll', dipBak, { passive: true });
  addEventListener('scroll', () => { if (cekOturdu && scrollY + innerHeight < document.documentElement.scrollHeight - 16) cekKapat(true); }, { passive: true }); // biraz yukarı kaydırınca hemen kapanır
  addEventListener('resize', dipBak);
  $('.tutamac').addEventListener('click', () => { if (!cekAcik) cekAc(); });
  addEventListener('resize', () => { if (cekAcik) cekCiz(cekTam()); });
  addEventListener('touchstart', e => { cekBas = null; if (!cekAcik && e.touches.length === 1 && dipte()) cekBas = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchmove', e => {
    if (cekAcik || e.touches.length > 1) return;
    const y = e.touches[0].clientY;
    if (cekBas === null) { if (dipte()) cekBas = y; return; }
    const yol = cekBas - y;
    if (yol <= 0) { if (cekBoy) cekCiz(0); cekBas = null; return; }
    if (e.cancelable) e.preventDefault();
    cekGer(yol);
  }, { passive: false });
  const bitti = () => { if (!cekAcik && cekBas !== null && cekBoy) cekBirak(); cekBas = null; };
  addEventListener('touchend', bitti); addEventListener('touchcancel', bitti);
  son.addEventListener('wheel', e => { // fare tekeri ve dokunmatik yüzey
    if (cekAcik || e.deltaY <= 0 || !dipte()) return;
    cekTeker = Math.min(cekTeker + Math.min(e.deltaY, 60) * .5, 420); cekGer(cekTeker);
    clearTimeout(cekSaat); cekSaat = setTimeout(() => { cekTeker = 0; cekBirak(); }, 170);
  }, { passive: true });
  new IntersectionObserver(([g]) => { if (!g.isIntersecting && cekAcik) cekKapat(); }).observe(ayakAlt); // ekrandan çıkınca kapanır
}

/* ---------- Form ---------- */
const form = $('#form'), durum = $('#durum'), gonder = $('#gonder');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const bozuk = KONTROL.map(k => $('#' + k)).filter(x => { const y = hataBul(x); uyar(x, y); return y; });
  if (bozuk.length) { durum.textContent = 'Kırmızı çerçeveli alanları kontrol eder misiniz?'; bozuk[0].focus(); return; }
  if (!AYAR.formspree) { durum.textContent = 'Form henüz bağlanmadı, bilgileriniz gönderilmedi.'; return; }
  gonder.disabled = true; gonder.textContent = 'Gönderiliyor';
  try {
    const veri = new FormData(form);
    veri.append('_subject', 'Yeni teklif isteği: ' + $('#isletme').value);
    if (!veri.get('email')) veri.delete('email');
    if (d.stil !== 'ozel') { veri.delete('gorsel_notu'); veri.delete('aciklama'); }
    else if (AYAR.gorselGonder) gorseller.forEach((g, i) => veri.append('gorsel_' + (i + 1), g.blob, `ornek-${i + 1}.jpg`));
    const c = await fetch('https://formspree.io/f/' + AYAR.formspree, { method: 'POST', body: veri, headers: { Accept: 'application/json' } });
    if (!c.ok) throw 0;
    form.reset(); gorseller = []; $('#aciklama').value = ''; gorselleriCiz(); d.ad = d.tel = $('#ad').value = $('#stand-tel').value = ''; tasarimCiz(); bildir('Talebiniz bize ulaştı');
    durum.textContent = 'Aldık, teşekkürler. Size en kısa sürede döneceğiz.';
  } catch { durum.textContent = 'Gönderilemedi. Bilgileriniz duruyor, bir daha deneyin.'; }
  gonder.disabled = false; gonder.textContent = 'Talebimi gönder';
});

// sayfa yenilenince tarayıcının sakladığı eski yazılar kalmasın
const temizle = () => { $$('#ad,#stand-tel,#aciklama').forEach(x => { x.value = ''; }); form.reset(); d.ad = d.tel = ''; sablonlariCiz(); };
temizle(); addEventListener('pageshow', e => { document.body.classList.remove('yaziyor'); if (!e.persisted) temizle(); });
document.fonts?.ready.then(tasarimCiz); addEventListener('resize', () => $$('#tasarimlar .stand,#kucuk').forEach(sigdir));

/* ---------- İletişim bilgileri (js/ayarlar.js) ---------- */
const bag = (h, t) => { const a = document.createElement('a'); a.href = h; a.textContent = t; $('#iletisim').append(a); };
if (AYAR.telefon) bag('tel:' + AYAR.telefon.replace(/\s/g, ''), AYAR.telefon);
if (AYAR.eposta) bag('mailto:' + AYAR.eposta, AYAR.eposta);
if (AYAR.instagram) bag('https://instagram.com/' + AYAR.instagram, '@' + AYAR.instagram);
if (AYAR.whatsapp) { const w = $('#wa'); w.href = 'https://wa.me/' + AYAR.whatsapp + '?text=' + encodeURIComponent('Merhaba, NFC ve QR standlar için bilgi almak istiyorum.'); w.hidden = false; }
}
