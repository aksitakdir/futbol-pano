# İçerik planı: gündem, olay ve SEO hatları (25 Kasım 2026)

Sahibin isteği (25 Kas): Attacking Midfielders listesinin kapağı hazırlanıp yayına alınırken, gündem, SEO ve trend
yaklaşımıyla yeni içerikler planlamak.
Bu belge dört salt-okuma taramanın sentezidir: haber, takvim, talep (GSC) ve envanter, hepsi 25 Kas tarihli.
Veritabanına yazılmadı, canlı sayfa değişmedi, hiçbir şey yayınlanmadı.
Belge `docs/FEASIBILITY-2026-11-23.md`'nin üzerine kurulur. Oradaki fikirler burada yalnız taramalar durumlarını değiştirdiyse tekrar edilir.

- **Veri penceresi:** GSC export'ları 15 Kas'ta bitiyor (3 ay: 16 Ağu–15 Kas; 28 gün: 19 Eki–15 Kas; 7 gün: 9–15 Kas).
  15 Kas'tan sonraki yayınlar ölçülemiyor: Golden Boy makbuzu, Türkiye, Brunner, Varela, La Liga.
- Görünür sorgular tıkların ~%26'sını açıklıyor; her sorgu rakamı bir alt sınırdır.
- Sayfası olmayan konuların (Fas, U-17, Hollanda) talebi GSC'de görünmez. Bu konular yalnız arama sonucu kontrolüne
  ve autocomplete'e (25 Kas, en/US) dayanıyor.
- **[doğrulanmadı]**: kaynağı tek ya da zayıf; karardan önce kontrol edilir.
- Başlıklar, sorgular ve metin taslakları sitenin dilinde (İngilizce).
- **Eleştiri turu (26 Kas):** yük taşıyan rakamlar GSC export'una, tarihler ve iddialar kaynakların 25–26 Kas
  durumuna karşı yeniden kontrol edildi; düzeltmeler yerinde yapıldı. İki ölçüm kuralı eklendi:
  - **Olay emsali sayfa düzeyinden okunur.** Sorgu düzeyi tıkların yalnız ~%26'sını gösteriyor; Kopa için 4 tık
    görünüyor, sayfalar 32 tık aldı.
  - **Makine sorguları kümeden çıkarılır.** `site:` operatörü taşıyan ya da 15 kelimeden uzun sorgular bir araştırma
    aracının izidir, insan talebi değildir ("top prospects and rising stars in english premier league football (site:… )").

---

## 1. Özet

1. **Gündem merceği yeni slot istemiyor; plandaki iki boş slotu dolduruyor.** Sal 8 Ara'daki Card vs Pitch #3 slotuna
   **Gilberto Mora** (Tijuana, Liga MX, 18; FC 27 74) geliyor. Cum 11 Ara'daki ülke listesi **Fas** oluyor (ABD değil).
   İkisi de planda "seçilecek" olarak duruyordu; bu haftanın haberleri seçimi netleştirdi.
2. **En ucuz haber motoru kendi radar arşivimiz.** Dört radar yazısı bir haftada haberin gerisinde kaldı:
   - Varela: dokuz maçta dokuz golden 11 maçta 11 gole çıktı (23 Kas, Fiorentina'ya iki gol).
   - Ngumoha: Owen'ın 28 yıllık rekorunu kırdı.
   - Zabiri: 13 maçta 11 LaLiga golü attı.
   - Sullivan: MLS Young Player of the Year oldu, ama başlıkta hâlâ "Sixteen" yazıyor.

   Bunlar yeni kapak istemeyen `--significant` güncellemeler ve 24 Kas'ta canlıya çıkan dateModified sinyalini kullanır.
   Öneri: haftada bir, kapaksız "gündem güncellemesi" (karar 3).
3. **Olay sayfaları iki hafta kadar yaşıyor; yeni etkinlik sayfası açılmıyor.** Kopa'nın iki sayfası (#167, #173) 28 günde
   32 tık / 3.411 gösterim aldı (TO %0,9; sorgu düzeyinde görünen yalnız 988 gösterim / 4 tık). Haftalık gösterim
   25–31 Eki'de 2.183'tü, 9–15 Kas'ta 129'a indi. Bu yüzden CAF Young Player (2 Ara), U-17 finali (13 Ara) ve
   Golden Boy galası (14 Ara) sayfa olarak değil şu yollarla işlenir: sosyal post, mevcut URL'nin güncellenmesi ve
   bir listenin girişi.
4. **Talep merceğinin getirdiği tek ölçülmüş yeni iş:** Premier League listesinin tazelenmesi ve Mart sayfasının 301'i.
   Sayfanın pozisyonu 28 günde 12,4, son 7 günde 16,7. Rakip sonuçlar Ağustos'tan kalma "to watch" yazıları.
   Kümedeki büyümenin bir kısmı makine sorgusu; gerçek büyüme tek sorguda: "premier league young players" 41 → 73.
   Cum 4 Ara'nın yeni geri dönüş planı ya da Sal 22 Ara (karar 5).
5. **Ocak için iki talep destekli iş:**
   - **Sol ayaklı stoperler:** 28 günde 155 gösterim, kendi sayfası yok, rakipler 2022–23'ten. Ball-Playing CBs
     yeniden sayımının içine bir bölüm olarak girer.
   - **Bundesliga listesi:** Mart sayfasının yerine. 52 U21 70+ kartın 28'i sitede hiç geçmiyor.
6. **Tarafsızlık iyileşiyor ama yetmiyor; bir öneri düşüyor.** Takvim taraması Card vs Pitch #3 için Brasileirão'yu öneriyor.
   Brezilya kulüpleri FC 27'de yok, yani "card vs pitch" kurulamaz. Liga MX lisanslı ve Mora'nın kartı var.
   Pencerede başrol sırası Serie A (Varela) → Liga MX (Mora) → CAF (Fas) oluyor. Ama "lig tarafsızlığı" kuralı ligi sayar:
   radar başrolleri UEFA ligleri (Serie A, PL, LaLiga) ve CONCACAF ligleri (Liga MX, MLS), yani iki konfederasyon.
   Fas'ın oyuncuları çoğunlukla Avrupa'da oynuyor. C hattının Ocak kuyruğu da dört büyük Avrupa ligi art arda (§4 Coğrafya).
7. **Taramalar kuralları sık tetikliyor:**
   - **18 yaş altı:** Mohya 17, Sullivan 17, Ouazane 17, Dowman 16 ve U-17 oyuncularının neredeyse hepsi.
   - **Oyun verisinin kulüp ve yaş alanları:** `fc_players` Bouaddi'yi Lille'de, Mbaye'yi PSG'de, Mora'yı 17 yaşında gösteriyor.
   - **Söylentiler:** aynı oyuncuya farklı bonservis rakamı veren transfer haberleri.
   - **18 yaş altı çerçeve:** canlı başlık "The Sixteen-Year-Old Manchester City Already Bought" hem yanlış (Sullivan 17)
     hem de 17 yaşındakini satın alınmış mal gibi sunuyor; U-17 fikrinin çalışma başlığı da öyleydi. İkisi değiştirildi (fikir 7 ve 12).

   Bu kurallar her kartta ayrıca yazıldı.
8. **Kapasite değişmiyor.** Pencerede yeni kapak sayısı 5 kalır: Attacking Midfielders, Hollanda, Mora, Fas, Lane B.
   Eklenenler mevcut kapağı kullanan güncellemeler (her biri ~10 dk sahip onayı) ve sosyal postlar.
   Attacking Midfielders listesinde (#160) yalnız kapak eksik. Perşembe akşamki diff'e iki satır eklenir (Karl, Mohya).
9. **Eleştiri turunun değiştirdiği üç olgu (26 Kas):**
   - **Asian Cup 2027 ertelendi.** AFC 3 Kas'ta 7 Oca–5 Şub 2027 tarihlerini erteledi; yeni tarih 23 Ara 2027–21 Oca 2028
     (FIFA onayı bekleniyor). Fikir 11'in olay kancası düştü; Japonya tazelemesi yalnız C işi olarak kalır.
   - **Mora'nın rekoru dar.** CONCACAF'a göre Meksika adına **Nations League'de** gol atan en genç oyuncu; Kolombiya'ya
     karşı özel maçta daha önce gol atmıştı. "Mexico's Youngest Scorer" başlığı düştü (fikir 1).
   - **Varela Portekiz'e çağrıldı.** Kasım'da ilk A milli daveti geldi, 17 Kas'ta Galler maçının listesine alınmadı.
     Haber taraması bunu "kadroya alınmadı" diye okumuştu; canlı yazıdaki "first senior call-up" cümlesi doğru (fikir 2).

---

## 2. Üç hat

**Ortak kurallar** (FEASIBILITY §3 ve §5 geçerli):
- Slot başına bir yazı.
- Her canlı değişiklik sahibin onayıyla yapılır; `--update` açık slugla çağrılır.
- Her yeni yazı yayın günü Request Indexing'e girer.
- Değişiklikten sonra production'a karşı `node scripts/seo-check.mjs` çalışır.
- Bir liste sayfasına 28 günde en fazla bir değişiklik yapılır.
- Oyundan yalnız reyting alınır; kulüp, lig ve yaş gerçek kaynaktan gelir.

**Hatlar arası öncelik:**
- B hattının tarihi sabittir; yerini başka işe bırakmaz.
- A hattı bir slotu yalnız tarihi olmayan bir C işinden alabilir. O C işi bir sonraki slota kayar.
- C hattı boş kalan slotu doldurur.

### 2.1 (A) Gündem hattı: haber tepkili radar

**Amaç:** "A new talent every week" sözünü tutmak. Sosyalde en iyi çalışan biçim (Varela) Card vs Pitch.
Bu hat FEASIBILITY'de kapalı tutulan Çarşamba **liste** tazeleme hattından farklıdır: yalnız radar yazılarını kapsar
ve kapak istemez. Liste tazeleme hattı kapalı kalır.

**Haftalık süreç:**

| Gün | İş | Çıktı |
|---|---|---|
| Pzt akşamı | Tarama 1: hafta sonu maçları. Highlightly Pazartesi bir gün geriden geliyor, hafta sonu rakamları elle girilir. | TODO'ya 3–6 satırlık aday notu |
| Sal | Sahip adayı seçer ya da "bu hafta yok" der (~5 dk) | karar |
| Per sabahı | Tarama 2: hafta içi Avrupa maçları ve milli maçlar | aday notu güncellenir |
| 48–72 saat içinde | Mevcut radarın güncellemesi Çar/Per; yeni radar bir sonraki Salı/Cuma slotunda | yazı + 8–15 sn reel + A/B/C yanıt satırları |

**Her hafta aynı biçimde çalışsın diye (eleştiri turu eki):**
- **Taramayı kim yapar:** ajan (salt-okuma: web, Highlightly, `fc_players`, `contents`). Sahibin işi yalnız Salı seçimi ve
  canlı değişiklik onayı.
- **Konfederasyon kovaları:** her tarama altı kovaya en az bir arama yapar: UEFA ligleri, CONMEBOL ligleri, CONCACAF
  ligleri, CAF ligleri, AFC ligleri ve U-17/U-20 turnuvaları. Boş kalan kova notta "boş" diye yazılır. Kaynak listesi
  İngiltere ağırlıklı; kova kuralı olmadan tarama PL'ye kayar.
- **Aday notu biçimi** (TODO'da tek satır): `Ad · kulüp (lig) · doğum tarihi + kaynağı · lig dakikası · FC 27 · kaynak 1 (tarih) · kaynak 2 (tarih) · geçemediği kapı · puan · öneri`.
- **Slot yoksa:** pencere 18 Ara'ya kadar dolu. Bu sürede kapıları geçen yeni radar adayı ya izleme listesine girer
  ya da yaklaşan bir listeye satır olur. Slot ancak tarihi olmayan bir C işinden alınır (§2 öncelik kuralı).
- **Konfederasyon ligden sayılır** (CONTENT-STRATEGY-V2 §3 "lig tarafsızlığı"): Zabiri LaLiga'da oynadığı için UEFA sayılır.

**Kaynaklar:**
- Sayılan kaynaklar:
  - genel birinci kademe: BBC, Sky, ESPN, The Athletic/NYT, Guardian, Opta Analyst, kulüp ve lig resmî siteleri;
  - bölgesel birinci kademe: TUDN, ge, Olé, Kicker, L'Équipe, AS/Marca, Gazzetta.
  - CAF ve AFC için bölgesel medya listesi boş. Şimdilik konfederasyon ve lig resmî siteleri (CAFOnline, the-AFC.com,
    J.League, Botola, Saudi Pro League) sayılır **[doğrulanmadı: bölgesel birinci kademe listesi]**.
- Toplayıcılar (TEAMtalk, Football.com, roundtable.io, 懂球帝 / Dongqiudi, taraftar siteleri) tek başına kaynak sayılmaz.
- Rakamlar Highlightly'den, kart `fc_players`'tan alınır.

**Sinyaller:**
1. Rekor ya da bir ilk ("youngest scorer…").
2. A milli takım çağrısı, ilk maç ya da ilk gol.
3. Gol ve asist serisi.
4. Ödül.
5. En az iki birinci kademe kaynakta transfer ilgisi.
6. Rol değişimi (Karl'ın 9 numaraya geçmesi gibi).

**Kesin kapılar (hepsi geçilmeli):**
1. Yayın günü 21 yaş ya da altında, doğum tarihi gerçek kaynaktan alınmış ve 30 gün içinde 22'ye girmiyor.
2. Bu sezon en az 600 lig dakikası. Kartsız varyantta en az 3 kez ilk 11.
3. Kart ile saha arasında fark var. Üç biçimi var:
   - kart ≤75 iken çıktısı liginin U21'leri arasında ilk 10'da;
   - kart yok;
   - ters fark: kart ≥75, dakika yok.
4. Son 7 gün içinde, birbirinden bağımsız ve tarihli iki birinci kademe kaynak var.
5. Dinlendirme kuralları tutuyor:
   - oyuncu son 14 günde başrol olmadı (Receipt hariç);
   - bir önceki radarla aynı ligden değil;
   - 4 haftada en az 3 konfederasyondan başrol var (konfederasyon oyuncunun oynadığı ligden sayılır).
6. Oyuncu sitede en fazla 4 oyuncu bloğunda geçiyor. Fazlaysa yeni yazı açılmaz: mevcut yazı güncellenir ya da oyuncu bir listeye satır olarak girer.

**Puan** (kapıları geçenler için; her ölçüt 0–2): çıktı · kart farkı · kaynak kalitesi · zaman penceresi
(3 hafta içinde transfer, ödül ya da turnuva) · tarafsızlık katkısı.
**≥7/10 yazılır; 5–6 izleme listesine girer; ≤4 düşer.**

**Hayır denen durumlar:**
- Tek maçlık hikâye: ikinci veri noktası beklenir.
- Tek kancası söylenti olan hikâye.
- Oyuncuyu hedef alan çerçeve. Kural §8: "the card is ahead of the club" denir, oyuncu hedef alınmaz.

**Bu haftanın taraması, bu eşiklerle:**

| Oyuncu (kulüp, yaş, FC 27) | Kapılar | Puan | Karar |
|---|---|---|---|
| Gilberto Mora (Tijuana, 18, 74) | geçer | 9 | **Yaz: Card vs Pitch #3, Sal 8 Ara** (fikir 1) |
| Gustavo Varela (Monza, 21, 68) | mevcut yazı (#176) | – | **Güncelle, Per 26 Kas** (fikir 2) |
| Rio Ngumoha (Liverpool, 18, 75) | mevcut yazı (#149) | – | **Güncelle, Çar 2 Ara** (fikir 6) |
| Yassir Zabiri (Racing Santander, 21, 66) | mevcut yazı (#171) | – | Güncelle, Çar 9 Ara, Fas haftası |
| Cavan Sullivan (Philadelphia, 17, 67) | mevcut yazı (#157) | – | Güncelle, en geç Per 17 Ara (fikir 7) |
| Luca Williams-Barnett (Tottenham, 18, kart yok) | kapı 2 kalıyor (1 kez ilk 11) | 7 | İzle; Per 10 Ara'da kontrol (fikir 8) |
| Lennart Karl (Bayern, 18, 77) | kapı 6 kalıyor (5–6 blok) | – | Attacking Midfielders diff'ine bir satır |
| Wael Mohya (Gladbach, 17, 71) | Attacking Midfielders'ta zaten var | – | Aynı diff'e bir satır; görsel yok |
| Eli Junior Kroupi (Bournemouth, 20, 80) | kapı 3 kalıyor (kart çıktıyla uyumlu) | – | Strikers ekine bir satır |
| Ethan Nwaneri (Dortmund, 19, 75) | ters fark adayı | 5 | İzle |
| Endrick (Real Madrid, 20, 79) | sakat (23 Kas), tek kanca söylenti | 3 | Yok |
| JJ Gabriel (16, kart yok) | A takımda maçı yok, 18 yaş altı | – | Yok |

**Bütçe:** yeni radar ~5–8, güncelleme ~3 Highlightly isteği. Haftada toplam ~15–20 istek (günlük tavan 240).

### 2.2 (B) Olay hattı: tarihi belli olaylar

**Amaç:** Tarihi belli olayları listelere ve makbuzlara bağlamak; ayrı etkinlik sayfaları açmamak.

**Süreç:**
- **Ayın ilk Pazartesisi:** önümüzdeki 6 haftanın olay takvimi resmî kaynaklardan çıkarılır (FIFA, UEFA, CAF, AFC,
  CONMEBOL, lig siteleri, EA'in resmî sayfaları). Hayran siteleri tarih kaynağı sayılmaz.
- **Her Pazartesi:** o haftanın olayları için autocomplete çekilir. Olay öncesi ve sonrası sorgu biçimleri ayrı not edilir.
- **Olaydan en az 5 gün önce karar verilir:** sayfa mı, mevcut URL güncellemesi mi, sosyal mi, atla mı.
- **Olaydan 7 gün önce tarih yeniden teyit edilir**, yalnız o haftadan tarihli resmî kaynakla. Bunun dersi Asian Cup:
  AFC turnuvayı 3 Kas'ta erteledi, 25 Kas taraması 26–27 Eki tarihli kaynaklarla yazdı. CAF da töreni 7 Ara'dan
  2 Ara'ya aldı (10 Kas); bazı siteler hâlâ 7 Ara diyor.

**Karar kuralı:**
1. **Mevcut URL güncellenir:** ödülün sitede sayfası varsa her zaman bu yol seçilir (Golden Boy makbuzu gibi).
   2027'den itibaren her ödüle tek bir kalıcı URL.
2. **Yeni sayfa açılır, yalnız dört koşul birlikte tutarsa:**
   - (a) olaydan sonra da yaşayan bir açı var (tam tablo, "kazananlar ve kartları" gibi);
   - (b) bir konfederasyon boşluğunu dolduruyor ya da kalıcı bir listeye bağlanıyor;
   - (c) adı geçen oyuncuların en az yarısının FC 27 kartı ya da doğrulanabilir A takım dakikası var;
   - (d) oyuncuların çoğu sitede en fazla 4 blokta geçiyor.
3. **Diğer her şey sosyal** (carousel ya da X thread) olur ve ilgili listeye tarihli bir satır olarak girer.

**Zamanlama:**
- Önizleme olaydan en az 24 saat önce, makbuz olaydan en geç 24 saat sonra çıkar.
- Olay sırasındaki aramalar lojistik ("schedule", "where to watch"); onlar kovalanmaz.
- Beklenti: ~2 hafta ömür, %1'in altında TO. Kopa emsali sayfa düzeyinde: iki sayfa 28 günde 32 tık / 3.411 gösterim
  (TO %0,9); haftalık gösterim 2.183'ten (25–31 Eki) 129'a (9–15 Kas) indi. B sayfası her zaman kalıcı bir listeye link verir.

**Pencere için olay tablosu:**

| Tarih | Olay | Karar | Bizim işimiz |
|---|---|---|---|
| Cmt 28 Kas | Libertadores finali (Palmeiras–Estudiantes, Centenario, Montevideo, 17:00 Brasília) | sosyal, koşullu | Vitor Roque'nun kartı yok. Finali o belirlerse tek post. Pencerede CONMEBOL ligi başrolü yok; bu post koşulsuz yapılırsa 3 konfederasyon kuralını tamamlar (§4 Coğrafya). |
| Paz 29 Kas | Feyenoord–Ajax (De Klassieker), De Kuip, 14:30 | liste kancası | Hollanda listesi (Sal 1 Ara) Klassieker ile açılır. Snapshot Pzt 30 Kas akşamı, maç rakamları elle. |
| 30 Kas–13 Ara | U-17 Dünya Kupası eleme turları | sosyal (Deep Cut) | Fas U-17 Cum 11 Ara listesine bir satır. Sayfa koşullu (fikir 12). |
| Çar 2 Ara | CAF Awards, Lagos, 19:00 yerel (CAFOnline, 10 Kas; 7 Ara'dan öne alındı). Young Player finalistleri: Diomandé, Bouaddi, Mbaye (CAF, 25 Kas) | sosyal + listeye giriş | Sal 1 Ara Your Call, Per 3 Ara makbuz. Sonuç Fas listesinin girişine (fikir 5). |
| Çar 2 Ara | Brasileirão son haftası | atla | Kart yok |
| Paz 6 Ara | EURO 2028 eleme kurası, Belfast | atla | Sorgular UEFA'nın ve büyük medyanın |
| Sal 8 / Çar 9 Ara | Şampiyonlar Ligi 6. hafta | liste kancası | Strikers eki (Cum 4 Ara) bu haftadan önce çıkar |
| 9 / 12 / 16 Ara | Intercontinental Cup, Katar (FIFA, 22 Eki): 9 Ara Toluca–Libertadores galibi, 12 Ara Challenger Cup (Mamelodi Sundowns), 16 Ara final PSG | listeye satır | Central Midfielders tazelemesinde (Sal 15 Ara) PSG'nin genç orta sahaları. 9 Ara Toluca maçı, Mora yazısının (8 Ara) sosyalinde Liga MX için ikinci kanca. |
| Pzt 14 Ara | Golden Boy galası, Torino (Goal, SI, elGOLdigital; kazanan 9 Kas'ta açıklandı) | mevcut URL | Golden Boy makbuzu (#175) yerinde güncellenir. Kazanan ve puanlar zaten yazıda; gala yeni olgu getirmezse `--minor`, getirirse `--significant`. |
| Cum 18 Ara | MLS Cup | güncelleme kancası | Sullivan radarı en geç bu hafta |
| 1 Oca | Kış transfer penceresi (Premier League: 1 Oca–1 Şub) | liste kancası | Lane B, Cum 18 Ara |
| Pzt 28 Ara | Globe Soccer Awards, Dubai | opsiyonel | Ödüller tablosu, Sal 29 Ara (fikir 13) |
| ~~7 Oca–5 Şub~~ | Asian Cup 2027, Suudi Arabistan: **ertelendi** (AFC, 3 Kas). Yeni tarih 23 Ara 2027–21 Oca 2028, FIFA onayı bekleniyor | atla | Pencerede AFC olayı yok. Japonya tazelemesi kancasız bir C işi olur (fikir 11). |
| 22 Oca–7 Şub | Sudamericano Sub-20, Kolombiya (Medellín, Envigado; CONMEBOL, 3 Kas) | mevcut URL | Arjantin kurulumu Sal 12 Oca (değişmez) |
| 3 Şub | FC 27 Future Stars yükseltmeleri **[doğrulanmadı: EA tarihi]** | FEASIBILITY Kart 10 | Yazı en geç Sal 26 Oca |

### 2.3 (C) SEO hattı: ölçülmüş talep

**Amaç:** Ölçülmüş talebi kalıcı sayfalara çevirmek ve en çok getiren sayfaları "right now" vaadinde tutmak.

**İki haftalık süreç** (export'larla aynı ritim: ~30 Kas–1 Ara, ~14–15 Ara):
1. Sahip GSC'den Web ve Discover export'unu alır. Sorgu kümeleri önceki 28 günle karşılaştırılır.
   Önce makine sorguları ayıklanır (`site:` içeren ya da 15 kelimeden uzun). Olay sayfaları sorgu düzeyinden değil
   sayfa düzeyinden okunur.
2. Her liste sayfası için şunlara bakılır: pozisyon, TO, verinin tarihi, FC sürümü, yaşı aşan oyuncu sayısı ve
   son değişiklik tarihi (28 gün kuralı için).
3. Yükselen kümeler için arama sonuçları kontrol edilir (ilk 5 sonuç ne kadar taze?) ve autocomplete çekilir.
4. Döngünün çıktısı en fazla iki C işi ve bir bakım işidir.

**Eşikler:**
- **Tazeleme:** pozisyon ≤15 ve 28 günde ≥300 gösterim, artı şu dördünden biri:
  - veri 6 haftadan eski;
  - veri FC 26;
  - en az bir oyuncu yaşı aşmış;
  - 28 günde en az 2 pozisyon kaybı.
- **Yeni sayfa:**
  - Talep koşulu, ikisinden biri: (a) kendi sayfamızın olmadığı bir kümede 28 günde ≥100 gösterim;
    (b) ilk 5 sonucun bu sezondan eski olması ve autocomplete'te talep görünmesi.
  - Veri koşulu: dakikası doğrulanabilen en az 8 oyuncu.
  - Aynı alanda zaten iki ya da daha fazla sayfa varsa yeni sayfa açılmaz; bölüm eklenir.
- **Snippet düzeltmesi:** TO, aynı pozisyondaki benzer listelerin yarısının altında. Örneğin pozisyon 5–8'de benzer listeler
  %3,5–4,9 alırken %2'nin altı.
- **Birleştirme (301):** sayfa 3 ayda 50'den az gösterim almış ve aynı niyete hizmet eden daha güçlü bir sayfa var.
  - **Eleştiri turu notu:** bu slattaki iki 301 adayı bu eşiği geçmiyor: #43 3 ayda 88 gösterim (pozisyon 28,2),
    #42 148 gösterim (pozisyon 27,9). İkisi de son 28 günde düşük (10 ve 31 gösterim). Kural şöyle genişletilir:
    "**ya da** son 28 günde <50 gösterim, 3 aylık pozisyon >20 ve aynı niyette pozisyonu 15'in altında bir sayfa var".
    Bu bir kural değişikliği; sahip onayı ister (karar 5 ile birlikte).
  - 301'den önce `next.config.ts`'te o sayfaya giden eski yönlendirme varsa son hedefe çevrilir; zincir kurulmaz.
- **Kontrol grubu:** France ve Germany. Japonya Ocak'ta tazelenirse gruptan çıkar.

**Bu döngünün çıktısı:**

| İş | Durum | Karar |
|---|---|---|
| Strikers eki (#145) | Sitenin 1 numarası (28 günde 198 tık / 5.631 gösterim); verisi FC 26 | Cum 4 Ara, koşullu (değişmez). Kroupi'ye bir satır; Şampiyonlar Ligi 6. hafta kancası. |
| Central Midfielders tazelemesi (#154) | Meta hâlâ "in EA FC 26" diyor | Sal 15 Ara. Meta **şimdi değil**, tazelemeyle birlikte düzeltilir: 28 gün kuralı ikisini aynı pencereye sokar. |
| Premier League listesi (#134) | Pozisyon 12,4 (28 gün) → 16,7 (7 gün); 3 Tem'den beri değişmedi | **Yeni.** Cum 4 Ara geri dönüş planı ya da Sal 22 Ara (fikir 4) |
| Arjantin (#44) | Snippet 25 Kas'ta değişti | Sal 12 Oca'da kalır. Aralık'a çekilirse snippet'in 28 günlük ölçüm penceresi (~23 Ara) bozulur. |
| Defenders (#169) | 15 Kas'ta tazelendi; "2026" sorgusu 14'ten 83'e çıktı | 13 Ara'dan önce dokunulmaz; Ocak |
| Sol ayaklı stoperler | 155 gösterim (önceki 28 gün 76), kendi sayfası yok | Ocak'ta Ball-Playing CBs sayımının içinde (fikir 9) |
| Bundesliga listesi | Mart sayfası (#42) pozisyon 27,9 | Ocak; La Liga listesinin (#177) okumasına bağlı (fikir 10) |
| Serie A ve Ligue 1 listeleri | Rakipler sezon öncesinden | Bundesliga'dan sonra, La Liga listesi tutarsa |

**Bakım işleri** (FEASIBILITY'de olmayanlar):
- **Porto radarının (#15) slug'ı Türkçe "sezon" içeriyor:** `porto-2025-26-sezon-radar`. Bu, İngilizce kuralına aykırı.
  Çözüm: yeni slug `porto-2025-26-season-radar` ve 301 (`next.config.ts`; production build'e karşı seo-check).
- **Kopa sayfalarına Golden Boy linki:** Kopa adayları (#167) ve Kopa makbuzu (#173), Golden Boy makbuzuna (#175)
  üstte link verir (`--minor`). Kopa sayfaları 25–31 Eki'de 2.183 gösterim aldı, 9–15 Kas'ta 129'a indi
  (sorgu düzeyinde 586 → 53).
- **"scout arena" sorgusu:** 28 günde 114 gösterim, 0 tık, pozisyon 5,2. Arayanlar büyük ihtimalle başka bir
  "Scout Arena" arıyor. Önce arama sonucuna bakılır; /arena başlığı ondan sonra ele alınır.
- **Dizinde olmayan beş sayfa:** Full-Backs (#146), Brazil (#135), Nico Paz (#148), Ngumoha (#149) ve Young Wingers the
  Market Just Paid For (#150). #135, #146 ve #149 için indexing isteği 25 Kas'a planlanmıştı (FEASIBILITY §3).
  Durum 30 Kas export'unda kontrol edilir. Ngumoha güncellemesi (fikir 6) ikinci bir tarama isteği tetikler.
- **France ve England:** France listesinin snippet'i zayıf (TO %2,0, pozisyon 6,2). England listesi pozisyon 13,4'te.
  İkisi Ocak'taki C döngüsüne kalır.

---

## 3. Sıralı fikir listesi

Ölçüt: değer × fizibilite × zamanlama. Talep rakamları alt sınırdır.

| Sıra | Fikir | Hat | Tür | Slot | Yeni kapak |
|---|---|---|---|---|---|
| 1 | Gilberto Mora: Card vs Pitch #3 | A | yeni radar | **Sal 8 Ara** | evet (planlı) |
| 2 | Varela radarı: 11 maçta 11 gol | A | güncelleme | **Per 26 Kas** | hayır |
| 3 | Fas listesi (CAF ve U-17 kancalarıyla) | C+B | yeni liste | **Cum 11 Ara** | evet (planlı) |
| 4 | Premier League listesi tazelemesi + Mart sayfasının 301'i | C | aynı URL | Cum 4 Ara (geri dönüş) / Sal 22 Ara | hayır |
| 5 | CAF Young Player 2026: önce sosyal | B | sosyal (sayfa opsiyonel) | Sal 1 Ara ve Per 3 Ara | hayır |
| 6 | Ngumoha radarı: Owen rekoru + yeniden indexing | A | güncelleme | Çar 2 Ara | hayır |
| 7 | Sullivan radarı: Young Player of the Year | A/B | güncelleme | Union elenince, en geç Per 17 Ara | hayır |
| 8 | Williams-Barnett: kartsız genç (koşullu) | A | listeye satır ya da radar | kontrol Per 10 Ara | koşullu |
| 9 | Sol ayaklı stoperler | C | bölüm | Ocak | hayır |
| 10 | Bundesliga listesi (Mart sayfasının yerine) | C | yeni liste | Ocak | evet |
| 11 | Japonya listesi tazelemesi (Asian Cup ertelendi, kanca yok) | C | aynı URL | Ocak, esnek (Sal 5 Oca önerisi) | hayır |
| 12 | U-17 Dünya Kupası: önce sosyal | B | sosyal (sayfa koşullu) | 30 Kas–13 Ara | – |
| 13 | 2026 genç oyuncu ödülleri tablosu | B | yeni (opsiyonel) | Sal 29 Ara | evet |

### Fikir 1: Gilberto Mora: Mexico's Number 10 at 18, and a 74 in FC 27

- **Hat:** A (Card vs Pitch #3). Plandaki "Avrupa dışı lig" slotunu doldurur.
- **Başlık değişti (eleştiri turu):** önceki çalışma başlığı "Mexico's Youngest Scorer" idi. Kaynaklar bunu taşımıyor:
  CONCACAF'ın maç raporuna göre rekor yalnız **Nations League'de** Meksika adına gol atan en genç oyuncu olmak
  (önceki: José Macías, 20 yaş 20 gün, 2019). TUDN'ye göre bu onun ilk **resmî** golü; daha önce Kolombiya'ya karşı
  özel maçta gol atmıştı. Yeni başlık Claro Sports'un "se adueña del 10" çerçevesine dayanıyor; 10 numaranın
  rövanşta da onda kaldığı **[doğrulanmadı]**, tutmazsa başlık "…Card vs Pitch at 18" olur. Rekor, metinde dar haliyle yazılır.
- **Neden şimdi:**
  - 14 Kas'ta Kingston'da Jamaika'ya gol attı (70', Nations League çeyrek finali ilk maçı; Meksika 3-2 kaybetti).
    Bu golle Meksika adına Nations League'de gol atan en genç oyuncu oldu (18 yaş 31 gün).
  - Apertura 2026'yı 11 maçta 6 gol ve 722 dakikayla bitirdi. Xolos ~23 Kas'ta averajla Liguilla dışında kaldı,
    yani sezon rakamları kesinleşti.
  - Ocak için Arsenal, Liverpool, Dortmund ve Ajax'ın adı geçiyor.
  - FC 27 kartı 74 CAM. Karşısında A milli takımda 10 numara ve 6 lig golü var.
- **Hedef sorgular:** Ölçülmüş talep yok. Hedef: "gilberto mora", "gilberto mora fc 27", "gilberto mora transfer".
  Radar yazıları aramada zayıf: Zabiri radarı (#171) 28 günde 45 gösterim, 0 tık aldı. Değeri sosyal ve marka.
  Transfer gerçekleşirse ikinci bir zirve gelir (Aralık sonu–Ocak).
- **Kanıt:**
  - CONCACAF maç raporu, 15 Kas: Nations League rekoru (resmî kaynak).
  - TUDN / ClaroSports, 14–15 Kas: ilk resmî gol, 10 numara.
  - Excélsior, ~23 Kas: sezon bitti; 6 gol, 11 maç, 722 dk.
  - Serbest kalma bedeli için raporlar £18,4m ile €25m arasında dağılıyor (26 Kas kontrolü); anlaşma ya da resmî teklif yok.
  - FourFourTwo (Sport Witness'a dayanarak), 24 Kas: Arsenal; serbest kalma bedeli ~€25m.
  - Flashscore, 17 Kas: Ajax ve Dortmund.
  - TEAMtalk'ın £33,5m rakamı tabloid seviyesinde; kullanılmaz.
- **Çakışma kontrolü:**
  - Özel bir yazısı yok. Yalnız Dünya Kupası dönemi yazılarında geçiyor (#53, #82, #89, #124, #129, #140).
  - Attacking Midfielders listesinde (#160) **yok.** 30 Eyl sürümünde vardı, 25 Kas'taki yeniden yazımda çıktı.
    Okur "neden listede değil" diye sorabilir. Çözüm: 8 Ara'dan sonra Attacking Midfielders'a Mora yazısına giden
    tek cümlelik bir link (`--minor`). Liste şimdi değiştirilmez.
- **Veri:** Highlightly ~5–6 istek: oyuncu, sezon istatistikleri, milli maç, son 5 maçın kadrosu ve rolü.
  Kart `fc_players`'tan (74). Oyunun "17 yaş, Tijuana" alanları kullanılmaz. Gerçek rolü (10 mu, kanat mı) son 5 maçtan
  okunur; pozisyon etiketine dayanan cümle yazılmaz.
- **Riskler:**
  - 18 yaşında (14 Eki 2008; CONCACAF'ın "18 yaş 31 gün" hesabıyla tutarlı). ChatGPT ev stili illüstrasyon kuralını
    geçer. Arma ve sponsor yok, uydurma sahne yok.
  - Transfer haberleri yalnız tarih ve kaynak adıyla yazılır. Serbest kalma bedeli kaynaklara göre değişiyor: ya aralık
    olarak verilir ya da hiç yazılmaz.
  - Eşleştirme adayı Santiago Sandoval (Chivas, 19, 70) için "CIES'e göre dünyanın en iyi U-20'si" iddiası doğrulanmadı.
    Kullanılmaz.
- **Sosyal:**
  - Card vs Pitch döngüsü: "74" ↔ "Mexico's number 10"; ikinci ses; A/B/C yanıt satırları.
    "Youngest scorer" yalnız "in the Nations League" ekiyle kullanılır.
  - Başrol konfederasyonu Varela'dan (Serie A) Mora'ya (Liga MX) geçer.
- **Slot:** **Sal 8 Ara.** Sahip tek ismi Per 3 Ara'ya kadar onaylar. Alternatif: Kendry Páez (River Plate, 19, 74;
  Ocak ayrılığı yalnız söylenti).

### Fikir 2: Gustavo Varela güncellemesi: "Now eleven in eleven"

- **Hat:** A, mevcut yazı: "Gustavo Varela: Nine in Nine for Monza, and a 68 in FC 27" (#176).
  Başlık ve slug aynı kalır; "Nine in Nine" yazıldığı gün doğruydu. Yazının başına tarihli bir güncelleme kutusu girer,
  rakamlar yenilenir, `--significant` ile.
- **Neden şimdi:**
  - İlk 11 Serie A maçında 11 gol: 23 Kas'ta Monza 3-0 Fiorentina'da iki gol (44' penaltı, 52' topuk). Monza 12 hafta
    oynadı; Parma'yı sakatlıkla kaçırdı. Juorno: son 50 yılda üst ligdeki ilk 11 maçında çift haneye ulaşan üçüncü oyuncu
    **[doğrulanmadı: tek kaynak; ikinci birinci kademe kaynak ya da Opta ile teyit]**.
    Malen'in (12) bir gol gerisinde.
  - Liverpool'un onu her hafta izlediği yazılıyor. Spurs, Arsenal, Newcastle, Juventus, Inter ve Napoli de bağlanıyor.
    Monza'nın ~€35m istediği bildiriliyor.
  - Kasım'da ilk A milli davetini aldı (Nations League: Danimarka 14 Kas, Galler 17 Kas). 17 Kas'ta Galler maçının
    listesine alınmayan tek oyuncu oldu; henüz forma giymedi **[doğrulanmadı: Danimarka maçında oynamadığı]**.
    Canlı yazıdaki "first senior call-up" cümlesi doğru, düzeltilmez; güncelleme "still uncapped" ekler.
  - Sitenin sosyalde en iyi çalışan yazısı bir haftada geride kaldı.
- **Hedef sorgular:** Ölçülemiyor: yazı 17 Kas'ta yayına girdi, export 15 Kas'ta bitiyor.
  Hedef: "gustavo varela", "gustavo varela monza", "gustavo varela fc 27".
- **Kanıt:**
  - Diretta / Prima Monza / Sky Sport, 23 Kas: Fiorentina maçı, iki gol. Juorno, 23 Kas: 11 maçta 11 gol, "50 yılda üçüncü".
  - Yahoo Sports / Gulf News / Tu Futbolero, 23–24 Kas: 11 maçta 11 gol.
  - KopTalk, 20 Kas: Liverpool. Spurs Web, 21 Kas: Tottenham.
  - Football365, 25 Kas: kulüpler Ocak kararına yakın.
  - Football Italia (LiveScore üzerinden), Kas: ilk A milli daveti. TMW, 17 Kas: Galler listesi dışında.
    (Önceki tarama 懂球帝'ya dayanarak "kadroda yok" yazmıştı; toplayıcı olduğu için kaynak listesinden çıktı.)
- **Çakışma kontrolü:** Yalnız bu yazı. La Liga ve Italy listelerinde yok.
- **Veri:** Highlightly ~3 istek. 11/11 sayımı Serie A'nın resmî gol tablosuyla eşleşmeli. Yazının maç tablosu
  ("Every league game so far") 23 Kas'a kadar yenilenir; "Ten games in" ve "(Figures as of 16 November 2026.)" da.
- **Riskler:**
  - Envantere göre yazı 23 Kas'ta güncellendi. 28 gün kuralı aramada ölçülen liste sayfaları için konmuştu; radar
    sayfaları aramada ölçülmüyor. Bu yüzden kuralı burada engel saymıyorum. Sahip aksini derse güncelleme 21 Ara'ya kalır.
  - KopTalk ve Spurs Web taraftar siteleri. Kulüp adları yalnız "reported by" diliyle, tarihle ve en az bir birinci
    kademe kaynakla yazılır.
- **Sosyal:**
  - 14 gün dinlendirme kuralı Varela'yı 4 Ara'ya kadar başrol olarak kapatıyor (video ~20 Kas'ta çıktı).
    **The Receipt bu kuralın istisnası:** "We said nine in nine and a 68. It's eleven in eleven." (10–15 sn).
  - `video/data/gustavo-varela-…json` yeniden kullanılır.
  - 23 Kas'tan sonra eskiyen A/B/C yanıt satırları yenilenir.
- **Slot:** **Per 26 Kas** sabahı: canlı güncelleme, sahip onayıyla. Receipt postu Cmt 28 Kas.

### Fikir 3: Morocco's Best Young Players Right Now

- **Hat:** C + B. FEASIBILITY Kart 5'teki "Fas ya da ABD" seçimi; taramalar Fas'ı netleştirdi.
- **Neden şimdi:**
  - CAF Young Player'ın ilk on kişilik aday listesinde iki Faslı vardı (Bouaddi, Ouazane); Bouaddi final üçlüsünde.
  - Fas U-17 Dünya Kupası'nda (H grubu, İspanya'yla); ABD 11–12 Kas'ta güvenlik gerekçesiyle turnuvadan çekildi (ESPN).
    Yarı finaller 10 Ara'da, final 13 Ara'da (DAZN): 11 Ara bu ilginin tepesine denk geliyor.
    ABD'nin çekilmesi siyasi bir konu; listede yer almaz, yalnız ABD listesinin neden ertelendiğini açıklar.
  - Bouaddi 24 Kas'ta Napoli'ye karşı (2-2, 67') ilk profesyonel golünü attı ve 19 yaş 53 günle Şampiyonlar Ligi'nde
    gol atan en genç Faslı oldu (le360).
- **Hedef sorgular:** Ölçülmüş talep yok, çünkü sayfa yok. Hedef: "best young moroccan players", "morocco wonderkids";
  autocomplete'te "best young african players fc 27" de var (25 Kas).
  - **Fas arama sonuçları zayıf:** FM tabloları, haber parçaları ve Dünya Kupası öncesinden bir yazı. İngilizce sıralı
    liste yok.
  - **ABD arama sonuçları kalabalık:** ESPN top 15, üç SI yazısı, GOAL, MLSsoccer.
  - **Emsal:** Avrupa dışı ülke listesi Japonya, 28 günde 26 tık / 1.161 gösterim alıyor.
- **Kanıt:**
  - CAFOnline / Foot-Africa (resmî ortak) / MyJoyOnline, 25 Kas: final üçlüsü.
  - Goal ve le360, 24 Kas: Bouaddi'nin rekoru.
  - DAZN: Fas H grubunda, yarı final 10 Ara, final 13 Ara. ESPN / Canadian Soccer Daily, 11–12 Kas: ABD'nin çekilmesi.
    (Önceki tarama Wikipedia'ya dayanıyordu.)
- **Çakışma kontrolü:**
  - CAF'tan hiçbir ülke için liste yok.
  - Bouaddi sitede 7 blokta geçiyor, en çok işlenen isimlerden biri. FEASIBILITY kararı geçerli: **ana evi bu liste**,
    Central Midfielders tazelemesinde yalnız bir satır.
  - Zabiri La Liga listesinde (#177) ve kendi radarında (#171) var.
  - Sitede hiç geçmeyen isimler: Chemsdine Talbi (77), Eliesse Ben Seghir (74), Samir El Mourabet (75),
    Gessime Yassine (73), Ibrahim Rabbaj ve U-17'den Ziyad Baha.
  - Kulüp ve yaş gerçek kaynaktan alınır.
- **Veri:** Highlightly ~24 istek (10–12 oyuncu). Milli takım uygunluğu FRMF'nin kadro listeleriyle kontrol edilir.
- **Riskler:**
  - **Bouaddi'nin uygunluğu:** CAF final üçlüsü (CAF, 25 Kas: "Ayyoub Bouaddi (Morocco)"), "en genç Faslı" kaydı ve
    Foot Mercato'nun Mart 2026 haberi ("a choisi de jouer pour le Maroc") güçlü kanıt. France listemiz Mayıs 2026'da
    Fas'a geçtiğini yazıyor; bir Ligue 1 snippet'i aksini ima ediyor. Yazmadan önce tek bir resmî kaynak (FRMF kadrosu ya da
    A milli maç kaydı) bulunur **[doğrulanmadı]**.
  - `fc_players` Bouaddi'yi Lille'de gösteriyor, haberler Man City diyor. Kulüp gerçek kaynaktan alınır.
  - Ouazane (2009) ve U-17 oyuncuları 18 yaş altında: anonim görsel, etiket yok.
  - Kapakta Bouaddi olmaz. Yaşı (19) kurala uyuyor, ama çeşitlilik için başka bir isim seçilir.
- **Sosyal:**
  - Başrol Talbi ya da Ben Seghir. Sitede hiç yazılmamış bir isim Deep Cut değeri taşır.
  - İlk satır CAF sonucu olur ("On 2 December in Lagos…").
  - Fas U-17 yarı finale kalırsa tek satır eklenir.
- **Slot:** **Cum 11 Ara.** Aynı hafta (Çar 9 Ara) Zabiri radarı güncellenir ve listeye link verir.
  ABD gündemini Sullivan güncellemesi (fikir 7) taşır. ABD listesi Ocak'a ya da MLS'in Şubat dönüşüne kalır.

### Fikir 4: The Best Young Players in the Premier League Right Now (tazeleme + Mart sayfasının 301'i)

- **Hat:** C. Aynı URL (#134); başlık ve slug aynı kalır. Biçim La Liga listesinden (#177) gelir: 13–14 haftanın
  dakikasına göre sıralama, yanında FC 27 kartı.
- **Neden şimdi:**
  - Sayfa 3 Tem'den beri değişmedi: 5 oyuncu, 2025-26 rakamları, Cherki yaşı aştı.
  - Pozisyon kayıyor: 4–31 Eki'de 10,5; son 28 günde 12,4; son 7 günde 16,7.
  - Rakip sonuçlar Ağustos'un "to watch" yazıları. Sezon içinde güncellenen tek sıralama 3 Added Minutes'ın haftalık listesi.
  - Noel fikstürü (26 Ara–6 Oca) ve Ocak penceresi talebi taşır.
- **Hedef sorgular** (son 28 gün = 19 Eki–15 Kas; önceki = 4–31 Eki):

  | Sorgu | Son 28 gün | Önceki |
  |---|---|---|
  | "premier league young players" | 73 gösterim, poz. 17,3 | 41, poz. 15,2 |
  | ~~"top prospects and rising stars in english premier league football"~~ | 35, poz. 6,1 | 3 |
  | "young premier league players" | 9, poz. 20,9 | 11, poz. 22,6 |

  Üstü çizili satır **insan talebi değil**: export'taki tam metni "(site:nfl.com or site:mlb.com or … site:premierleague.com …)"
  diye süren bir araştırma aracı sorgusu. Kümeden çıkarıldı. "Young premier league players" büyümüyor (11 → 9).
  PL adını taşıyan genç oyuncu sorguları 3 ayda ~195 gösterim (makine sorgusu dahil 229), 2 tık; önceki "262" yeniden
  üretilemedi. Sayfa 28 günde 2 tık / 308 gösterim / TO %0,65. Tazeleme eşiğini (≥300 gösterim) kıl payı geçiyor.
- **Kanıt:** GSC export'ları (yukarıda). Arama sonuçları, 25 Kas: premierleague.com, LiveScore, The Analyst, SI, NBC,
  Planet Football; hepsi sezon öncesinden.
- **Çakışma kontrolü:**
  - "15 Young Players to Watch in the Premier League" (#43, Mart) hâlâ 200 dönüyor, 3 ayda 88 gösterim ve pozisyon 28
    (son 28 günde 10 gösterim), aynı sorguyu hedefliyor. 301 ile #134'e yönlenir (`next.config.ts`; production build'e
    karşı seo-check). 88 gösterim 301 eşiğinin (50) üstünde: genişletilmiş kural gerekir (§2.3, sahip onayı).
  - `next.config.ts:111` Türkçe eski slug'ı (`/lists/premier-lig-goz-actirtan-15-genc-yetenek`) #43'e yönlendiriyor.
    301 ile birlikte bu satır doğrudan #134'e çevrilir, yoksa iki adımlı zincir oluşur.
  - England listesi (#153) milliyet niyetine hizmet ediyor; ayrı kalır, çapraz link alır.
  - Ngumoha (#149) ve Dowman (#158) radarlarına link verilir.
- **Veri:** Highlightly ~24–28 istek (10–12 oyuncu).
  Aday havuzu (talep ve haber taramaları): Rio Ngumoha, Max Dowman (kartı yok, 16), Chris Rigg, Johan Manzambi,
  Luka Vušković, Trey Nyoni, Shea Lacey, Harrison Armstrong, Eli Junior Kroupi, Nico O'Reilly, Luca Williams-Barnett
  (kartı yok). Her ismin kulübü ve dakikası yeniden doğrulanır.
- **Riskler:**
  - Kartı olmayan oyuncular (Dowman, Williams-Barnett) için "uncharted" yer tutucusu kararı TODO'da açık (öneri b).
    Karar verilmezse bu oyuncular kart bloğu olmadan, metinde anlatılır.
  - Dowman 16 yaşında: görsel yok, etiket yok.
  - Vušković 4 blokta, sınırda: kısa tutulur.
  - Aynı ay iki Avrupa ligi listesi çıkar (La Liga ve PL). Mora ve Fas dengeler.
  - **PL yığılması (eleştiri turu):** geri dönüş 4 Ara'da tetiklenirse aynı hafta iki PL işi olur: Ngumoha güncellemesi
    (2 Ara) ve PL listesi (4 Ara); Kroupi ve Williams-Barnett de PL'den. Bu durumda Ngumoha'nın ayrı güncellemesi
    Ocak'a kalır, 2 Ara'da yalnız Request Indexing yapılır; yeni rakamları PL listesindeki satırı ve linki taşır.
- **Sosyal:** Başrol Williams-Barnett (kartsız, 18). Ngumoha olmaz, çünkü aynı ay kendi güncellemesi var.
  Çerçeve: "the game hasn't caught up".
- **Slot:**
  - **Cum 4 Ara**, yalnız Strikers eki 30 Kas–1 Ara okumasında ertelenirse. Bu, FEASIBILITY §5.2'deki
    "Fas/ABD 4 Ara'ya" geri dönüşünün yerine geçer.
  - Strikers eki 4 Ara'da çıkarsa **Sal 22 Ara** (Boxing Day öncesi), "genç golcüler" parçasının yanında öneri olarak.

### Fikir 5: CAF Young Player of the Year 2026 (önce sosyal)

- **Hat:** B.
- **Neden şimdi:**
  - Final üçlüsü 25 Kas'ta açıklandı: Yan Diomandé (Real Madrid; FC 27 84), Ayyoub Bouaddi (Man City; 80) ve
    Ibrahim Mbaye (76).
  - Tören Çar 2 Ara, Lagos, yerel saatle 19:00.
  - Biçim Kopa ve Golden Boy'dan tanıdık: adaylar kartlarıyla karşılaştırılır, sonra makbuz gelir.
- **Hedef sorgular:** Autocomplete (25 Kas):
  - olay öncesi: "caf young player of the year 2026", "caf awards 2026 nominees";
  - olay sonrası: "caf awards 2026 winners";
  - kalıcı: "best young african players fc 27 / 2026".

  Emsal (sayfa düzeyi): Kopa'nın iki sayfası 28 günde 32 tık / 3.411 gösterim aldı; haftalık gösterim iki haftada
  2.183'ten 129'a indi. Sorgu düzeyinde aynı pencere 76 sorgu, 988 gösterim, 4 tık; son haftası (9–15 Kas) 53 gösterim.
- **Kanıt:**
  - CAFOnline, 10 Kas: tarih ve yer (7 Ara'dan 2 Ara'ya alındı; bazı siteler hâlâ 7 Ara yazıyor).
  - CAFOnline / Foot-Africa, 25 Kas: final üçlüsü (Maza ve Ouazane elendi).
  - Goal ve le360, 24 Kas: Bouaddi'nin golü.
  - Sporting News, 21 Kas: Diomandé Vinícius'un önünde ilk 11'de.
  - Villa News / BBC, 22–25 Kas: Mbaye.
- **Çakışma kontrolü:** Diomandé 8, Bouaddi 7 blokta; sitenin en çok işlenen iki ismi. Ayrı bir sayfa bu sayıları
  9 ve 8'e çıkarır. Bu yüzden önerim sayfa değil.
- **Veri:** Highlightly ~6 istek (3 oyuncu × 2). Kartlar `fc_players`'tan alınır, kulüpler alınmaz: veri seti Bouaddi'yi
  Lille'de, Mbaye'yi PSG'de gösteriyor.
- **Riskler:**
  - **Mbaye'nin kulübü:** final üçlüsü haberleri (Daily Sports, AfricaSoccer, 25 Kas), Villa News ve BBC Aston Villa diyor.
    PSG yalnız oyun verisinden (`fc_players`) geliyor; o alan kullanılmaz. Aston Villa'nın resmî kadro sayfasıyla
    teyit edilmeden yazılmaz **[doğrulanmadı]**.
  - Mbaye 18 yaşında (Ocak 2008; tam tarih doğrulanır).
  - Takvim taramasında on kişilik aday listesinin kategorisi karışmıştı. Final üçlüsünün kategorisi (Young Player)
    resmî ortak kaynaktan geliyor.
- **Sosyal:**
  - **Sal 1 Ara:** haftanın Your Call'ı: "Who wins on Wednesday?" İpuçları üç finalistin kartı ve 2026 çıktısı.
    Your Call zaten haftalık bir seri, bu yüzden yeni bir sosyal iş eklenmiyor.
  - **Per 3 Ara:** cevap ve makbuz postu.
  - Sonuç Fas listesinin ilk paragrafına girer.
- **Opsiyonel (sahip isterse, ekleme olarak):** Per 3 Ara'da slot dışı bir makbuz sayfası:
  *"CAF Young Player of the Year 2026: [Winner], and What the FC 27 Cards Said"*. Altıncı kapak ve ~1 saat sahip
  zamanı ister; beklenti Kopa düzeyinde.
- **Slot:** Sosyal Sal 1 Ara ve Per 3 Ara.

### Fikir 6: Rio Ngumoha güncellemesi: Owen rekoru ve yeniden indexing

- **Hat:** A, mevcut yazı: "Rio Ngumoha: Liverpool's Youngest Scorer, and the Card That Doesn't Believe Him" (#149).
- **Neden şimdi:**
  - 22 Kas, Liverpool 4-0 Man United: gol (66') ve asist. United'a gol atan en genç Liverpool oyuncusu oldu ve
    Owen'ın 1998 rekorunu geçti.
  - Iraola: "very special", ama sabır istedi **[doğrulanmadı: sözün kaynağı bu turda bulunamadı; sabır vurgusu Villarreal
    maçı sonrasından da var]**. Bayern ilgisi ve yeni sözleşme görüşmeleri var (Romano, 8 Kas).
  - FC 27 Future Stars Team 1'in başında.
- **Hedef sorgular:** Sayfa 3 aylık export'ta hiç yok; büyük ihtimalle dizinde değil.
  Hedef: "rio ngumoha", "ngumoha fc 27", "ngumoha future stars".
  Güncelleme ve Request Indexing iki sorunu birlikte ele alır.
- **Kanıt:**
  - ESPN / NBC, 22 Kas: maç.
  - Telegraph / This Is Anfield, 22 Kas: Owen rekoru.
  - Opta Analyst, 23 Kas.
  - TNT Sports, 25 Kas: Iraola.
  - FootballTransfers (Romano), 8 Kas: Bayern ilgisi.
- **Çakışma kontrolü:** Bu yazı (FC 26 çerçevesi: yazıda dondurulmuş kart 68, tabloda 75) ve England listesi (#153).
  PL tazelemesine girerse başrol olmaz, satır olur.
- **Veri:** Highlightly ~3 istek.
- **Riskler:**
  - **Tez yeniden sınanmalı.** Başlıktaki "the card that doesn't believe him" FC 26'nın 68'ine dayanıyordu; FC 27
    kartı 75. Güncelleme bunu açıkça yazar ("FC 27 moved him to 75; the record says…"). Başlık ve slug değişmez.
  - 18 yaşında.
  - Bayern söylentisi tarihiyle verilir.
- **Sosyal:** "Owen's record, 28 years" kancası. Sahip Future Stars "upgrade watch" kartını açarsa ona bağlanır.
- **Slot:** **Çar 2 Ara**: canlı güncelleme ve Request Indexing.

### Fikir 7: Cavan Sullivan güncellemesi: MLS Young Player of the Year at 17

- **Hat:** A/B, mevcut yazı: "Cavan Sullivan: The Sixteen-Year-Old Manchester City Already Bought" (#157).
- **Neden şimdi:**
  - 23 Kas'ta 2026 MLS Young Player of the Year seçildi (Julian Hall ve Adri Mehmeti'nin önünde).
  - En genç MVP finalisti, Eylül'de en genç Ayın Oyuncusu, 22 Under 22 sıralamasında 1 numara.
  - Başlıktaki yaş artık doğru değil: 17 yaşında.
  - MLS Cup Cum 18 Ara. Lig sonra Şubat'a kadar duruyor (2027 sprint sezonu).
- **Hedef sorgular:** 3 ayda "cavan sullivan man city transfer fee" 3 gösterim, "when did man city sign cavan sullivan" 2.
  Autocomplete: "mls young player of the year 2026", "best young mls players 2026".
- **Kanıt:**
  - Philadelphia Union / MLSsoccer.com / Inquirer, 23 Kas: ödül; 17 yaş 56 günle en genç kazanan, oyların ~%65'i.
    Sezon rakamları kaynaklar arasında farklı (29 maçta 9 gol 14 asist ya da 32 maçta 10 gol 9 asist): Highlightly ile sabitlenir.
  - Diario AS / Inside World Football, 24 Kas.
  - FOX 29: MVP finalisti.
  - Boston Globe / NYT, 21–22 Kas: playoff Game 1'de Peyton Miller öne çıktı.
- **Çakışma kontrolü:** Yalnız bu yazı. Peyton Miller (68) ve Julian Hall (68) sitede hiç geçmiyor; ABD listesi
  Ocak'a kalırsa oraya girerler.
- **Veri:** Highlightly ~3–4 istek, playoff maçları dahil.
- **Riskler:**
  - **17 yaşında:** gerçekçi görsel yok, etiket yok; kötü yorumlar gizlenir.
  - **Başlık değişmeli (eleştiri turu; önceki öneri "aynı kalsın" idi).** Canlı H1 iki sorun taşıyor: yaşı yanlış
    ("Sixteen", oysa 17) ve 17 yaşındaki bir oyuncuyu "already bought" diye satın alınmış mal gibi çerçeveliyor
    (18 yaş altı kuralı, CONTENT-STRATEGY-V2 §8). Tarihli güncelleme kutusu H1'i düzeltmez.
    Öneri: *"Cavan Sullivan: MLS Young Player of the Year at 17, Before Manchester City"*. Slug
    (`cavan-sullivan-the-sixteen-year-old-manchester-city-already-bought`) `--update`'te açıkça korunur; URL değişmez.
    Karar sahibin, güncelleme onayıyla birlikte (karar 3).
  - Yayın tarihi meselesi (20 / 25 Eyl) sahibin "kalsın" kararıyla kapandı.
- **Sosyal:** Yalnız grafik ("67" ↔ "Young Player of the Year"), anonim.
- **Slot:** Union playofftan elendiği hafta (sezon rakamları kesinleşir), en geç **Per 17 Ara** (MLS Cup'tan önce).

### Fikir 8: Luca Williams-Barnett: One Start, a Goal, an Assist, and No FC 27 Card (koşullu)

- **Hat:** A, "kartsız" varyant.
- **Neden şimdi:**
  - 21 Kas'ta Premier League'deki ilk ilk-11 maçında gol ve asist (Spurs 2-0 Ipswich).
  - 15'te gol, 52'de Solanke'ye asist. Sky Sports: Bale'den (2007) bu yana Premier League'de gol atan en genç Spurs oyuncusu.
    Önceki taramadaki "tek PL maçında gol ve asist yapan en genç ikinci oyuncu (Owen'dan sonra)" iddiası Ngumoha'nın
    22 Kas kaydıyla (Liverpool'da Owen'dan sonra ikinci) karışmış görünüyor; kullanılmaz **[doğrulanmadı]**.
  - De Zerbi onu Yamal'la karşılaştırdı. 24 Kas'ta uzun süreli sözleşme imzaladı.
  - Bu hafta İngiltere'de hakkında en çok yazılan genç. FC 27'de satırı yok.
- **Hedef sorgular:** Ölçülmüş talep yok. Hedef: "luca williams-barnett", "williams-barnett fc 27".
- **Kanıt:**
  - Sky Sports, 21–22 Kas.
  - FotMob / beIN, 21 Kas: rekorlar.
  - Tottenham resmî sitesi / The Independent, 24 Kas: sözleşme.
  - Telegraph, 23 Kas: Chelsea ilgisi.
- **Çakışma kontrolü:** Sitede hiç geçmiyor. Sitenin veri boşluğu serisine dördüncü örnek olur: Ngumoha'da kart yanlış,
  Sullivan'da lig yok, Dowman'da yaş yok, Williams-Barnett'te kart hiç yok.
- **Kapı:** Per 10 Ara kontrolünde iki koşuldan biri aranır: toplam en az 3 PL ilk-11'i ya da 2 gol katkısı daha.
  - Geçerse: PL listesinin (fikir 4) başrolü ya da Ocak'ta tek bir radar.
  - Geçmezse: izleme listesinde kalır.
- **Veri:** Haftada ~2 istek.
- **Riskler:** Tek maç. "Uncharted" yer tutucusu kararı açık. 18 yaşında; illüstrasyon kuralını geçer.
- **Sosyal:** Kapıyı geçerse "No card yet" grafiği. Geçmezse yok.
- **Slot:** Kontrol Per 10 Ara. Sonra Sal 22 Ara (PL listesinin içinde) ya da Ocak.

### Fikir 9: The Best Young Left-Footed Centre-Backs (Ball-Playing CBs sayımının içinde bir bölüm)

- **Hat:** C.
- **Neden:** Kendi sayfası olmayan ve iki katına çıkan bir küme: aşağıdaki altı sorgu önceki 28 günde (4–31 Eki) 76,
  son 28 günde 155 gösterim. Üç katına çıkan yalnız baş sorgu (20 → 63). Bu sorgulara hangi URL'nin çıktığı (Centre-Backs mı,
  Ball-Playing CBs mi) GSC Pages sekmesinde kontrol edilir; bölüm o sayfaya girer.
- **Hedef sorgular** (19 Eki–15 Kas; toplam 155 gösterim):

  | Sorgu | Gösterim | Pozisyon |
  |---|---|---|
  | "best left footed centre backs" | 63 (4–31 Eki: 20) | 6,8 |
  | "best young left footed centre backs" | 42 | 6,2 |
  | "young left footed centre backs" | 19 | – |
  | "left footed centre backs" | 13 | 10,2 |
  | "best left footed centre backs right now" | 12 | 8,9 |
  | "best left footed center backs" | 6 | 4,2 |

  Yanında: "best ball playing centre backs" 105 gösterim, 0 tık, pozisyon 7,1.
- **Kanıt:** Arama sonuçları, 25 Kas: Sportskeeda (2022, 2023), Khelnow (Nis 2023), SportsBrief, ESPN (2023).
  2026'dan tek sonuç yok.
- **Çakışma kontrolü:** Aynı alanda dört sayfa var: Centre-Backs (#136), Ball-Playing CBs (#152), Defenders (#169) ve
  /tactics-lab/ball-playing-cb (#31). Beşinci bir CB sayfası açılmaz. İçerik bir H2 ve bir SSS sorusu olarak girer
  ("Who is the best young left-footed centre-back?").
- **Veri:**
  - Sayımın içinde: FEASIBILITY Kart 9'a göre ~20–24 istek.
  - Tercih edilen ayak oyunun alanı. "Card vs pitch"e uygun, ama gerçek bir kaynakla da teyit edilir.
  - Adaylar: Yarek Gasiorowski, Castello Lukeba, Jorrel Hato.
- **Riskler:** Hato Hollanda listesinde de (1 Ara) var. Cubarsí sağ ayaklı, yani bölüm yeni isimlerle açılır (iyi bir şey).
- **Sosyal:** Zayıf; esas olarak arama işi.
- **Slot:** Ocak, Ball-Playing CBs yeniden sayımıyla birlikte.

### Fikir 10: The Best Young Players in the Bundesliga Right Now

- **Hat:** C. Yeni slug; Mart sayfası (#42) 301 ile buna yönlenir. #42 3 ayda 148 gösterim aldı, 301 eşiğinin (50)
  üstünde: genişletilmiş kural gerekir (§2.3). `next.config.ts:112` Türkçe eski slug'ı #42'ye yönlendiriyor; o satır
  doğrudan yeni slug'a çevrilir.
- **Neden:**
  - "7 Young Footballers with the Most Potential in the Bundesliga" (#42): 3 ayda 0 tık, 148 gösterim, pozisyon 27,9.
  - Germany listesinin (#133) 5 oyuncusundan 4'ü yaşı aştı.
  - Bundesliga 52 U21 70+ kartla en derin lig, ve bunların 28'i sitede hiç geçmiyor.
  - Kış arası (14. hafta 18–20 Ara, dönüş 8 Oca) bir ara bilanço kancası veriyor. Yarım sezon değil: 34 haftanın 14'ü.
- **Hedef sorgular:** Ölçülmüş talep zayıf. #42 28 günde 31 gösterim (pozisyon 20,5).
  Hedef: "best young players in the bundesliga", "bundesliga young players".
- **Kanıt:** Arama sonuçları, 25 Kas: bundesliga.com öne çıkan oyuncu yazıları, beIN (23 Ağu), FootballTransfers (Ağu).
  Hepsi sezon öncesinden.
- **Çakışma kontrolü:**
  - Karl (5–6 blok) ve Mohya (Attacking Midfielders) yalnız satır olur.
  - Başrol sitede hiç yazılmamış isimlerden: Christian Kofane (Leverkusen, 77), Assan Ouédraogo (Leipzig, 76),
    Dzenan Pejčinović (Stuttgart, 75), El Chadaille Bitshiabu (Leipzig, 75).
  - Saïd El Mala (Köln, 78; 4 yazıda geçiyor) ve Mikey Moore (Köln'de kiralık, 74) satır olur.
  - Germany (#133) milliyet sayfası olarak kalır; iki sayfa çapraz link alır.
- **Veri:** Highlightly ~24 istek.
- **Riskler:** Avrupa merkezli. La Liga listesinin okumasına bağlı (FEASIBILITY Kart 13). Mohya 17 (31 Ara'da 18'ine giriyor).
  C kuyruğu PL (22 Ara) → Bundesliga → Serie A → Ligue 1 olursa dört büyük Avrupa ligi art arda gelir; Bundesliga'dan
  önce ya da sonra bir Avrupa dışı lig listesi araya girer (§4 Coğrafya).
- **Sosyal:** El Mala ile Moore'un Bayern'e karşı ortaklığı (20 Kas) carousel olur.
- **Slot:** Ocak (öneri: Sal 19 Oca). Karar 14 Ara paketinde.

### Fikir 11: Japanese Wonderkids (tazeleme; Asian Cup kancası düştü)

- **Hat:** C (önceki: B + C). Aynı URL: "Japanese Wonderkids: Japan's Best Young Footballers Right Now" (#141). Başlık aynı kalır.
- **Eleştiri turu:** AFC 3 Kas'ta Asian Cup 2027'yi erteledi (Riyad havalimanına saldırı sonrası "lojistik zorluklar";
  AP, SCMP, Khaleej Times, Gulf News). Yeni tarih 23 Ara 2027–21 Oca 2028, FIFA onayı bekleniyor. Önceki taramanın
  dayandığı Malay Mail (27 Eki) ve The National (26 Eki) bu karardan önceydi; Wikipedia'daki erteleme bilgisi doğruydu.
  Sayfa tazelemesi kendi eşiğiyle hâlâ geçiyor (pozisyon 6,4; 28 günde 1.161 gösterim; veri FC 26), ama tarih kancası yok.
- **Neden:**
  - ~~Asian Cup 7 Oca–5 Şub, Suudi Arabistan; grup aşaması 20 Oca'da bitiyor.~~ Ertelendi (yukarıda).
  - Sayfa 22 Tem'den beri FC 26 verisiyle duruyor.
  - Ryunosuke Sato (Valencia, 20, 71) 19 Kas'ta AFC Youth Player of the Year oldu, ama kulübünde forma bulamıyor.
    Hazır bir hikâye.
  - Bu, sitenin AFC'deki tek sayfası.
- **Hedef sorgular:**
  - Sayfa 28 günde 26 tık / 1.161 gösterim aldı.
  - "japanese wonderkids" 3 ayda 53 gösterim, pozisyon 7,4 (son 28 günde 12).
  - Autocomplete (25 Kas): "best young japanese players fc 27". "asian cup 2027 groups" artık geçersiz bir kanca.
- **Kanıt:**
  - AFC duyurusu, 3 Kas (AP / SCMP / Khaleej Times aracılığıyla): erteleme ve yeni tarihler.
  - ~~Malay Mail, 27 Eki; The National, 26 Eki~~: erteleme kararından önce; geçersiz.
  - The AFC, 19 Kas: Sato'nun ödülü (bu turda yalnız Flashscore'un İspanyolca haberiyle eşleşti **[doğrulanmadı]**).
- **Çakışma kontrolü:** Bu sayfadan başka yok. Ayrı bir "Asian Cup genç oyuncuları" sayfası açılmaz: kadro sayfalarımız
  pozisyon 20–55'te, 0 tıkla duruyor.
- **Veri:** Highlightly ~20 istek. J1 kulüplerinin FC 27 kartı yok; Japonya'da oynayanlar yalnız Highlightly ile anlatılır.
- **Riskler:** Japonya kontrol grubundaysa çıkar (France ve Germany kalır). Asian Cup'tan yalnız "ertelendi" diye söz edilir.
  Pencerede AFC'den başka başrol yok; bu iş Ocak'ta tek AFC işi olarak kalır.
- **Sosyal:** Sato: "Asia's best young player can't get a game".
- **Slot:** Ocak, esnek. Sal 5 Oca önerisi kalabilir (yıl damgası işleriyle aynı hafta), ama artık bir olay tarihine bağlı
  değil; B hattının sabit tarih önceliğini taşımaz.

### Fikir 12: U-17 World Cup 2026: The Players Already Getting Senior Minutes (önce sosyal)

- **Hat:** B. FEASIBILITY Kart 11'in "önce sosyal" kararı korunur. Taramalar sayfa için iki koşul ekliyor (aşağıda).
- **Başlık değişti (eleştiri turu):** önceki çalışma başlığı "The Players Europe Has Already Signed" idi. Oyuncuların
  neredeyse hepsi 15–17 yaşında; başlık onları alınıp satılan varlık gibi çerçeveliyordu (18 yaş altı kuralı).
  Yeni çerçeve oyuncunun kendi başarısı: A takım dakikası. Bu, sayfa kapısı (a) ile de aynı ölçüt.
  Kulüp anlaşmaları ve opsiyonlar (Ndiaye gibi) kanca olmaz, yalnız tarihli bir yan bilgi olur.
- **Neden:**
  - 48 takım ve 100'den fazla kulüp gözlemcisi var.
  - İspanya Fiji'yi 15-0 yendi. Suudi Arabistan Fransa'yı, Avustralya Arjantin'i yendi.
  - Liverpool 16 yaşındaki Sidy Barhama Ndiaye için opsiyon aldı (NYT, 25 Kas).
  - Arsenal'e gidecek Quintero ikizleri Ekvador'da oynuyor.
- **Hedef sorgular:** GSC'de hiç U-17 sorgusu yok.
  - Arama sonuçları çoğunlukla 2025 turnuvasına ait. 2026'ya özel önizleme yalnız Football Whispers, AfricaSoccer ve
    Squawka'da.
  - Turnuva sırasında aramalar lojistik; sonrasında "u17 world cup best players".
- **Kanıt:** QNA (FIFA'ya dayanarak), 1 Haz: 19 Kas–13 Ara. ESPN, 24 Kas. NYT, 25 Kas. DAZN, 25 Kas (yarı final 10 Ara,
  final 13 Ara; 26 Kas'ta tekrar kontrol edildi).
- **Çakışma kontrolü:** Sayfa yok. Fas U-17 Fas listesine bir satır olarak girer. Brunner radarı (#172), 2023 U-17
  Golden Ball'u üzerinden "eski U-17 yıldızları" makbuzu verir.
- **Kapı (sayfa için):**
  - (a) Final sonrası en az 5 oyuncunun FC 27 kartı ya da A takım dakikası var.
  - (b) Tarihler fifa.com ile teyit edildi. Eleme tarihleri bir hayran sitesinden geliyor; final stadı çelişkili
    (QNA: Khalifa International; Goal ve Wikipedia: Ahmad bin Ali).

  İkisi de tutarsa sayfa slot dışı Pzt 14 Ara'da çıkar ya da Fas listesine bölüm olarak girer.
  Central Midfielders tazelemesi Sal 15 Ara'da kalır.
- **Veri:** Sayfa olursa ~10 istek; Highlightly'nin U-17 kapsamı belirsiz.
- **Riskler:** Oyuncuların neredeyse tamamı 18 yaş altında: etiket yok, isimli hashtag yok, anonim görsel.
  Söylentiler (Ndiaye opsiyonu) yalnız tarihle yazılır.
- **Sosyal:** Deep Cut carousel'leri 30 Kas–13 Ara; kapanış Paz 13 Ara.
- **Slot:** Sosyal 30 Kas–13 Ara. Sayfa yalnız kapı tutarsa.

### Fikir 13: Every 2026 Young Player Award, and the FC 27 Card Behind Each Winner (opsiyonel)

- **Hat:** B. Tek tablo, yıl sonu.
- **Neden:** 2026'nın genç oyuncu ödülleri tek tabloda, her kazananın FC 27 kartı yanında:
  - Dünya Kupası Genç Oyuncusu;
  - Kopa;
  - Golden Boy (Cubarsí);
  - CAF Young Player (2 Ara);
  - MLS Young Player (Sullivan);
  - AFC Youth (Sato);
  - Globe Soccer Emerging (28 Ara);
  - IFFHS U20 (Aralık ortası örüntüsü).

  Tablo kalıcıdır, Golden Boy makbuzuna ve Kopa sayfalarına link verir. 2027'de ödül başına tek URL kuralının başlangıcı olabilir.
- **Hedef sorgular:** Autocomplete (25 Kas): "globe soccer awards 2026 winners", "best young players in the world award".
  Kopa emsali (3 ay): "kopa trophy 2026 ranking" 156 gösterim, "kopa trophy nominees 2026" 144.
- **Kanıt:** The National, 18 Kas: Globe Soccer, 28 Ara, Dubai. Sky Sport Italia, 9 Kas: Golden Boy sonuçları.
  IFFHS 2025 örüntüsü: 16 Ara (Sky Sport Italia).
- **Çakışma kontrolü:** Kopa sayfaları (#167, #173) ve Golden Boy sayfaları (#174, #175). Yeni oyuncu bloğu yok, yalnız tablo.
- **Veri:** ~14 istek.
- **Riskler:** FIFA'nın The Best'in yerine gelen Dubai ödülünün tarihi yok. IFFHS'nin 2026 tarihi doğrulanmadı.
  Tatil haftası. Globe Soccer tarihi 26 Kas'ta tekrar doğrulandı (28 Ara, Dubai; halk oylaması 30 Kas'ta kapanıyor).
  AFC Youth satırı tek kaynaklı **[doğrulanmadı]** (fikir 11).
- **Sosyal:** Yıl sonu carousel'i.
- **Slot:** Sahip isterse Sal 29 Ara; istemezse düşer.

### Elenen ya da başka bir işe katılan fikirler

| Fikir (kaynak tarama) | Karar | Sebep |
|---|---|---|
| Lennart Karl için "Kane-less Bayern" radarı | Attacking Midfielders diff'ine satır | 5–6 blokta geçiyor ve listede zaten var. Lille sonucu (25 Kas) Perşembe kontrol edilir. |
| Wael Mohya radarı | Attacking Midfielders diff'ine satır | 17 yaşında, listede zaten var. Gladbach Ocak'ta satmayacağını söylüyor. |
| Kroupi | Strikers ekine satır | Kartı (80) çıktısıyla uyumlu; card vs pitch farkı yok |
| Zabiri için ayrı tarih | Fas haftası (Çar 9 Ara) | La Liga listesi 11 golü zaten taşıyor. Kaynaklar orta seviye; LaLiga'nın resmî tablosuyla eşleştirilir. |
| Endrick transfer analizi | Yok | İkinci kas sakatlığı (23 Kas); kancası yalnız söylenti |
| JJ Gabriel | Yok | 16 yaşında; A takım maçı ve kartı yok |
| Max Dowman güncellemesi (#158) | Ocak | Üç maç ceza aldı. 17'sine (Aralık) ve dönüşüne kadar bekler. |
| Vitor Roque ve Libertadores | Sosyal, koşullu | Kartı yok. Finali o belirlerse tek post. |
| El Mala ve Moore | Bundesliga listesine | Tek başına zayıf; Ocak |
| Card vs Pitch #3 için Brasileirão | Elendi | Brezilya kulüpleri FC 27'de yok |
| CAF önizleme sayfası (Pzt 30 Kas ya da Sal 1 Ara) | Elendi | Hollanda slotuyla çakışıyor. Diomandé ve Bouaddi aşırı işlenmiş. Kopa emsali zayıf. |
| U-17 sayfası Sal 15 Ara'da | Elendi | Central Midfielders'ın talebi ölçülmüş, U-17'ninki değil |
| Arjantin'i Aralık'a çekmek | Elendi | 25 Kas snippet'inin 28 günlük penceresi ~23 Ara'da kapanıyor |
| Asian Cup 2027 kancası (Japonya, 5 Oca) | Düştü (eleştiri turu) | AFC 3 Kas'ta turnuvayı Ara 2027–Oca 2028'e erteledi; Japonya tazelemesi kancasız C işi |
| "Mexico's Youngest Scorer" başlığı | Düştü (eleştiri turu) | Rekor yalnız Nations League rekoru; Mora daha önce özel maçta gol atmıştı |
| "The Players Europe Has Already Signed" (U-17) | Düştü (eleştiri turu) | 18 yaş altı oyuncuları transfer varlığı gibi çerçeveliyor |
| Central Midfielders metasını şimdi düzeltmek | Elendi | 15 Ara tazelemesiyle aynı ölçüm penceresine düşüyor |
| EURO 2028 kurası, Supercoppa, Intercontinental için sayfa | Yok | Sorgular UEFA'nın ve büyük medyanın; en fazla sosyal post |
| Santiago Sandoval, Mathis Albert, Gabriel Rajkovic, Trey Nyoni, Ethan Nwaneri | İzleme listesi | Kaynaklar ince ya da oyuncu 18 yaş altında. Bir anlaşma ya da çıkış olursa yükselir. |

---

## 4. Takvim: Cum 27 Kas–Cum 18 Ara

Kalın satırlar Salı/Cuma yayın slotlarıdır. "Değişiklik" sütunu, FEASIBILITY §5.1'deki plana göre ne değiştiğini gösterir.

| Gün | İş | Hat | Değişiklik |
|---|---|---|---|
| Çar 25 Kas | Sahip Attacking Midfielders kapağını hazırlar (brief: Rodrigo Mora; Mohya için görsel yok). Varela'nın 11/11'i Highlightly ile kontrol edilir. | – | – |
| Per 26 Kas | Varela güncellemesi (`--significant`, sahip onayıyla). Akşam Attacking Midfielders diff'i ve iki ek satır: Karl'ın Kane sonrası 9 numara rolü (Lille sonucuyla), Mohya'nın Almanya çağrısı ve tarihli transfer yarışı. | A | **ekleme** |
| **Cum 27 Kas** | **The Best Young Attacking Midfielders in World Football Right Now (#160)** | C | değişmez |
| Cmt 28 Kas | Varela Receipt postu. Libertadores: Roque finali belirlerse tek post. | A/B | ekleme (sosyal) |
| Paz 29 Kas | Klassieker. Hollanda shortlist'i sahibe gider. | B | değişmez |
| Pzt 30 Kas | GSC Web + Discover export'u. Hollanda snapshot'ı (Klassieker rakamları elle). A taraması #1. Mora'nın rakamları doğrulanır. | – | tarama eklendi |
| **Sal 1 Ara** | **The Netherlands' Best Young Footballers (#161).** Klassieker ile açılır; başrol Rots ya da Steur (Read üç canlı sayfada, Smit'in sakatlığı kontrol edilir). Sosyal: CAF Your Call. | C/B | değişmez; sosyal eklendi |
| Çar 2 Ara | Centre-Backs okuması kontrol grubuna karşı → Strikers kararı. Ngumoha güncellemesi + Request Indexing (Strikers ertelenir ve PL listesi 4 Ara'ya gelirse yalnız indexing; güncelleme Ocak'a). Akşam CAF töreni. | A | **ekleme** |
| Per 3 Ara | CAF makbuz postu. Sahip Mora'yı onaylar. | B | ekleme (sosyal) |
| **Cum 4 Ara** | **Strikers FC 27 eki (#145)**: Kroupi satırı, Şampiyonlar Ligi 6. hafta kancası. **Geri dönüş: Premier League listesi tazelemesi (#134).** | C | **geri dönüş planı değişti** |
| **Sal 8 Ara** | **Gilberto Mora: Card vs Pitch #3** | A | açık slot dolduruldu |
| Çar 9 Ara | Zabiri güncellemesi; Fas listesine link hazırlığı | A | ekleme |
| Per 10 Ara | Williams-Barnett kapı kontrolü. U-17 yarı finalleri. | A/B | ekleme |
| **Cum 11 Ara** | **Morocco's Best Young Players Right Now**: girişte CAF sonucu, U-17'den tek satır | C/B | açık slot dolduruldu (ABD değil) |
| Paz 13 Ara | U-17 finali: Deep Cut kapanış carousel'i | B | değişmez |
| Pzt 14 Ara | Golden Boy galası → Golden Boy makbuzu yerinde güncellenir (yeni olgu yoksa `--minor`). GSC export'u. 14 Ara karar paketi. Attacking Midfielders'a Mora linki (`--minor`). | B | link eklendi |
| **Sal 15 Ara** | **Central Midfielders tazelemesi (#154)**: meta FC 27'ye geçer. Intercontinental finali (16 Ara) öncesi PSG'nin genç orta sahaları için bir satır. Bouaddi yalnız bir satır. | C | değişmez |
| Per 17 Ara | Sullivan güncellemesi (en geç bu gün); başlık düzeltmesi, slug korunur | A/B | ekleme |
| **Cum 18 Ara** | **Lane B: "who's next" (satıcı kulüp).** MLS Cup aynı gece. | C | değişmez |

**Pencereden sonra (öneri; sahip karar verir):**
- **Sal 22 Ara:** Premier League listesi, 4 Ara'da kullanılmadıysa. "Genç golcüler" parçasının yanında öneri olarak;
  ikisi birden seçilirse golcüler Ocak'a kayar.
- **Sal 29 Ara:** ödüller tablosu (opsiyonel).
- **Sal 5 Oca (esnek):** Japonya listesi tazelemesi. Asian Cup ertelendi; olay kancası yok.
- **Sal 12 Oca:** Arjantin yeniden kurulumu (değişmez).
- **Ocak:**
  - Ball-Playing CBs sayımı ve sol ayaklı stoperler bölümü;
  - Bundesliga listesi;
  - Future Stars yazısı (en geç Sal 26 Oca).

**Açıkça neyi taşıyor, neyi değiştiriyorum:**
1. **Hiçbir yayın slotu değişmiyor.** Planda açık duran iki slot dolduruluyor: Sal 8 Ara Mora, Cum 11 Ara Fas.
2. **Bir geri dönüş planı değişiyor.** FEASIBILITY §5.2'ye göre Strikers eki ertelenirse Fas/ABD listesi 4 Ara'ya geliyordu.
   Yeni öneri: o durumda 4 Ara'ya Premier League tazelemesi gelir, Fas 11 Ara'da kalır.
   Sebep: Fas'ın iki kancası (CAF 2 Ara, U-17 yarı finali 10 Ara) 11 Ara'da en güçlü; PL tazelemesinin sabit bir tarihi
   yok ve talebi ölçülmüş.
3. **Opt-in eklemeler:**
   - kapaksız dört radar güncellemesi, haftada bir: 26 Kas, 2 Ara, 9 Ara ve en geç 17 Ara;
   - CAF ve Varela sosyal postları;
   - Attacking Midfielders'tan Mora yazısına bir link.
4. **Pencere sonrası bir öneri:** Sal 22 Ara için Premier League listesi, "genç golcüler" parçasının yanında.
5. **Yerinden oynamayanlar:** Hollanda (1 Ara), Central Midfielders (15 Ara), Lane B (18 Ara), Arjantin (12 Oca).
   Taramaların öne çektiği hiçbir fikir bunların yerini almaz.

**Kapasite:**
- Yeni kapak sayısı 5'te kalır; CAF makbuz sayfası seçilirse 6 olur.
- Sahibe ek yük: haftada bir güncelleme onayı (~10 dk) ve sosyal postlar (CAF için iki, Varela için bir).
  CAF Your Call, haftalık Your Call'un yerine geçer.
- Highlightly: en yoğun gün ~30 istek (Fas listesi); günlük tavanın çok altında.

**Coğrafya** (pencerenin yayınları):
- küresel mevki listeleri: Attacking Midfielders, Strikers, Central Midfielders;
- UEFA: Hollanda;
- CONCACAF: Mora;
- CAF: Fas;
- Lane B: kulüp sahibin seçimi; Avrupa dışı bir satıcı kulüp önerisi sürüyor.

Güncellemeler dört ligi dolaşıyor: Serie A, Premier League, LaLiga, MLS.
Radar başrolleri art arda aynı ligden gelmiyor.

**Eleştiri turu düzeltmesi:** "4 haftada en az 3 konfederasyon" kuralı **tutmuyor**. Kural ligi sayıyor
(CONTENT-STRATEGY-V2 §3 "lig tarafsızlığı"). 26 Kas–23 Ara arasındaki radar başrolleri: Varela (Serie A), Ngumoha (PL),
Mora (Liga MX), Zabiri (LaLiga), Sullivan (MLS). Bu UEFA ve CONCACAF, yani iki konfederasyon. CAF yalnız Fas listesinin
oyuncularının milliyetiyle giriyor; onlar da çoğunlukla Avrupa'da oynuyor. Kapatmanın iki ucuz yolu (sahip seçer):
- **(a)** 28–29 Kas'taki Libertadores postu koşulsuz olur: finalin en iyi U21'i, kartsız "data gap" çerçevesiyle (CONMEBOL).
  Vitor Roque 21 yaşında (Şubat 2005; doğum tarihi yayından önce kaynakla teyit edilir), kapıya uyuyor.
- **(b)** Kuralın bu pencerede tutmadığı açıkça kabul edilir; Ocak'ın ilk iki radar başrolü UEFA dışı liglerden seçilir.

**C hattı Avrupa'ya kayıyor:** La Liga (23 Kas), PL (22 Ara), sonra Bundesliga, Serie A ve Ligue 1. Bu dört büyük
Avrupa ligi art arda demek. Öneri: C hattında iki Avrupa lig listesi art arda gelmez. Araya bir Avrupa dışı lig listesi
girer. MLS en hazır aday: lig Şubat'a kadar duruyor, "best young mls players 2026" autocomplete'te var, Peyton Miller
ve Julian Hall sitede hiç geçmiyor **[doğrulanmadı: talep ölçülmedi]**. İkinci aday Liga MX.

---

## 5. Sahibin kararları

Haftada en fazla 3 karar kuralı (CONTENT-STRATEGY-V2 §10) korunuyor:
- Karar 3 bu haftanın kararı.
- Karar 2, 4 ve 5, FEASIBILITY'nin 30 Kas paketindeki mevcut üç kararın içine katıldı. Paket yine 3 karar.
- Karar 1 bir oyuncu onayı; olağan shortlist onayı gibi işler.

1. **Card vs Pitch #3 (Sal 8 Ara) Gilberto Mora mı olsun?** Alternatif Kendry Páez (River Plate). Onay Per 3 Ara'ya kadar.
   Çalışma başlığı "Mexico's Number 10 at 18, and a 74 in FC 27"; "Youngest Scorer" rekoru yalnız Nations League'e ait.
2. **Cum 11 Ara'daki ülke listesi Fas mı olsun** (ABD değil)? ABD gündemini Sullivan güncellemesi taşır. Bouaddi'nin
   Fas uygunluğu yazmadan önce FRMF kaynağıyla kontrol edilir. 30 Kas paketindeki "Fas mı ABD mi" kararının yerine geçer.
3. **Kapaksız gündem güncellemeleri açılsın mı?** Haftada en fazla bir tane, her biri `--significant` ve sahip onaylı.
   Sıra: Varela (Per 26 Kas) → Ngumoha + indexing (Çar 2 Ara) → Zabiri (Çar 9 Ara) → Sullivan (en geç Per 17 Ara).
   Bu hafta: Varela için evet ya da hayır. Sullivan onayı başlık düzeltmesini de kapsar ("Sixteen" yanlış; slug korunur).
4. **CAF Young Player yalnız sosyal mi kalsın?** Seçenek (a): Your Call, makbuz postu ve Fas listesinin girişi.
   Seçenek (b): bunlara ek olarak Per 3 Ara'da slot dışı bir makbuz sayfası. Önerim (a).
   30 Kas paketindeki "U-17 ve Future Stars yalnız sosyal mi" kararına katılır.
5. **Premier League listesi tazelemesi ve "15 Young Players to Watch in the Premier League" sayfasının 301'i:**
   Strikers eki 4 Ara'da çıkmazsa onun yerine bu mu gelsin? Çıkarsa Sal 22 Ara'ya mı?
   30 Kas paketindeki Strikers kararına katılır. #43 3 ayda 88 gösterim aldığı için 301 kuralının genişletilmesi (§2.3)
   bu kararın parçasıdır.

Ocak işleri 14 Ara paketine kalır: Bundesliga listesi, sol ayaklı stoperler, Japonya tazelemesi (Asian Cup ertelendi),
ödüller tablosu, C hattına bir Avrupa dışı lig listesi (§4 Coğrafya).
3 konfederasyon kuralı (§4 Coğrafya): (a) Libertadores postu yalnız sahip Cmt 28 Kas'tan önce "evet" derse olur; ayrı bir
karar sayılmaz, Varela onayıyla aynı mesajda sorulur. Cevap gelmezse (b) varsayılır.

---

## 6. Kaynak notu

- **Dört tarama** (25 Kas, salt-okuma):
  - haber;
  - takvim;
  - talep: GSC export'ları 17 Kas'ta alındı, pencereler yukarıda;
  - envanter: 142 `contents` satırı ve `fc_players` (fc27-ea-2026-09-30).
- **Taramalarla çözülen FEASIBILITY belirsizlikleri:**
  - Şampiyonlar Ligi tarihleri: 5. hafta 24/25 Kas, 6. hafta 8/9 Ara (UEFA.com, 4 Kas).
  - Libertadores finali 28 Kas, Centenario, Montevideo, 17:00 Brasília (CONMEBOL, 31 Eki).
  - Premier League kış penceresi 1 Oca–1 Şub 2027 (Premier League).
  - MLS Young Player of the Year sonucu (23 Kas).
  - Bouaddi'nin Fas için oynadığına dair güçlü kanıt: CAF adaylığı ve 24 Kas'taki "en genç Faslı" kaydı.
- **Eleştiri turunda (26 Kas) doğrulananlar ya da düzeltilenler:**
  - GSC rakamları export'la eşleşti: Strikers 198 / 5.631; PL listesi 2 / 308, pozisyon 12,4 → 16,7 (önceki 28 gün 10,5);
    Japonya 26 / 1.161; #42 148 gösterim, pozisyon 27,9; "scout arena" 114; Defenders "2026" sorgusu 14 → 83;
    görünür sorgular tıkların %25,5'i (28 gün).
  - Düzeltilen rakamlar: Kopa emsali (sayfa düzeyi 32 tık / 3.411 gösterim; haftalık 2.183 → 129); PL kümesi (makine
    sorgusu çıkarıldı, ~195 gösterim); sol ayaklı stoperler "üç kat" değil "iki kat" (76 → 155); "japanese wonderkids"
    53 rakamı 3 aylık.
  - **Asian Cup 2027 ertelendi** (AFC, 3 Kas): 23 Ara 2027–21 Oca 2028, FIFA onayı bekleniyor.
  - CAF Awards 2 Ara, 19:00 yerel, Lagos (CAFOnline; 7 Ara'dan öne alındı). Final üçlüsü CAF'tan, 25 Kas.
  - Golden Boy galası 14 Ara, Torino: artık birden çok kaynak (Goal, SI, elGOLdigital).
  - MLS Cup Cum 18 Ara; konferans finalleri 11–12 Ara (MLS).
  - Intercontinental Cup 9 / 12 / 16 Ara, Doha / Al Rayyan (FIFA, 22 Eki).
  - EURO 2028 eleme kurası Paz 6 Ara, ICC Belfast, 18:00 CET (UEFA).
  - Globe Soccer Awards 28 Ara, Dubai.
  - Sudamericano Sub-20 22 Oca–7 Şub 2027, Medellín ve Envigado (CONMEBOL, 3 Kas).
  - Bundesliga: 14. hafta 18–20 Ara, dönüş 8 Oca.
  - Feyenoord–Ajax Paz 29 Kas, 14:30, De Kuip.
  - U-17 Dünya Kupası: yarı final 10 Ara, final 13 Ara; ABD 11–12 Kas'ta çekildi (ESPN).
  - Varela 11 maçta 11 gol (Juorno / Diretta, 23 Kas); Kasım'da Portekiz'e çağrıldı, Galler listesi dışında kaldı.
  - Mora'nın rekoru yalnız Nations League rekoru (CONCACAF, 15 Kas); doğum tarihi 14 Eki 2008.
  - Ngumoha 22 Kas: 4-0 Man United, Wirtz'e asist ve 66'da gol; Owen rekoru (Goal). Liverpool'un teknik direktörü Iraola.
  - Sullivan 23 Kas'ta MLS Young Player of the Year (Union, MLS, Inquirer).
  - Williams-Barnett 21 Kas: Spurs 2-0 Ipswich'te gol ve asist; De Zerbi'nin Yamal karşılaştırması (Sky Sports).
  - Bouaddi 24 Kas, Napoli 2-2: ilk profesyonel gol, 19 yaş 53 gün (le360).
- **Hâlâ doğrulanmamış iddialar:**
  - U-17 eleme tarihleri ve final stadı.
  - Mbaye'nin kulübü: haberler Aston Villa diyor, resmî kadro sayfası kontrol edilmedi.
  - Bouaddi'nin resmî FRMF kaydı.
  - Rakamlar: Zabiri'nin 11/13'ü (bu turda bulunan en son kaynak Ekim sonu; LaLiga resmî tablosu). Varela'nın 11/11'i
    Serie A resmî tablosuyla eşleştirilir.
  - Varela'nın Danimarka maçında oynamadığı (henüz forma giymedi mi?).
  - Mora'nın 10 numarayı kalıcı olarak alıp almadığı.
  - Williams-Barnett'in "Owen'dan sonra ikinci" rekoru (büyük ihtimalle Ngumoha'yla karıştı; kullanılmaz).
  - Sato'nun AFC Youth Player ödülü (bu turda yalnız Flashscore'un İspanyolca haberi).
  - Ngumoha için Iraola'nın "very special" sözü (TNT Sports, 25 Kas) bu turda bulunamadı.
  - Bayern–Lille sonucu (25 Kas).
  - Takvimler: FC 27 Future Stars (3 Şub), TOTY ve Winter Wildcards, Liga MX finali, Prêmio Brasileirão,
    Brasileirão son haftası (2 Ara).
  - Globe Soccer Emerging aday listesi.
  - Vitor Roque'nun doğum tarihi (Libertadores seçeneği (a) için).
  - MLS listesi için talep (yalnız autocomplete).
- **Proje belgeleri:**
  - `docs/FEASIBILITY-2026-11-23.md` (§3–§6);
  - `docs/TODO.md`: yayın düzeni, #160 kapak brief'i, "uncharted" kararı, veri boşluğu serisi;
  - `docs/CONTENT-STRATEGY-V2.md`: §3 dinlendirme ve lig tarafsızlığı, §8 18 yaş altı;
  - hafıza notu "AI player images": 7 kural.
