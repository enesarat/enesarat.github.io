# hapşu — tanıtım sayfası v3

Gökyüzü temalı, kaydırmayla anlatan tek sayfa. Referans alınan Silq dil uygulaması sayfasından esinlenildi: fotoğrafik gök, gökkuşağı yayı, cam gezinme çubuğu, serif italik ile sans karışık başlık, yelpaze telefonlar. Codex'in `hapsu-landing` taslağının yerine geçecek öneri. O taslağa ve canlı siteye dokunulmadı.

## Yerel önizleme

```bash
python3 -m http.server 8766 --bind 127.0.0.1 --directory output/hapsu-landing-v3
```

Tarayıcıda http://127.0.0.1:8766 adresini aç.

## Kurgu

Kampanya imzası "Senden az şey ister." sayfanın omurgası. Her bölüm uygulamanın senden istemediği bir şeyi anlatıyor:

| Bölüm | Senden istemediği | Görsel |
|---|---|---|
| Kahraman | — | Gök + gökkuşağı, üç iPhone, yüzen cam kartlar |
| 01 | şifre | Kayıt formu satır satır çizilir, "Başla" belirir |
| 02 | yazmak | Barkod okuma ekranı |
| 03 | hatırlamak | Gece sahnesi. Kaydırdıkça 4 adım: sessiz mod → Kritik Uyarı → Canlı Aktivite → Android tam ekran alarm. Ardından seviye seçici ve 03:00 → +15 → +30 dk "İnatçıdır." çizgisi |
| 04 | yalnız kalmak | Bakım Çemberi: iPhone ↔ Android, kalp atışı |
| 05 | "galiba" demek | PDF sağlık raporu |
| 06 | utanmak | "Yeniden Başladın" rozeti |
| Filmler | — | 6 seslendirmeli reklam filmi, sıvı cam düğmeli karusel ve oynatıcı |
| Kapanış | — | "hapşu! Çok yaşa." + mağaza rozetleri |

Kritik Alarm bölümündeki kilit ekranı, Canlı Aktivite kartı ve Android alarmı videodaki `ui2.js` koduyla aynı (sifakapp kaynağından çizilmiş).

## Filmler

Kaynak: `AniMateIt V2/Videos/dikey/SEED/seslendirme + müzik/` içindeki 6 film. Depoda barındırılır (YouTube yok, çerez yok). `assets/film/` toplam ~26 MB:

- `<ad>.mp4`: 720p H.264 + AAC, faststart (1,5–6,5 MB). Yalnız oynatıcı açılınca iner.
- `<ad>-kapak.jpg`: karusel kapağı.
- `<ad>-onizleme.mp4`: 4 sn sessiz döngü (33–125 KB). Yalnız ortadaki kart ekrandayken oynar.

Karuselde ortadaki kart büyür, yanlar hafifçe döner. Cam ileri/geri düğmeleri, ok tuşları ve nokta göstergesi çalışır. Kahramandaki "Filmleri izle" oynatıcıyı Kritik Alarm'la açar. Film bitince sıradakine geçer. Film eklemek için `index.html`'deki `.reel-card` listesine bir satır ve `assets/film/`'e üç dosya yeter.

## Dosyalar

- `index.html`, `css/site.css`, `js/site.js`: sayfa
- `js/ui-screens.js`, `js/ui-alarm.js`: AniMateIt `hapsu-kritik-alarm` projesindeki uygulama ekranı kopyaları (`ui.js`, `ui2.js`)
- `js/ui-extra.js`: videoda olmayan ekranlar için yer tutucular (karşılama, barkod, Bakım Çemberi, rapor, rozetler)
- `screens/`: gerçek ekran görüntüleri buraya gelecek. Liste: `screens/README.md`
- `assets/img/sky*.jpg`: gökyüzü görselleri, kodla üretildi (telif sorunu yok)
- Yazı tipleri yerel ve OFL lisanslı: Manrope, Instrument Serif (italik), Geist Mono

Dışarıdan hiçbir kaynak yüklenmez: Google Fonts, CDN ya da izleme yok. Hareket, "hareketi azalt" tercihine uyar.

## Diller (TR · EN)

- Türkçe sayfa `index.html` (kök), İngilizce sayfa `en/index.html`. Gizlilik sayfalarıyla aynı düzen (`/privacy/` ↔ `/privacy/en/`).
- İki sayfa aynı CSS/JS'i kullanır. JS dili `<html lang>`'tan okur; `en/` sayfasındaki `data-root="../"` görsel/film yollarına önek verir.
- Telefon ekranlarının metinleri `js/ui-*.js` içinde `t('Türkçe', 'English')` çiftleri halinde. İngilizce terimler uygulamanın kendisinden: `lib/l10n/app_en.arb` ve `ios/MedicationWidget/en.lproj` (Care Circle, Critical Alarm, Live Warning, Dose Time…).
- **Metin değişince iki HTML'i birlikte güncelle**; bölümler ve sıraları aynı kalmalı.
- İngilizce sayfa ekran görüntüsünü `screens/en/` altından ister (ad listesi `screens/shots.js`). Liste boşken telefonlar uygulamanın İngilizce arayüzünü kodla çizer; Türkçe görüntü İngilizce sayfada hiç görünmez.
- Gezinmede TR/EN seçici, altbilgide dil bağlantıları. Tarayıcı dili sayfadan farklıysa alttan kapatılabilir bir öneri balonu çıkar; otomatik yönlendirme yok (arama motorları için güvenli). Seçim `localStorage`'da (`hapsu-lang`).
- SEO: her sayfada `canonical` + `hreflang` (tr, en, x-default → en), `og:locale`, `MobileApplication` JSON-LD. Kökte `sitemap.xml` ve `robots.txt`.
- Filmler Türkçe seslendirmeli; İngilizce sayfada bunu söyleyen kısa bir not var.
- Mağaza rozetleri: `badge-appstore-en.svg` (Apple, US-UK siyah) ve `badge-googleplay-en.png` (Google, boşlukları kırpıldı); resmi kaynaklardan, 2026-12-01.

## Arama ve yapay zekâ görünürlüğü (SEO / GEO)

- `<title>` ve açıklama aranan kelimeyle başlar ("Ücretsiz İlaç Hatırlatıcı", "Free Pill & Medication Reminder"); slogan `og:title`'da. Hero'nun üstünde aynı kelimeyi taşıyan küçük cam çip (`.hero-eyebrow`).
- Her iki sayfada 8 soruluk SSS bölümü (`#sss`, `#faq`). Aynı soru–cevaplar JSON-LD'de `FAQPage` olarak; görünür metinle birebir aynı tutulmalı.
- JSON-LD `@graph`: `WebSite`, `Person` (Enes Arat), `MobileApplication` (alternatif adlar: Hapşu: İlaç Hatırlatıcı, Hapsu: Pill Reminder, hapsu), `WebPage`+`FAQPage`.
- Paylaşım kartları `share-tr.jpg`, `share-en.jpg` (1200×630). Yeniden üretmek için: `python3 ~/Documents/Projeler/Ajans/scripts/paylasim-karti.py` (bu klasörde çalıştır).
- Twitter/X kartı, iOS Safari akıllı App Store bandı (`apple-itunes-app`).
- `llms.txt`: uygulamanın yapay zekâ aramaları için kısa, kaynaklı tanımı. Ürün gerçeği değişince bunu da güncelle.
- `sitemap.xml`'de `lastmod` ve paylaşım görselleri. Search Console / Bing kurulumu: `Ajans/kontrol-listeleri/arama-motoru-kurulumu.md`.

## Yayına alma

`enesarat.github.io` deposuna taşınırken `privacy/`, `en/`, `app-ads.txt`, `sitemap.xml`, `robots.txt`, `llms.txt`, `share-*.jpg` ve rozet dosyaları korunmalı. Gizlilik bağlantıları canlı adresi kullanır (`https://enesarat.github.io/privacy/` ve `/privacy/en/`), yerelde de çalışır. CSS/JS bağlantılarındaki `?v=N` eki önbelleği kırar; dosya değişince artır.
