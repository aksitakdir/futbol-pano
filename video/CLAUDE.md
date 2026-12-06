# video/ — Scout Gamer social videos

Videos are built with **Remotion** (`npm run studio`, `npm run render`). That pipeline stays
the default until a decision is made to move.

## ElevenLabs MCP (since 2026-12-06)

The hosted ElevenLabs MCP (`https://api.elevenlabs.io/v1/mcp`, OAuth) is added for this
project in local scope. Every generation spends the workspace's credits, and the owner does
not want to buy more. Before any call that generates audio, images or video, say what it will
make and roughly how many credits, and wait for a yes. Every `mcp__elevenlabs` tool is set to
"ask" in `.claude/settings.local.json`, so approval prompts are expected. Reuse existing
`out/<slug>/vo/*.mp3` and `music.mp3` before generating anything new.

## HyperFrames pilot (since 2026-12-06)

HyperFrames skills (`hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`,
`remotion-to-hyperframes`, `reverse-any-video`) live in `../.claude/skills/`, pinned to
v0.10.15. HyperFrames is Apache-2.0; Remotion needs a paid company license for companies
with more than 3 people, which is the reason to evaluate it.

Rules for the pilot:

- Build HyperFrames videos side by side in their own folder (e.g. `video/hyperframes/<name>/`);
  do not delete, rewrite or port the Remotion compositions unless the user asks.
- **No paid HeyGen services.** Do not run `hyperframes auth login`, cloud render, `share`,
  or any `media-use` generation that spends HeyGen credits. Use local rendering and free,
  local tools only. If a step would need a HeyGen account or credits, stop and ask.
- Telemetry stays off (`HYPERFRAMES_NO_TELEMETRY=1`, set in `.claude/settings.local.json`).
- Pin the CLI version when running it: `npx hyperframes@0.10.15 ...`, so the CLI matches
  the pinned skills.
