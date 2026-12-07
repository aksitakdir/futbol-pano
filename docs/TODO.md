# Scout Gamer — To-Do

Son güncelleme: 2026-12-07

Liste burada yaşar, hafızada değil. Tamamlananı silmeyin: işaretleyin, ay sonunda arşive taşıyın.
**Arşiv:** `docs/TODO-ARCHIVE.md` (7 Aralık'a kadarki tam liste, Ekim–Kasım maddeleri ve gerekçeleri).

---

## 🗓 Aralık takvimi (sahip onayı 5 Ara: haftada 3–4 yayın, kapakları sahip yapar)

Kural: veri yazıları tarihli "fotoğraf"tır, sürekli güncellenmez (sahip, 6 Ara). Yayın öncesi akşam `freshness-check diff`.

| Tarih | İş | Tür |
|---|---|---|
| Pzt 7 Ara | #145 Strikers FC 27 eki (aynı URL, --significant, sahip OK canlı yazı için) | güncelleme ✅ 7 Ara sabah yayında (zamanlanmış görev) |
| ~~Sal 8 Ara~~ **Pzt 7 Ara** | #161 Hollanda | ✅ **YAYINDA 7 Ara** (sahip kararıyla bir gün erken, --allow-unchecked: Steur/Martes Highlightly'de boş, maç kayıtlarından elle sayıldı). 7 Ara kontrolü: Nijstad diz sakatlığı (aylar), Read 15 ilk 11 + Excelsior golü, Martes son iki maç yedek; tarih 7 Ara. Kapak Smit, yazı içi Read + Hato (AI etiketli). Dizine ekleme istendi (sahip). seo-check temiz |
| Çar 9 Ara | Card vs Pitch #4: hafta sonu taramasından radar (Williams-Barnett ya da tarama adayı) | yeni |
| Cum 11 Ara | Morocco's Best Young Players Right Now (#179, pending, kuyrukta). Kanca değişti: CAF'ı Diomandé kazandı, U-17 Brezilya'ya elendi → "oylamayı kaybetti, kadroda kazandı" açısı. Kapak: Gessime Yassine (sahip yapacak). Brief: data/updates/179-brief.json. Perşembe snapshot + Cuma sabah diff | yazıldı |
| Pzt 14 Ara | #175 Golden Boy gala güncellemesi | güncelleme |
| Sal 15 Ara | #154 Central Midfielders tazelemesi | güncelleme |
| Çar 16 Ara | The Best Young Players in the Bundesliga Right Now (#180, pending, kuyrukta). Rakamlar 5 Ara (11 hafta): **Sal 15 Ara Highlightly ile tazele** (13. hafta 11–13 Ara sonrası; lead'deki "after eleven rounds" + tablo + iki tur kaldı ifadesi). Kapak: Nusa (sahip). Brief: data/updates/180-brief.json. Yayın sonrası, sahip OK ile: #42 (bundesliga-top-10-young-talents) → 301 yeni slug, next.config.ts:112 eski Türkçe slug da doğrudan yeniye | yazıldı |
| Per 17 Ara | #157 Sullivan güncellemesi | güncelleme |
| Cum 18 Ara | Ocak penceresi: akıllı transfer yapan kulüplerin genç hedefleri (Lane B) | yeni |
| Sal 22 Ara | #134 Premier League listesi tazelemesi | güncelleme |
| Çar 23 Ara | FIFA 22 wonderkids five years on (#181, pending, kuyrukta, slug fifa-22-wonderkids-five-years-on). Kohort Goal 21 Eki 2021, kural önceden (data/updates/fifa22/). 16/20 düzenli, 2/20 potansiyele ulaştı. Kart yok (veri yazısı). Kapak: sahip. Yayından önce: Vandevoordt dakikası (1.500'ü geçerse 17/20 + metin), Rovella/Musiala milli maç sayıları. Ölçü: 28 günde <300 gösterim → seri durur | yazıldı |
| Cmt 26 Ara | **Bench Age vs Pitch Age** (Tactics Lab, Kart 7 Şubat'tan öne alındı; sahip OK 6 Ara). Tarihli fotoğraf: sezon **6 Ara 2026'ya kadar**, PL/Serie A/Ligue 1/Eredivisie + Brasileirão'nun bitmiş sezonu. Çekim: `data/updates/pitch-age/pull.mjs` (zamanlanmış görev yok, sahip yazdıkça çalışır, günde ≤200 istek). 6 Ara: 200 istek, ~820 kaldı. Highlightly kullanılmayan yedeği ilk 11 sayıyor → 0 dakikalık 'starter'lar yedek sayılıyor; dakika toplamları sağlam, ilk 11 yaşı için kalan şüpheli taraflar dışarıda. Doğum tarihi: football-data, hedef dakikanın ≥%98'i | veri çekiliyor |
| Sal 29 Ara | Born in January, or September in England (#182, pending, kuyrukta, slug born-in-january-birth-month-football). 0 istek: football-data WC + 9 lig kadrosu (26 Kas) + FIFA U-17/U-20 2025 analizleri. Bulgular: oran U-17 2,6 → WC 1,4; 9 lig 5.057 oyuncu Ocak 558 / Aralık 296; İngiliz oyuncular Eylül 52 / Ağustos 23 (okul yılı). Kart/isim yok. Kapak: sahip (öneri: 12 aylık histogram). Analiz + brief: data/updates/born-in-january/. Yayından önce: FIFA 2026 U-17 analizi çıktıysa (geçen yıl 11 Ara) rakamlar eklenir | yazıldı |
| Çar 30 Ara | Every 2026 Young Player Award, and the FC 27 Card Behind Each Winner (#184, pending, kuyrukta, lists). 17 ödül (5 Ara), 4 oyuncu 8 ödül (Cubarsí, Yamal, Diomande, O'Reilly); kart = coğrafya farkı callout'u. Brief + notlar: data/updates/awards-2026/. **Yayından önce doldur:** K League (7 Ara), U-17 Altın Top (13 Ara), Brasileirão revelação, IFFHS (Ara ortası–sonu), Globe Soccer (28 Ara) → "Still to Come" bölümü tabloya dönüşür, sayılar (17, 8/17, 9 farklı) + SSS güncellenir. Kapak: sahip | yazıldı |

## 👤 Sahibin adımları ve kararları

- [ ] **Kapaklar:** Fas #179 (Cum 11 Ara, öneri Gessime Yassine) · Bundesliga #180 (öneri Nusa) · FIFA 22 #181 · Born in January #182 (öneri: 12 aylık histogram) · Ödüller #184 (öneri Cubarsí; Sullivan 17, kapakta yok).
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
- [ ] #148 Nico Paz: "Madrid geri aldı, Como'ya sattı" iddiası 19 Eki doğrulamasıyla çelişiyor. Çözülmeden sosyal/video yok.
- [ ] "Brazil Got 4.4 Years Younger" düzeltmesi (28,6 kaynakla tutmuyor; football-data 29,2).
- [ ] Brezilya listesi #135: Temmuz'dan beri tarihsiz, güncel rakamlarla yenileme (`--significant`).
- [ ] Next Generation #124: geri kalanı eski, toptan yenileme adayı.
- [ ] Porto radar slug'ında Türkçe "sezon".
- [ ] ~23 Ara: Arjantin listesinin yeni ilk cümlesini GSC'de 28 gün önceyle karşılaştır.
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
