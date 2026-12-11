# Morocco reel — review

Owner OK: 2026-12-11 (chat: "eline sağlık, onay, paketle ve kit kontrolünden geçir"), on the v2 render
out/morocco-generation-reel.mp4, watched next to the Netherlands reel.

Asked to change before packaging:
- descenders cut at 00:22 ("Maybe that's the real prize.": the wipe clipped the y and p). Fixed: the line has its own
  line height and padding, so the clip no longer cuts letters. Checked on the re-render at 22.6 s.
- voice-over: no changes.

v1 (10 Dec) was rejected; the reasons are in BRIEF.md and the v1 render is in _rejected-2026-12-11/.
X cut: x.html, recomposed for 1920x1080 (frame left, words right), same timeline and audio.

Second round, 11 Dec 2026 (owner: "çok beğendim ama ... siteye, içeriğe davet eden vurguyu çok az yapmıyor muyuz?"; approved
"loop'u kaybetmeden bunları yapabiliyorsan ben onaylıyorum"):
- the LED board now reads "MOROCCO · TEN AGED 21 OR UNDER · FULL LIST ON SCOUTGAMER.COM" for the whole film; it moves exactly
  one item in 26 s, so the loop holds (first vs last frame SSIM 0.973 Instagram, 0.977 X)
- the SOCIAL-STRATEGY 8.4 brand frame on every frame: gradient stripe, SG lockup left, THE LIST right
- closing card: "All ten, ranked." / "Who's No. 1? The clubs, the minutes, two deep cuts." / scoutgamer.com
- Instagram caption ends with "link in bio" (the owner confirmed the site link is in the bio)

Third round, 11 Dec 2026 (owner: "bugüne kadarki scout gamer postlarındaki standartlarımızı nerede kaybettik ... ne site adı ne kategori adı var";
approved "evet düzelt ve kur"):
- the house brand frame from the Remotion template, rebuilt as reels/_brand/brand-frame(.html|-wide.html) and mounted for
  the whole film: SG badge + "Scout Gamer" top-left, "LISTS" top-right (IBM Plex Mono), at the old positions (9:16 top 130 x 84,
  16:9 top 64 x 120). It replaces the ad-hoc top bar, which sat inside Instagram's own header zone.
- closing card: THE FULL READ / All ten, ranked. / Morocco's Best Young Players Right Now / FIGURES AS OF 10 DECEMBER 2026 / scoutgamer.com
- LED items widened (2600 px): the site line no longer runs into the next item (it overlapped in round two; missed then)
- loop: SSIM 0.974 Instagram, 0.977 X; no freezes; -13.4 LUFS

Fourth round, 11 Dec 2026 (owner: "logo lists etiketleri ile içerik bileşenleri zaman zaman üst üste gelince okunma görüntülenme
riski yaratabiliyor ... kurallarımızda bu da olsun"):
- brand-frame clear zone (9:16 y 90-250, 16:9 y 30-150): Instagram big shots moved 110 px down (Yassine's head had touched the
  Scout Gamer pill at 13.8-16.5 s, Bouaddi's hair ran against it at 0-5 s); Zabiri and Yassine now rise in from below instead of
  dropping through the zone; X cut: team-sheet header, "Morocco have a generation.", the 17 and the closing card moved below the zone
  (LISTS had sat on "DEC 2026").
- checked with scripts/brand-zone-sheet.mjs on both final files, every 0.2 s (130 strips each): nothing touches either pill.

Brand zone clear: yes 2026-12-11 (Instagram and X, brand-zone-sheet every 0.2 s)
