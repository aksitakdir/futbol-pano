# Scout Gamer — To-Do

Son güncelleme: 2026-12-16

Liste burada yaşar, hafızada değil. Tamamlananı silmeyin: işaretleyin, ay sonunda arşive taşıyın.
**Arşiv:** `docs/TODO-ARCHIVE.md` (7 Aralık'a kadarki tam liste, Ekim–Kasım maddeleri ve gerekçeleri).

---

## 🗓 Takvim (10 Ara'da verilere göre yeniden düzenlendi, sahip onayı)

**Dayanak:** GSC 3 ay (6 Eyl – 5 Ara), sayfalar yazılarla eşleştirildi: `docs/ARTICLE-THESES.md`.
Mevki listeleri tıklamaların %62'si (sayfa başı 163), ülke listeleri %34 (89). Radar tekil oyuncu %0,2 (12 yazı),
oyun kartı listeleri %0,5, etkinlik/ödül %1,4, lig listeleri %0,2. Oyun terimli sorgular 3 ayda 10 tıklama.
**Kural:** ana iş mevki + ülke listeleri (yeni ve tazeleme); her yazı futbol savıyla açılır, kart puanı başlığa ve
sava girmez (destekleyici blok olarak kalır). Haftada 3–4 yayın, kapaklar sahipten. Yayın öncesi akşam `freshness-check diff`.
Reel'ler ayrı mantık: CTA/keşif için A grubundan (`docs/ARTICLE-THESES.md` sonundaki sıra).

**Tazeleme kuralı (12 Ara, sahip onayı):** içerik sürekli tazelenmez; tarihli fotoğraf olarak kalır ("Figures as of …").
Bir yazı yalnız şu üç durumda tazelenir: (1) transfer penceresi kapandığında (Şubat başı, Eylül başı), yalnız trafik alan
yazılar ve yalnız `freshness-check diff` kulüp değişikliği gösteriyorsa; (2) yazıdaki bir olgu yanlışa döndüğünde (uzun
sakatlık, kulüp değişikliği, yaş sınırı aşımı); (3) GSC düşüş gösterdiğinde. Yaşı geçen oyuncu "Graduated" bölümüne girer.
12 Ara'daki altı ülke tazelemesi birikmiş borçtu (Temmuz–Ekim yazıları, yaz penceresi ve Dünya Kupası sonrası); etkisi
~9 Oca GSC ile ölçülür, sonraki tazelemeler o ölçüme göre karar verilir.

| Tarih | İş | Tür | Neden (veri) |
|---|---|---|---|
| ✅ 7 Ara | #145 Strikers FC 27 eki · #161 Hollanda | mevki · ülke | yayında |
| ✅ 8 Ara | #154 Central Midfielders tazeleme · #157 Sullivan | mevki · radar | yayında |
| ✅ 9 Ara | #185 Cissè | radar | yayında (radar serisi burada durur, aşağıya bak) |
| **Per 10 Ara** | #179 Fas: freshness snapshot (akşam) | — | yarınki yayın için |
| **Cum 11 Ara** | **#179 Morocco's Best Young Players** (pending, kuyrukta). Kapak: sahip (öneri Gessime Yassine). Sabah diff | ülke | ülke listesi = sayfa başı 89 tıklama |
| ✅ 15 Ara (14 Ara planlıydı) | GSC yeniden ölçüm (sahip export alır: 7g + 28g + 3a) | ölçüm | 8 Ara canonical + CB/Strikers giriş değişikliği |
| ~~Sal 15 Ara~~ | **#144 İspanya tazeleme: YAPILDI 12 Ara** (--significant). 21 ve altı korundu; Salinas, Jon Martín, Virgili girdi; Samu, Fer López, Fresneda "Graduated" bölümünde. Brief: `data/updates/refresh-144/144-brief-2026-12-12.json` | ülke | 28 gün sonra (~9 Oca) GSC ile ölç |
| ~~Cum 18 Ara~~ | **#142 Fransa tazeleme: YAPILDI 12 Ara** (--significant). 21 ve altı; Jacquet, Ethan Mbappé, Canvot, Fofana girdi; Cherki "Graduated", Ndjantou ve Vaz "Lost Ground". Yoro 5 Ara'da sakatlandı (en az 6 hafta). Brief: `data/updates/refresh-142/142-brief-2026-12-12.json` | ülke | 28 gün sonra (~9 Oca) GSC ile ölç |
| ~~Sal 22 Ara~~ | **#133 Almanya: BAŞTAN YAZILDI 12 Ara** (--significant). Dünya Kupası son 32 (Paraguay) + Klopp çerçevesi; 21 ve altı 8 oyuncu (Baum, Karl, El Mala, Mohya, Coulibaly, Jeltsch, Bischof, Ibrahimović); Wirtz, Musiala, Pavlović, Woltemade "Graduated". Brief: `data/updates/refresh-133/133-brief-2026-12-12.json` | ülke | 28 gün sonra (~9 Oca) GSC ile ölç |
| İPTAL (yazı 15 Ara'da yenilendi) | Arjantin giriş cümlesi ölçümü (25 Kas değişikliği, 28 gün) | ölçüm | en güçlü ülke sorgusu (1.727 gösterim) |
| ~~Sal 29 Ara~~ | **Born in January (#182): YAYINDA 13 Ara.** Kapak sahibin Midjourney görseli (2008 formaları); içte marka çerçeveli grafik (`reels/_charts/birth-month`, reel kaynağı). Ayın tek deneme yazısı: 28 günde (~10 Oca) ölçülür. Gelen iç link yok: karar bekliyor | veri (deneme) | — |
| ~~Oca 1. hafta~~ | **#141 Japonya tazeleme: YAPILDI 12 Ara** (--significant). 21 ve altı 6 oyuncu (Shimamoto, Saito, Ishiwatari, Kosugi, Kita, Nakajima); Suzuki, Takai, Fukui "Graduated"; Ichihara, Hiraga, Sato "Lost Ground". Brief: `data/updates/refresh-141/141-brief-2026-12-12.json` | ülke | 28 gün sonra (~9 Oca) GSC ile ölç |
| ~~12 Ara~~ | **#163 İtalya tazeleme: YAPILDI 12 Ara** (--significant). Aynı 10 oyuncu, dakikalar 1.242 → 3.697; Esposito 8 gol, Cissè 10 gol, Leoni U21'de döndü. Brief: `data/updates/refresh-163/163-brief-2026-12-12.json` | ülke | 28 gün sonra (~9 Oca) GSC ile ölç |
| ~~12 Ara~~ | **#155 Portekiz tazeleme: YAPILDI 12 Ara** (--significant). Aynı 9 oyuncu; kalan iki oyuncu (Simões 98, Martim 375 dk) kulüplerinin sattığı herkesten az oynadı. Brief: `data/updates/refresh-155/155-brief-2026-12-12.json` | ülke | 28 gün sonra (~9 Oca) GSC ile ölç |
| ~~15 Ara~~ | **#44 Arjantin: BAŞTAN YAZILDI 15 Ara** (--significant; yanlış olgu: altı oyuncunun dördünün kulübü eskiydi). 21 ve altı 8 oyuncu (Prestianni, Ovando, Mastantuono, Echeverri, Andrada, Delgado, Aranda, Regiardo). Brief: `data/updates/refresh-44/44-brief-2026-12-15.json` | ülke | ~12 Oca GSC ile ölç |
| **Oca 2. hafta** | **Yeni ülke listesi #1** (sahip seçer: Belçika / ABD / Hırvatistan / Danimarka / Kolombiya / Uruguay) | ülke (yeni) | tür ortalaması 89 tıklama/sayfa |
| ⏸ Oca 2. hafta | **#169 Defenders tazeleme: BEKLEMEDE** (9 Oca GSC ölçümüne kadar; tazeleme kuralına bak) (29 Eki verisi) | mevki | 49 tıklama; "best young defenders" 1.226 gösterim |
| **Oca 3. hafta** | **Yeni ülke listesi #2** · ⏸ **#168 Wingers tazeleme: BEKLEMEDE** (9 Oca ölçümüne kadar) (savı B: puan ≥75 ile seçilmiş küme, futbol savıyla yeniden kurulur) | ülke · mevki | — |
| Oca | **#146 Full-Backs teşhis**: mevki listesi ama GSC'de full-back sorgusu 0 tıklama/21 gösterim; savı bir puana (77) dayanıyor. Neden sıralanmadığına bakılır, sonra yeniden yazım kararı | mevki | tek başarısız mevki listesi |

**Rafa kalkanlar (sahip isterse geri döner; yazılmış olanlar kuyrukta bekler):**
- #180 Bundesliga listesi (yazıldı): lig listeleri sayfa başı 2 tıklama. Oyuncuları Almanya tazelemesine girdi olur. #42 yönlendirmesi de onunla bekler.
- #134 Premier League tazelemesi: 3 tıklama / 723 gösterim.
- #181 FIFA 22 wonderkids (yazıldı): oyun kökenli; oyun kartı yazıları sayfa başı 6 tıklama, oyun terimli sorgular 10 tıklama.
- #184 Ödüller "…and the FC 27 Card Behind Each Winner" (yazıldı): başlık ve sav kart; etkinlik türü sayfa başı 6 tıklama.
- #175 Golden Boy gala güncellemesi: etkinlik, 35 tıklama.
- Lane B transfer yazısı (18 Ara): transfer yazıları GSC'de görünmüyor.
- Bench Age vs Pitch Age (26 Ara): veri yazısı, ~525 istek daha gerekiyor; Born in January'nin ölçümünden sonra karar.
- Radar tekil oyuncu yazıları ("Card vs Pitch" serisi): 12 yazı, 3 ayda 5 tıklama. Yeni radar yazısı açılmaz.

## 👤 Sahibin adımları ve kararları

- [x] **Kapaklar:** Fas #179 · Born in January #182 (13 Ara, sahibin Midjourney görseli). Rafa kalkanlar (Bundesliga, FIFA 22, Ödüller) kapak beklemiyor.
- [ ] **Yaş kararı (İspanya/Fransa tazelemesi için):** 22'ye girenler notla kalsın mı, Cherki (23) çıksın mı.
- [ ] **Yeni ülke listeleri:** Ocak için iki ülke seç (aday: Belçika, ABD, Hırvatistan, Danimarka, Kolombiya, Uruguay).
- [ ] **GitHub deposu herkese açık:** TODO, plan belgeleri, GSC rakamları okunabiliyor. Settings → Danger Zone → Private (Vercel Hobby gizli depodan deploy eder).
- [ ] **Site fontları:** Mayıs'tan beri Space Grotesk / Inter Tight / IBM Plex Mono uygulanmıyor. Düzeltme tek satır, bütün sitenin görünümünü değiştirir (ayrıntı arşivde, "Site fontları").
- [ ] **Vercel Pro:** Dictumus ücretli paketleri (Oca–Şub 2027) ya da AdSense'ten önce.
- [ ] İsteğe bağlı: Vercel'de "Needs Attention" değişkenlerini Sensitive türe çevir.
- [ ] Footer/hub kararları: yazı sayfalarında 32 footer linki yerine 6 "More in" + hub linki; MOST READ; /articles indekslensin mi (arşiv, "Doğru çözüm").
- [ ] "| Scout Gamer | Scout Gamer" başlık tekrarı (Transfers / Arena).

## 🔧 Bende — açık işler

**Veri hatları**
- [ ] Bench Age vs Pitch Age çekimi: ~525 maç kaldı, sahip yazdıkça günde ≤200 istek (`data/updates/pitch-age/pull.mjs`). Doğum tarihi eşleşmesi kulüp bazına çekilecek (hedef dakikanın ≥%98'i).
- [ ] Talent vs Trust (Cum 8 Oca): bekleyen yok; hatalı/boş maçların 48 saatlik ikinci denemesi, sonra `derive`.
- [ ] Kendry Páez'in kulübü taramalar arasında farklı (River Plate / Chelsea U21): kullanmadan doğrula.

**Yayındaki içerik**
- [ ] **GSC 15 Ara bulgusu:** haftalık tıklama 246 (2–8 Kas) → 94 (16–22 Kas) → 125 (7–13 Ara); Google kasım core güncellemesiyle (10–24 Kas) çakışıyor. Centre-Backs 48 → 12, Strikers 48 → 17 tık/hafta.
- [x] **#145 Strikers: BAŞTAN YAZILDI 16 Ara** (--significant). Sav: golleri ünlü isimler atmıyor. Varela, Zabiri, Esposito, Lankshear, Chiakha, Kostoulas, Hall, Stepanov. Varela 30 Oca'da, Zabiri 23 Şub'da 22 olur. ~13 Oca GSC ile ölç. Brief: `data/updates/refresh-145/145-brief-2026-12-16.json`.
- [x] **Donmuş kartlar (16 Ara):** #44, #133, #141, #142, #144, #145 tazelendi ama kartları FC 26'da kalmıştı; FC 27 ile yeniden donduruldu. Bir yazı yeni oyunun puanlarıyla yenilenince `data/card-snapshots.json` girdisi de yenilenmeli.
- [x] **Uydurma puanlı kartlar (16 Ara):** EA'nın puanlamadığı oyunculara maç istatistiğinden puan üreten yol (player_cache, BSD, API-Football) kaldırıldı; kart yalnız EA puanı gösterir, yoksa "No EA FC rating". 11 yazıda 13 kart düzeldi; Mourinho'nun oyuncu kartı (#111) silindi.
- [x] **#131 Next Messi · #132 Argentina's Wonderkids (radar):** 21 olgu düzeltmesi yayında, 16 Ara (--significant). Düzeltmeler: `data/updates/refresh-44/radar-edits-2026-12-15.json`.
- [ ] **14 Ara: GSC yeniden ölçüm** (sahip export alır: son 7 gün + son 28 gün + 3 ay). Karşılaştırma: güncelleme bittikten sonraki hafta (1–7 Ara) vs başlamadan önceki hafta (3–9 Kas); 8 Ara'daki iki değişikliğin etkisi: ana sayfa canonical / (Mayıs'tan beri /index'ti) ve Centre-Backs + Strikers giriş cümleleri (snippet cevabı vermesin, --minor). Arjantin'in 25 Kas giriş değişikliği ~23 Ara'da ayrı ölçülür.
- [ ] #148 Nico Paz: "Madrid geri aldı, Como'ya sattı" iddiası 19 Eki doğrulamasıyla çelişiyor. Çözülmeden sosyal/video yok.
- [ ] "Brazil Got 4.4 Years Younger" düzeltmesi (28,6 kaynakla tutmuyor; football-data 29,2).
- [ ] Brezilya listesi #135: Temmuz'dan beri tarihsiz, güncel rakamlarla yenileme (`--significant`).
- [ ] Next Generation #124: geri kalanı eski, toptan yenileme adayı.
- [ ] Porto radar slug'ında Türkçe "sezon".
- [x] ~~23 Ara Arjantin ilk cümle ölçümü~~: iptal, yazı 15 Ara'da baştan yazıldı (~12 Oca ölçülür).
- [ ] CIES ve FIFA izin e-postaları (taslak bende).

**Kod**
- [ ] Ara başlıklarda ham `**` (sections-json-body header renderer).
- [ ] Kart kapak görselleri tam boy yükleniyor (/lists ~13 MB) → küçük önizleme boyutları.
- [ ] Güvenlik: bekleyen yazılar herkese açık anahtarla okunabiliyor → RLS (önizleme için sunucu tarafı istemci; dikkatli iş).
- [ ] P4 Transfers hub'ı sunucuda (boş /transfers/lists ve /transfers/radar → /transfers'a 301) · P5 footer standarda · P6 temizlik (`/en/radar` çift yönlendirme, tarih saat dilimi, çift Andrey Santos satırı).
- [ ] WC 2026 ölü kod temizliği (ayrı commit; veri modülleri ve wc_squad_players kalır).
- [ ] CLAUDE.md sapmaları (tek cron, service-role client).
- [ ] Core Web Vitals ölçülmüyor (Speed Insights yok) · GSC ingest script'i.

**Video**
- [ ] **Sosyal sinyal (8 Ara):** Hollanda reel'i (v3, döngü, 9:16 tam kadraj) ilk kez takipçi olmayan 7–8 hesaptan beğeni aldı. Insights rakamları (erişilen hesaplar, takipçi olmayan oranı, izlenme süresi, döngü/tekrar) sahipten; 14 Ara GSC değerlendirmesiyle birlikte kayda geçer.
- [ ] Yeni video üretim süreci denemesi (7 Ara başladı): eski Remotion hattı (`video/`) yeni makinede rafta.

## 🎲 Dictumus

- [ ] Banner testi canlıda 18 Kas'tan beri: 4. hafta ara kontrol **≈16 Ara**, 8. hafta karar **≈13 Oca 2027** (`docs/dictumus/BANNER-SLOTS.md` §5; GA4 dictumus_view/dictumus_click).
- [ ] Stokta: kart/sayfa/menü kodu (`git stash` "dictumus-placements" + `docs/dictumus/dictumus-placements.patch`); sahip Dictumus kimliğiyle tasarımları verince `docs/dictumus/DESIGN-SLOTS.md` §7.
- [ ] Apple onaylanınca App Store linki (`lib/dictumus.ts`).
- [ ] Sahip karar verirse: "Scout Gamer vs You" turnuvası · Dictumus'ta UTM ölçümü.

## ⚪ Park halinde

- Newsletter "The Deep Cut": kayıt formu **en son** adım.
- Kapının boşluğu: kartı olmayan oyuncular hakkındaki düz metin iddiaları denetimsiz (Chilwell vakası).
- #5 `Kodaisano` slug'ı konvansiyona aykırı (düzeltilirse 308 gerekir).
- Reklam (AdSense/Journey/Raptive): ayda ~10 bin ziyarette yeniden bak.
- Kadın futbolu kapsamı.
- Yazı tiplerini projeye gömmek (Google Fonts build hatası).
