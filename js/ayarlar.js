// SİTE AYARLARI: Değiştireceğiniz bilgilerin hepsi burada.
// Boş bıraktığınız bilgi sitede görünmez.
const AYAR = {
  // Formspree form kodu (formspree.io/f/ adresinin sonundaki kısım)
  formspree: "xdalnzeq",

  // Müşterinin eklediği görseller Formspree'ye gitsin mi?
  // Ücretsiz planda dosya yükleme yok. Personal ya da üstü plana geçince true yapın.
  gorselGonder: false,

  // Başında 90 ile, boşluksuz. Örnek: "905321234567"
  whatsapp: "",

  // Sitenin altında görünecek bilgiler
  telefon: "",
  eposta: "",
  instagram: "", // @ işareti olmadan

  // Fiyatlar (hesaplayıcı bunları kullanır)
  paketler: { 'Tek Bağlantı': 750, 'Hepsi Bir Arada': 1750 },
  menuSayfasi: 4900,
  kademeler: [ // en az şu kadar masa, stand başı fiyat
    { enAz: 20, fiyat: 260 },
    { enAz: 10, fiyat: 300 },
    { enAz: 1,  fiyat: 350 }
  ]
};
