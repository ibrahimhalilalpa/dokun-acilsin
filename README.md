# Dokun Açılsın

Restoran, kafe, kuaför, klinik, otel ve mağazalar için NFC ve QR kodlu standlar. Müşteri telefonunu standa dokundurur, menü ya da işletmenin bağlantıları açılır. Uygulama indirmek gerekmez.

**Canlı site:** https://dokun-acilsin.vercel.app

![Masada stand, telefonda açılan menü](img/paylasim.jpg)

Bu depo, ürünün tanıtım sitesidir. Şu an prototip aşamasındadır.

## Sitede neler var

- Aşağı kaydırdıkça ilerleyen, telefonun standa dokunduğu anlatım
- 15 saniyelik tanıtım filmi
- Telefonda denenebilen örnek menü
- Üç paket ve masa sayısına göre fiyat hesaplayıcı
- İşletme adının anında standın üstünde göründüğü tasarım bölümü
- Bilgilerin e-posta ile geldiği teklif formu

## Paketler

| Paket | Dokununca ne açılır | Fiyat |
|---|---|---|
| Tek Bağlantı | Google yorum, Instagram ya da seçilen bir sayfa | 750 TL |
| Hepsi Bir Arada | Bütün bağlantıların durduğu tek sayfa | 1.750 TL |
| Masa Menü | Fotoğraflı dijital menü | Masa başı 350 TL, menü sayfası yıllık 4.900 TL |

Masa Menü'de masa başı fiyat 10 masadan sonra 300 TL, 20 masadan sonra 260 TL olur.

## Bilgisayarda açmak

Kurulum gerekmez. `index.html` dosyasına çift tıklayın ya da VS Code'da Live Server ile açın.

## Değişiklik yapmak

| Ne değişecek | Dosya |
|---|---|
| Form kodu, WhatsApp, telefon, e-posta, Instagram, hesaplayıcı fiyatları | `js/ayarlar.js` |
| Yazılar ve paket kartlarındaki fiyatlar | `index.html` |
| Renkler ve görünüm | `css/style.css` |
| Stand şablonları, renkler, işletme türleri | `js/sablonlar.js` |
| Animasyonlar, örnek menü, form | `js/main.js` |

Fiyat değişirse hem `js/ayarlar.js` hem `index.html` güncellenmelidir.

## Yayına göndermek

Vercel bu depoya bağlıdır. `main` dalına giden her değişiklik siteye kendiliğinden yansır.

VS Code'da: **Source Control** → kısa bir açıklama yazın → **Commit** → **Sync Changes**

## Kullanılanlar

HTML, CSS ve JavaScript. Form için Formspree, yayın için Vercel.
