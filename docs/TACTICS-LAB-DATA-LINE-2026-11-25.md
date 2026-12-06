# Tactics Lab veri hattı: gençlere açıklık, yaş, sistem, koşu (25 Kasım 2026)

Sahibin sorusu: milli takımlar genç yeteneklere ne kadar açık? İstatistikler yaş ortalaması ve takım koşu mesafeleri
hakkında ne söylüyor? Tactics Lab'de oyun sistemleri yaşa ve coğrafyaya göre nasıl, geniş bir perspektifle işlenebilir?

Bu belge salt-okuma bir çalışmanın sonucudur: veritabanına yazılmadı, kod değişmedi, hiçbir şey yayınlanmadı.
17 fikir önce eleştiri turundan geçti: veri gerçekten alınabiliyor mu, yöntem sağlam mı, CIES/FIFA'yı tekrar mı ediyor,
coğrafi denge ve 18 yaş altı kuralları tutuyor mu? Ardından bu plan yazıldı.

- **Nokta kontrolleri:** 10 iddia kontrol edildi (§2.1). Highlightly'den **3 istek** harcandı. Sayaç bugün 198/240.
- **Dil:** Başlıklar, sorgular ve grafik etiketleri sitenin dilinde (İngilizce).
- **[doğrulanmadı]:** Kaynağı tek ya da zayıf olan, karar vermeden önce kontrol edilmesi gereken iddia.
- **Komşu planlar:** `FEASIBILITY-2026-11-23.md` §5 ve bugünkü `CONTENT-SLATE-2026-11-25.md` §4 ile çakışma kontrol edildi (§5.4).

---

## 1. Özet

1. **Bugün bilinenler: kısa cevap.**
   - **Gençlere açıklık:** Dünya Kupası'ndan sonra ölçülmedi. Son küresel ölçüm CIES'in 2024 dizilişlerine dayanan
     çalışması (WP483): milli takım dakikalarının ~%10'u U21'lere gitti. İspanya %14,5, Güney Amerika ~%7.
     CIES bugün (25 Kas, WP563) havuzu ölçtü, kullanımı değil.
   - **Yaş:** 2026, kayıtlardaki en yaşlı ilk 11'lerin Dünya Kupası oldu (Sky 28y132d, Opta 28y117d).
     Kadro yaşlarını kendimiz hesapladık (football-data, 11 Haziran). En genç konfederasyon CAF (~27,5), en yaşlısı
     CONMEBOL (28,7). Şampiyon İspanya 48 kadronun en genç 6.'sı (26,75), finaldeki Arjantin 40.'sı (29,05).
   - **Koşu mesafesi:** Ne Highlightly'de ne bizim verimizde var. Resmî kaynak FIFA maç raporları: 104 maçın her birinde
     oyuncu başına mesafe, beş hız bölgesi, sprint ve maksimum hız var (Fransa–İspanya yarı finalinde doğrulandı).
     Opta'ya göre Premier League'de ilk 10 ile son 10 takım arasındaki fark sezonda yalnız ~31 km. Sky sıcaklık
     arttıkça yüksek hızlı koşuların düştüğünü buldu. Takım yaşını koşuyla bağlayan elit bir çalışma yok.
2. **Elemeden sonra 11 kart kaldı** (§4). 7 fikir birleştirildi, kutuya indi ya da elendi. Kartların 7'si küresel ya da
   çok konfederasyonlu, 2'si Avrupa dışı odaklı (CONMEBOL, AFC), 2'si Avrupa ağırlıklı (kulüp verisi).
3. **En iyi üç:**
   - **Talent vs Trust: Which National Teams Actually Play Their Young Players:** amiral gemisi.
     Dünya Kupası sonrası iki pencerede 48 ülkenin (+5 ek ülke) U21/U23 dakika payı. Sahibin asıl sorusu.
     "Youngest National Teams" fikri buraya katıldı. **Cum 8 Oca.**
   - **Born in January: Does Birth Month Still Decide Who Makes a World Cup Squad?** Sıfır istek, veri elde.
     **Sal 29 Ara.**
   - **Every 2026 World Cup Formation, Counted: How 48 Teams Lined Up, and How Old Each Shape Was:**
     sistem × yaş × coğrafya, 104 maç. **Cum 15 Oca.**
4. **Veri gerçeği** (nokta kontrolünden):
   - Highlightly Dünya Kupası dizilişlerini diziliş adı ve 26 kişilik listeyle veriyor.
   - Box-score yedekte oynamayanları da listeliyor; "çağrıldı ama oynamadı" ölçülebiliyor.
   - Basit isim eşleştirmesi İspanya–İngiltere maçında 46 kişinin yalnız 24'ünü buldu. Bu yüzden oyuncu kimliği
     katmanı şart.
   - "Brazil Got 4.4 Years Younger" yazısındaki (#156) 28,6 rakamı referans tarihiyle açıklanamıyor
     (football-data: 29,2). Düzeltme gerekiyor.
5. **Bütçe:**
   - Amiral gemisi ~330–450, formasyon yazısı 104, doğum ayı yazısı 0 istek.
   - Çekim 26 Kas–13 Ara arasında, yalnız doğrulama yükü olmayan günlerde ve günde en fazla ~100 istek.
     Diğer planların doğrulaması için her gün en az 40 istek boş kalır.
6. **Sahibin 4 kararı** (§6):
   - amiral gemisi çekimi ve tarihi;
   - CIES verisinin kullanımı;
   - Brezilya yazısının düzeltilmesi;
   - FIFA'dan izin.

---

## 2. Veri: neler gerçekten elde var

### 2.1 Nokta kontrolleri (10 iddia)

| # | İddia (fikir listesinden) | Kontrol | Sonuç | Plana etkisi |
|---|---|---|---|---|
| 1 | Highlightly Dünya Kupası 2026'yı (1635) diziliş adıyla veriyor | 1 liste + 1 diziliş isteği | **Doğru.** 104 maç (sayfa başına 100 → 2 liste isteği). Arjantin–Yeşil Burun (son 32, 3 Tem): 4-4-2 / 4-1-4-1, her iki tarafta 15 yedek, yani 26 kişilik liste | Formasyon yazısı 104 istekle yapılabilir. Liste sayfası diskte |
| 2 | Box-score dakika veriyor, oynamayan yedekleri de listeliyor | Önbellekteki İspanya–İngiltere (15 Kas) | **Doğru.** Taraf başına 23 oyuncu, 7–8'i 0 dakika. Jobe Bellingham ve Rio Ngumoha listede, 0 dakika. Ancak İngiltere'nin toplamı 963 dk (990 değil) | "Çağrıldı / oynadı" ayrımı ölçülebilir. Paylar takımın kendi toplamına bölünür |
| 3 | Box-score'ların ~%23'ü boş | Önbellekteki 26 box-score | **Doğru:** 6'sı boş | Boş maçlar dakikasız sayılır, işaretlenir; tahminle doldurulmaz |
| 4 | Basit isim eşleştirmesi yeterli | football-data Dünya Kupası + PL kadrolarıyla İspanya–İngiltere'yi eşledim | **Yanlış.** İngiltere 8/23, İspanya 16/23 eşleşti ("A. Gordon", "Pau Cubarsí Paredes" gibi kısaltmalar) | Highlightly oyuncu id'si üstüne bir kimlik katmanı ve elle kontrol kuyruğu gerekir. Pilot rakamlar yayınlanmaz |
| 5 | Friendlies (9294) 9 sayfa | Diskteki ilk sayfa | **Abartılı.** Liste tarihe göre azalan sırada: ilk sayfa 6 Eki–13 Ara. Eylül–Kasım için 2–3 sayfa yeter. Kasım penceresinde hazırlık maçları 48 ülkenin yalnız 16'sını kapsıyor (CONMEBOL 6, AFC 9, Yeni Zelanda). UEFA Nations League'de, CAF AFCON elemelerinde, CONCACAF kendi Nations League'inde oynadı | Liste maliyeti ~8–12 istek |
| 6 | CONCACAF Nations League id'si 456920 | ABD'nin son 5 maçı (1 istek) | **Doğru, ama** önbellekteki lig dizininde 2026 sezonu yok. ABD 14 ve 18 Kas'ta Haiti ile 456920'de oynadı. Hazırlık maçları 30 Eyl, 4 Eki ve 7 Eki (UTC) | Sezon parametresi 1 istekle test edilir. Pencere sınırları UTC'de birer gün genişletilir (20 Eyl–7 Eki, 9–18 Kas) |
| 7 | Dünya Kupası kadro yaşları ve doğum ayları (football-data, elde) | Diskteki dosyadan yeniden hesap | **Doğru:** 1.247 doğum tarihi. Çeyrekler %28,8 / 26,4 / 24,4 / 20,4. Brezilya 18 May'da 29,14, 11 Haz'da 29,20, 1 Eyl'de 29,43 | Brezilya'nın 28,6'sı tarih farkı değil, başka bir liste ya da hata (§4, kart 1) |
| 8 | FIFA maç raporunda oyuncu başına koşu verisi var | Diskteki M101 Fransa–İspanya, s. 50 | **Doğru.** Toplam mesafe, 5 hız bölgesi, HSR, sprint, maksimum hız (Tchouaméni 11.522,4 m; Mbappé 35,3 km/s). **Dakika sütunu yok**, yaş yok. Formasyon s. 2'de: Fransa 4-2-3-1, İspanya 4-1-2-3 | 90 dakikaya oranlamak için dakika s. 2'deki değişiklik dakikalarından türetilir |
| 9 | Bundesliga kulüp mesafesi maç başına yayımlanıyor | bundesliga.com/stats/clubs/distance | **Kısmen.** Yalnız sezon toplamı (Bayern 1.246,2 km … Hamburg 1.160,2). Hafta etiketi ve maç başı görünüm yok. Sprint ve yoğun koşu sayfaları var | Toplam, okuma tarihindeki oynanan maça bölünür; okuma tarihi kaydedilir |
| 10 | CIES WP563 bugün yayımlandı, 80 ülkenin U23 havuzunu ölçüyor | Sayfa okundu | **Doğru.** En iyi 20 uygun U23 oyuncu, seviyeyle ağırlıklı resmî dakika. Metinde yalnız ilk 3'ün puanı var (İspanya 84,2, Fransa 81,0, İngiltere 80,9). Sıralar: Arjantin 4, İtalya 5, Brezilya 6, Senegal 11, ABD 18, Japonya 33, Avustralya 44. Yeniden kullanım şartı yazılmamış | Puan ekseni ancak izinle (karar 2). İtalya Dünya Kupası'nda yok ama havuzda 5. |

Ek doğrulamalar (web):
- **FIFA U-17 2025 analizi:** oyuncuların %39,4'ü ilk çeyrekte, %15,1'i son çeyrekte doğmuş (FIFA High Performance + CIES,
  11 Ara 2025). U-20 2025 analizi henüz okunmadı **[doğrulanmadı]**.
- **Asian Cup 2027:** 7 Oca–5 Şub, 24 takım, 51 maç, grup aşaması 20 Oca'da bitiyor. Kaynaklar AFC'nin Ekim 2026
  açıklamaları. Wikipedia ertelemeden söz ediyor; bu çelişki bugünkü SLATE'te de not edildi.

### 2.2 Veri durumu

| Durum | Ne | Kaynak / maliyet |
|---|---|---|
| **Hemen kullanılabilir** | Dünya Kupası kadrolarının doğum tarihleri (1.247/1.248), konfederasyon eşlemesi, 104 skor | football-data dosyası, `lib/wc-2026-*.ts`; 0 istek |
| | Dünya Kupası formasyonları + 26 kişilik maç listeleri | Highlightly 1635; ~104 istek (1 liste + 1 diziliş bugün harcandı) |
| | Lig ve kulüp bazında dakikayla ağırlıklı yaş, ligde U21 dakika payı | CIES (alıntı + link) |
| | U-17 doğum çeyreği kıyası | FIFA Training Centre (alıntı + link) |
| | Bundesliga kulüp sezon toplamları (mesafe, sprint, yoğun koşu) | bundesliga.com, elle okuma |
| | J.League takım başına maç mesafesi, UCL kulüp/maç mesafesi | resmî sayfalar, elle okuma **[bugün kontrol edilmedi]** |
| **Emekle** | Eylül–Kasım pencerelerinde milli takım dakikaları | ~250–290 box-score + liste |
| | Dünya Kupası kadrosu dışındaki oyuncuların doğum tarihleri | football-data kulüp kadroları (10 lig, ücretsiz) → Wikipedia (MediaWiki API, CC BY-SA) → Highlightly `/players/{id}` |
| | Milli forma sayısı ve ilk maç tarihi | Wikipedia / federasyon sayfaları, elle; ikinci kaynakla kontrol |
| | Lig formasyon sayımı | Lig başına ~30 maç × 1 diziliş |
| | Dünya Kupası oyuncu koşu verisi | 104 PDF + OCR + **FIFA izni** (ticari olmayan lisans, otomatik program yasağı) |
| | Gençlik turnuvası kohortları → A takım | Wikipedia kadro sayfaları + oyuncu sayfaları |
| **Yok** | Takım koşu mesafesi (Highlightly'de ya da bizde) | 774 önbellek dosyasında "distance" yok |
| | LaLiga, Serie A, MLS için resmî takım koşu verisi | yayımlanmıyor ya da doğrulanamadı |
| | Dünya Kupası dışında milli takım koşu verisi | UNL sayfasında fiziksel kategori yok |
| | Topa sahipken dizilim; oyuncu başına pres verisi | yalnız başlama dizilişi var |
| | FBref / Transfermarkt otomatik okuma | şartlar yasaklıyor; yalnız elle çapraz kontrol |
| | API-Football | hesap askıda |

**Highlightly ToS kuralı (CONTENT-STRATEGY-V2 §5.2):**
- Ham veri dökümü yayımlanmaz. Tablolar türetilmiş ölçülerden oluşur: ülke başına U21 payı, gruplanmış şekil.
- Oyuncu başına dakika tablosu ve 104 maçlık ham formasyon listesi yayımlanmaz.

### 2.3 Highlightly bütçe planı

**Kurallar:**
- Bu hat günde **en fazla ~100 istek** harcar. Diğer planların doğrulaması için her gün **en az 40 istek boş** kalır.
- Salı/Cuma yayınından önceki akşam (diff günü) bu hat çekim yapmaz.
- Süresi geçmiş önbellek dosyaları önce diskten okunur (ücretsiz). Her çekim betiği sonunda `budgetToday()` yazdırır.
- Önbellek dosyalarına göre son 6 haftalık kullanım dalgalı: çoğu gün 0–100, iki gün ~150–200. Bu tempo gerçekçi.

| Tarih | İş | İstek (bu hat) | Aynı gün diğer planlar |
|---|---|---|---|
| Çar 25 Kas | Nokta kontrolleri | 3 (sayaç 198/240) | – |
| Per 26 Kas | Amiral gemisi: liste çağrıları (~10) + ~30 box-score | ~40 | Varela + Attacking Midfielders diff'i |
| Cum 27–Paz 29 Kas | Amiral gemisi box-score'ları | ~80/gün → ~240 | Hollanda shortlist'i (hafif) |
| Pzt 30 Kas | Ücretsiz kaynaklarla doğum tarihi eşleme; boşluklar için `/players/{id}` | ~50 | Mora rakamları (~20) |
| Sal 1–Per 3 Ara | Kalan box-score + boş olanların tekrarı | ~30–40/gün | Strikers doğrulaması |
| Cmt 5–Paz 6 Ara | Formasyon yazısı: Dünya Kupası dizilişleri | 2 × ~52 = 104 | – |
| 7–13 Ara | Ek ülkeler, son boşluklar | ~30–60 toplam | Fas listesi (~30) |
| Aralık sonu | Lig sayımı pilotu (5–6 Avrupa dışı lig × 3 diziliş) | ~20 | – |
| Ocak–Şubat | Lig formasyon sayımı | ~360, ~6–8 çekim günü | – |

**Hat toplamı:**

| Kalem | İstek |
|---|---|
| Amiral gemisi | ~330–450 |
| Formasyon yazısı | ~104 |
| Doğum ayı yazısı | 0 |
| U-20 kohort yazısı | 0–20 |
| FC 27 kartı | 0–40 |
| Lig sayımı | ~385 |
| Kulüp yaş farkı | ~150 |
| Nisan'daki amiral gemisi tazelemesi | ~200–300 |
| **Toplam, Aralık–Nisan** | **~1.200–1.450** (günde ortalama ~10–12) |

---

## 3. Seriler (tekrarlanan formatlar)

Her serinin sabit bir grafik şablonu var; yazılar blok çeşitliliği kuralıyla döner ve kapanış mesajı her zaman vurgulu.
Veri yazılarının kapağı **grafikten** yapılır: oyuncu görseli yok, 18 yaş altı riski yok, sahibe kapak yükü yok.

1. **Talent vs Trust tracker:** her FIFA penceresinden sonra. İlk tazeleme Mart 2027 penceresinden (22–30 Mar) sonra,
   Nisan başında. Aynı URL kullanılır, `--significant`, pencere başına bir sütun ve bir "biggest movers" grafiği eklenir.
   Nisan sürümüne bir "New coach, new shape" bölümü girer (Mart penceresi dizilişleri, ~100 istek).
2. **How the World Lines Up (formasyon sayımı):** yılda iki kez, Şubat (ilk sürüm) ve Haziran, sonra Aralık/Haziran.
   "Positional Revolutions in Modern Football" (#16) sayfası bu seriye dönüşür. Pivot sayfasına (#27) tarihli kutuyu
   bu seri besler.
3. **From Youth Tournament to Senior Caps:** konfederasyon sırasıyla, her gençlik turnuvasından önce. İlk sürüm
   Sudamericano U-20 (22 Oca–7 Şub 2027). Sonra AFCON U-20, CONCACAF U-20, AFC U-20 Asian Cup ve UEFA U-21 Euro
   (Haziran 2027). Turnuva tarihleri her sürümden önce doğrulanır **[doğrulanmadı]**.
4. **Tournament Age & Shape Map:** her büyük kıta turnuvasında aynı üç grafik:
   - kadro yaşı ile Dünya Kupası kadro yaşının karşılaştırması;
   - turlara göre ilk 11 yaşı;
   - takım başına şekil.

   İlk aday Asian Cup 2027 (önce sosyal; kart 9). Sonra AFCON 2027, Gold Cup 2027, Copa América/Euro 2028.

---

## 4. Fikir kartları (11 kart, sıralı)

Her kartta: açı, soru, veri, yöntem korumaları, grafik (İngilizce etiketler), sorgular, fark, risk, slot, istek.

### Kart 1: Talent vs Trust: Which National Teams Actually Play Their Young Players

- **Açı:**
  - CIES bugün (WP563) U23 havuzunu sıraladı; kimse havuzun kullanılıp kullanılmadığını ölçmüyor.
  - Dünya Kupası sonrası iki pencerede (20 Eyl–7 Eki, 9–18 Kas UTC) her ülke için:
    - U21 ve U23 dakika payı;
    - dakikayla ağırlıklı yaş;
    - U21'lerin maç kadrosundaki payı ("called") ile dakikadaki payı ("played").
  - "Youngest National Teams After the World Cup" fikri buraya katıldı. Dünya Kupası kadro yaşı → pencere kadro yaşı
    bir sütun olur.
  - **Kapsam:** 48 Dünya Kupası ülkesi. Her konfederasyondan bir ek ülke önerisi: İtalya (CIES havuzunda 5., Dünya
    Kupası'nda yok; "talent is there, minutes are not" başlıklı İtalya listemizle birebir), Nijerya, Endonezya, Şili,
    Jamaika. Sahip değiştirebilir; o pencerelerde maçı yoksa ülke düşer.
- **Soru:** Dünya Kupası'ndan sonra hangi milli takımlar genç yeteneği gerçek dakikaya çevirdi, hangileri bekletiyor?
  Cevap konfederasyon konfederasyon verilir.
- **Veri:**
  - Highlightly listeleri: Friendlies 9294, UEFA Nations League 5039, AFCON elemeleri 31420, CONCACAF Nations League 456920.
  - Her maç için box-score.
  - Doğum tarihleri, sırayla: football-data Dünya Kupası kadroları → football-data kulüp kadroları (10 lig) →
    Wikipedia → Highlightly `/players/{id}`.
  - Forma sayısı ve ilk maçlar Wikipedia/federasyon sayfalarından, ikinci kaynakla.
- **Yöntem korumaları:**
  - **Yaş:** maç günündeki yaş; U21 = maç günü 21'in altında. Tanım yazıda belirtilir.
  - **Kapsama eşiği:** Bir ülke satırı ancak dakikalarının ≥%98'inin doğum tarihi biliniyorsa yayımlanır.
    Bu kritik: Dünya Kupası sonrası ilk kez çağrılan gençler tam da doğum tarihi en zor bulunan oyuncular. Eksikleri
    yayımlarsak U21 payını sistematik olarak düşük gösteririz.
  - **Maç türü:** Rekabetçi ve hazırlık maçları ayrı gösterilir. UEFA ve CAF neredeyse yalnız resmî maç, CONMEBOL ve
    AFC yalnız hazırlık maçı oynadı. Bu yüzden konfederasyon karşılaştırması kısmen maç türü karşılaştırmasıdır;
    yazıda açıkça söylenir, nedensellik kurulmaz.
  - **Örneklem:** ülke başına 4–6 maç; her satırda maç sayısı ve dakika toplamı gösterilir.
  - Boş box-score'lar dakika hesabına girmez, işaretlenir.
  - **Dörtlü bölge etiketleri yargılamaz:** "Deep pool, playing them" / "Deep pool, not yet" /
    "Thin pool, playing them" / "Thin pool, not yet".
  - **CIES:** puanlar izinsiz eksen yapılmaz (karar 2). İzin yoksa CIES sırası, linkli bir alıntı sütunu ya da
    katman olarak kullanılır (ilk 10 / 11–30 / 31–80 / listede yok).
  - CIES endeksi "resmî A takım dakikaları"nı kullanıyor; milli takım dakikalarını da içeriyorsa iki eksen arasında
    küçük bir örtüşme olur. Yöntem kutusunda belirtilir.
  - **"Brazil Got 4.4 Years Younger" (#156):** Brezilya'nın Dünya Kupası kadrosu football-data'da 11 Haziran'da 29,2.
    Yazıdaki 28,6, 18 May–1 Eyl arasındaki hiçbir referans tarihiyle tutmuyor (29,14–29,43). İki taraf da yeniden
    hesaplanır, yazı aynı hafta yerinde düzeltilir (karar 3).
- **Grafikler:**
  - Scatter: `x = "CIES U23 pool (WP563 rank)"`, `y = "U23 share of minutes since the World Cup (%)"`,
    renk = konfederasyon.
  - Sıralanabilir tablo: `Nation · Conf · Matches (comp/friendly) · U21 % of minutes · U23 % of minutes ·
    Minutes-weighted age · World Cup squad age → Window squad age · U21 called vs played · Debutants`.
  - Dumbbell: `"Called vs played: U21 share of matchday squads vs U21 share of minutes"`.
  - Konfederasyon küçük çoklu grafiği, `"Competitive"` / `"Friendly"` ayrımıyla.
- **Sorgular:** "which national team gives young players the most minutes", "youngest national teams 2026",
  "national teams that play young players", "[country] national team young players".
  - Search Console'da doğrudan talep yok. Değer, ülke listelerimizle karşılıklı linklerden gelir:
    Argentina 14.381 gösterim, France 5.267, Spain 4.946, Japan 3.798, Germany 3.531, Italy 1.792.
  - Her ülke satırı kendi listesine gider. Listelere "how many has the coach played?" kutusu eklemek canlı sayfa
    değişikliğidir; ayrıca onay gerekir.
- **Fark:**
  - CIES'in milli takım yaş çalışması 2024'te kaldı ve WP528–563 arasında yeni bir sürüm yok. Opta ve Sky yalnız
    Dünya Kupası'nı ölçtü; Dünya Kupası sonrası haberler tek ülke (Brezilya, ABD, İngiltere).
  - Bu yazı tüm konfederasyonlarda gerçek kullanımı ölçen ve havuzla eşleyen ilk sıralama olur.
  - CIES önce yayımlarsa fark yine kalır: pencere bazlı, "called vs played", havuzla eşleşmiş.
- **Risk:**
  - İsim eşleştirme hataları (pilot: 46'da 24).
  - Hazırlık maçı deneyleri.
  - 18 yaş altı çağrılar (ör. ABD'nin 16–17 yaşındakileri): toplu sayılır. İsim yalnız editoryal satırda, görsel yok,
    sosyalde etiket yok (CONTENT-STRATEGY-V2 §8).
- **Slot:** **Cum 8 Oca** (varsayılan). Sal 22 Ara ancak FEASIBILITY ve SLATE'in o slottaki iki adayı (genç golcüler /
  Premier League listesi) başka yere giderse.
- **İstek:** ~330–450.

### Kart 2: Born in January: Does Birth Month Still Decide Who Makes a World Cup Squad?

- **Açı:** Gençlik futbolu doğum yılına göre gruplar. Ocak doğumlu bir oyuncu her seçmede Aralık doğumlu arkadaşından
  neredeyse bir yaş büyüktür.
  - FIFA bu etkiyi 2025 U-17 Dünya Kupası'nda ölçtü: %39,4 ilk çeyrek, %15,1 son çeyrek (oran 2,6).
  - 2026 Dünya Kupası'nın 1.247 oyuncusunda: %28,8'e %20,4 (oran 1,4).
- **Soru:** Doğum ayı U-17'den Dünya Kupası'na ne kadar önemli kalıyor, kıtadan kıtaya?
- **Pilotun gerçek söylediği:** Fikir listesindeki çerçeve fazla iddialıydı. Tekdüze dağılıma karşı ki-kare
  (3 serbestlik derecesi, %5 eşiği 7,81):
  - UEFA 11,2 (anlamlı);
  - CAF 7,5 (sınırda);
  - CONMEBOL 5,4, AFC 4,8, CONCACAF 2,4 (anlamlı değil).

  Yani AFC'nin "Temmuz–Eylül tepesi" gürültü; yazıya bulgu olarak girmez. Asıl hikâye şu:
  **yanlılık U-17'den A takıma üçte iki küçülüyor ve Avrupa dışında A takım düzeyinde tesadüften ayırt edilemiyor.**
  1 Ocak doğum tarihi yalnız 5 oyuncuda; kayıt artefaktı yok.
- **Veri:**
  - football-data Dünya Kupası kadroları (elde).
  - FIFA U-17 2025 ve U-20 2025 analizleri (alıntı + link).
  - Ülke bazında aylık doğum dağılımı (UN Demographic Yearbook) beklenen değer için.
  - Daha büyük havuz testi: football-data kulüp kadroları (10 lig, ücretsiz; PL'nin 548 oyuncusu diskte).
- **Yöntem korumaları:**
  - Yüzde değil gözlenen/beklenen sayı gösterilir.
  - Ülke düzeyindeki örüntüler (26 kişi) "too small to judge" olarak yazılır.
  - Diaspora kadrolarında (Fas, Yeşil Burun, DR Kongo, Curaçao, Cezayir, Tunus) doğum ülkesi bilinmediği için doğum
    tabanı ayarı yalnız UEFA, CONMEBOL ve Japonya/Kore için yapılır.
  - U-17 oyuncuları reşit değil: yalnız toplu oranlar, isim yok.
- **Grafikler:**
  - `"Born Jan–Mar vs Oct–Dec: U-17 World Cup 2025 → 2026 World Cup"` (eğim/huni).
  - `"Birth quarter by confederation: observed vs expected"` (küçük çoklu).
  - `"Month of birth, 1,247 World Cup 2026 players"` (12 çubuk).
- **Sorgular:** "relative age effect football", "birth month football players", "relative age effect world cup",
  "are footballers born in january". Search Console'da yok; kalıcı bir araştırma konusu, güçlü sosyal kanca ve
  Deep Cut bülteni için malzeme.
- **Fark:**
  - Goallytics 2026 toplamını verdi (Ocak–Haziran %55,4; bizim ilk iki çeyreğimiz %55,2, tutarlı), ama konfederasyon
    kırılımı ve U-17 → A takım hunisi vermedi.
  - FIFA yalnız gençlik turnuvalarını ölçtü.
- **Slot:** **Sal 29 Ara.** SLATE'in opsiyonel ödüller tablosu o slota seçilirse bu yazı Şubat'a kayar (tarih baskısı yok).
  FIFA'nın 2026 U-17 analizi o tarihe kadar çıkarsa rakamları eklenir (geçen yıl 11 Aralık'ta çıkmıştı).
- **İstek:** 0.

### Kart 3: Every 2026 World Cup Formation, Counted: How 48 Teams Lined Up, and How Old Each Shape Was

- **Açı:**
  - AP yalnız ilk grup turunu saydı; FIFA'nın teknik raporu (2 Eki) hiç sayım vermiyor.
  - Bu yazı 104 maçın hepsini sayar: başlama şekli, üçlü/beşli savunma ile dörtlü savunma, orta sahanın tabanı
    (iki kişi / tek kişi / belirsiz). Konfederasyon ve tur bazında, sonuçlarla birlikte.
  - Her şeklin ilk 11 yaşı yanına konur.
  - "Do Younger Teams Win?" fikri buraya bir bölüm olarak katıldı.
- **Soru:** 48 takımlı Dünya Kupası bir sistemi ödüllendirdi mi, konfederasyonlar gerçekten farklı mı oynuyor?
  Genç ilk 11'ler başka şekillerde mi diziliyor?
- **Veri:**
  - Highlightly 1635: liste (1 sayfası diskte, 1 istek kaldı) + 103 diziliş (1'i diskte). Dizilişler 26 kişilik listeyi
    de veriyor.
  - Yaşlar football-data'dan (elde). Eşleştirme takımın 26 kişilik listesi içinde yapıldığı için kolay.
  - Sonuçlar `lib/wc-2026-results.ts`.
  - Güç kontrolü: turnuva öncesi FIFA sıralaması ya da Elo.
- **Yöntem korumaları:**
  - **FC 27 güç kontrolü olarak kullanılmaz.** Kartlar 30 Eylül'de, Dünya Kupası'ndan sonra ve kısmen onun performansıyla
    verildi; döngüsel olur. Ayrıca oyuncuların %27'sinin kartı yok (AFC'de %53).
  - Şekiller gruplanır. Highlightly'nin "4-3-3" etiketi tek pivotu düz üçlüden ayıramaz; bu yüzden "undetermined"
    kategorisi açıkça raporlanır.
  - **Sonuçlar güç bantlarında karşılaştırılır.** Zayıf takım beşli savunma seçer; ham "beşli savunma kaybetti"
    cümlesi kurulmaz.
  - Turlara göre yaş **aynı takımın** grup ve eleme 11'leri arasında karşılaştırılır. Aksi hâlde turu geçen takımların
    bileşimi ölçülür.
  - İspanya (en genç 6. kadro) – Arjantin (40.) finali bir kancadır, kanıt değil.
  - **ToS:** 104 maçın ham etiket listesi yayımlanmaz; gruplanmış kategoriler ve takım başına en çok kullanılan şekil
    yayımlanır. Kaynak Highlightly olarak yazılır.
  - FIFA s. 2 etiketleriyle ~10 maçlık elle çapraz kontrol (M101 diskte: Fransa 4-2-3-1, İspanya 4-1-2-3), karar 4.
- **Grafikler:**
  - `"Back three or back four? Share by confederation"` (%100 yığılmış).
  - `"Every team, every match: shape at kick-off (grouped)"` (nokta matrisi).
  - `"Results by shape group, within strength bands (W-D-L, GD)"`.
  - `"Starting XI age by shape group"` (kutu grafiği).
  - `"Same teams, older in the knockouts?"` (eğim).
  - Opsiyonel card-vs-pitch kutusu: `"How much of the World Cup EA FC 27 leaves out"`. UEFA %94, AFC %47 eşleşme;
    alt sınır, yazım eşleşmeleri elle kontrol edilirse.
- **Sorgular:** "world cup 2026 formations", "most used formation world cup 2026", "[team] formation world cup 2026".
  Sonuçlarda yalnız AP'nin Haziran yazısı var. Turnuva sonrası talep düşük; değer Dünya Kupası hub'ı için başvuru
  sayfası olması ve sonraki kartların (5, 7, 10) veri tabanı.
- **Slot:** **Cum 15 Oca.**
- **İstek:** ~104.

### Kart 4: From U-20 Stars to Senior Caps: How Many South American Youth Players Make It?

- **Açı:** Sudamericano U-20'nin 2019, 2023 ve 2025 kohortlarından kaç oyuncu A takıma çıktı, ne kadar sürede, hangi
  ülkeden ve hangi rolden? Seri tüm konfederasyonlara aynı tabloyla gider (§3).
- **Veri:**
  - Wikipedia kadro sayfaları (MediaWiki API, CC BY-SA, atıf).
  - Oyuncu sayfalarından A takım forması ve ilk maç tarihi (~700 sayfa okuma, ücretsiz, betikle).
  - Örneklemin %10'u federasyon sayfalarıyla kontrol edilir.
  - Highlightly yalnız gençlik turnuvası ilk 11'lerini doğrulamak için (0–20 istek, Sudamericano U-20 658607).
- **Yöntem:**
  - Mezuniyet oranı = 2 ve 4 yıl içinde en az 1 A takım forması. 2019 kohortu 4 yıl, 2023 kohortu 2 yıl ölçülür.
    2025 kohortu için yalnız "already capped" verilir.
  - İlk maça kadar geçen medyan ay; gençlik turnuvasında ilk 11 ile yedek ayrımı.
  - Milli takım değiştirenler ayrı sayılır.
- **Grafikler:** `"Graduation rate by nation, 2019 cohort (4 years)"`,
  `"From the U-20 Championship to the senior team: debut → 10+ caps"`.
- **Sorgular:** "sudamericano sub 20 2027", "south american u20 championship players", "[nation] u20 squad".
  Arjantin listesine (#44, 12 Oca'da yeniden kuruluyor) ve Brezilya listesine (#135) link verir.
- **18 yaş altı:** Güncel kadro yalnız toplu anılır. İsimler geçmiş kohortlardan (bugün yetişkin).
- **Slot:** **Sal 19 Oca** (başlangıç 22 Oca). **İstek:** 0–20.

### Kart 5: Rated, Not Yet Capped: The FC 27 Young Stars Still Waiting for a Senior Call-Up

- **Açı:** Sitenin imzası milli takımlara uygulanır: FC 27'nin yüksek puan verdiği U21'ler ülkelerinde A takıma
  çağrıldı mı? Tersi de: kartı düşük ama hocasının güvendiği gençler.
- **Yöntem korumaları (yeniden şekillendirildi):**
  - Başlık "ignore" demez.
  - Her oyuncunun pencere durumu sınıflanır: senior minutes / senior bench / U21–U20 team / not called / injured.
    Birçok ülke en iyi gençlerini bilerek U21 Euro elemelerinde tutar; bu "görmezden gelme" değildir.
  - Uygunluk ve çifte vatandaşlık elle kontrol edilir; oyunun milliyet alanı kullanılmaz.
  - Yaş ve kulüp football-data'dan alınır; oyunun yaş, kulüp, lig ve mevki alanları kullanılmaz.
  - Kartlar dondurulur ve tarihlenir (`freeze-cards.mjs`).
  - FC 27 kapsaması konfederasyona göre değişir (UEFA %94, AFC %47); grafikte gösterilir.
  - 18 yaş altı için hedef oyuncu değil federasyondur: "the card is ahead of the federation". Görsel yok.
- **Grafik:** `"FC 27 overall vs senior minutes since the World Cup"`, iki kısa tablo:
  `"Rated, not yet capped"` / `"Trusted before the card caught up"`.
- **Sorgular:** "fc 27 wonderkids", "best young players fc 27", "uncapped [nation] players".
- **Slot:** Şubat başı (Sal 2 Şub önerisi), kart 1'in verisiyle. **İstek:** 0–40.

### Kart 6: How the World Lines Up: The Most Used Formations in Every Continent's Leagues

- **Açı:** 12–14 ligde yılda iki kez başlama şekli sayımı, beş-altı konfederasyondan: Premier League, LaLiga, Serie A,
  Bundesliga, Eredivisie, Liga Portugal, Brasileirão, Arjantin, MLS, Liga MX, J1, K League 1, Saudi Pro League,
  Mısır, Botola, A-League. Ölçülenler: üçlü/dörtlü savunma, orta saha tabanı, en sık şekil, önceki sürüme göre değişim.
- **Yöntem korumaları:**
  - Önce **pilot** (Aralık sonu, ~20 istek): Avrupa dışı ligler için diziliş eksikliği oranı ölçülür.
    Mısır, Botola, Suudi, J1 ve K League test edilmedi.
  - Lig başına sabit kuralla "kesim tarihine kadar oynanan son 30 maç" alınır; elle seçilmez.
  - Takvimler farklı (MLS, K League ve Brasileirão sezon sonunda), bu yüzden her ligin penceresi yazılır.
  - Önbellekteki pilot (PL 48 tarafın 40'ı 4-2-3-1, Serie A 24'ün 17'si üçlü savunma) yanlı; yayımlanmaz.
- **Sayfa:** "Positional Revolutions in Modern Football: 2025-26 Season Tactical Analysis" (#16) bu seriye dönüşür
  (50 gösterim, pozisyon 6,9). URL kararı Şubat'ta (aynı URL + yeni başlık ya da yeni URL + 301).
- **Grafikler:** `"Back-three share by league, grouped by confederation"`, `"Change since last edition"`,
  `"Most common shape and midfield base, by league"`.
- **Sorgular:** "most used formation in football", "premier league formations", "serie a formations".
- **Slot:** Şubat (ilk sürüm), Haziran (ikinci). **İstek:** ~385.

### Kart 7: Bench Age vs Pitch Age: The Clubs Whose Young Players Don't Play

- **Açı:** "Ortalama yaş" çoğu zaman kadro listesinin yaşıdır. Her kulüp için üç yaş: maç kadrosu, ilk 11, dakikayla
  ağırlıklı. Ardından aradaki farkın sıralaması. Çapa Strasbourg yazısı (#151).
- **Yöntem düzeltmesi:**
  - "Kadro", football-data'nın kayıt listesi olarak tanımlanmaz. O liste bazı kulüplerde 25, bazılarında 40+ isim içerir;
    fark kaynak artefaktına dönüşür.
  - Bunun yerine "en az bir maç kadrosuna girmiş oyuncular" kullanılır (box-score, kullanılmayan yedekler dahil).
  - Kadro ve dakika verisi aynı kaynaktan ve aynı dönemden gelir.
  - Elenen "peak age" fikrinden "minutes by age" eğrisi buraya bir bölüm olarak girer.
- **Ligler:** PL, Serie A, Ligue 1, Eredivisie, Brasileirão. MLS ancak doğum tarihi bütçesi ayrılırsa.
  Avrupa ağırlıklı; başlıkta ve girişte söylenir.
- **Grafikler:** `"Squad age vs pitch age, by club"` (dumbbell), `"U21 share of matchday squads vs U21 share of minutes"`.
- **Sorgular:** "youngest squad in premier league", "youngest team in [league]".
- **Slot:** Şubat sonu / Mart. **İstek:** ~150.

### Kart 8: Does Running More Win Matches? Distance, Sprints and Age in Germany, Japan and the Champions League

- **Açı:** Opta PL için gösterdi: koşu mesafesi kazananı ayırmıyor. Aynı test Bundesliga, J.League ve Şampiyonlar Ligi'nde,
  kulüp yaşıyla birlikte yapılır.
- **Yöntem korumaları:**
  - Bundesliga sayfası sezon toplamı veriyor (doğrulandı). Okuma tarihindeki oynanan maça bölünür, tarih yazılır.
  - Sağlayıcılar ve sprint eşikleri farklı; ligler arasında ham sıralama yapılmaz, yalnız lig içi ilişki verilir.
  - Örneklem küçük: n = 18 / 20 / 36. Korelasyon güven aralığıyla verilir; bulgu betimseldir.
  - J.League 2026-27'de sonbahar–ilkbahar takvimine geçti **[doğrulanmadı]**; doğruysa Avrupa ile hizalı.
  - Pres ölçülmez; oyuncu başına pres verimiz yok.
- **Sayfa:** "High Pressing: How Football's Hottest Weapon Works in 2025-26?" (#22) yerinde yeniden kurulur;
  "Pressing Pressure" (#24) ona 301 ile yönlenir.
- **Grafik:** `"Km per game vs points per game"` (lig başına, nokta boyutu = `"Minutes-weighted age"`).
- **Slot:** Mart (Bundesliga 20. haftadan sonra). **İstek:** 0.

### Kart 9: Tournament Age & Shape Map: Asian Cup 2027 (önce sosyal)

- **Açı:** 24 kadronun yaşı, AFC'nin dokuz Dünya Kupası ülkesinde Dünya Kupası kadrosuyla karşılaştırma ve grup aşaması
  şekilleri. Sitenin en zayıf olduğu konfederasyon AFC (FC 27 kapsaması %47). Search Console'da Hindistan, Malezya,
  Endonezya, Avustralya ve Singapur ilk 15 tık pazarında.
- **Çakışma:** SLATE fikir 11, Japonya listesini Asian Cup ile 5 Oca'ya koyuyor ve ayrı bir "Asian Cup genç oyuncuları"
  sayfasını reddediyor (kadro sayfalarımız pozisyon 20–55'te). Bu yüzden bu kart **önce sosyal:** grup aşamasından sonra
  (20 Oca) bir carousel. Sayfa ancak sahip isterse açılır.
- **Veri:** Wikipedia kadro sayfası (doğum tarihi) ve Highlightly 6741 sezon 2027 grup dizilişleri (36 istek).
  Turnuva tarihleri yayından önce yeniden doğrulanır.
- **İstek:** ~36–40.

### Kart 10: Where Young Players Break Through: The Positions Coaches Trust to Under-21s

- **Açı:** Bir hoca genci sahaya sürdüğünde onu nereye koyuyor? U21 ilk 11 paylarına takım listesinden okunan rollerle
  bakılır: stoper, bek/kanat bek, pivot, 8/10, kanat, santrfor. Liglerde ve milli takımlarda.
  - "Do Young Teams Play a Back Three?" fikrinden "Are wing-backs younger than full-backs?" bölümü buraya katıldı.
  - Dünya Kupası kadrolarında 145 kalecinin 75'i 30 ve üstü, yalnız 7'si 23 altı (fikir listesindeki veri).
- **Korumalar:**
  - Roller `roleFromLineup` ile okunur; oyunun mevki etiketi kullanılmaz.
  - U21 ilk 11'i az olan liglerde roller gruplanır.
  - Football-data dışındaki ligler için doğum tarihi bütçesi yoksa o ligler "missing" diye yazılır.
- **Link:** mevki listeleri (Centre-Backs, Central Midfielders, Number 10s, Strikers). "best young [position]" kümesi
  289 sorgu, 12,3 bin gösterim, 582 tık.
- **Slot:** Mayıs. **İstek:** 0 ek.

### Kart 11: Do Young Players Run More? Age and Running at the 2026 World Cup (koşullu)

- **Açı:** FIFA raporlarındaki oyuncu koşu verisi doğum tarihleriyle birleştirilir. U23 ile 30+ arasında 90 dakikaya
  oranlı yüksek hızlı mesafe, sprint ve maksimum hız karşılaştırılır; rol ve sıcaklık kontrol edilir.
- **Veri:** Doğrulandı (§2.1 #8). Dakika sütunu yok; değişiklik dakikalarından türetilir. Uzatmaya giden 9 maç
  (5 uzatma + 4 penaltı) ayrı tutulur.
- **Engel:** FIFA şartları ticari olmayan kullanım, yazılı izin ve otomatik program yasağı içeriyor.
  **İzin gelmeden OCR hattı kurulmaz** (karar 4). İzin gelmezse yalnız elle yazılan 32 eleme maçı ve toplu ortalamalar,
  tam atıfla; ya da kart düşer.
- **Grafik:** `"High-speed distance per 90 by age band, by role"`, `"Top speed by age"`.
- **Sorgular:** "do younger players run more", "world cup 2026 running stats", "fastest player world cup 2026".
- **Slot:** Nisan (izne bağlı). **İstek:** 0.

### Yazıya değil kutuya inenler

- **Pivot sayfasına tarihli veri kutusu** ("Pivot Position: Who is the New Architect of Midfield?", #27):
  - Kart 6'dan sonra, `--significant` ile.
  - "two-man base / one-man base / undetermined" payları.
  - Not: 4-3-3 etiketi tek pivotu ayırt edemez.
- **"New Coach, New Shape":** Nisan'daki Talent vs Trust tazelemesinde bir bölüm (Mart penceresi dizilişleri).

### Elenen ya da birleştirilen fikirler

| Fikir | Karar | Sebep |
|---|---|---|
| Youngest National Teams After the World Cup: All 48 Squads, Then and Now | **Kart 1'e katıldı** | Aynı veri çekimi. Beş hafta arayla iki tane 48 satırlık tablo aynı iskeleti tekrarlar. Maç kadroları box-score'dan geldiği için 48 federasyon listesini elle toplamaya gerek kalmaz. Brezilya düzeltmesi ayrı iş (karar 3) |
| Do Younger Teams Win? | **Kart 3'e bölüm olarak katıldı** | 104 maç zayıf bir örneklem. FC 27 güç kontrolü döngüsel (Dünya Kupası sonrası kartlar, %27 kartsız) |
| Do Young Teams Play a Back Three? | **Tek başına elendi**, rol yaşı kart 10'a | Lig içi çeyreklerde ~60 takım listesi gücü yetersiz; takım kalitesi ve hoca karışıyor |
| Single Pivot or Double Pivot? | **Kutuya indi** (#27) | Highlightly'nin 4-3-3 etiketi tek pivotu düz üçlüden ayıramıyor; ayrı yazı taşıyamaz |
| At What Age Do Footballers Peak? | **Elendi**; dakika eğrisi kart 7'ye | Liderlik tabloları yalnız ilk N'i kapsar (hayatta kalma yanlılığı). Atıf yapılan GPS çalışması doğrulanmadı. Arama sonuçları dolu |
| New Coach, New Shape | **Tek başına elendi**, Nisan tazelemesine bölüm | "Sonrası" için iki pencere ince; ~190 diziliş isteği tek yazıya fazla |
| Home-Based or Exported | **Elendi** (en fazla Dünya Kupası hub'ı için sosyal grafik) | Haziran kulüpleri, düşük talep, taktik değil; kulüp→ülke eşlemesi gürültülü |

### Coğrafya ve 18 yaş altı denetimi

- **Kartların kapsamı:**
  - Küresel / çok konfederasyon: 1, 2, 3, 5, 6, 10, 11.
  - Avrupa dışı odak: 4 (CONMEBOL), 9 (AFC).
  - Avrupa ağırlıklı: 7 (Avrupa + Brezilya), 8 (Almanya, Japonya, UEFA).

  Avrupa ağırlığı kulüp verisinin ücretsiz kapsamasından geliyor ve iki kartta da açıkça yazılır.
  OFC yalnız Yeni Zelanda ile temsil ediliyor; kart 1 ve 3'te not düşülür.
- **18 yaş altı:**
  - Toplu oranlar serbest.
  - İsim yalnız editoryal satırda ve futbol olgusu olarak geçer.
  - Gerçekçi görsel yok; kapaklar grafik.
  - Sosyalde etiket ve kişisel hesaba yanıt yok (CONTENT-STRATEGY-V2 §8).
  - U-17 verisi yalnız toplu kullanılır.

---

## 5. İlk üç yazı için uygulanabilir plan

### 5.1 Talent vs Trust (Cum 8 Oca)

**Veri adımları:**
1. **Liste (Per 26 Kas, ~8–12 istek):**
   - Friendlies 9294 sezon 2026: offset 0 diskten okunur, offset 100 ve 200 istenir.
   - UEFA Nations League 5039 sezon 2026 (2–3 sayfa).
   - AFCON elemeleri 31420: sezon parametresi önce 1 istekle test edilir.
   - CONCACAF Nations League 456920: sezon 2026 test edilir; boş dönerse tarih bazlı sorgulara geçilir.
   - Filtre: yetişkin takımlar (adında U17/U18/U19/U20/U21/U23/Women olanlar düşer), 20 Eyl–7 Eki ve 9–18 Kas (UTC),
     en az bir tarafı 48 ülkeden ya da 5 ek ülkeden biri.
2. **Box-score'lar (27 Kas–3 Ara, ~250–290):**
   - Önbellekteki İspanya–İngiltere yeniden kullanılır.
   - Boş dönenler 48 saat sonra bir kez daha istenir. Yine boşsa diziliş alınır (1 istek), maç "starts only" olarak
     işaretlenir ve dakika paylarına girmez.
3. **Kimlik katmanı (30 Kas–6 Ara, 0 istek):**
   - Highlightly oyuncu id'si anahtardır.
   - Eşleştirme sırası: soyadı + ilk harf + milli takım, sonra kulüp, sonra `fullName`.
   - Belirsiz olan her eşleşme elle kontrol listesine gider.
4. **Doğum tarihleri:**
   - football-data Dünya Kupası kadroları (elde).
   - football-data kulüp kadroları: 9 ücretsiz çağrı (PL diskte).
   - Wikipedia "Current squad" / "Recent call-ups" tabloları (MediaWiki API).
   - Kalan oyuncular için Highlightly `/players/{id}` (~50–120).
   - Kapsama eşiği: dakikaların ≥%98'i.
5. **Forma sayısı ve ilk maçlar:** Wikipedia ve federasyon sayfaları. İsmi geçecek her ilk maç ikinci bir kaynakla
   kontrol edilir.
6. **Hesap:** Ülke başına maç sayısı (resmî/hazırlık), U21 ve U23 dakika payı, dakikayla ağırlıklı yaş, ortalama ilk 11
   yaşı, U21 maç kadrosu payı ve dakika payı, Dünya Kupası kadro yaşı (11 Haz) → pencere maç kadrosu yaşı,
   ilk maça çıkan U21'ler, en genç ilk 11.
7. **CIES:** Karar 2'ye göre puan ekseni ya da sıra katmanı. Her durumda WP563'e link verilir; tablosu yeniden
   üretilmez.
8. **Aynı hafta:** "Brazil Got 4.4 Years Younger" yerinde düzeltilir (`--update 156 --significant`), bu yazıya link
   verir (karar 3).

**İstek:** ~330–450, en geç 13 Ara'da biter.

**Yazım:** 14–18 Ara. Sahip ülke satırlarına ve ismi geçecek oyunculara 21 Ara haftasında bakar.

**Grafikler** (§4, kart 1):
- scatter `"Talent pool vs trust"`;
- 53 satırlık sıralanabilir tablo;
- dumbbell `"Called vs played"`;
- `"Competitive"` / `"Friendly"` küçük çoklu grafiği.

Kapak, scatter grafiğinden.

**Linkler:**
- ülke listeleri (Argentina, France, Spain, Japan, Germany, Italy, Brazil, England, Portugal, Turkey);
- "Proof, Not Projection: The Young Players Who Delivered at the 2026 World Cup" (#140);
- Strasbourg yazısı (#151).

**Yayın günü:** Request Indexing, `seo-check`.

**Geri dönüş:**
- Eylül/Ekim verisi zamanında tamamlanmazsa yalnız Kasım penceresiyle bir ilk sürüm yayımlanmaz (ülke başına 2 maç çok
  ince). Yazı Cum 22 Oca'ya kayar, Cum 8 Oca'ya formasyon yazısı (5.3) gelir.
- CIES aynı konuda önce yayımlarsa yazı yine çıkar; giriş CIES'e atıfla başlar ve farkı (pencere bazlı,
  "called vs played") öne alır.

### 5.2 Born in January (Sal 29 Ara)

**Veri adımları (0 istek):**
1. football-data Dünya Kupası dosyasından ay ve çeyrek sayıları, konfederasyon bazında. Pilot hazır (§4, kart 2).
2. FIFA U-17 2025 (39,4 / 15,1) ve U-20 2025 analizleri okunup alıntılanır. U-20 rakamları henüz okunmadı.
   2026 U-17 analizi çıkmışsa o da eklenir.
3. Beklenen değer: UN Demographic Yearbook aylık doğumları. UEFA, CONMEBOL ve Japonya/Kore için ülke bazında
   ağırlıklandırılır. Diaspora kadroları için tekdüze taban kullanılır ve bu açıkça yazılır.
4. Büyük havuz testi: football-data'nın 10 lig kadrosu (9 ücretsiz çağrı; PL diskte).
   Soru: Avrupa liglerinde etki Dünya Kupası kadrolarından güçlü mü?
5. Ki-kare ve gözlenen/beklenen sayılar. Ülke düzeyi yalnız "too small to judge" notuyla.

**Yazım:** 21–23 Ara, 1 oturum.

**Grafikler:**
- `"Born Jan–Mar vs Oct–Dec: U-17 World Cup 2025 → 2026 World Cup"`;
- `"Birth quarter by confederation: observed vs expected"`;
- `"Month of birth, 1,247 World Cup 2026 players"`.

Kapak, 12 çubuklu histogramdan.

**Sosyal:** Aynı hafta bir carousel ("Born in January?"). 13 Ara'daki Deep Cut U-17 carousel'ine dokunulmaz; isterse
sahip oraya tek bir oran slaytı ekler.

**Çakışma:** SLATE'in opsiyonel ödüller tablosu 29 Ara'ya seçilirse bu yazı Şubat'ta boş bir slota kayar.

### 5.3 Every 2026 World Cup Formation, Counted (Cum 15 Oca)

**Veri adımları:**
1. **Cmt 5–Paz 6 Ara, 104 istek:**
   - 1635 sezon 2026, offset 100 (1 istek; offset 0 diskte);
   - 103 diziliş (Arjantin–Yeşil Burun diskte).
2. **Eşleştirme (0 istek):** İlk 11'ler football-data doğum tarihleriyle, takımın 26 kişilik listesi içinde eşlenir.
   Maç günü yaşı hesaplanır.
3. **Şekil grupları:**
   - Savunma satırı 3/5 ise üçlü/beşli, 4 ise dörtlü.
   - Orta saha tabanı: iki kişi / tek kişi / "undetermined" (4-3-3).
4. **Sonuçlar:** `lib/wc-2026-results.ts`. Penaltılar beraberlik sayılır; eşleşmeyen 2 maç-takım kaydı düzeltilir.
   Güç bantları turnuva öncesi FIFA sıralamasından (ya da Elo'dan) alınır ve alıntılanır.
5. **Çapraz kontrol:** Sahip onaylarsa FIFA raporlarının 2. sayfasıyla ~10 maç, elle (karar 4). M101 zaten diskte.
6. **FC 27 kutusu (opsiyonel):** 1.248 oyuncunun 916'sı kartla eşleşiyor. Kaçanlar bir saatte elle kontrol edilir,
   sonra konfederasyon kapsaması yazılır.

**Yazım:** 4–8 Oca.

**Grafikler** (§4, kart 3):
- `"Back three or back four? Share by confederation"`;
- `"Every team, every match: shape at kick-off (grouped)"`;
- `"Results by shape group, within strength bands"`;
- `"Starting XI age by shape group"`;
- `"Same teams, older in the knockouts?"`.

Kapak, nokta matrisinden.

**Linkler:**
- Dünya Kupası hub'ı;
- "All 48 World Cup Squads Ranked: Which Teams Have the Strongest Starting XI" (#78);
- "Proof, Not Projection" (#140);
- Talent vs Trust.

**Geri dönüş:** Talent vs Trust 8 Oca'ya yetişmezse bu yazı Cum 8 Oca'ya çıkar.

### 5.4 Takvim (Aralık–Ocak), komşu planlarla

Kalın satırlar bu hattın yayınları. Diğer satırlar FEASIBILITY §5 ve SLATE §4'te olduğu gibi kalır.

| Gün | Bu hat | Diğer planlar (dokunulmaz) |
|---|---|---|
| 26 Kas–13 Ara | Talent vs Trust çekimi; 5–6 Ara formasyon çekimi | FEASIBILITY/SLATE Aralık slotları (1, 4, 8, 11, 15, 18 Ara) |
| Sal 22 Ara | – | Genç golcüler ya da Premier League listesi (sahibin kararı) |
| **Sal 29 Ara** | **Born in January** | SLATE: ödüller tablosu (opsiyonel); seçilirse Born in January Şubat'a |
| Sal 5 Oca | – | Japonya listesi + Asian Cup (SLATE) |
| **Cum 8 Oca** | **Talent vs Trust** + Brezilya yazısının yerinde düzeltmesi | – |
| Sal 12 Oca | – | Arjantin yeniden kurulumu |
| **Cum 15 Oca** | **Every 2026 World Cup Formation, Counted** | – |
| **Sal 19 Oca** | **From U-20 Stars to Senior Caps** (Sudamericano 22 Oca) | – |
| Cum 22 Oca, Sal 26 Oca, Cum 29 Oca | – | Ball-Playing CBs sayımı, Bundesliga listesi, Future Stars (en geç 26 Oca) |
| Şubat | Rated, Not Yet Capped; formasyon sayımı (ilk sürüm); Bench Age vs Pitch Age | – |

- **Kapasite:** Haftada iki slot kuralı korunuyor; bu hat yeni slot açmıyor, boş slotları dolduruyor.
- **Kapak yükü:** Dört yazının hiçbiri yeni illüstrasyon istemiyor; kapaklar grafikten.
- **Sahibin ek yükü:** Talent vs Trust satır onayı ~20 dk ve dört yazının okuması.

---

## 6. Sahibin kararları (4)

1. **Talent vs Trust çekimi yarın başlasın mı?**
   - Kapsam: ~330–450 istek, 26 Kas–13 Ara, günde en fazla ~100, her gün en az 40 boş.
   - Tarih Cum 8 Oca. Sal 22 Ara yalnız o slot boşalırsa.
   - Ek ülkeler: İtalya, Nijerya, Endonezya, Şili, Jamaika (değiştirilebilir).

   *Önerim: evet, 8 Oca.*
2. **CIES verisi:** CIES'ten (football.observatory@cies.ch) WP563 puanlarını grafikte kullanmak için izin istensin mi?
   E-postanın İngilizce taslağını ben hazırlarım, sahip gönderir. İzin gelmezse yalnız linkli sıra katmanı kullanılır.

   *Önerim: şimdi yaz; cevap gelmezse katman.*
3. **"Brazil Got 4.4 Years Younger" (#156) düzeltmesi:**
   - football-data Brezilya'nın Dünya Kupası kadrosunu 29,2 veriyor; yazıdaki 28,6 hiçbir referans tarihiyle tutmuyor.
   - 24,2 de kaynaksız.
   - Öneri: iki taraf da yeniden hesaplanır, Talent vs Trust haftasında yerinde düzeltilir (`--significant`),
     "three windows later" kutusu ve link eklenir.
   - Canlı yazı değişikliği olduğu için onay gerekiyor.
4. **FIFA:** İki iş için onay:
   - (a) FIFA medyaya oyuncu koşu verisinin türetilmiş kullanımı için izin e-postası (kart 11);
   - (b) formasyon yazısının çapraz kontrolü için ~10 maç raporunun elle indirilmesi (~55 MB).

   İzin gelmezse kart 11 düşer; koşu konusu kart 8 (lig yayıncıları) ile yürür.

   *Önerim: (a) ve (b) evet; izin gelmeden OCR hattı kurulmaz.*

Sonraya kalanlar (karar değil, tarih): #16'nın URL kararı Şubat'ta, #22/#24 birleştirmesi Mart'ta,
ülke listelerine "how many has the coach played?" kutusu Talent vs Trust yayımlandıktan sonra.

---

## 7. Kaynaklar ve notlar

- **Nokta kontrolü verisi:**
  - `data/highlightly-cache/` (Dünya Kupası listesi ve Arjantin–Yeşil Burun dizilişi, ABD son 5 maç, İspanya–İngiltere
    box-score'u, Friendlies listesi, lig dizini);
  - football-data Dünya Kupası ve PL kadro dosyaları (scratch);
  - FIFA M101 raporu, s. 2 ve s. 50 (scratch'te render edilmiş sayfalar).
- **Web:**
  - CIES WP563: football-observatory.com/IMG/sites/b5wp/2026/wp563/en/
  - Bundesliga kulüp mesafesi: bundesliga.com/en/bundesliga/stats/clubs/distance
  - FIFA U-17 2025 analizi: fifatrainingcentre.com (talent-pathways/fifa-u-17-world-cup-2025-player-analysis)
  - Asian Cup 2027 takvimi: Khaleej Times, Malay Mail (27 Eki 2026), The National (26 Eki 2026)
- **Alıntılanan ama bu çalışmada yeniden okunmayanlar:**
  - CIES WP483 (milli takım yaşı, 2024);
  - Opta (8 Tem ve 16 Eki 2026);
  - Sky (21 Tem 2026);
  - AP formasyon yazısı;
  - Goallytics.

  Yayından önce her biri yeniden açılır.
- **Kapsam dışı not:** `scripts/fetch-wc-squads.mjs` git'te sabit yazılmış bir API-Football anahtarı taşıyor
  (veri araştırmasında görüldü). Bu belgeyle değiştirilmedi; anahtarın yenilenip `.env.local`'a taşınması ayrı bir iş.
