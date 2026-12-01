/*
 * screens/ klasöründe gerçekten bulunan ekran görüntüleri. Bir görüntü eklediğinde adını buraya yaz;
 * listede olmayan telefonlar uygulama ekranının HTML kopyasını göstermeye devam eder (404 isteği atılmaz).
 * Dosya adları ve içerikleri için screens/README.md'ye bak.
 */
window.HAPSU_SHOTS = [
  'ios-ev.webp',
  'ios-planlar.webp',
  'ios-doz-alma.webp',
  'ios-barkod.webp',
  'ios-bakim-davet.webp',
  'ios-bakim-hatirlattim.webp',
  'ios-saglik-raporu.webp',
  'ios-rozetler.webp',
  // 'ios-karsilama.webp',

  // İngilizce sayfa (/en/) screens/en/ altındaki aynı adlı görüntüleri ister. İngilizce arayüzle çekilenleri buraya ekle;
  // eklenmeyen telefonlar uygulamanın İngilizce arayüzünü kodla çizer (Türkçe görüntü İngilizce sayfada asla görünmez).
  // Kaynak: output/hapsu-screens-ham/v2-set (mağaza setinin ham İngilizce çekimleri, 2026-12-01).
  'en/ios-ev.webp',
  'en/ios-barkod.webp',
  'en/ios-bakim-davet.webp',
  'en/ios-bakim-hatirlattim.webp',
  'en/ios-saglik-raporu.webp',
  'en/ios-rozetler.webp',   // Enes'in İngilizce çekimi, 2026-12-01
  // eksik: 'en/ios-planlar.webp', 'en/ios-doz-alma.webp', 'en/ios-karsilama.webp'
]
