# Ekran görüntüsü listesi

Sayfadaki telefonlar şu an uygulama ekranlarının HTML kopyalarını gösteriyor. Aşağıdaki görüntüleri bu klasöre **tam olarak bu adlarla** koy, sonra adını `shots.js` listesine yaz. O telefon kopyanın yerine gerçek görüntüyü gösterir.

Canlı Aktivite, Kritik Uyarı bildirimi, Android tam ekran alarm ve bildirim seviyesi seçici için görüntü gerekmiyor. Bunlar videodaki gibi sifakapp kaynağından kodla çizilip sayfada canlandırılıyor.

## Durum (20 Ekim 2026)

Yerleşenler (ham dosyalar `output/hapsu-screens-ham/` klasöründe, site klasörüne girmez):

| Dosya | Kaynak | Sayfadaki yeri |
|---|---|---|
| `ios-ev.webp` | Ekran Resmi 22.07.40 | Kahraman, orta |
| `ios-planlar.webp` | Ekran Resmi 22.08.35 | Kahraman, sol |
| `ios-doz-alma.webp` | Ekran Resmi 22.13.38 | Kahraman, sağ |
| `ios-barkod.webp` | IMG_0788 (Dinamik Ada görüntüde var, çerçevenin adası gizli) | 02 · Barkod |
| `ios-bakim-davet.webp` | IMG_2373 2 | 04 · Bakım Çemberi, sol |
| `ios-bakim-hatirlattim.webp` | IMG_2192 | 04 · Bakım Çemberi, sağ |
| `ios-saglik-raporu.webp` | Ekran Resmi 22.30.02 | 05 · Rapor |
| `ios-rozetler.webp` | Ekran Resmi 22.32.10 | 06 · Rozet |

Hâlâ eksik:

- `ios-karsilama.webp`: kayıt istemeyen ilk açılış ekranı (01 · Şifre istemez). Şimdilik HTML kopya duruyor.
- Android görseli yok. Bakım Çemberi'nin ikisi de iPhone oldu.

Kritik Alarm bölümündeki kilit ekranı, Canlı Aktivite ve Android alarmı kodla canlandırılıyor; görsel gerekmez.

Dikkat: görsellerde gerçek ilaç markaları okunuyor (Majezik, Benexol, Fesor, Depakin…). Kampanya rehberi "okunur ilaç markası yok" diyor. Yayından önce bu adlar bulanıklaştırılmalı ya da temsilî adlı yeni çekim yapılmalı.

## Görsel ekleme

Yeni görseli 804 px genişliğe küçültüp WebP'ye çevir (her biri ~50 KB), `screens/` klasörüne koy ve adını `shots.js` listesine yaz.

## Çekim kuralları

- **Ham ekran görüntüsü, çerçevesiz PNG.** Cihaz çerçevesini sayfa çiziyor. iPhone 15/16 Pro 1179×2556 idealdir. Android'de 1080×2400 olur, alt kenardan çok az kırpılır.
- **Açık tema, Türkçe arayüz.**
- **Temiz durum çubuğu.** Simülatörde şu komut 9:41, tam pil ve tam çekim gösterir:
  ```bash
  xcrun simctl status_bar booted override --time "9:41" --batteryState charged --batteryLevel 100 --cellularBars 4 --wifiBars 3
  ```
  Android'de geliştirici seçeneklerindeki "Sistem kullanıcı arayüzü demo modu" aynı işi görür.
- **Temsilî veri.** Gerçek ilaç markası okunmasın ("Tansiyon ilacı 5 mg", "D vitamini" gibi). Gerçek kişi adı ya da sağlık verisi olmasın. Kişi adı olarak sayfada "Ayşe" ve "Annem" kullanılıyor.
- Dinamik Ada ve Android kamera deliği görüntüye girmez, çerçeve bunları zaten çiziyor.

## Ekleme

1. Görüntüyü bu klasöre koy, ör. `screens/ios-ev.webp`.
2. `shots.js` içinde ilgili satırı aç:
   ```js
   window.HAPSU_SHOTS = [
     'ios-ev.webp',
   ]
   ```
3. Sayfayı yenile.

## İngilizce sayfa (`/en/`)

İngilizce sayfa aynı adlı görüntüleri `screens/en/` altından ister: `en/ios-ev.webp`, `en/ios-planlar.webp`, `en/ios-doz-alma.webp`, `en/ios-karsilama.webp`, `en/ios-barkod.webp`, `en/ios-bakim-davet.webp`, `en/ios-bakim-hatirlattim.webp`, `en/ios-saglik-raporu.webp`, `en/ios-rozetler.webp`.

Çekim kuralları aynı, yalnız **arayüz dili İngilizce** (cihaz dili English). Görüntüyü `screens/en/`'e koy, adını `shots.js`'teki İngilizce satıra yaz. Eklenmeyenler uygulamanın İngilizce arayüzünü kodla çizmeye devam eder.

### Durum (1 Aralık 2026)

Mağaza setinin ham İngilizce çekimlerinden (`output/hapsu-screens-ham/v2-set/`) yerleşenler:

| Dosya | Kaynak |
|---|---|
| `en/ios-ev.webp` | `kare-01/iphone-en.png` |
| `en/ios-barkod.webp` | `kare-04/iphone-en-temiz-majezon.png` (TR'deki gibi "Majezon" yamalı kutu) |
| `en/ios-bakim-davet.webp` | `kare-03/iphone-en-2.png` |
| `en/ios-bakim-hatirlattim.webp` | `kare-03/iphone-en.png` |
| `en/ios-saglik-raporu.webp` | `kare-06/iphone-en.png` |
| `en/ios-rozetler.webp` | Enes'in İngilizce çekimi ("You Restarted", 2026-12-01) |

Hâlâ eksik (İngilizce arayüzle çekilmeli): Planlar listesi (`en/ios-planlar.webp`) ve doz alma ekranı (`en/ios-doz-alma.webp`); ikisi de hero'nun yan telefonları. Karşılama ekranı (`ios-karsilama.webp`) iki dilde de yok.
