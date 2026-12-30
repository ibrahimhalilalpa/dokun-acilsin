{
const $ = (s, k = document) => k.querySelector(s);
const $$ = (s, k = document) => [...k.querySelectorAll(s)];
const az = matchMedia('(prefers-reduced-motion:reduce)').matches;
const tl = n => n.toLocaleString('tr-TR') + ' TL';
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
  $('#o-adet').textContent = n; $('#o-tutar').textContent = tl(t);
  $('#o-dokum').textContent = `${n} stand × ${tl(f)}` + (masa ? ` + menü sayfası ${tl(AYAR.menuSayfasi)} (1 yıllık)` : '');
  $('#adet-not').textContent = masa ? 'Her masaya 1 stand' : 'Tek kasa için 1 stand yeter';
  $('#form').tahmini_tutar.value = tl(t);
}
function sablonlariCiz() { // türe ve tarza uyan şablonlar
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
$('#ad').addEventListener('input', e => { d.ad = e.target.value; $('#isletme').value = d.ad; $('#isletme').classList.remove('hata'); tasarimCiz(); });
$('#isletme').addEventListener('input', e => { d.ad = e.target.value; $('#ad').value = d.ad; tasarimCiz(); });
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
$('#stand-tel').addEventListener('change', e => { if (!$('#telefon').value) $('#telefon').value = e.target.value; });
$('#buyuk').onclick = () => bildir({ 'Tek Bağlantı': 'Google yorum ya da Instagram sayfanız açılır', 'Hepsi Bir Arada': 'Bütün bağlantılarınız tek sayfada açılır', 'Masa Menü': 'Dijital menünüz açılır' }[d.paket]);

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
const ZEMIN = [['#17402a', '#fbf3df'], ['#e2a92c', '#2b1b05'], ['#f3c0bd', '#5a1630'], ['#07595c', '#fbeac2']];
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
  hikayeCiz();
  if (az) return;
  const h = innerHeight, t = perde.getBoundingClientRect().top;
  perde.style.setProperty('--b', (.72 + .28 * sinir((h - t) / (h * .75))).toFixed(3));
}
const iste = () => { if (!bekle) { bekle = true; requestAnimationFrame(ciz); } };
addEventListener('scroll', iste, { passive: true }); addEventListener('resize', iste); ciz();

const film = $('#tanitim');
const filmGozcu = new IntersectionObserver(([x]) => { if (x.isIntersecting && !az) film.play().catch(() => {}); else film.pause(); }, { threshold: .35 });
filmGozcu.observe(film);
const sesDugme = $('#ses'); // tarayıcılar kendiliğinden başlayan videoyu sessiz ister, sesi izleyen açar
sesDugme.onclick = () => { film.muted = !film.muted; if (!film.muted) { film.currentTime = 0; film.play().catch(() => {}); } };
film.addEventListener('volumechange', () => { const k = film.muted || !film.volume; sesDugme.textContent = k ? 'Sesi aç' : 'Sesi kapat'; sesDugme.setAttribute('aria-pressed', !k); });

/* ---------- Çalışan örnek menü ---------- */
const MENU = [
  { r: 'kahve', k: 'Kahveler', f: 95, tr: ['Türk kahvesi', 'Yanında lokumla'], en: ['Turkish coffee', 'With Turkish delight'] },
  { r: 'gozleme', k: 'Kahvaltı', f: 190, tr: ['Otlu gözleme', 'Ispanak, beyaz peynir'], en: ['Herb gözleme', 'Spinach, white cheese'] },
  { r: 'baklava', k: 'Tatlılar', f: 240, tr: ['Baklava', 'Antep fıstıklı, 3 dilim'], en: ['Baklava', 'Pistachio, 3 pieces'] },
  { r: 'portakal', k: 'Soğuk', f: 130, tr: ['Portakal suyu', 'Taze sıkılmış'], en: ['Orange juice', 'Freshly squeezed'] },
  { r: 'cheesecake', k: 'Tatlılar', f: 210, tr: ['Cheesecake', 'Yanık üstlü'], en: ['Cheesecake', 'Basque style'] }
];
const KAT = { Hepsi: 'All', Kahveler: 'Coffee', 'Kahvaltı': 'Breakfast', 'Tatlılar': 'Desserts', 'Soğuk': 'Cold' };
let dil = 'tr', kat = 'Hepsi';
const kucuk = s => s.toLocaleLowerCase('tr');
function menuCiz() {
  $('#kategoriler').innerHTML = Object.keys(KAT).map(k => `<button type="button" data-k="${k}" aria-pressed="${k === kat}">${dil === 'tr' ? k : KAT[k]}</button>`).join('');
  urunCiz();
}
function urunCiz() {
  const q = kucuk($('#ara').value.trim());
  const l = MENU.filter(u => (kat === 'Hepsi' || u.k === kat) && kucuk([...u.tr, ...u.en].join(' ')).includes(q));
  $('#urunler').innerHTML = l.map((u, i) => `<div class="urun" style="--i:${i * .06}s"><img src="img/${u.r}.jpg" alt=""><h4>${u[dil][0]}</h4><small>${u[dil][1]}</small><b data-f="${u.r}">${tl(u.f)}</b></div>`).join('') || `<p class="bos-sonuc">${dil === 'tr' ? 'Bu aramada ürün yok' : 'Nothing found'}</p>`;
}
$('#kategoriler').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { kat = b.dataset.k; $$('#kategoriler button').forEach(x => x.setAttribute('aria-pressed', x === b)); urunCiz(); } });
$('#ara').addEventListener('input', urunCiz);
$('#dil').onclick = () => { dil = dil === 'tr' ? 'en' : 'tr'; $('#dil').textContent = dil === 'tr' ? 'EN' : 'TR'; $('#ara').placeholder = dil === 'tr' ? 'Menüde ara' : 'Search the menu'; menuCiz(); };
menuCiz();
$('#fiyatlar').innerHTML = MENU.slice(0, 3).map(u => `<div class="fsatir"><span>${u.tr[0]}</span><button type="button" data-u="${u.r}" data-y="-5" aria-label="${u.tr[0]} fiyatını düşür">−</button><output>${tl(u.f)}</output><button type="button" data-u="${u.r}" data-y="5" aria-label="${u.tr[0]} fiyatını artır">+</button></div>`).join('');
$('#fiyatlar').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const u = MENU.find(x => x.r === b.dataset.u); u.f = Math.max(5, u.f + +b.dataset.y);
  $('output', b.parentNode).textContent = tl(u.f);
  if (!$(`[data-f=${u.r}]`)) { kat = 'Hepsi'; $('#ara').value = ''; menuCiz(); }
  const f = $(`[data-f=${u.r}]`); f.textContent = tl(u.f); f.classList.remove('oynadi'); void f.offsetWidth; f.classList.add('oynadi');
});

/* ---------- Fiyat hesabı ---------- */
const masaSayisi = $('#masa-sayisi');
function hesapla() {
  const n = +masaSayisi.value, f = AYAR.kademeler.find(k => n >= k.enAz).fiyat;
  $('#masa-yazi').textContent = n + ' masa';
  $('#kademe').textContent = `Bu adette stand başı ${tl(f)}. 10 ve 20 masada fiyat düşer.`;
  $('#toplam').textContent = tl(AYAR.menuSayfasi + n * f);
  $('#dokum').textContent = `${n} stand ${tl(n * f)}, menü sayfası ${tl(AYAR.menuSayfasi)}`;
}
masaSayisi.addEventListener('input', hesapla); hesapla();
$$('[data-paket]').forEach(a => a.addEventListener('click', () => { d.paket = a.dataset.paket; $('#adet').value = d.paket === 'Masa Menü' ? masaSayisi.value : 1; tasarimCiz(); bildir(d.paket + ' seçildi, şimdi standınızı tasarlayın'); }));

/* ---------- Adet sayacı ---------- */
$('.sayac').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { const x = $('#adet'); x.value = sinir((+x.value || 0) + +b.dataset.a, 1, 500); x.classList.remove('hata'); tutarCiz(); } });
$('#adet').addEventListener('input', tutarCiz);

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
addEventListener('focusin', e => document.body.classList.toggle('yaziyor', !!yaziAlani(e)));
addEventListener('focusout', () => document.body.classList.remove('yaziyor'));

/* ---------- Form ---------- */
const form = $('#form'), durum = $('#durum'), gonder = $('#gonder');
form.addEventListener('input', e => e.target.classList.remove('hata'));
form.addEventListener('submit', async e => {
  e.preventDefault();
  const bozuk = $$('input,textarea', form).filter(x => !x.checkValidity());
  bozuk.forEach(x => x.classList.add('hata'));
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
temizle(); addEventListener('pageshow', e => { if (!e.persisted) temizle(); });
document.fonts?.ready.then(tasarimCiz); addEventListener('resize', () => $$('#tasarimlar .stand,#kucuk').forEach(sigdir));

/* ---------- İletişim bilgileri (js/ayarlar.js) ---------- */
const bag = (h, t) => { const a = document.createElement('a'); a.href = h; a.textContent = t; $('#iletisim').append(a); };
if (AYAR.telefon) bag('tel:' + AYAR.telefon.replace(/\s/g, ''), AYAR.telefon);
if (AYAR.eposta) bag('mailto:' + AYAR.eposta, AYAR.eposta);
if (AYAR.instagram) bag('https://instagram.com/' + AYAR.instagram, '@' + AYAR.instagram);
if (AYAR.whatsapp) { const w = $('#wa'); w.href = 'https://wa.me/' + AYAR.whatsapp + '?text=' + encodeURIComponent('Merhaba, NFC ve QR standlar için bilgi almak istiyorum.'); w.hidden = false; }
}
