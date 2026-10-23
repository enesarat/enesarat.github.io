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

## Yayına alma

`enesarat.github.io` deposuna taşınırken `privacy/`, `app-ads.txt` ve rozet dosyaları korunmalı. Gizlilik bağlantıları canlı adresi kullanır (`https://enesarat.github.io/privacy/` ve `/privacy/en/`), yerelde de çalışır. CSS/JS bağlantılarındaki `?v=N` eki önbelleği kırar; dosya değişince artır.
