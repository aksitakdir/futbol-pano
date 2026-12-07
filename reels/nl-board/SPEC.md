GOAL:    the viewer leaves knowing "the Dutch league used to sell at 19 — six of these ten stayed", and wants the full list
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps (Instagram Reels; 16:9 cut for X later)
TIME:    30 s x 30 = 900 frames; the voice-over (27.8 s, Brian, ElevenLabs v4, take 1) is the clock
LOOK:    the medium is a station split-flap board.
         ground #0c1116 (site ink-900) with the site's -45° hatch at 5%; board panel #141a21, 2 px border #232b34;
         flap cell #1c232b with a 1 px hinge line #0c1116 across the middle, text #eef1f4;
         accent ONE colour: Dutch orange #ff7a1a, only on STAYING, the strike through "SELLS AT 19" and the "6";
         brand emerald→cyan gradient only on the end-card SG tile.
         display: Space Grotesk 700 (assets/fonts), headline 76 px / -2% tracking; flap text Space Grotesk 600 30 px uppercase;
         captions Space Grotesk 600 36 px on #0c1116 at 80%.
OBJECTS: the board (rows of single-character flaps, PLAYER | NOW columns); the owner's painted illustrations of Smit and Read
MOTION:  flaps change character every 2 frames while spinning, each change squashes the cell to scaleY 0.55 and back;
         rows settle on the word that names them (±2 frames); enter ease power3.out 12 frames, exit power2.in 8 frames
SHOTS:
  0–16.6 s   BOARD. Frame 0: headline "THE DUTCH LEAGUE / SELLS AT 19" + ten surnames, NOW column spinning.
             3.2 s NOW column settles to "·". 11.0/11.88/13.12/13.96 s: HATO→CHELSEA, STEUR→NEWCASTLE,
             ROTS→HOFFENHEIM, MILAMBO→BRENTFORD, each on its word, then dimmed. 15.0–15.4 s: six rows spin to STAYING
             together, orange. 15.6 s: orange strike through "SELLS AT 19".
  16.6–20.0  SMIT. Illustration full width (y 300–905); one flap row SMIT · STAYING; "AZ · contract to 2030".
  20.0–24.45 READ. Illustration; row READ · STAYING; "6 assists · 15 starts" lands on "Six assists".
  24.45–30   RESULT. Three giant flaps "6" "/" "10" settle on "Six" "of" "ten"; 25.9 s end card: SG tile + Scout Gamer
             wordmark wiped in, the list's title and scoutgamer.com; hold to 30 s.
SOUND:   voice-over only in pass 1 (no music source signed in); split-flap clatter and a bed offered as pass 2
BANNED:  defaults list in hyperframes spec.md; plus: progress bars, step bars, logo docked in a corner, fade-and-slide-up entries,
         any number not in the article
QA:      f0 (thumbnail reads: headline + names), f330 (Chelsea row), f465 (all six STAYING + strike), f540 (Smit), f700 (Read stat),
         f745 (6/10), f880 (end card)
