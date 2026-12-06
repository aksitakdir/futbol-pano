# Deneme şeridi ve veri havuzları (25 Kasım 2026)

**Kapsam:** Sahibin 25 Kasım isteği iki şeydi: konu, kişi ve veri havuzlarını keşfetmek, ve CTR ya da hype yaratan
önerileri içerik havuzunda **düşük paylı denemeler** olarak planlayıp planlamamayı konuşmak. Bu belge o iki işi
yapar. Önce her denemeye eleştirmen gözüyle saldırıldı (kanca dürüst mü, Google'ın "insan için içerik" ölçütü ne
der, doğrulanamayan ya da reşit olmayanı öne çıkaran bir iddia var mı, tarafsızlık bozuluyor mu, metrik bizim
araçlarımızla ölçülebiliyor mu), sonra kalanlar yazıldı.

**Paralel çalışmalar ve sınır:** Gündem/trend/SEO slate'i (`docs/FEASIBILITY-2026-11-23.md` ve
`docs/CONTENT-SLATE-2026-11-25.md`: Salı/Cuma slotları 19 Aralık'a kadar dolu, U-17 sosyali, Sudamericano, Future Stars, Lane B, Fas/ABD listesi, France/Japan/Germany kontrol grubu)
ve veri temelli Tactics Lab hattı (StatsBomb, taktik veri sanatı). Bu belge onların konularına girmez; çakışma
olan yerde kartta yazılı.

**Yöntem notu:** Veritabanına yazılmadı, repo kodu değiştirilmedi. Web içeriği veri olarak okundu. Bu çalışmada
yeniden üretilen rakamlar ve şartlar kontrolleri §2.1–2.2'de; ham çıktılar scratch'te
(`/private/tmp/claude-501/-Users-ozgunozsoy-futbol-pano/d81f0a43-1eb5-4035-aaa3-f7b9a7f47c5d/scratchpad/critic/`).
Sahibe dönük metinde yazılar adlarıyla anılır.

---

## 1. Özet ve öneri

**Öneri: Şeridi aç, ama küçük ve ölçüyle: ~%15 (aşağıdaki Seçenek B'nin alt ucu).**

- **Sosyalde şimdi başla:** haftada en fazla 1 deneme postu (mevcut ~4–6 postun içinde). İlk post 1 Aralık haftası.
- **Yazı slotunda Ocak'ta başla:** 19 Aralık'a kadarki Salı/Cuma planına dokunulmaz. Ocak'tan itibaren her 6 yazı
  slotundan 1'i (yaklaşık üç haftada bir) deneme yazısı olabilir.
- **Aynı anda en fazla:** 1 sosyal seri + 1 deneme yazısı + 1 sayfada başlık testi.
- **Ön koşul (engelleyici):** sahip son 10 postun numaralarını kaydeder (§6.3). Bu yapılmadan sosyal denemeler kanca
  testi değil, yalnız "erişim yoklaması" olur.

**Neden açmalı:** Sosyal hesaplar ~3 (X) ve 4 (IG) takipçide; kaybedilecek bir sosyal kitle yok, deneme postlarının
maliyeti düşük. YouTube örneklemi dürüst kalıpların bazılarının (dün/bugün, kart/saha, "who is", projeksiyon)
gerçekten yayıldığını gösteriyor. Wikipedia sayfa görüntüleme verisi gibi yeni ve bedava bir havuz, hem deneme
postu hem de iç konu seçici olarak iki iş görüyor.

**Neden yalnız %15:** (1) Ölçüm zayıf: 3 takipçili hesapta "medyanın 1,5 katı" bir retweet'le aşılır, GSC'de düşük
hacimli sayfalarda başlık testi istatistiksel olarak okunamaz (§5, kart 5). (2) Sahibin haftası zaten ~5–6 saat,
darboğaz kapak ve onay zamanı (FEASIBILITY §5.3). (3) Hype formatları doğrulama kimliğine en çok yük bindiren
formatlar.

**Eleştiriden sonra durum:** 15 öneriden **12 kart** kaldı (ikisi tek kartta birleşti), **1'i öldürüldü**
(Youngest Scorer tracker: fiilen reşit olmayanların yaş sıralaması), **1'i park edildi** (The Undecided: çifte
vatandaşlar). Kalan 12 kartın 11'inde başlık, metrik ya da kapı değişti. En önemli üç düzeltme:

1. **"Searched" demek yanlış:** Wikipedia görüntülemesi arama değildir. Heat Check ve "Who is" kancaları "looked up"
   / "Wikipedia views" diye yeniden yazıldı; "most" yalnız takip ettiğimiz havuz içinde geçerli.
2. **FIFA 21 → FIFA 22:** FIFA 21 Ekim 2020'de çıktı; Kasım 2026'da "five years on" yanlış (altı yıl). FIFA 22
   (1 Ekim 2021) beş yıl için doğru kohort.
3. **Yamal ile başlama:** "Yamal vs Messi at 19" sonuç sayfası Ekim–Kasım 2026'da Planet Football, Al Jazeera,
   footballtransfers, 90min ve ESPN ile dolu; kaynaklar Messi'nin 19 yaş golünde bile anlaşmıyor (11 mi 30 mu).
   "Tek ölçü" fikri doğru, ilk konu Yamal değil.

**İlk üç deneme (sıralı):**

1. **Heat Check:** Wikipedia ilgisi ile saha (dakika) ve kart, haftalık sosyal post. Ölçü: X gösterim/profil
   ziyareti ve IG kaydet+gönder, medyana ve mutlak tabana karşı; ayrıca kaç sıçramanın yazı tazelemesine/linke
   dönüştüğü.
2. **Then vs Now: FIFA 22's teenagers, five years on.** Ölçü: GSC 28 günde ≥1.000 gösterim ve konum bandı normunda
   TO; reel 3 sn atlama oranı.
3. **The Birthday Problem:** göreli yaş etkisi. Bugün yapılan Wikidata sondası etkiyi gösterdi: 2005–08 doğumlu,
   gün hassasiyetinde doğum tarihi olan 11.676 futbolcunun %35,3'ü Ocak–Mart, %16,7'si Ekim–Aralık doğumlu. Ölçü: IG
   kaydet+gönder/100 erişim, makale olursa GSC ≥300 gösterim.

İlk iki deneme için somut plan §7'de: **Heat Check edisyon 0** (1 Ara haftası) ve **Birthday Problem grafiği**
(8 Ara haftası).

---

## 2. Veri havuzları kataloğu

**Öncelik:** P1 = şimdi kullan · P2 = bir sonraki adım · P3 = nadiren, yalnız alıntı · İç = yalnız iç kontrol ·
✗ = kullanma. "Kontrol edildi" yazan satırlar 25 Kasım'da sitelerin kendi şartlarına karşı okundu (§2.1).

| # | Havuz | Ne sağlar | Erişim | ToS kararı | Öncelik |
|---|---|---|---|---|---|
| 1 | **Highlightly API PRO** (ödüyoruz, çoğu kullanılmıyor) | Dakika, ilk 11, gol, son 5 maç, maç olayları; 910 lig, geniş genç seti (U-17/U-20 World Cup, UEFA Youth League, U-17/19/21 Euro, Sudamericano U20, Liga MX U21/U23, FA Youth Cup, AFC/CAF/CONCACAF gençler); resmî klip linkleri | REST, `scripts/highlightly.mjs`, 24 saat önbellek; günlük tavan 240, Dictumus ile ortak (25 Kas'ta 193'ü kullanılmıştı) | **Uygun, kontrol edildi** (şartlar 3 Kas 2026). Sitede gösterme ve saklama serbest (§6.1). Satmak, lisanslamak ya da kendi API'miz, feed, dosya dışa aktarımı, indirme veya veri seti olarak sunmak yazılı izinsiz yasak (§6.1); kumar/bahis desteği yasak (§7), `/odds`'a dokunulmaz. **Düzeltme:** görseller "yalnız tanımlama için" değil; Highlightly görsellerin sahibi olmadığını, ticari kullanım iznini almanın bizim sorumluluğumuz olduğunu söylüyor (§6.3–6.4) → yayınlanan görsellerde Highlightly fotoğrafı ve logosu yok. Atıf şartı yok. | **P1.** Genç turnuvalarda oyuncu istatistiği derinliği doğrulanmadı: önce 1–2 maçla, ≤5 istekle kontrol. |
| 2 | **Wikidata** | Doğum tarihi (18+ filtresi, U21 sınırı), vatandaşlık, genç milli takımlar, kulüp geçmişi. 2005–08 doğumlu, gün hassasiyetinde tarihi olan 11.676 futbolcu (§2.2) | SPARQL, ücretsiz, açıklayıcı User-Agent | Uygun: CC0. | **P1** ilk filtre olarak; forma, dakika ve güncel kulüp için son kaynak değil. |
| 3 | **Wikipedia sayfa görüntüleme API'si** | Dil sürümleri toplanınca dünya çapında ilgi sinyali; Heat Check; iç "kimin hakkında yazmalı" erken uyarısı | REST, ücretsiz, anahtarsız | **Uygun, kontrol edildi.** Veri CC0 1.0; User-Agent zorunlu, başlıksız istemciler habersiz engellenebilir; bir istek bitmeden yenisi gönderilmez. Türetilmiş sıralama yayınlamaya dair kısıt yok. "Wikimedia pageviews" kredisi verilir. | **P1** (yeni) |
| 4 | **football-data.org** (ücretsiz katman, anahtar var) | 12 lig + CL kadroları doğum tarihi ve uyrukla; gol krallığı doğum tarihiyle; fikstür | REST, 10 istek/dk | **Atıfla uygun, dikkat, kontrol edildi.** "Football data provided by the Football-Data.org API" satırı 2018 tarihli genel şartlarda (§7.1). Güncel v4 politika sayfası yalnız hız sınırlarını anlatıyor; atıf ve ticari kullanım hakkında sessiz. Aynı 2018 şartlar aboneliği bırakan müşterinin veriye artık referans veremeyeceğini söylüyor. → Yayın metnindeki sayılar resmî lig kaynağından; football-data keşif ve çapraz kontrol için. | **P2** |
| 5 | **FIFA genç turnuvaları** + Training Centre TSG/FPI raporları | U-17 World Cup (19 Kas–13 Ara, Katar), U-20 World Cup 2027, ödül kayıtları (Golden Ball) | Elle okuma; canlı maç verisi Highlightly'den | Yalnız alıntı; tablo ve grafik kopyası yok, kazıma yok. | **P2** (U-17 sosyali paralel slate'in) |
| 6 | **StatsBomb open data** | Tarihî genç kıyaslar (Euro 2024, Copa América 2024, AFCON 2023, WC 2022), 2023/24 kadın ligleri | GitHub JSON | Atıf + logo şartı README'de. Kullanıcı sözleşmesi (LICENSE.pdf) hâlâ okunmadı → ticari kullanım teyit edilene kadar yayın yok. | **P3**, Tactics Lab hattının alanı |
| 7 | **UEFA raporları** (ECTCL, Youth League, U17/19/21, katsayılar) | Manşet olgular (2024/25'te dakikaların rekor %6'sı U20 oyunculara), UYL rekorları | Elle, PDF | Yalnız alıntı; tablo/grafik kopyası yok. Yıllar arası kıyastan önce yöntem kontrolü. | **P2** |
| 8 | **CIES Football Observatory** | U21 dakika payı (wp551: FC Nordsjælland %48,1), akademi endeksleri, transfer modeli | Elle | Yalnız alıntı, 1–2 rakam, link; grafik/tam tablo yok. Değerlemeler model olarak etiketlenir. | **P2** |
| 9 | **Resmî lig ve federasyon siteleri** | Genç milli kadrolar, "en genç" rekorları, resmî dakika | Elle | Yalnız alıntı (birincil kaynak); çoğu otomatik toplamayı yasaklıyor. | **P1** doğrulama kaynağı olarak |
| 10 | **EA FC 27 reyting sayfası** + promo duyuruları | Kartın yarısı; sezon içi yükseltmeler; TOTW/promo vs saha | Mevcut script, nadir çekim; promolar EA duyurularından elle | Atıfla alıntı ("EA SPORTS FC 27"). Toplu çekim gri alan: nadir çek, veri setini dağıtma, yalnız oyuncu bazında göster. FUTBIN/FUTWIZ yok. | **P1** (kullanımda) |
| 11 | **YouTube Data API v3** | Resmî klip gömme, tek videonun izlenmesi (YouTube kredisiyle) | API anahtarı; search.list 100 birim, günlük 10.000 | **Gömme ve tek sorgu için uygun; sıralama için YASAK, kontrol edildi.** API verisiyle yeni ya da türetilmiş metrik üretmek yasak (III.E.4, madde h); API verisini toplamak yasak (III.E.2.a); API'den alınan istatistikler 30 günden uzun saklanmaz (III.E.4.b). **Düzeltme:** denetlenmiş geliştirici istisnası III.E.2.a'da değil, III.L'de; 1 Haz 2026'dan itibaren yalnız analitik amaçlı kota başvurusu yapanlara. Bizim için geçerli değil. | **P2** |
| 12 | **Google Trends** (elle) | Oyuncu düzeyinde ilgi kontrolü, resmî embed | Web arayüzü/embed; resmî API alfa | Elle ve embed uygun; pytrends gibi kazıma yok. Konu düzeyi trend işi paralel slate'in. | **P2** |
| 13 | **Transfermarkt** | Tekil piyasa değeri, sözleşme bitişi, kiralık geçmişi | Elle (araç erişemiyor) | Yalnız tekil, tarihli, atıflı alıntı; kazıma ve Transfermarkt'tan kazınmış Kaggle setleri yok (CC0 etiketi olsa bile). | **P3** |
| 14 | **Wyscout/Pappalardo 2019, SkillCorner open data** | 2016–18 olay verisi (tarihî genç kıyas), 10 maç takip verisi | figshare, GitHub | Atıfla uygun (Pappalardo CC BY 4.0, figshare'de teyit edilmeli; SkillCorner MIT). Metrica örnek verisi yok. | **P3** |
| 15 | **Wikipedia metni** | Dipnotlardan birincil kaynağa iz; gençlik kariyeri | Elle/API | Olgular kullanılabilir, metin kopyalanmaz (CC BY-SA). | **P2** iz sürmek için |
| 16 | **ClubElo** | Rakip ve lig gücü bağlamı (ligler arası adil kıyas) | CSV API | Şartlar bulunamadı → yalnız atıflı alıntı, toplu yayın yok. | **P3** |
| 17 | **BSD / Bzzoiro** | Highlightly boşluklarında iç çapraz kontrol | REST | Yalnız iç kontrol; bahis odaklı; rakamları asla kart reytingi olarak gösterilmez. | **İç** |
| 18 | **FBref** | Temel tarihî sonuç ve gol olguları | Elle (araçlara 403) | Yalnız alıntı; Opta istatistikleri Ocak 2026'da gitti. | **P3** |
| 19 | **Understat** | Tek xG/xA rakamı (6 lig) | Elle | Şartlar bulunamadı → kazıma yok. | **P3** |
| 20 | **Sofascore / FotMob / WhoScored / Flashscore** | — | — | **KAÇIN, sıkılaştırıldı, FotMob kontrol edildi** (şartlar 22 Eki 2026). Lisans kişisel ve ticari olmayan kullanım için. FotMob'da gösterilen verinin her amaçla kullanımı yazılı izin istiyor; atıflı alıntı ya da basın için istisna yok. → "Tek atıflı rakam" bile yazılmaz; aynı olgu Highlightly'den. | **✗** |
| 21 | **Reddit** | Elle duygu ve soru keşfi | Elle | API yok (kullanımımız ticari); otomatik yanıt yok. | Elle |
| 22 | **API-Football** | — | Hesap askıda (25 Kas) | Kaçın; oyuncu çözümleyici zincirinden çıkar (TODO'da). | **✗** |
| 23 | **Football Manager veritabanı** | — | — | Kaçın: tescilli veritabanı, ayrıca oyun etiketi kuralına aykırı. | **✗** |

### 2.1 ToS örnek kontrolü (25 Kasım, sitelerin kendi metinlerine karşı)

| Site | Katalog ne diyordu | Şartlar ne diyor | Sonuç |
|---|---|---|---|
| Wikimedia pageviews | CC0, UA şart, sıralama yayınlanabilir | CC0 1.0; UA zorunlu, UA'sız istemci habersiz engellenebilir; "bir istek bitmeden yenisini gönderme"; türetilmiş sıralamaya kısıt yok | **Doğrulandı** |
| Highlightly (şartlar 3 Kas 2026) | §6.1 gösterme/saklama serbest; dağıtma yasak; §7 bahis yasak; §6.3 görseller yalnız tanımlama | §6.1 ve §7 doğru; dağıtma yasağı "dosya dışa aktarımı, indirme, veri seti"ni de kapsıyor; §7 ayrıca rakip veritabanı için sistematik çekimi yasaklıyor; görsellerde Highlightly sahiplik iddia etmiyor, ticari izin bizim sorumluluğumuz (§6.3–6.4) | **Doğrulandı, görsel maddesi düzeltildi.** Ek kural: deneme sayfalarında indirilebilir CSV/veri seti yok. |
| YouTube Developer Policies | III.E.4.h ve III.E.2.a türetilmiş metrik ve toplamayı yasaklıyor; 30 gün sınırı; 1 Haz 2026'dan itibaren denetlenmiş geliştirici istisnası | Yasaklar ve 30 günlük istatistik saklama sınırı doğru; istisna III.L'de, analitik amaçlı kota başvurusuna bağlı | **Doğrulandı, istisnanın yeri düzeltildi.** "En çok izlenen genç oyuncular" listesi yok. |
| FotMob (şartlar 22 Eki 2026) | Toplama yok; tek atıflı rakam kullanılabilir | Verinin her amaçla kullanımı yazılı izin istiyor; alıntı için istisna yok; toplu çekim yasak | **Sıkılaştırıldı:** FotMob verisi hiç kullanılmaz. |
| football-data.org | Atıfla uygun; 2018 metni, yeniden kontrol | Atıf satırı 2018 genel şartlarında; güncel v4 politika sayfası sessiz; iptalden sonra veriye referans yasağı | **Kısmen doğrulandı.** Yayın sayıları resmî kaynaktan; football-data keşif için. |

### 2.2 Bu çalışmada yapılan iki veri sondası

- **Wikipedia sıçramaları yeniden üretildi** (en.wikipedia, user agent, 28 Eki–10 Kas ile 11–24 Kas):
  Rio Ngumoha 40.160 → 134.239 (+%234), zirve 22 Kas 56.993; Yassir Zabiri 7.228 → 11.289 (+%56), zirve 23 Kas 3.040.
  Rakamlar tasarımdakilerle birebir aynı. **Ama:** Ngumoha'nın 14 günlük 134.239'unun 115.550'si (%86) 22–24 Kasım'ın
  üç gününde; öncesi günde ~1.000. "14 günde 134.239" doğru, fakat tek bir hafta sonu olayını gizliyor; postta günlük
  eğri gösterilmeli. Benim aramam 22 Kasım'ın sebebini bulamadı (yalnız Liverpool ile Chelsea arasında tarihsiz bir
  hukuki anlaşmazlık haberi çıktı). Paralel slate ise Ngumoha'nın Michael Owen'ın 28 yıllık rekorunu kırdığını
  yazıyor ve radar yazısını Çar 2 Ara'da güncelliyor. Bu muhtemel sebep; tarihli resmî kaynakla doğrulanmadan
  postta yazılmaz.
- **Göreli yaş etkisi Wikidata havuzunda var:** 2005–08 doğumlu, gün hassasiyetinde doğum tarihi olan 11.676
  futbolcu. Ocak %13,8 … Aralık %5,0; çeyrekler %35,3 / %27,0 / %21,1 / %16,7. 1 Ocak'ta 126 kayıt var, diğer Ocak
  günlerinde ~60: yaklaşık 65 yer tutucu tarih. Çıkarılınca ilk çeyrek ≈%34,9. Etki güçlü ve kaybolmuyor. Bu, Birthday
  Problem kartının riskini düşürüyor (§5, kart 3).

---

## 3. Keşfedilmemiş alanlar

19 aday küme yedi gruba toplandı. "Durum" sütunu her kümenin bu belgede nereye gittiğini söyler.

| Grup | Kümeler ve örnek başlık | Durum |
|---|---|---|
| **A. Yollar ve kurumlar** | Akademiler ("Africa's Talent Factories: Right to Dream, Diambars, Mohammed VI Academy and ASEC"), veri temelli kulüpler ("How Union SG, Midtjylland and Brighton Buy Young"), çoklu kulüp ağları ("Mapping the Networks"), kiralık ve B takımı yolları ("Loan or B Team?") | Hype değil, **çekirdek içerik adayı**; normal slotlara aittir. Lane B (satıcı kulüp) ile çakışmaması için yöntem odaklı kalır. |
| **B. Genç takvimi** | UEFA Youth League takibi, Copinha (Ocak), Japonya lise şampiyonası (28 Ara'da başlıyor) ve AFC U-20 Asian Cup, 2027 U-20 World Cup şemsiyesi | U-20 mezunları → **kart 4**. U-17 ve Sudamericano paralel slate'te. UYL, Copinha ve Japon lise kümeleri reşit olmayanları merkeze koyuyor → sahibin kuralı gerekli (soru 5). |
| **C. Oyuncu olmayan insanlar** | Antrenörler ("The Debut-Givers"), sportif direktörler, akademi yöneticileri | Antrenörler → **kart 11** (kapılı). Diğerleri sahibin sorusu. |
| **D. Oyun kültürü** | Eski oyun kohortları ("FIFA 22 wonderkids, five years on"), FM27 (10 Kas'ta çıktı), Career Mode rehberleri, Ones to Watch, e-spor | Kohort → **kart 2**. Career Mode niyeti → **kart 5**. FM27: veri havuzu yok (topluluk CA/PA veritabanları kazınmış ve tescilli). OTW yalnız, Future Stars paralelde. |
| **E. Hype kümeleri (deneme şeridi)** | Çifte vatandaşlar, rekor genç transfer ücretleri, aynı yaşta efsaneler, "en genç" takipçileri | Para → **kart 8**. Efsaneler → **kart 7**. Çifte vatandaşlar **park**. "En genç" takipçisi **öldürüldü** (§5.13). |
| **F. Gelişim bilimi** | Göreli yaş etkisi, geç açılanlar | → **kart 3**. "Late Bloomers" yalnız devam parçası olarak, ilki tutarsa. |
| **G. Kadın futbolu (kapsam sorusu)** | "The Under-21s Who Could Define the 2027 Women's World Cup in Brazil" (24 Haz–25 Tem 2027) | → **kart 12**, sahibin kapsam kararına bağlı. `fc_players` içe aktarımında 0 kadın oyuncu var. |

**Sahibe sorular** (kararlar §8'de; bunlar zamanı gelince cevaplanacak açık sorular):

1. **Kadın futbolu kapsamda mı?** Evetse ayrı hub mı, mevcut listelerin içinde mi? Doğrulanan giriş noktası: Vicky
   López Women's Kopa Trophy'yi verildiği iki yılda da kazandı (2025 ve 26 Ekim 2026, Londra).
2. **U21 çekirdeğinin dışındaki parçalar** (FIFA 22 kohortu bugün ~22–24 yaşında, Golden Ball mezunları, efsaneler)
   deneme olarak serbest mi, yoksa her parça bugünkü bir U21 oyuncuya mı bağlanmalı?
3. **Oyuncu olmayan insanlar** (antrenör, sportif direktör, akademi yöneticisi) profillenebilir mi; Radar mı, Tactics
   Lab mı, yeni bölüm mü?
4. **FM27:** yalnız atıflı ve kamuya açık olgular mı (o zaman FM parçası neredeyse yok), yoksa FM açısı tamamen
   kapalı mı?
5. **Genç takvimi kümeleri** (UYL, Copinha, Japon lisesi) reşit olmayanları merkeze koyuyor. "Yalnız metin, yalnız
   doğrulanmış yetişkinler ya da mezunlar adla anılır" kuralı yeterli mi?
6. **Highlightly tavanı:** antrenör dakikaları ve genç turnuva derinliği için haftada ~40 isteklik ayrı bir deneme
   bütçesi Dictumus'tan ayrılabilir mi, ya da tavan yükseltilebilir mi?
7. **E-spor ve Ultimate Team promoları** markada mı? (Öneri: yalnız OTW, paket/oran içeriği asla.)

---

## 4. Kanca kalıpları (yalnız dürüst olanlar)

Kanıt kaynakları: GSC 16 Ağu–15 Kas (100.601 gösterim, %2,59 TO; konum 6,0–7,1 bandının normu %2,78), YouTube
örneklemi (358 video; Shorts tabanı 1,66 görüntüleme/abone, %30'u 5 katın üstünde). YouTube rakamları görece okunur
(izlenmeye göre sıralı arama isabetleri fazla örnekliyor).

| Kalıp | Kanıt | Nerede | Dürüstlük şartı | Örnek (EN) |
|---|---|---|---|---|
| **Kart vs saha** | Shorts medyanı 2,61 (yokken 1,63). Arama başlığında zayıf: kart/oyun kelimeli başlıklar %1,06 | **Sosyal ve reel**; arama başlığında değil | Tarihli dakika, EA'nın sayfasındaki değer birebir | "66 on the card. 8 LaLiga goals on the pitch." |
| **Dün vs bugün / kohort** | 33 Short, %42'si 5 katın üstünde (taban %30); uzun video "Wonderkids Of 2020: Where Are They Now?" 13,9x | Arama + reel | Kohort önceden sabitlenir; "regular" tanımı önceden; "flop" yok | "EA projected [9x] in FIFA 22. [n] league starts in 2026-27." |
| **Yöntemi belli projeksiyon** | 13 Short, medyan 15,3x, ama 4 kanala yığılmış (kanal etkisi) | Yalnız sosyal | Yalnız sözleşme ve doğum tarihi; ilk karede "Projection, not a prediction" | "[Club]'s XI in 2030, Built Only From Contracts and Birth Dates" |
| **Who is X?** | Shorts n=5, medyan 10,6x; isimli Radar başlıkları aramada 178 gösterimde 1 tık | Sosyal, haber anında | 18+; her rakam tarihli; "you searched him" yok | "Who is [name]? [verified number] in [competition], and a [n] on the FC 27 card." |
| **Sistemik "neden" / karşı tez** | Uzun video n=4, medyan 5,9x; Italy "The Talent Is There. The Minutes Are Not." %3,29 / 7,32 | Arama + sosyal | "Risk" ancak dakika ya da sakatlık verisi gösteriyorsa | "The minutes problem: [x] of FC 27's [N] highest-rated teenagers have played under 300 league minutes (as of [date])" |
| **İki vuruşlu kontrast alt başlık** | Kontrast/düz alt başlıklar %3,27, sayı iddiaları %1,80 (gruplar n=2, yalnız yön) | Arama | Kontrast yayın günü hâlâ doğru olmalı | "Made in Portugal, Starting Elsewhere" |
| **"Best Young [X] … Right Now"** | Aile %3,03 / 6,35, en iyi büyük aile; best/top sorguları %5,7 vs düz %2,6 | Arama (reelde değil: Shorts'ta 1,07 vs 2,21) | "Right Now" yalnız bakımı yapılan sayfada | "The Best Young Full-Backs in World Football Right Now" |
| **Tazelik damgası** | "right now" sorguları üst konumda %9,09; yılsız başlıklar 2026 sorgularında zayıf | Arama | `content_updated_at` gerçekten değiştiyse | "(2026-27)" sezon etiketi |
| **Reyting yükseltmesi + makbuz** | "Biggest upgrade on FC 27?!" 14,7x; zamana bağlı | Sosyal, güncelleme günü | Eski tahminimiz tarihli ve yayında olmalı | "[Player] goes [old] to [new]. We said on [date] the card was [n] points behind his season." |
| **Career Mode faydası** | YouTube başlığı olarak zayıf; aramada eksik niyet ("wonderkid" sorguları 640 gösterimde 10 tık) | Yalnız arama | Sayfa vaadi karşılamalı (potansiyel ya da fiyat yoksa vaat edilmez) | "Sign or Skip: FC 27's Best Wonderkids, Their Card and Their Real Minutes" |
| **Ünlü isim çapası** | ESPN "Yamal, Güler, Neves lead…"; isimli H2'ler 24.950 çapa gösterimi | Arama + sosyal | Başlıktaki yıldız yazıda gerçekten olmalı | "Beyond Yamal and Cubarsí: [N] La Liga Under-21s With More Minutes Than Their Cards Suggest" |
| **Kanıt olarak sayı (kontrast içinde)** | Tek başına artırmıyor (Shorts 1,35 vs 1,73) | İkisi | Sayı kancanın kanıtıdır, kancanın kendisi değil | "68 on the card. 11 Serie A goals in 11 games." |
| **İlgi verisi (yeni)** | Wikipedia görüntülemesi: yayınlayabileceğimiz tek ilgi sıralaması (CC0) | Sosyal | "Wikipedia views, [editions], [dates]"; "searched", "most popular" yok | "134,239 English Wikipedia views in 14 days, most of them in one weekend." |
| **Soru, yalnız kapanış CTA'sı** | Soru başlıkları sürekli zayıf (Shorts 1,04 vs 2,24) | Sosyal post sonu | Başlık olarak asla | "Who had the better 18?" |

**Kullanılmayacak kalıplar:** "Next Messi" ve yaş şoku (vuruşlar neredeyse hep reşit olmayanlarla, yetişkin sürümü
0,11–0,22x; doğrulanamaz). Soru başlığı. Birinci tekil oyun meydan okuması ("I gave a non-league team unlimited
wonderkids"): dürüst ama oyun kaydı üretimi Remotion hattında yok ve doğrulama kimliğinden uzak; şimdilik park.

---

## 5. Deneme kartları (12, sıralı)

Sıra; dürüstlük, maliyet, ölçülebilirlik, marka uyumu ve kanıtın toplamına göre. Her kartta "Eleştiri" satırı
tasarımdan neyin değiştiğini söyler.

**Bütün sosyal metrikler için ortak kural (eleştirinin ana bulgusu):** Medyan 0–20 bandındayken "medyanın 1,5 katı"
gürültüdür. Her sosyal eşik **iki koşulludur:** medyana göre oran **ve** mutlak taban. Başlangıç tabanları
(öneri, sahip son 10 postu kaydedince düzeltir): X ≥250 gösterim ya da ≥5 profil ziyareti; IG ≥150 erişim; anket
≥25 oy; yanıt+alıntı ≥5. Sosyal ön test tek başına yazı kararı vermez: yazı kararı = kaynak fizibilitesi + arama
talebi kanıtı; sosyal ek sinyaldir.

### 5.1 Heat Check (haftalık ilgi ve saha okuması)

- **Tür:** Önce sosyal; X postu + IG carousel, haftalık. Aylık toplu yazı yalnız seri mezun olursa.
- **Hipotez:** Ölçülebilir bir ilgi sıçramasından sonraki 48 saat içinde, yetişkin bir U21 oyuncu için kart vs saha
  okuması, kit postlarımızdan fazla gösterim ve profil ziyareti getirir. Sıçrama listesi ayrıca Radar ve Card vs Pitch
  için bedava bir erken uyarı akışıdır.
- **Başlıklar:**
  1. "Heat Check, [dates]: The Young Players Whose Wikipedia Views Jumped Most, Read Against the Pitch"
  2. "[n] Wikipedia views in 14 days, most of them in one weekend. [n] league minutes. A [n] on the card."
  3. "Looked up like a star, [n] minutes like a squad player: this week's Heat Check"
- **Veri:** Wikipedia pageviews (en, es, pt, fr, de, it, ar, ja toplamı; başlıklar Wikidata sitelink'leriyle),
  Wikidata doğum tarihi, `fc_players` FC 27 genel reyting, Highlightly dakika (yalnız ilk 3 için, 3–5 istek/hafta).
- **Doğruluk:** Havuz yayından önce sabitlenir (öneri: yayımlanmış listelerimizdeki ve FC 27 U21 havuzundaki
  ~100 yetişkin) ve postta "of the [n] we track" yazar. 18+ Wikidata referanslı doğum tarihiyle. Her sıçramaya bir
  tarihli sebep (maç olayı, resmî transfer, resmî sağlık açıklaması); bulunamazsa ya da sebep hukuki, sağlık
  söylentisi veya özel hayatsa oyuncu atlanır. Günlük değer 28 günlük medyanın 20 katını aşıp tarihli olay yoksa
  (bot şüphesi) yayın yok. Pencere tarihleri, toplanan sürümler ve "Wikimedia pageviews" kredisi ekranda. Kulüp
  doğrulanmış veriden, `fc_players`'tan değil.
- **Metrik:** X gösterim + profil ziyareti; IG kaydet+gönder/100 erişim; GA4'te `utm_campaign=xlane-heatcheck`
  oturumları. İç metrik: sıçramaların kaçı tazelemeye, iç linke ya da Request Indexing'e dönüştü.
- **Öldürme kuralı:** 4 haftalık edisyondan 3'ü hem gösterimde hem kaydet/gönderde eşiğin (oran + taban) altındaysa
  herkese açık post durur, akış iç konu seçici olarak kalır. Yayınlanan bir sıçrama sebebi düzeltme isterse hemen durur.
- **Önce sosyal testi:** Seri zaten sosyal. Edisyon 0: tek yetişkin oyuncu, tek X postu + 4 slaytlık IG carousel,
  72 saat sonra okunur. Edisyon 1–2 tek değişkenle kancayı dener: sayı önde ("[n] Wikipedia views…") vs kontrast önde
  ("Looked up like a star…"). Şablon ancak iki edisyondan sonra kalıcı hale gelir.
- **Maliyet:** Kurulum ~3 sa (scratch script, mezun olursa `scripts/heat-check.mjs`). Edisyon başına 1–1,5 sa.
  ~100 oyuncu × 8 sürüm ≈ 800 sıralı Wikipedia isteği (tasarımdaki "~150" bu havuz için düşük), 5–10 dk, ücretsiz.
- **Eleştiri:** "Searched" → "looked up" (görüntüleme arama değildir). "The World Looked Up Most" → takip ettiğimiz
  havuzla sınırlı. Havuz önceden sabit (sonradan seçmek kiraz toplamadır). Bot kontrolü eklendi. Ngumoha edisyon 0
  için önceden seçilmedi: zirvenin sebebi (slate'e göre Owen rekoru) tarihli kaynakla doğrulanmalı. Mutlak tabanlar
  eklendi. UTM, SOCIAL-STRATEGY düzenine uyduruldu.
- **Slate ile koordinasyon:** Slate aynı hafta radar güncellemeleri yapıyor (Ngumoha, Zabiri, Varela, Sullivan). Heat
  Check bu oyunculardan birini seçerse güncellenmiş yazıya link verir ve slate'in o haftaki sosyal kitiyle aynı günü
  paylaşmaz. Böylece güncellemenin dağıtımına yardım eder, onu tekrarlamaz.

### 5.2 Then vs Now: FIFA 22's teenagers, five years on

- **Tür:** Yazı (Lists) + Rundown şablonuyla reel; kohort serisi, her edisyonda bir oyun yılı.
- **Hipotez:** Önceden sabitlenmiş "regular" tanımıyla bir kohort makbuzu, başlıklarımızın bugün cevaplamadığı
  nostalji ve oyun niyetli aramayı ("wonderkids where are they now") yakalar; reel olarak reel tabanımızı geçer.
- **Başlıklar:**
  1. "FIFA 22's Highest-Potential Teenagers, Five Years On: Who Became a Regular?"
  2. "The FIFA 22 Wonderkids Five Years Later: What the Game Got Right, and What It Missed"
  3. "EA projected [9x] in FIFA 22. [n] league starts in 2026-27."
- **Veri:** Tek, tarihli, çağdaş bir basın listesi (2021 sonbaharı; kohortun tamamı için değer veren); Wikidata
  doğum tarihi ve kulüp geçmişi; Highlightly güncel dakika (~20 istek, 2 güne yayılır); Transfermarkt yalnız tekil
  alıntı. sofifa ve FUTBIN yok.
- **Doğruluk:** Kohort araştırmadan önce sabit ("the 20 highest-potential players aged 19 or under named by [source,
  date]"). "Regular" önceden: son üç sezonun birinde ≥1.500 üst lig dakikası, herkese aynı. Her değer "EA projected…"
  diye yazılır. "Flop", "bust", "failed" yok; sebep (sakatlık vb.) yalnız kaynakla. Oyun kulübü/yaşı/mevkii yok.
  "Outside Europe" paneli.
- **Metrik:** GSC 28 gün: ≥1.000 gösterim ve konum bandı normunda TO (6,0–7,1'de %2,78; 8–11'de ~%1,7). Reel 3 sn
  atlama oranı tabanın altında. DB `view_count` ikincil.
- **Öldürme kuralı:** 28 günde <300 gösterim **ve** reel taban altındaysa ikinci kohort yok. Kariyer olgusu düzeltme
  isterse seri durur, kaynak kuralı düzeltilir.
- **Önce sosyal testi:** Yazmadan önce zıt sonuçlu iki tek oyunculu Split postu ("EA projected [9x] in FIFA 22. Now:
  [n] league starts this season."). Kapı ise fizibilite: kohortun tamamını kapsayan tarihli kaynak bulunursa ve
  Trends'te "fifa 22 wonderkids" ilgisi sıfır değilse yazı Ocak slotuna girer. Sosyal sonuç yalnız kanca seçimini
  belirler.
- **Maliyet:** 8–10 sa (20 oyuncu); reel ~2 sa.
- **Eleştiri:** FIFA 21 → FIFA 22 ("five years on" FIFA 21 için yanlış). X anketi çıkarıldı (3 takipçiyle oy
  çıkmaz). Kohort bugün ~22–24 yaşında; U21 çekirdeğine FIFA 21'den yakın. Doymuş nostalji sonucuna karşı fark:
  önceden kayıtlı tanım ve "game got right" sayımı.

### 5.3 The Birthday Problem (göreli yaş etkisi)

- **Tür:** Veri açıklayıcı yazı + X grafiği + IG carousel.
- **Hipotez:** Kendi listelerimizde ve geniş bir havuzda ölçülmüş bir bilim açıklayıcısı futbol dışına da yayılır
  (kaydetme, gönderme), neredeyse sıfır veri maliyetiyle link kazanabilir.
- **Başlıklar:**
  1. "The Birthday Problem: Why Young Footballers Are So Often Born Early in the Year"
  2. "Born in January, Picked First: The Relative Age Effect in 11,676 Young Footballers, and in Our Own Lists"
  3. "Of 11,676 footballers born 2005–08 with a Wikidata birth date, 35% were born January to March."
- **Veri:** Wikidata (havuz: §2.2; listelerimizdeki oyuncuların doğum tarihleri), hakemli göreli yaş etkisi
  çalışmaları (doğrulandıktan sonra alıntı), yayımlanmış liste sayfalarımız (salt okuma).
- **Doğruluk:** n, taban oran ve seçim yanlılığı yazılır (Wikidata havuzu "kayda değer" oyunculardır, Avrupa
  ağırlıklı; listelerimiz editoryal seçimdir). Kesim tarihi belirtilir (FIFA yaş grupları 1 Ocak; İngiltere okul yılı
  1 Eylül). 1 Ocak yer tutucuları temizlenir. Nedensellik yok; kimse doğum ayı yüzünden iyi değildir. Tek bir reşit
  olmayan öne çıkarılmaz (yalnız toplam). Örneklem sonradan değiştirilmez.
- **Metrik:** IG kaydet+gönder/100 erişim ≥ carousel medyanının 2 katı (taban ile); yazı olursa GSC 28 günde ≥300
  gösterim; kazanılan link ya da anılma bonus.
- **Öldürme kuralı:** Sosyalde eşik altı ve <150 gösterim → "Late Bloomers" devamı yok.
- **Önce sosyal testi:** Tek grafik önce (X görseli + IG carousel). Yazı, kaydet+gönder eşiği geçerse.
- **Maliyet:** 5–6 sa; 0 Highlightly; 3–5 Wikidata sorgusu.
- **Eleştiri:** Tasarımdaki 1. başlık, listelerimiz için henüz yapılmamış bir analizin sonucunu varsayıyordu. Şimdi
  kanca bugün doğrulanan havuz olgusuna dayanıyor; listelerimiz ikinci katman. Listelerde etki çıkmazsa bu da hikâye
  ("the pool shows it; our picks show it less") ve dürüst kalır. "Sonuç boşsa düşür" kuralına gerek kalmadı.

### 5.4 U-20 World Cup Golden Ball winners: what came next

- **Tür:** Yazı (Lists) + reel; 2027 U-20 World Cup (17 Eyl–9 Eki 2027, Azerbaycan ve Özbekistan) şemsiye hub'ının
  tohumu.
- **Hipotez:** Resmî bir ödüle bağlı mezun makbuzu doğası gereği küresel (kazananlar her konfederasyondan) ve dürüst
  (sonuçlar yetişkin kariyerleri); "what happened to" kancası yayılır.
- **Başlıklar:**
  1. "Every U-20 World Cup Golden Ball Winner Since 2001: What Came Next"
  2. "The Best Player at the U-20 World Cup, Then and Now: [n] of 12 Became Senior Internationals"
  3. "Won the Golden Ball at the U-20 World Cup. Here is what came next."
- **Veri:** FIFA resmî ödül kayıtları (alıntı), Wikidata doğum tarihi (forma sayısı yalnız iz), federasyon siteleri
  (A milli forma), Highlightly güncel dakika (aktif oyuncular için ~8 istek).
- **Doğruluk:** Kazanan listesi FIFA'dan. A milli = en az bir resmî A milli maç, tarihli. Güncel kulüp doğrulanmış.
  "Flop", "failed" ya da kişisel sebep spekülasyonu yok. Emekliler nötr anlatılır. Görseller tipografi; AI benzerliği
  yok.
- **Metrik:** GSC 28 gün ≥500 gösterim (önceki talep yok, düşük çıta) ve band normunda TO; reel atlama oranı taban
  altında; IG kaydet+gönder carousel medyanında ya da üstünde (taban ile).
- **Öldürme kuralı:** 28 günde <150 gösterim ve reel taban altıysa U-20 hub'ı bu formatla kurulmaz.
- **Önce sosyal testi:** Üç konfederasyondan birer kazananla 3'lü carousel ya da thread, **13 Ara U-17 finalinden
  sonra** (paralel U-17 dizisiyle yarışmasın). Yazı Ocak slotuna, kaydet+gönder eşiği geçerse.
- **Maliyet:** ~5–6 sa (12 kazanan; 2021 turnuvası iptal edildi).
- **Eleştiri:** Kapsam "since [year]" → "Since 2001": 12 kazanan, maliyet düşer, Maradona/Messi için tuhaf duran
  "where are they now" yerine "what came next". Arama bir bahis (GSC'de U-20 sorgusu sıfır); bu yüzden metrik çıtası
  düşük ve sosyal ağırlıklı.

### 5.5 Başlık testi slotu (iki aday sayfa, 28 günde bir sayfa)

- **Tür:** Mevcut sayfada başlık testi; GSC'de A/B yok, aynı URL'de önce/sonra. İki tasarım kartı (Career Mode
  wonderkids ve Portugal kontrastı) tek slotta birleşti.
- **Aday A, "The Best FC 27 Wonderkids — and What the Game Gets Wrong About Them":**
  - Hipotez: "wonderkid" arayan Career Mode vaadi arıyor; Career Mode ve gerçek dakikaları anan başlık bu sayfayı
    şu an Argentina ve Japan sayfalarına düşen wonderkid sorgularıyla eşleştirir.
  - Başlıklar: 1. "The Best FC 27 Wonderkids, Checked Against Their Real Minutes" (önerilen; vaatsiz) ·
    2. "Sign or Skip: FC 27's Best Wonderkids, Their Card and Their Real Minutes" · 3. "FC 27 Wonderkids for Career
    Mode: Who Is Actually Starting in Real Life" (2 ve 3 yalnız kısa bir Career Mode bölümü eklenirse).
  - Ölçülebilen: 3 ayda 67 gösterimle TO okunamaz. Ölçülebilen tek şey sayfa filtreli export'ta wonderkid/career
    mode sorgularının görünmeye başlaması ve gösterimin ön döneme göre ≥3 kat artması (56 günde).
  - Ön koşul: paralel slate'teki doğrulanmamış "Doué ciddi diz sakatlığı (Kasım 2026)" başlığı PSG'nin resmî sağlık
    açıklamasıyla kontrol edilir.
- **Aday B, "Portugal's Best Young Footballers: Seven of the Nine Have Already Left":**
  - Hipotez: sayı iddialı alt başlığı iki vuruşlu kontrastla değiştirmek (Italy kalıbı) aynı konumda TO'yu artırır.
  - Başlıklar: 1. "Portugal's Best Young Footballers: The Academies Are Home. The Minutes Are Abroad." ·
    2. "Portugal's Best Young Footballers: Made in Portugal, Starting Elsewhere" · 3. "Portugal's Best Young
    Footballers Right Now, and Where They Play" (yalnız dakikalar aynı düzenlemede tazelenirse).
  - Ölçülebilen: ~280 gösterim/ay → 56 günde ~520 gösterim. %1,91'de ~10 tık, %2,78'de ~14 tık; fark Poisson
    gürültüsünün (±3–4) içinde. Yalnız büyük bir düşüşü ya da iki katına çıkışı okuyabilir: "zarar verme" testi.
- **Ortak doğruluk:** Slug değişmez. Yalnız başlık değişikliği `content_updated_at`'i oynatmaz. Kontrast yayın günü
  yeniden doğrulanır (dokuz oyuncunun bugün nerede oynadığı). Sayfa filtreli export önce alınır.
- **Metrik:** Konum ±0,5 eşleşmeli TO, slate'in kontrol grubuna karşı (France ve Germany; Japonya Ocak'ta
  tazelenirse gruptan çıkıyor); 28 gün yön, 56 gün karar.
- **Öldürme kuralı:** 28 günlük tıklar kontrol grubuna göre %15'ten fazla düşerse eski başlık (FEASIBILITY §3
  kuralı). 56 günde artış yoksa geri al ve sonucu kaydet.
- **Önce sosyal testi:** Yok. Tasarımdaki "iki alt başlığı X'te ayrı günlerde dene" 3 takipçili hesapta gürültü
  olduğu için çıkarıldı. Aday A için Trends'te elle ön kontrol ("fc 27 wonderkids" vs "fc 27 career mode
  wonderkids").
- **Zaman:** 19 Aralık'tan sonra (paralel slate'in ölçüm penceresi). Önce Aday A.
- **Eleştiri:** İki ayrı kart, ikisi de güç yetersiz olduğu için tek slota indi. Hedefler dürüstçe yeniden yazıldı:
  A için sorgu eşleşmesi, B için zarar vermeme.

### 5.6 Who Is [X]? 48 saatlik çıkış kartı

- **Tür:** Önce sosyal hızlı tepki (X + IG carousel ya da story). Talep sürerse Radar yazısı.
- **Hipotez:** Çıkıştan sonraki 48 saat içinde atılan kimlik kartı, insanların ismi aradığı anı yakalar. İsimli
  sayfa yalnız talep varken işlediği için yazı, ölçülen talebe bağlıdır.
- **Başlıklar:**
  1. "Who is [name]? [verified number] in [competition], and a [n] on the FC 27 card."
  2. "[Name], [age]: three verified facts and one card, as of [date]"
  3. "[n] Wikipedia views on [date], up from about [n] a day. Here is the scouting card on [name]."
- **Veri:** Heat Check akışı, Google Trends (elle, oyuncu düzeyi), Highlightly istatistik ve son 5 maç (2–4 istek),
  YouTube API'den tek resmî klip (gömme), Wikidata doğum tarihi.
- **Doğruluk:** 18+. Her rakam tarihli. Kulüp doğrulanmış. Klip resmî kanaldan gömülür, indirilmez. Söylenti olgu
  diye yazılmaz. "Breakout" yalnız doğrulanmış dakika ya da gol olayıyla. "The next…", "wonderkid" etiketi, "everyone
  is talking about" yok.
- **Tetik:** 8 sürüm toplamında günlük görüntüleme ≥ 28 günlük medyanın 5 katı, en az iki dil sürümünde.
- **Metrik:** 48 saatte X gösterim eşiği (oran + taban) + profil ziyareti. Yazı olursa GSC 28 günde yeni liste
  medyanında ya da üstünde.
- **Öldürme kuralı:** Arka arkaya 3 kart eşik altıysa durur; düzeltme isteyen kart olursa durup gözden geçirilir.
- **Önce sosyal testi:** Kartın kendisi test. Radar yazısı yalnız Wikipedia ya da Trends olaydan sonra 7 gün boyunca
  oyuncunun önceki tabanının ≥2 katında kalırsa.
- **Maliyet:** Kart başına 1–1,5 sa; Highlightly 2–4; YouTube ≤101 birim.
- **Eleştiri:** "You searched him" çıktı (varsayım; görüntüleme arama değil). "The world looked up this weekend"
  yalnız sayılar ekrandaysa. Tetik tanımlandı. Haftalık deneme postu sayısına dahil: aynı hafta Heat Check varsa
  ikisinden biri.

### 5.7 Same Age, Same Basis (efsane kıyası, dürüst sürüm)

- **Tür:** Yazı (Radar) + X tartışma kartı; her edisyonda bir genç yetişkin, dönüşümlü.
- **Hipotez:** Tek ölçüde (iki doğum günü arası lig dakikası, gol, asist) yaş eşleştirmeli kıyas, futbol medyasının
  en yüksek TO çerçevesini ("next Messi" abartısı olmadan) ve "[legend] at 19 stats" gibi uzun kuyruk aramaları yakalar.
- **Başlıklar:**
  1. "[Player] Before His 20th Birthday vs [Legend A], [Legend B] and [Legend C]: League Numbers on One Basis"
  2. "Same Age, Same Basis: Where [Player] Stands Against [Nation]'s Greats at [Age]"
  3. "Before his 20th birthday: [n] league goals in [n] minutes. [Legend] had [n] in [n]."
- **Veri:** Tarihî sezonlar için resmî lig kayıtları ve kulüp siteleri; Wikipedia dipnotları yalnız iz; Wikidata
  doğum tarihi; Highlightly güncel oyuncu (2–4 istek); football-data.org gol krallığı yalnız kontrol.
- **Doğruluk:** Her tarihî rakam birincil ya da resmî kaynaktan, tarihli. Tek pencere herkese aynı (doğumdan N'inci
  doğum gününe, yalnız lig maçları). Dönem ve lig farkına bir satır. Konu 18+ ve penceresi tamamlanmış. "Better than",
  "the next…", Ballon d'Or projeksiyonu, soru başlığı yok. Genç oyuncuyla efsaneyi birleştiren AI görseli yok.
- **Metrik:** GSC 28 gün ≥500 gösterim ve TO ≥ band normunun 1,3 katı; X yanıt+alıntı ≥ medyanın 2 katı ve ≥5.
- **Öldürme kuralı:** İki edisyon da TO'da band normunun ve X yanıt eşiğinin altındaysa durur. Bir tarihî rakam
  itiraz edilip kaynaklanamazsa hemen geri çekilir.
- **Önce sosyal testi:** Kıyas önce tek X görsel kartı ("League only, same window."), kapanışta yanıt CTA'sı. Sahip
  aynı kartı elle, linksiz ve konuya uygun olarak, oyuncu hakkındaki büyük bir hesabın thread'ine bir kez yanıt
  olarak bırakır.
- **Maliyet:** Edisyon başına 6–8 sa (çoğu tarihî rakam doğrulaması).
- **Eleştiri:** İlk konu Yamal değil: "Yamal vs Messi/Ronaldo at 19" sonuç sayfası Ekim–Kasım 2026'da Planet
  Football (19 yaş tablosu), Al Jazeera (15 Eki), footballtransfers (Kas), 90min ve ESPN ile dolu; onuncu sonuç
  olurduk. Kaynakların Messi'nin 19 yaş rakamında anlaşmaması (11 vs 30 gol; kapsam farkı) "tek ölçü" fikrini
  doğruluyor, konuyu değil. İlk konu İspanya dışından, kendi ülkesinin efsaneleriyle (sahip seçer; örn. bir Güney
  Amerikalı ya da Afrikalı yetişkin). İsteğe bağlı ayırt edici: aynı yaştaki FIFA kartı, tek tek atıflı değerle.

### 5.8 The Most Expensive Teenagers, and Who Was Worth It

- **Tür:** Yazı (Lists, kalıcı para listesi) + Scoreboard reel.
- **Hipotez:** Önceden tanımlanmış bir "worth it" puan kartıyla kalıcı para listesi, sürekli "most expensive
  teenagers" niyetini ve tartışmayı yakalar; hüküm bizimdir.
- **Başlıklar:**
  1. "The Most Expensive Teenagers in Football History, and Who Was Worth It (Three Tests)"
  2. "Record Teenage Transfers, Judged by What Came Next: Minutes, Starts, Resale"
  3. "€[fee] at [age]. [n] league minutes since. Worth it, by our three tests?"
- **Veri:** Ücretler için kulüp resmî duyuruları + ücret başına bir adlı, tarihli ikincil kaynak (Transfermarkt
  yalnız alıntı); Wikidata (transfer tamamlandığı gündeki yaş); dakika için Highlightly ya da resmî istatistik
  (~15 istek, 2 gün).
- **Doğruluk:** Her ücret: kaynak, tarih, para birimi, bonuslar dahil mi. Çakışan raporlar uzlaştırılır ya da ikisi
  gösterilir. Kur çevrimi ücretin tarihinde. Üç test önceden (transfer sonrası sezon başına lig dakikası, ilk 11,
  yeniden satış ücreti) ve herkese aynı. "Flop", "waste" yok; dedikodu yok. Yayın gününde 18 yaş altı olan: yalnız
  metin. "Record sales from outside Europe" sütunu (Brezilya, Arjantin, MLS).
- **Metrik:** GSC 28 gün ≥1.000 gösterim ve band normunda TO; reel atlama oranı taban altında.
- **Öldürme kuralı:** 28 günde <300 gösterim → akademi gelir defteri devamı yok. İtiraz edilen ücret 24 saatte
  düzeltilir; iki düzeltmeden sonra parça çekilir.
- **Önce sosyal testi:** Zıt iki girişle iki X postu, "Worth it?" kapanış CTA'sı (başlık değil). Kapı fizibilite:
  15 girişin her biri için iki bağımsız ücret kaynağı bulunursa yazılır.
- **Maliyet:** 8–10 sa (15 giriş).
- **Eleştiri:** Sonuç sayfası Transfermarkt'ın kendi listeleri ve footballtransfers (Nisan ve Ağustos 2026
  güncellemeleri) ile doymuş; tek farkımız puan kartı, bu yüzden testler başlığa girdi. Kur ve bonus kuralı eklendi.

### 5.9 Card vs Pitch Cup (Arena oylama turnuvası) — kapılı

- **Tür:** Etkileşimli; Arena'da sabit turnuva (16 oyuncu) + X anket dizisi ("Your Call").
- **Hipotez:** Doğrulanmış, tarihli rakamlarla oylama turnuvası kart vs sahayı katılıma (oy, paylaşılan sonuç
  ekranı) çevirir; sosyale tekrar eden bir yanıt motoru verir. Hedef arama değil, etkileşim ve geri dönüş.
- **Başlıklar:**
  1. "Card vs Pitch Cup: 16 Under-21s, and You Decide Whose Season Beats His Card"
  2. "The Pitch Picks: 16 Young Players, One Question per Match: Card or Season?"
  3. "[78] on the card vs [11] goals on the pitch. Who goes through?"
- **Veri:** `fc_players` (yalnız genel reyting), Highlightly önbellekli dakika/gol (≤8 istek), Wikidata 18+ filtresi,
  mevcut `arena_votes`.
- **Doğruluk:** Her alt başlıkta bir istatistik ve "as of [date]". Kart değerleri EA sayfasıyla birebir. Kulüp
  doğrulanmış veriden. Yalnız 18+. **Fotoğraf yok** (metin kartları; Highlightly görselleri ticari kullanım için
  bizim iznimizi gerektiriyor). Liderlik tablosu "reader votes", kalite sıralaması değil. Bahis ya da tahmin
  çerçevesi yok. FUT kart tasarımı kopyalanmaz. Sunucuda render edilen kısa yöntem girişi (ince sayfa olmasın).
  Ligde en fazla 2 oyuncu, en az 3 konfederasyon.
- **Metrik:** 14 günde `arena_votes`'ta tamamlanan turnuva sayısı ve UTM ziyareti başına oy. Anketlerde mutlak oy.
- **Öldürme kuralı:** 14 günde <25 tamamlanan turnuva ve anketler taban altıysa turnuva arşivlenir; anketler
  tabanı geçiyorsa yalnız anketler kalır.
- **Önce sosyal testi:** Dört yetişkinli, tarihli rakamlı iki X anketi. Turnuva yalnız iki anket de ≥25 oy alırsa
  kurulur.
- **Maliyet:** Arena admininde ~4 sa (sahip yayınlar); anket turu ~1 sa.
- **Eleştiri:** 16 oyuncu kodda destekleniyor (`fixed_8`: 8 eşleşme × `vs` = 16 oyuncu; `lib/arena-brackets.ts`).
  "14 günde ≥100 tamamlanan turnuva" mevcut trafikte gerçekçi değil (Arena 3 ayda 321 gösterim, 1 tık; site ~870
  tık/ay), çıta 25'e indi ve kapı anketlere bağlandı. Tasarımdaki "anket oyu ≥ medyan yanıtın 3 katı" medyan 0'ken
  anlamsızdı. Fotoğraf yasağı eklendi.

### 5.10 XI in 2030, from contracts and birth dates alone

- **Tür:** Yalnız sosyal carousel ya da reel (projeksiyon formatı); ilk turda yazı yok.
- **Hipotez:** YouTube örneklemindeki en güçlü kalıp olan projeksiyon kancası, yalnız doğrulanabilir girdilerle
  (sözleşme bitişi, doğum tarihi) ve yöntem ekranda gösterilerek dürüst yapılabilir.
- **Başlıklar:**
  1. "[Club]'s XI in 2030, Built Only From Contracts and Birth Dates"
  2. "If Nobody Is Sold: [Club]'s Under-25 Core in 2030 (A Projection, Not a Prediction)"
  3. "Under contract to 2030, aged [n] by then: the [Club] XI that already exists on paper"
- **Veri:** Önce kulübün resmî sözleşme duyuruları, gerekirse Transfermarkt tekil tarihli alıntı; Wikidata doğum
  tarihi; Highlightly güncel dakika (≤11 istek).
- **Doğruluk:** Her oyuncu tarihli kaynağa göre en az 30 Haz 2030'a kadar sözleşmeli. 2030 yaşı doğum tarihinden.
  İlk kare: "Projection, not a prediction: assumes no transfers". Söylenti uzatma/transfer yok, kupa tahmini yok,
  2030 yeteneği puanlanmaz. 18 yaş altı akademi oyuncuları görselde yok.
- **Metrik:** Reel 3 sn atlama oranı taban altında, gönderme ≥ medyanın 2 katı (taban ile); X gösterim eşiği.
- **Öldürme kuralı:** İki kulüp taban altıysa durur. Bir sözleşme olgusu yanlışsa durur.
- **Önce sosyal testi:** Kendisi test. İlk kulüp büyük beş lig dışından, küresel taraftarı büyük ve paralel slate'in
  Lane B listesinde olmayan bir kulüp (Benfica, Sporting, Salzburg, Palmeiras, River Plate, IDV hariç).
- **Maliyet:** Kulüp başına 3–4 sa.
- **Eleştiri:** YouTube kanıtı dört kanala yığılmış (kanal etkisi), kendi tabanımız yok; bu yüzden alt sırada.
  Sözleşme kaynağında önce kulübün kendisi.

### 5.11 The Debut-Givers: under-21 minutes by manager — kapılı

- **Tür:** Yazı (Radar ya da Tactics Lab; paralel Tactics Lab hattıyla koordinasyon) + X tartışma kartı.
- **Hipotez:** Oyunculardan antrenörlere geçmek, yüksek hacimli bir arama varlık sınıfını ve X'te güvenilir bir
  tartışmayı açar; oyuncu havuzumuzu yeni bir eksende yeniden kullanır.
- **Başlıklar:**
  1. "The Debut-Givers: Five Coaches in Five Leagues Who Actually Play Under-21s"
  2. "Under-21 Minutes by Manager, 2026-27 So Far: Five Coaches, Five Leagues, One Number"
  3. "[Coach A]'s side: [x]% of league minutes to under-21s. [Coach B]'s: [y]%."
- **Veri:** football-data.org `/teams` (kadro + doğum tarihi; yalnız keşif), Highlightly U21 oyuncu istatistikleri,
  CIES wp551 alıntı kanca, Wikidata çapraz kontrol, resmî lig sayfaları (ilk maçlar).
- **Doğruluk:** Görevine sezon başında başlamış antrenörler (atama tarihleri kontrol). Pay = U21 lig dakikası ÷
  takımın toplam lig dakikası, tarihli. "Debut" yalnız doğrulanmış ilk resmî A takım maçı. Karakter iddiası yok,
  yalnız sayı. CIES rakamları CIES'in diye kalır, bizimkilerle birleştirilmez. Reşit olmayan ilk maççılar yalnız
  olgusal bir satırda (ad, tarih, turnuva), sıfat ve görsel yok. Beş antrenör beş ligden, en az üç kıtadan.
- **Metrik:** GSC: 28 günde antrenör adlı sorgular sayfa filtreli export'ta görünür, TO band normunda; X yanıt+alıntı
  eşiği.
- **Öldürme kuralı:** 28 günde <300 gösterim ve X eşik altı → durur. Highlightly bütçesi Dictumus'la çakışırsa
  bekler.
- **Önce sosyal testi:** İki antrenör, iki sayı ile tek X kartı.
- **Kapı:** Tactics Lab hattının sahibiyle konu ayrımı netleşir ve haftalık deneme bütçesi (25–30 Highlightly
  isteği) ayrılırsa; en erken Ocak.
- **Maliyet:** ~10 sa.
- **Eleştiri:** "Who Trusts Youth and Who Only Says It" çıktı: elimizde alıntı olmadan karakter iddiası.
  Görevde tam sezon geçiren antrenör için antrenör payı kulüp payına eşittir; CIES kulüp rakamını zaten yayınlıyor.
  Bizim katmanımız verilen ilk maçlar ve atamadan bu yana pay olmalı. football-data'nın iptal sonrası referans maddesi
  yüzünden yayın rakamları resmî kaynaktan.

### 5.12 Young women's talent: kapsam yoklaması — sahibin kararına bağlı

- **Tür:** Yalnız sosyal yoklama (2 post). Sahip kapsamı belirleyene kadar yazı ve hub yok.
- **Hipotez:** Genç kadın oyuncuların İngilizce kapsamı ince ve 2027'de sabit bir zirve var (Women's World Cup,
  Brezilya, 24 Haz–25 Tem 2027). İki postluk yoklama, kitlemizin bizi oraya takip edip etmediğini söyler.
- **Başlıklar:**
  1. "Vicky López has won both Women's Kopa Trophies. Here is her season, as of [date]."
  2. "The Under-21s Who Could Define the 2027 Women's World Cup in Brazil"
  3. "Twice the Women's Kopa winner at [age]: Vicky López's season in numbers, as of [date]"
- **Veri:** Ödül olguları düzenleyiciden; istatistikler resmî lig sitelerinden (Liga F, WSL, NWSL), tarihli;
  Highlightly kadın ligi kapsamı ≤2 istekle kontrol; Wikidata doğum tarihi. EA kadın reytingleri yalnız EA sayfası
  gösteriyorsa.
- **Doğruluk:** 18+ (en iyi adayların çoğu 16–17, dışarıda). "The female Messi" gibi erkek futbolu çerçevesi yok.
  Avrupa ligleri NWSL, Liga MX Femenil ve Brezilya ile dengelenir.
- **Metrik:** X gösterim ve IG erişim, medyan ve tabana karşı; post başına takip; bize yeni hesaplardan yanıt.
- **Öldürme kuralı:** İki post da eşik altıysa kapsam sorusu Women's World Cup hazırlığına (Nisan 2027) park edilir.
- **Önce sosyal testi:** Yoklamanın kendisi.
- **Maliyet:** ~3 sa; Highlightly ≤2.
- **Eleştiri:** Vicky López olgusu doğrulandı (iki baskı: 2025 ve 26 Ekim 2026). Tasarımdaki "card against the
  pitch" başlığı, EA'nın kadın reytinglerini gösterdiği doğrulanmadığı için çıktı. "~530 kadın U21 kartı"
  kullanılmaz (doğrulanmadı).

### 5.13 Öldürülenler ve park edilenler

- **Öldürüldü: "Youngest Scorer in Every League" takipçisi.** Konuların çoğu 15–17 yaşında; yaşa göre sıralı bir
  liste fiilen reşit olmayanların sıralamasıdır ve bu belgenin "asla" listesiyle çelişir. Haftalık bakım ~30 dk ve
  sürekli reşit olmayan kontrolü ister. Karşılayacağı "youngest" sorgu talebi küçük (görünen toplam ~30 gösterim).
  Alternatif (deneme değil): mevcut listelerde olgusal bir yaş satırı. Max Dowman yazısı gibi tek rekor yazıları sahibin
  takdirinde kalır.
- **Park edildi: "The Undecided" (çifte vatandaşlar).** "Two Countries Still Want" iki federasyonun niyetini iddia
  ediyor ve çoğu zaman doğrulanamaz. FIFA'nın uygunluk kuralları belirli koşullarla A milli formadan sonra bile
  değişime izin verdiği için "undecided" tanımı oynak. Kimlik hassas, hedeflerin çoğu reşit değil, maliyet 10–12 sa ve
  paralel Fas listesiyle (Bouaddi uygunluğu doğrulanmadı) çakışıyor. Sahip isterse Mart 2027 milli arasından önce
  "Eligible for [A] and [B]" çerçevesiyle, tek yetişkin ve anketsiz olarak yeniden açılır.
- **Birleştirildi:** Career Mode başlık testi + Portugal kontrast testi → başlık testi slotu (kart 5).

---

## 6. Yönetişim seçenekleri

### 6.1 Pay ve tempo

| Seçenek | Yazı slotu | Sosyal | Aynı anda canlı | Gözden geçirme | Ne zaman uygun |
|---|---|---|---|---|---|
| **A. Pilot (~%10)** | 10 slottan 1 (~5 haftada bir) | 2–3 haftada 1 post | 1 | Aylık | 19 Aralık planı ve sahibin haftası hiç esnemiyorsa |
| **B-alt. Önerilen (~%15)** | 19 Ara'ya kadar 0; Ocak'tan 6 slottan 1 (~3 haftada bir) | Haftada en fazla 1 post (1 Ara haftasından) | 1 sosyal seri + 1 yazı + 1 başlık testi | Pazartesi karar paketinde 7 günlük yön notu; her ayın ilk Pazartesi'si 28 günlük hüküm | Şimdi |
| **B-üst (~%20)** | 5 slottan 1 | Haftada 1–2 | 2 + 1 başlık testi | Aynı | Ön koşul kaydı 10 postu geçip iki deneme eşiği aşınca |
| **C. Agresif (~%25)** | 4 slottan 1 | 4 posttan 1 | 3 | İki haftada bir | Yalnız şu üçü olunca: ≥10 postluk kayıt, haftalık 40–60 Highlightly isteği Dictumus'tan ayrılmış, kapak ve sahip zamanı kapasitesi |

Paralel FEASIBILITY karar paketleri Pazartesi günleri (30 Kas, 7 Ara, 14 Ara); deneme notları oraya girer,
haftada en fazla 1 deneme kararı (mevcut 3 karar sınırının içinde).

### 6.2 Ön kayıt ve mezuniyet

- Canlıya çıkmadan önce her denemenin kartı (hipotez, metrik, eşik, öldürme kuralı, bitiş tarihi) `docs/TODO.md`'ye
  yazılır ve yalnız o karta göre değerlendirilir. (Bu belge TODO'yu değiştirmedi; sahip onaylarsa eklenir.)
- İki tur eşik üstü → çekirdek seri olur, deneme payından çıkar.
- Öldürülen denemeler rakamlarıyla kaydedilir; körlemesine tekrar denenmez.

### 6.3 Ölçüm ön koşulu (her sosyal metrik için engelleyici)

- Bugün post başına rakam kaydı yok; son sayımlar X'te ~3, IG'de 4 takipçi. **Sahip son 10 postu kaydeder:** X
  gösterim ve profil ziyareti; IG erişim, kaydetme, gönderme, 3 sn atlama oranı. Bu medyan tabanıdır; §5'teki mutlak
  tabanlar bu kayıttan sonra düzeltilir.
- **UTM (SOCIAL-STRATEGY düzeniyle uyumlu):** `utm_source=x|instagram`, `utm_medium=social`,
  `utm_campaign=xlane-<deneme>`, `utm_content=<yazının slug'ı>` (yazıya gitmeyen postta `<deneme>-<tarih>`).
- **Okuma yeri:** Sitede GA4 kurulu (`app/layout.tsx`, `@next/third-parties/google`) ve Vercel Analytics var; UTM
  kampanyaları GA4'te okunur. Tasarımdaki "Vercel UTM gösteriyor mu" sorusu gereksiz. DB'deki `view_count` ikincil.
- **GSC:** A/B yok; aynı URL'de önce/sonra, kontrol grubuna karşı. Ayda ~1.000 gösterimin altındaki sayfalar 56
  günde ve yalnız yön olarak okunur.

### 6.4 Başlık testleri

Bir 28 günlük pencerede tek sayfa, sahip onayıyla, slug değişmez, önce sayfa filtreli export. Kontrol grubuna göre
28 günlük tık kaybı %15'i aşarsa geri alınır. Yalnız başlık değişikliği `content_updated_at`'i oynatmaz. Paralel
slate'in kontrol sayfalarına (France, Germany; Japonya Ocak tazelemesine kadar) ve değişiklik listesine (Argentina, Strikers, Central
Midfielders, Ball-Playing CBs, Defensive Midfielders, Goalkeepers, Centre-Backs) penceresi boyunca dokunulmaz.

### 6.5 Şerit içinde tarafsızlık

Aynı ligin yönettiği iki deneme arka arkaya gelmez. Ardışık 4 deneme en az 3 konfederasyonu kapsar. Kıyas serileri
konuyu döndürür (Barcelona/İspanya iki kez üst üste başta olmaz). Wikipedia ilgi verisi en az 6 dil sürümünü toplar
ve her edisyonda bir ligden en fazla 2 oyuncu.

### 6.6 Paralel çalışmalarla koordinasyon

Denemeler açık takas olmadan slate'in Salı/Cuma slotunu almaz ve onun konularından uzak durur (U-17 World Cup sosyali
ve U-17 mezun makbuzu, Sudamericano, FC 27 Future Stars, Lane B satıcı kulüp parçası ve kulübü, Fas/ABD listesi).
StatsBomb ve taktik veri sanatı Tactics Lab hattında kalır. Debut-Givers ve XI in 2030 üretimden önce o sahiplerle
kontrol edilir.

### 6.7 Bütçe korkulukları

Şerit haftada toplam en fazla ~40 Highlightly isteği harcar, günlere yayılır, Dictumus'un tavana ihtiyaç duyduğu gün
hiç harcamaz. YouTube search.list yalnız tek resmî klip için (haftada ≤2 arama). Wikipedia ve Wikidata istekleri
sıralı, açıklayıcı User-Agent ile.

### 6.8 Hiçbir payda izin verilmeyenler

- 18 yaş altı herkesin gerçekçi ya da AI görseli.
- 18 yaş altı için hype etiketi ("wonderkid", "prodigy", "next X"), sıralama, ilgi listesi, yaşa göre sıralı takipçi,
  etiketleme, @mention ya da isim hashtag'i.
- "Next Messi" tarzı kıyas ve soru başlığı.
- Oyun verisini (mevki, kulüp, yaş, potansiyel) futbol olgusu gibi sunmak; oyunun oyuncu havuzunun büyüklüğü hakkında
  iddia.
- Dakika kanıtı olmadan "flop", "bust".
- Güdü, kimlik, aile, sağlık ya da özel hayat spekülasyonu; transfer dedikodusunu olgu diye yazmak.
- Bahis ya da oran içeriği (Highlightly `/odds` dahil), paket oranları, loot box.
- YouTube izlenme sıralamaları; YouTube API istatistiklerini 30 günden uzun saklamak.
- Wikipedia görüntülemesini "arama" ya da "popülerlik" diye sunmak; ölçülen havuzun dışına taşan "most" iddiası.
- Transfermarkt, FBref, FotMob, Sofascore, FUTBIN, FUTWIZ, sofifa ya da topluluk FM veritabanlarını kazımak; FotMob
  verisini alıntı olarak bile kullanmak.
- CIES, UEFA ya da FIFA tablolarını ve grafiklerini kopyalamak.
- Bzzoiro rakamlarını reyting gibi göstermek; StatsBomb verisini lisansı okunmadan yayınlamak.
- Highlightly fotoğraf ve logolarını yayınlanan görsellerde kullanmak; deneme sayfalarında indirilebilir veri seti.
- Otomatik post ya da yanıt.
- Slug değiştirmek; gerçek içerik değişikliği olmadan değiştirilme tarihini oynatmak.
- Sayfanın karşılamadığını vaat eden başlık (başlıktaki yıldız yazıda olmalı); henüz yapılmamış bir analizin sonucunu
  varsayan başlık.

---

## 7. İlk iki deneme için uygulanabilir plan

Her ikisi de önce sosyal, yazı slotu almaz, paralel slate'in sayfalarına dokunmaz. Postlar Çarşamba veya Perşembe
atılır (Salı/Cuma yazı kitleri ve 13 Ara U-17 finaliyle çakışmasın).

### 7.0 Ön koşul (sahip, ~20 dk, Pzt 30 Kas'a kadar)

Son 10 postun rakamları (§6.3) GSC export'uyla aynı gün kaydedilir. Kayıt gelmezse iki deneme yine çalışır ama
yalnız "erişim yoklaması" olarak okunur, kanca kararı verilmez.

### 7.1 Deneme 1: Heat Check edisyon 0

| Gün | İş | Kim | Süre / bütçe |
|---|---|---|---|
| Pzt 30 Kas | Havuz sabitlenir ve yazılır: yayımlanmış listelerimizdeki + FC 27 U21 havuzundaki yetişkinler (~100). Wikidata'dan QID, doğum tarihi (18+ referanslı), 8 sürümün sitelink'leri. | Ben | ~1,5 sa, 2–3 SPARQL |
| Sal 1 Ara | Pencereler: 4–17 Kas vs 18 Kas–1 Ara. ~800 sıralı istek (8 sürüm × ~100), sürümler toplanır, büyümeye göre sıralanır. Bot kontrolü (günlük > 28 günlük medyanın 20 katı ve tarihli olay yok → çıkar). | Ben | ~1 sa, ücretsiz |
| Sal 1 Ara | İlk 3 aday için tarihli sebep aranır; hukuki, sağlık söylentisi veya özel hayat sebepli olan atlanır. Biri seçilir. Highlightly'den dakika (as-of), `fc_players`'tan kart. | Ben | ~1 sa, Highlightly 2–3 |
| Çar 2 Ara | Taslak: X postu + 4 slayt IG carousel (1: sayı kancası, 2: günlük eğri ve sürümler, 3: dakika ve kart, 4: tarihli sebep ve kaynak satırı). Sahibe onaya gider. | Ben → sahip | ~1 sa; sahip ~10 dk |
| Per 3 Ara | Sahip elle atar; link UTM'li (`utm_campaign=xlane-heatcheck`). | Sahip | ~10 dk |
| Paz 6 Ara | 72 saat okuması: X gösterim/profil ziyareti, IG kaydet+gönder/100 erişim, GA4 oturumları. | Sahip rakamları verir | ~5 dk |
| Pzt 7 Ara | Karar paketine tek satırlık yön notu. Sıçrayan oyuncunun yazımız varsa iç link/tazeleme önerisi. | Ben | — |

**Örnek kopya (doldurulacak, yalnız doğrulanmış değerlerle):**
"Heat Check, 18 Nov–1 Dec. [Name] ([age], [club]) drew [n] Wikipedia views across eight language editions, up
[x]% on the fortnight before. On the pitch: [n] league minutes this season (as of [date]). On the FC 27 card: [n].
The jump followed [dated event]. Source: Wikimedia pageviews."

**Sonraki adımlar:** Edisyon 1 (Per 17 Ara) sayı önde kanca; edisyon 2 (Per 7 Oca) kontrast önde kanca. Tatil haftası
atlanır. 4 edisyonluk hüküm Ocak sonu.

### 7.2 Deneme 2: The Birthday Problem grafiği

| Gün | İş | Kim | Süre / bütçe |
|---|---|---|---|
| Pzt 7 Ara | Ön kayıt TODO'ya (sahip onaylarsa): ana ölçü = listelerimizdeki oyuncuların ilk çeyrek (Ocak–Mart) payı; karşılaştırma = %25 (düz) ve Wikidata 2005–08 havuzu (%34,9, yer tutucular çıkarılmış); kesim notu. | Ben | ~15 dk |
| Pzt 7 Ara | Yayımlanmış liste yazılarındaki oyuncu adları salt okuma ile çıkarılır, Wikidata'ya eşlenir (belirsizler elle), doğum ayları sayılır. Tek oyuncu öne çıkarılmaz. | Ben | ~2–3 sa, 3–5 SPARQL, 0 Highlightly |
| Sal 8 Ara | Grafik: iki çubuk dizisi (havuz vs listelerimiz, aylık) + n'ler. X görseli + 5 slayt IG carousel (1: havuz olgusu, 2: aylık grafik, 3: listelerimiz, 4: neden (araştırma alıntısı, nedensellik yok), 5: yöntem ve sınırlar). Sahibe onaya. | Ben → sahip | ~1,5 sa; sahip ~10 dk |
| Per 10 Ara | Sahip elle atar (`utm_campaign=xlane-birthday`). | Sahip | ~10 dk |
| Paz 13 Ara | 72 saat okuması (U-17 finali aynı gün; postlar çakışmaz). | Sahip | ~5 dk |
| Pzt 14 Ara | Karar paketine not: kaydet+gönder eşiği geçtiyse Ocak'ta yazı slotu adayı. | Ben | — |

**Örnek kopya:** "Of 11,676 footballers born 2005–08 with a Wikidata birth date, 35% were born January to March and
17% October to December. On the lists we have published, the January–March share is [x]% (n=[n]). The usual
explanation is the relative age effect: in age-group football, the oldest in a year group tend to be picked first.
It describes selection, not talent."

**Sonuç hangi yöne çıkarsa çıksın dürüst kalır:** listelerimizdeki pay havuzdakine yakınsa "our lists mirror the
pool"; belirgin düşükse "the pool shows it; our picks show it less". Örneklem sonradan değiştirilmez.

---

## 8. Sahibin kararları (5)

1. **Şerit ve pay:** Önerilen B-alt (~%15) mı? Sosyalde haftada en fazla 1 deneme postu 1 Aralık haftasından;
   yazı slotunda Ocak'tan 6'da 1; aynı anda 1 sosyal + 1 yazı + 1 başlık testi. (Alternatif: A, ~%10.)
2. **Ölçüm ön koşulu:** Son 10 postun rakamlarını 30 Kasım'a kadar kaydetmek ve her denemenin kartını TODO'ya ön
   kayıt olarak eklemek (§6.2–6.3). Kayıt yoksa sosyal denemeler yalnız erişim yoklaması sayılır.
3. **İlk iki deneme:** Heat Check edisyon 0 (yalnız yetişkin, tarihli sebep, Per 3 Ara) ve Birthday Problem grafiği
   (Per 10 Ara) için onay.
4. **Kapsam kuralları:** (a) U21 çekirdeği dışındaki deneme parçaları (FIFA 22 kohortu, Golden Ball mezunları,
   efsane kıyası) serbest mi? (b) Kadın futbolu kapsam yoklaması (kart 12) yapılsın mı?
5. **Başlık testi slotu:** 19 Aralık'tan sonra ilk sayfa "The Best FC 27 Wonderkids" mı (Doué kontrolünden sonra),
   Portugal mı, yoksa slate'in penceresi kapanana ve kontrol grubu okunana kadar hiçbiri mi?

---

## Kaynaklar (bu çalışmada okunanlar)

- Wikimedia Analytics API erişim politikası: https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/documentation/access-policy.html
- Highlightly şartları (son güncelleme 3 Kas 2026): https://highlightly.net/terms/
- YouTube API Developer Policies: https://developers.google.com/youtube/terms/developer-policies
- FotMob şartları (22 Eki 2026): https://www.fotmob.com/tos.txt
- football-data.org v4 politikaları: https://docs.football-data.org/general/v4/policies.html (atıf satırı 2018
  genel şartlarında, §7.1)
- Yamal/Messi aynı yaş sonuç sayfası örnekleri: https://www.planetfootball.com/stats-tables/lamine-yamal-lionel-messi-cristiano-ronaldo-career-stats-age-19 ·
  https://aljazeera.com/sports/2026/10/15/is-lamine-yamals-barcelona-record-better-than-messis-as-a-teenager ·
  https://www.footballtransfers.com/en/transfer-news/es-la-liga/2026/11/lamine-yamal-is-the-barcelona-star-really-better-than-messi-and-ronaldo-were-at-19
- Women's Kopa 2026: https://m.allfootballapp.com/news/Headline/OFFICIAL-Vicky-L%C3%B3pez-wins-2026-Womens-Kopa-Trophy-claiming-the-award-for-second-straight-year/5733360 ·
  2025: https://www.fcbarcelona.com/en/football/womens-football/news/4367531/vicky-lopez-makes-history-by-winning-first-womens-kopa-trophy
- Scratch çıktıları: `/private/tmp/claude-501/-Users-ozgunozsoy-futbol-pano/d81f0a43-1eb5-4035-aaa3-f7b9a7f47c5d/scratchpad/critic/pv_Rio_Ngumoha.json`,
  `/private/tmp/claude-501/-Users-ozgunozsoy-futbol-pano/d81f0a43-1eb5-4035-aaa3-f7b9a7f47c5d/scratchpad/critic/pv_Yassir_Zabiri.json`,
  `/private/tmp/claude-501/-Users-ozgunozsoy-futbol-pano/d81f0a43-1eb5-4035-aaa3-f7b9a7f47c5d/scratchpad/critic/rae.json`
- Önceki çalışmanın kanıt dosyaları: GSC CSV'leri `.../scratchpad/gsc-hooks/`, YouTube örneklemi `.../scratchpad/yt/`
  (aynı scratchpad kökü altında).
- Repo içi: `docs/FEASIBILITY-2026-11-23.md` (§3, §5), `docs/CONTENT-STRATEGY-V2.md` (§9 takipçi sayıları),
  `docs/SOCIAL-STRATEGY.md` (UTM düzeni), `lib/arena-brackets.ts`, `app/layout.tsx`.
