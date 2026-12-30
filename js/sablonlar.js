// STAND ŞABLONLARI
// Yeni desenli şablon: img/ içine yazısız bir görsel (336x500) koyup DESENLI listesine satır ekleyin.
const TUR = { // işletme türü: önerilen paket, uygun sade şablonlar, uygun desenler, örnek isim
  'Restoran': ['Masa Menü', ['kemer', 'dal', 'cerceve', 'tente'], ['cinaralti', 'koz', 'rihtim', 'cini'], 'Çınaraltı'],
  'Kafe': ['Masa Menü', ['gunes', 'tente', 'kemer', 'cerceve'], ['moka', 'nar', 'kum'], 'Nar Kafe'],
  'Kuaför ve güzellik': ['Hepsi Bir Arada', ['daire', 'dalga', 'dal', 'cerceve'], ['nil', 'klinik', 'kum'], 'Nil'],
  'Klinik': ['Hepsi Bir Arada', ['dal', 'daire', 'cerceve', 'dalga'], ['klinik', 'cini'], 'Dr. Adınız Soyadınız'],
  'Butik ve mağaza': ['Hepsi Bir Arada', ['cerceve', 'daire', 'tente', 'gunes'], ['kum', 'nil', 'cini'], 'Kum'],
  'Otel': ['Hepsi Bir Arada', ['kemer', 'dalga', 'gunes', 'dal'], ['liman', 'cini', 'rihtim'], 'Liman'],
  'Diğer': ['Tek Bağlantı', ['cerceve', 'gunes', 'dalga', 'daire'], ['cini', 'kum', 'klinik', 'nar'], 'İşletme Adınız']
};
const RENK = { // zemin, yazı, vurgu
  Krem: ['#f7f0e1', '#22302a', '#b8894a'], Gece: ['#14261d', '#f4ead5', '#d6b36c'], Beyaz: ['#ffffff', '#1c1c1c', '#9a9a94'], Lacivert: ['#19254a', '#f5ecdb', '#d3b27c'],
  'Gül': ['#f2dcd5', '#5a2233', '#b5636f'], 'Adaçayı': ['#dde5d5', '#2b4032', '#7c9470'], Deniz: ['#0e4a50', '#f0ede0', '#dcb468'], Kiremit: ['#a4442f', '#fcf0e2', '#f0c99b']
};
const yaprak = (x, y, a, b = 1) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(${b})" d="M0 0C10-15 32-17 48 0 32 10 12 11 0 0z"/>`;
const dali = `<g fill="V"><path d="M0 0C28-46 40-92 44-150" fill="none" stroke="V" stroke-width="2.500"/>${[[8, -14, -160], [12, -20, 0], [22, -44, -168], [27, -52, -12], [33, -80, -176], [37, -90, -26], [42, -122, 170], [43, -128, -44], [44, -150, -88]].map(([x, y, a], i) => yaprak(x, y, a, .92 - i * .035)).join('')}</g>`;
const SADE = { // Z zemin, Y yazı, V vurgu rengiyle değişir
  cerceve: { ad: 'Çerçeve', font: 'serif', svg: '<g fill="none" stroke="V"><rect x="15" y="15" width="306" height="470" stroke-width="2"/><rect x="22" y="22" width="292" height="456" stroke-width=".8"/></g>' },
  kemer: { ad: 'Kemer', font: 'serif', svg: '<g fill="none" stroke="V"><path d="M26 474V190C26 100 90 36 168 36s142 64 142 154v284z" stroke-width="2"/><path d="M35 465V192C35 106 95 45 168 45s133 61 133 147v273z" stroke-width=".8"/></g>' },
  dal: { ad: 'Dal', font: 'serif', svg: `<g transform="translate(292 116) rotate(14) scale(.82)">${dali}</g><g transform="translate(46 384) rotate(194) scale(.82)">${dali}</g>` },
  gunes: { ad: 'Güneş', font: 'sans', svg: `<g stroke="V" stroke-width="2.200" stroke-linecap="round">${Array.from({ length: 19 }, (_, i) => { const a = Math.PI * i / 18, c = Math.cos(a), s = Math.sin(a); return `<path d="M${168 + c * 56} ${500 - s * 56}L${168 + c * (i % 2 ? 92 : 110)} ${500 - s * (i % 2 ? 92 : 110)}"/>`; }).join('')}</g><circle cx="168" cy="500" r="42" fill="V"/>` },
  dalga: { ad: 'Dalga', font: 'italik', svg: [0, 1, 2, 3].map(i => `<path d="M-10 ${436 + i * 17}q28-20 56 0t56 0 56 0 56 0 56 0 56 0 56 0" fill="none" stroke="V" stroke-width="2.200" opacity="${1 - i * .2}"/>`).join('') },
  tente: { ad: 'Tente', font: 'sans', svg: Array.from({ length: 8 }, (_, i) => `<path d="M${i * 42} 0h42v46a21 21 0 0 1-42 0z" fill="${i % 2 ? 'Z' : 'V'}"/>`).join('') + '<path d="M0 0h336" stroke="V" stroke-width="6"/>' },
  daire: { ad: 'Daire', font: 'sans', svg: '<circle cx="318" cy="24" r="104" fill="V" opacity=".28"/><circle cx="262" cy="-6" r="66" fill="V" opacity=".55"/><circle cx="10" cy="492" r="84" fill="V" opacity=".28"/>' }
};
const DESENLI = { // ad, yazı, QR zemini, QR rengi, düğme, düğme içi, yazı tipi
  nar: ['Nar', '#f6ead2', '#f6ead2', '#17402a', '#d4503a', '#fff', 'serif'], koz: ['Köz', '#f3c678', '#fbe6c4', '#201c1a', '#e2591f', '#fff', 'serif'],
  cini: ['Çini', '#ffffff', '#f7efe0', '#12357a', '#ffffff', '#12357a', 'serif'], moka: ['Kahve', '#33231a', '#fff6e2', '#33231a', '#33231a', '#f0c25a', 'italik'],
  cinaralti: ['Çınar', '#fbebcf', '#fbebcf', '#7e241c', '#e0a62e', '#5c1710', 'serif'], nil: ['Dalga', '#6b1d3a', '#fff4f1', '#6b1d3a', '#6b1d3a', '#f6c9cc', 'serif'],
  rihtim: ['Rıhtım', '#ffffff', '#fff8e4', '#103c48', '#efc13b', '#103c48', 'serif'], kum: ['Kesik kâğıt', '#1f2f55', '#fff8ea', '#1f2f55', '#c9532c', '#fff', 'sans'],
  liman: ['Palmiye', '#fbe7b8', '#fbe9c4', '#0a4448', '#d9a63e', '#0a4448', 'serif'], klinik: ['Zeytin', '#164a48', '#fbfff8', '#164a48', '#164a48', '#d9ecd6', 'sans']
};
const QR = '1fce7f,105c41,174e5d,17435d,175b5d,104e41,1fd57f,0,154d12,e1acd,2d605,4b7b8,3ea3b,14da,1fcda2,1048a7,175d63,17428e,175251,104f8b,1fde41'.split(',').map((r, y) => [...parseInt(r, 16).toString(2).padStart(21, '0')].map((b, x) => b === '1' ? `M${x} ${y}h1v1h-1z` : '').join('')).join('');
const ALTYAZI = { 'Tek Bağlantı': 'Memnun kaldıysanız bizi yazın', 'Hepsi Bir Arada': 'Takip edin, yazın, bizi bulun', 'Masa Menü': 'Menümüz telefonunuzda' };
const temiz = s => s.replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');

// d: { sablon, renk, ad, tel, paket } -> standın içi
function standCiz(d) {
  let y, qz, qr, dz, di, font, zemin;
  if (d.gorsel) { // müşterinin yüklediği örnek görsel
    [y, qz, qr, dz, di, font] = ['#1c1c1c', '#ffffff', '#1c1c1c', '#1c1c1c', '#ffffff', 'sans'];
    zemin = `<img class="s-zemin" src="${d.gorsel}" alt=""><span class="s-panel"></span>`;
  } else if (SADE[d.sablon]) {
    const t = SADE[d.sablon], [Z, Y, V] = RENK[d.renk], koyu = parseInt(Z.slice(1, 3), 16) < 170;
    [y, qz, qr, dz, di, font] = [Y, koyu ? Y : '#ffffff', koyu ? Z : Y, koyu ? V : Y, koyu ? Z : '#ffffff', t.font];
    zemin = `<svg class="s-zemin" viewBox="0 0 336 500" preserveAspectRatio="none" style="background:${Z}">${t.svg.replace(/"Z"/g, `"${Z}"`).replace(/"V"/g, `"${V}"`)}</svg>`;
  } else {
    [, y, qz, qr, dz, di, font] = DESENLI[d.sablon];
    zemin = `<img class="s-zemin" src="img/bos-${d.sablon}.jpg" alt="">`;
  }
  const uzun = Math.max(...d.ad.split(/\s+/).map(k => k.length)), cok = d.ad.length;
  const dar = d.gorsel || !SADE[d.sablon];
  const boy = (dar ? Math.min(11.500, 72 / uzun, cok > 9 ? 9 : 99, cok > 13 ? 7.500 : 99) : Math.min(14.500, 88 / uzun, cok > 11 ? 10.500 : 99, cok > 22 ? 8 : 99)).toFixed(1);
  return `${zemin}<span class="s-ic f-${font}${dar ? ' s-dar' : ''} ${d.gorsel ? '' : 's-' + d.sablon}" style="color:${y}"><span class="s-ust"><span class="s-ad" style="font-size:${boy}cqw">${temiz(d.ad)}</span><span class="s-alt">${ALTYAZI[d.paket]}</span></span><svg class="s-qr" viewBox="-2 -2 25 25" style="background:${qz}"><path fill="${qr}" d="${QR}"/></svg><span class="s-dokun"><i style="background:${dz}"><svg viewBox="0 0 24 24" fill="none" stroke="${di}" stroke-width="2" stroke-linecap="round"><path d="M8 9.500a6 6 0 0 1 0 5M11.500 7.500a11 11 0 0 1 0 9M15 5.500a16 16 0 0 1 0 13"/></svg></i><b>Telefonunuzu<br>dokundurun</b></span>${d.tel ? `<span class="s-tel">${temiz(d.tel)}</span>` : ''}</span>`;
}
