# Yeni makineye taşıma: plan ve fizibilite (6 Ara 2026)

Durum: **taslak, sahip onayı bekliyor.** Bu belgedeki hiçbir adım henüz uygulanmadı.

## 0. Özet

Taşıma **yapılabilir ve düşük riskli.** Site, veritabanı, sosyal hesaplar ve dış servisler bulutta. Bu makinede
duran şey yalnızca yerel çalışma ortamı. Kayıp riski yalnız dört yerde:

1. Git'e girmemiş değişiklikler (40 dosya: değişmiş + izlenmeyen),
2. git'in görmezden geldiği yerel klasörler (`.env.local`, video çıktıları, önbellek, yedekler),
3. Claude tarafı (hafıza, oturum geçmişi, zamanlanmış görevler, ayarlar),
4. **zamanlanmış görevlerin iki makinede aynı anda çalışması** (çift yayın riski).

Bu dördü kapatılınca geriye dönük kayıp olmaz. Tahmini süre: hazırlık ~1 saat, kopyalama 30–60 dk (çoğu 1,8 GB
video çıktısı), yeni makinede kurulum ve doğrulama ~1–2 saat.

## 1. Ne nerede duruyor (envanter, 6 Ara)

### 1.1 Zaten güvende (bulutta, taşıma gerektirmez)

| Varlık | Nerede | Not |
|---|---|---|
| Site kodu | GitHub `aksitakdir/futbol-pano` (main = origin/main, push edilmemiş commit yok) | Herkese açık repo |
| Canlı site | Vercel | Yeni makineden deploy için yalnız GitHub push yeterli |
| Yazılar, oyuncular, kuyruk dışı tüm veri | Supabase | Makineden bağımsız |
| Cron (`/api/cron/transfer-wire`) | Vercel | Makineden bağımsız |
| Sosyal hesaplar (IG, X), Midjourney, ElevenLabs, Highlightly, football-data, YouTube API | Her biri kendi hesabında | Yalnız anahtarlar taşınır (§1.2) |
| Claude hesabı ve aboneliği | Anthropic | Yeni makinede aynı hesapla giriş |

### 1.2 Yalnız bu makinede (kaybolursa geri gelmez)

| Varlık | Boyut | Neden önemli |
|---|---|---|
| **Commit edilmemiş değişiklikler** (40 dosya: video kodu, `data/updates/*`, `data/freshness/*`, `data/publish-queue.json`, `docs/TODO.md`, 4 plan belgesi, 2 script) | küçük | Kuyruk, brief'ler, Aralık takvimi, video kodundaki son düzeltmeler. **En kritik kalem.** |
| `git stash` (dictumus-placements, 17 Kas) | küçük | Kopyası `docs/dictumus/dictumus-placements.patch`'te de var |
| `.env.local` (12 anahtar: Supabase ×3, Anthropic, YouTube, cron, admin şifresi, BSD, football-data, Highlightly + cap, ElevenLabs) | 1 KB | **Gizli.** Git'e ve sohbete asla girmez; elden taşınır |
| `.claude/settings.local.json` | küçük | Bu projenin izinleri |
| `video/out/` (render edilmiş videolar, `ready-to-post/`) | **1,8 GB** | Geçmiş sosyal içerik |
| `social-out/` (kartlar, kopyalar) | 92 MB | Geçmiş sosyal içerik |
| `video/public/backdrops/` + `video/public/players/` | 3,7 MB | Sahibin Midjourney/çizim görselleri |
| `data/highlightly-cache/` (football-data kadroları dahil) | 14 MB | Yeniden çekmek istek harcar; Born in January analizi buna dayanıyor |
| `backups/` (canlı yazı düzeltme öncesi DB yedekleri) | 5,4 MB | Geri alma kaydı |

Yeniden üretilebilir, taşınmaz: `node_modules/`, `video/node_modules/`, `.next/`, `tsconfig.tsbuildinfo`, `.DS_Store`.

### 1.3 Claude tarafı (`~/.claude/`)

| Varlık | Boyut | Not |
|---|---|---|
| Hafıza (`projects/-Users-ozgunozsoy-futbol-pano/memory/`, 34 dosya) | küçük | Kurallar, kararlar, referanslar. **Kaybı en pahalı kalem** |
| Oturum geçmişleri (aynı klasörde 47 `.jsonl` + alt klasörler) | 1,2 GB | Geriye dönük konuşma kaydı |
| Zamanlanmış görevler (`scheduled-tasks/`, 11 görev; 4'ü açık) | küçük | Aşağıda §3 |
| Proje skill'i `scout-editor` | repo içinde (`.claude/skills/`) | Git ile gelir |
| `~/.claude/settings.json`, eklentiler | küçük | Yeniden kurulabilir |

**Önemli tuzak:** Claude hafıza klasörünün adı proje yolundan türetiliyor (`-Users-ozgunozsoy-futbol-pano`). Yeni
makinede kullanıcı adı ya da klasör yolu farklıysa klasör adı da farklı olur ve hafıza "boş" görünür. Çözüm: yeni
makinede proje bir kez açılır, oluşan klasör adı görülür, eski içerik o ada kopyalanır.

### 1.4 Makineye bağlı ayrıntılar

- Bu makine: macOS 13.7.8, **Intel (x86_64)**, Node 24.14.0, npm 11.9.0. `gh` CLI yok; push terminalden.
- Video hattı macOS 13 yüzünden Swift/AVFoundation kodlayıcısı kullanıyor (`video/scripts/swift.mjs`, `*.swift`).
  Yeni makine **Apple Silicon** ise `node_modules` yeniden kurulmalı (kopyalanmamalı); Swift kodlayıcısı yeni macOS'ta
  da çalışmalı, ama ilk render'la doğrulanır. **Windows/Linux ise** video hattı uyarlama ister (Swift yok).
- 11 zamanlanmış görev dosyası `/Users/ozgunozsoy/...` yolunu sabit yazıyor; ayrıca `docs/FEASIBILITY-2026-11-23.md`
  ve `data/updates/born-in-january/*.mjs`. Kullanıcı adı aynı kalırsa değişiklik gerekmez.
- `tahmin-ligi-gunluk-yedek` (pazar, Dropbox'a yedek) bu projeye değil Dictumus'a ait; o proje klasörü ayrıca taşınır.

## 2. Önerilen yöntem

**Git ile kod + şifreli harici kopya ile geri kalanı.** Migration Assistant (Apple'ın tam makine aktarımı) da olur
ama eski makinenin gereksiz yükünü taşır ve Intel → Apple Silicon geçişinde `node_modules` gibi mimariye bağlı
dosyaları bozuk getirir. Seçici taşıma daha temiz.

Seçenekler:

| Yöntem | Artı | Eksi |
|---|---|---|
| **A. Seçici (önerilen)**: git + harici disk/AirDrop ile ignored klasörler + `~/.claude` | Temiz kurulum, mimari sorunu yok, neyin taşındığı belli | ~1 saat el işi |
| B. Migration Assistant | Tek tık, her şey gelir | Intel→ARM'de `node_modules` bozuk, eski yükler gelir; yine de doğrulama gerekir |
| C. Yalnız git + bulut | En hızlı | `.env.local`, 1,8 GB video, hafıza, geçmiş kaybolur. **Kabul edilemez** |

## 3. Zamanlanmış görevler: çift yayın riski

Açık görevler: `publish-slot` (sal+cum 09:00, **canlıya yayın yapar**), `publish-precheck` (pzt+per 20:00),
`golden-boy-watch` (her gün 09:10), `strikers-fc27-addendum-publish` (tek sefer, **Pzt 7 Ara 09:00, canlı yazıyı
değiştirir**), `tahmin-ligi-gunluk-yedek` (pazar, Dictumus).

Bu görevler masaüstü uygulamasının açık olduğu makinede çalışır. İki makinede de açık kalırlarsa **aynı yazı iki kez
yayına alınabilir.** Kural: eski makinede kapat → yeni makinede aç; ikisi asla aynı anda açık olmaz.

## 4. Zamanlama: hangi gün

Takvimdeki dokunulmaz anlar: Pzt 7 (Strikers eki + akşam ön kontrol), Sal 8 (Hollanda yayını), Per 10 akşam
(ön kontrol), Cum 11 (Fas yayını), Pzt 14 (Golden Boy), Sal 15 (Bundesliga tazeleme + Central Mids).

**Önerilen pencere: Cumartesi 12 – Pazar 13 Aralık.** Cuma yayını bitmiş olur, pazartesiye kadar zamanlanmış yayın
yok. Alternatif: Çarşamba 9 Ara öğleden sonra (Card vs Pitch #4 yayından sonra).

## 5. Adım adım

### Aşama 1: Eski makinede hazırlık (~1 saat)

1. **Commit + push** (sahip OK ile): 40 değişikliğin hepsi gözden geçirilir. Gizli dosya olmadığı kontrol edilir
   (`.env*` zaten ignore'da) ve tek toplu commit atılır. Böylece kuyruk, brief'ler, TODO ve video kodu GitHub'da.
2. Stash'in patch kopyasının güncel olduğu doğrulanır (ya da stash bir dala alınıp push edilir).
3. Envanter dosyası yazılır: her taşınacak klasörün dosya sayısı + toplam boyutu + sağlama (checksum) listesi.
   Yeni makinede aynı komutla karşılaştırılır. "Kayıp yok"un kanıtı bu.
4. Taşıma paketi (harici disk ya da AirDrop):
   - `futbol-pano/.env.local`, `.claude/settings.local.json`
   - `video/out/`, `social-out/`, `video/public/`, `data/highlightly-cache/`, `backups/`
   - `~/.claude/projects/-Users-ozgunozsoy-futbol-pano/` (hafıza + geçmiş), `~/.claude/scheduled-tasks/`,
     `~/.claude/settings.json`
   - Dictumus proje klasörü (ayrı)
   `.env.local` içeren paket şifreli disk imajında taşınır (macOS Disk İzlencesi, AES-256), bulut sürücüye konmaz.
5. Zamanlanmış görevler eski makinede **kapatılır** (son yayın görevi çalıştıktan sonra).

### Aşama 2: Yeni makinede kurulum (~1 saat)

1. Node 24 (aynı ana sürüm), git, Claude masaüstü uygulaması; aynı Claude hesabıyla giriş.
2. `git clone https://github.com/aksitakdir/futbol-pano.git` → mümkünse **aynı yol**: `/Users/<kullanıcı>/futbol-pano`.
3. Paketteki ignored klasörler ve `.env.local` yerine konur.
4. `npm install` ve `cd video && npm install` (kopyalamak yerine yeniden kurulum).
5. Claude: proje bir kez açılır, `~/.claude/projects/` altında oluşan klasör adı kontrol edilir, hafıza + geçmiş
   o ada kopyalanır. Zamanlanmış görevler kopyalanır, yollar farklıysa güncellenir, **kapalı** bırakılır.
6. GitHub'a push yetkisi (kişisel erişim token'ı ya da SSH anahtarı) yeni makinede sahip tarafından kurulur.

### Aşama 3: Doğrulama (~30–60 dk) — hepsi geçmeden eski makine silinmez

| Kontrol | Komut / yöntem | Geçme ölçütü |
|---|---|---|
| Dosya bütünlüğü | Aşama 1/3'teki sağlama listesi yeniden üretilip karşılaştırılır | Fark yok |
| Build | `npm run build` | Hatasız |
| SEO kapısı | `next build && next start -p 3001` + `node scripts/seo-check.mjs http://localhost:3001` | Temiz |
| Veritabanı | Kuyruktaki yazılar okunur (anon + service role) | #161, #179–#182, #184 görünür |
| Yayın kapısı | `node scripts/scout-publish.mjs <brief> --dry` (örn. 184) | preflight OK |
| Highlightly | `scripts/highlightly.mjs` önbellekten bir okuma + günlük sayaç | Sayaç kaldığı yerden |
| Video hattı | Mevcut bir veriyle kısa bir render | MP4 oynuyor, ses var |
| Claude hafızası | Yeni oturumda "kuralları say" | Türkçe yanıt, yayın onayı kuralı vb. hatırlanıyor |
| Zamanlanmış görevler | Liste görünür, yollar doğru | Sonra açılır |
| Push | Küçük bir commit (örn. bu belgenin "uygulandı" notu) | GitHub'a gider, Vercel deploy olur |

### Aşama 4: Devir

1. Yeni makinede zamanlanmış görevler açılır; ilk `publish-precheck` çalışması izlenir.
2. Eski makine **en az 2 hafta** dokunulmadan bekler (geri dönüş yolu). Sonra silinir.

## 6. Riskler ve önlemler

| Risk | Olasılık | Etki | Önlem |
|---|---|---|---|
| Çift yayın (görevler iki makinede açık) | Orta | Yüksek | §3 kuralı; açma/kapama tek adımda, kontrol listesiyle |
| `.env.local` sızıntısı | Düşük | Çok yüksek | Şifreli imaj, buluta ve sohbete konmaz; taşıma sonrası imaj silinir |
| Hafıza yeni makinede görünmüyor | Orta | Orta | §1.3 klasör adı kontrolü |
| Intel→ARM `node_modules` / video kodlayıcı sorunu | Orta | Düşük | Yeniden kurulum + ilk render testi |
| Commit edilmemiş iş kaybı | Düşük | Yüksek | Aşama 1 adım 1 ilk iş |
| Scratchpad (`/private/tmp/...`) kaybı | Kesin | Düşük | Kalıcı kopyalar zaten `data/updates/`'te; iptal edilen RNC araştırması hariç |
| Takvim kayması | Düşük | Orta | §4 penceresi |

## 7. Sahibin kararları

1. Yeni makine: macOS mi (Apple Silicon mı Intel mi), Windows mu, Linux mu? Kullanıcı adı aynı mı olacak?
2. Pencere: Cmt 12 – Paz 13 Ara mı?
3. Toplu commit + push (Aşama 1/1) için OK.
4. Oturum geçmişleri (1,2 GB) taşınsın mı, yoksa yalnız hafıza mı?
5. Dictumus klasörü aynı seferde mi taşınsın?

## Sonradan öğrenilenler (8 Ara 2026, taşımadan sonra)

- **GitHub girişi gelmedi.** Eski Mac git şifresini anahtar zincirinde (osxkeychain) tutuyordu; yeni Mac'te kayıt yoktu ve `git push` "could not read Username" ile düştü. Taşıma kontrolünde yalnız `git fetch` denendi; depo herkese açık olduğu için fetch girişsiz çalışır, eksik görünmedi. Düzeltme: `gh auth login` + `gh auth setup-git` (8 Ara). **Kontrol listesine:** taşımadan sonra `gh auth status` ve gerçek bir push.
- **Standartlar taşındı ama uygulanmadı.** Hafıza, belgeler ve paylaşım setleri eksiksiz geldi; ilk video işi yeni araçlarla (HyperFrames) yapılırken `POSTS.md` ve SOCIAL-STRATEGY §8 açılmadı. Düzeltme: `scripts/kit-check.mjs` + PreToolUse hook + `social-kit` skill'i (f1c9ac9). **Kontrol listesine:** yeni makinede ilk iş, kapıların (preflight, seo-check, kit-check) bir kez elle çalıştırılması.
