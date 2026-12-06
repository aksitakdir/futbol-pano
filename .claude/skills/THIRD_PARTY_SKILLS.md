# Dışarıdan alınan skill'ler

Bu klasördeki skill'lerin bir kısmı açık kaynak depolardan, sabit bir sürüm olarak kopyalandı.
Kendiliğinden güncellenmezler. Güncellemek için aynı depodan yeni sürümü inceleyip tekrar kopyalayın.

| Skill klasörleri | Kaynak | Commit | Lisans | Alındığı tarih |
|---|---|---|---|---|
| threejs-fundamentals, threejs-geometry, threejs-materials, threejs-lighting, threejs-textures, threejs-animation, threejs-loaders, threejs-shaders, threejs-postprocessing, threejs-interaction, threejs-performance, threejs-react-three-fiber, threejs-asset-pipeline | https://github.com/CloudAI-X/threejs-skills | 0e181866f095b5f06d005133876e926515390d95 | MIT | 2026-12-06 |
| webgl-threejs-animation (orijinal adı: threejs-animation), particle-system, shader-glsl | https://github.com/iart-ai/webgl-animation-skills | 0041933813688c357804f7b13dcb85095c5a3210 | MIT | 2026-12-06 |
| hyperframes, hyperframes-cli, hyperframes-registry, media-use, remotion-to-hyperframes, reverse-any-video | https://github.com/heygen-com/hyperframes (v0.10.15) | d0472870e7be9813b95e80baaecff6f37f725693 | Apache-2.0 | 2026-12-06 |

HyperFrames notları:
- Alınmayanlar: `style-sampling` (HeyGen Pro aboneliği istiyor), `figma`, `slideshow`.
- Kullanım verisi gönderimi `.claude/settings.local.json` içindeki `HYPERFRAMES_NO_TELEMETRY=1` ile kapalı.
- Ücretli HeyGen servisleri kullanılmaz; kural `video/CLAUDE.md` içinde.

Not: iart-ai paketindeki `threejs-animation`, CloudAI-X paketindeki aynı isimli skill ile çakışmasın diye
`webgl-threejs-animation` olarak yeniden adlandırıldı (klasör adı ve SKILL.md içindeki `name` alanı).
