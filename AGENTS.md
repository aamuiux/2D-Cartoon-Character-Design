# AGENTS.md: read this first

You are an AI agent that has been given this repository to **make videos with the Golpo Flicks characters**.
This file tells you what the characters are, why they exist, what the rules are and how to use them.
Read it fully before generating anything. Companion files:

| File | Use |
|---|---|
| `AGENTS.md` | This file: purpose, rules, how to use (read first) |
| `CHARACTERS.md` | Who each character is, what they are for, which look and poses suit them |
| `characters.json` | Same cast as data (ids, relations, colours, flags) for scripts |
| `character-sheet.html` | Visual sheet of every character, expression and pose. Open it in a browser to **see** what you are working with |
| `src/Toon.dc.html` | The single source of truth for how characters are drawn (SVG template + data) |
| `tools/render.js` | **Command that exports any character as an SVG file.** This is how you get images |
| `tools/build-sheet.js`, `tools/furniture.js` | Rebuilds the sheet; chairs, mat and four sample scenes |

---

## 1. What this project is and why it exists

- **Channel:** *Golpo Flicks*, a new Bengali cartoon channel for **Facebook and YouTube**. (It is **not** "Life Flicks"; that is a different channel. Never mix them up.)
- **Content:** short Bengali stories: **family drama, comedy and educational** content. The language of all dialogue and text is **Bengali**.
- **Why these characters:** the channel needs **one recurring family** so viewers get to know the same faces in every video. The cast is a medium-sized Bengali **joint family** plus the wife's parents and two neighbours. That is the usual cast of a Bengali family story, and every character has a place in it.
- **Look the owner wants:** 2D cartoon with a "3D vibe", clean and minimal, in the style of popular Bengali reels: flat characters with a thick outline and very soft shading, standing in painted, 3D-looking rooms.
- **How videos will be made:** animation is built **in code** (SVG, rendered to video). **Voice is the owner's own cloned voice in ElevenLabs**, plus music.
- **Reference the owner gave:** a ~52 s vertical (720x1280) Bengali family-drama reel with flat characters, continuous music and narration/dialogue.

## 2. Status: character concept is FINAL (v3, confirmed by the owner on 2026-12-24)

The look of the 13 characters, their colours, poses (including both seated arm styles) and the 9 expressions are **locked**. They went through several rounds of the owner's feedback and the owner has now declared the concept final.
This means:

1. **Do not redesign, rename or add characters.** If you think something should change, say so and offer options; only the owner can reopen the design.
2. **Names, personalities, voices and plots are not decided** (they are `null` in `characters.json`; the *look* is final, but these story-side details are still open). Do not invent permanent ones. If a story needs a name or a personality, ask the owner, or clearly mark your choice as a temporary suggestion.
3. Things **not built yet**: lip-sync mouth shapes, hand poses, side/3-4 views and turnarounds, a baby held in the mother's lap, props sheet, painted backgrounds (only simple sample rooms exist). Do not pretend they exist. Ask the owner how to proceed if a video needs one.
4. Aspect ratio (9:16 vs 16:9) is **not decided**. The owner's reference was vertical 9:16. Ask before committing.

## 3. The cast at a glance (13 characters)

`id` is the value you pass to the render tool (`--who`).

| id | Bengali | Who they are | Group |
|---|---|---|---|
| `fatherInLaw` | শ্বশুর | Husband's father, grandfather, head of the household | Household |
| `motherInLaw` | শাশুড়ি | Husband's mother, grandmother | Household |
| `husband` | স্বামী | The son of the house; half of the central couple | Household |
| `wife` | স্ত্রী (বউ) | The daughter-in-law; the other half of the central couple | Household |
| `debor` | দেবর | Husband's younger brother | Household |
| `nonod` | ননদ | Husband's younger sister | Household |
| `boy` | ছেলে (৫-৭) | Boy aged 5 to 7 | Household |
| `girl` | মেয়ে (৫-৭) | Girl aged 5 to 7 | Household |
| `baby` | কোলের শিশু | Lap baby (always drawn sitting) | Household |
| `wifeFather` | বাবা (বউয়ের) | Wife's father | Visitor |
| `wifeMother` | মা (বউয়ের) | Wife's mother | Visitor |
| `neighborUncle` | প্রতিবেশী চাচা | Neighbour man | Neighbour |
| `neighborAunty` | প্রতিবেশী আন্টি | Neighbour woman | Neighbour |

Household members live in one house. Visitors and neighbours come to the house or appear outside it.
The children are *assumed* to be the couple's children; the owner has not confirmed that. Full profiles: `CHARACTERS.md`.

## 4. Design rules (decided by the owner: do not break these)

1. **One skin tone for everyone:** warm light `#EBC29B` (`--skin warm`, the default). Never change it per character.
2. **Blush on the cheeks only for female characters.** Male characters never get blush.
3. **Female hair is one continuous shape, kept close to the head, never puffy or chopped.**
4. **Proportions:** head to body about **1:4**, short neck, small black oval eyes with a white highlight, **no nose**, thick even outline, very soft 3D shading (hair shadow on the forehead, shadow under the chin, soft cloth folds).
5. **The two mothers wear the saree aanchal over the head** (`motherInLaw` and `wifeMother`), with a golden border.
6. **Seated adults never let their arms hang straight.** Arms are bent at the elbow so they clearly look *seated*. Two approved styles exist (see section 6).
7. **Each character keeps their own look**: colours, clothes, hair and glasses in `characters.json` / `CHARACTERS.md` stay the same in every video.
8. **Both crying levels exist** and are different: `teary` (water pooled in the eyes) and `cry` (full, loud crying).
9. **Same family in every video.** Do not bring in new regular characters without the owner's approval.

## 5. How to use the characters

### 5.1 Look first
Open `character-sheet.html` in a browser (double-click it). It shows the whole cast, all 9 expressions per character, the sitting poses and four group scenes.

### 5.2 Get an image: the render tool
Needs only Node.js (no installs). Run from the repo root:

```
node tools/render.js --list
node tools/render.js --who wife --expr smile --pose stand --out wife.svg
node tools/render.js --who husband --expr cry --crop head --out husband-cry-close.svg
node tools/render.js --who fatherInLaw --pose sit --seat-arms front --out grandpa-sits.svg
node tools/render.js --all --outdir renders
```

| Option | Values | Notes |
|---|---|---|
| `--who` | the 13 ids above | default `wife` |
| `--expr` | `neutral` `smile` `laugh` `sad` `teary` `cry` `angry` `surprised` `worried` | default `neutral` |
| `--pose` | `stand` `sit` `floor` | `sit` = chair, sofa, bed, table; `floor` = cross-legged on a mat, barefoot |
| `--seat-arms` | `side` (A, default) `front` (B) | changes only seated **adults** |
| `--crop` | `full` `head` | `head` = head and shoulders close-up |
| `--height` | pixels | default 800 (full) or 460 (head) |
| `--skin` | `warm` | keep `warm` |

`--all` writes every combination (630 files): `who_expr_pose[_head][_front].svg`.
From JavaScript: `const { renderSvg } = require('./tools/render.js'); const svg = renderSvg({ who: 'wife', expr: 'smile' });`

Output is a standalone SVG (transparent background), so it can be placed in an HTML/SVG scene, converted to PNG, or animated.

### 5.3 Placing characters in a scene
- Every character is drawn in the **same 240x480 box** (full body) with feet on the ground at the bottom (about y=466). Children and the baby are scaled down **inside** the box, so always place **all** characters in boxes of the same size and the heights come out right. Do not resize boxes per character.
- Adults differ in body width (`bodyWidth` in `characters.json`): the neighbour uncle is widest, the debor the slimmest.
- `tools/furniture.js` has a worked example: scenes are 640x440; each figure is a 150x300 box whose bottom sits on the floor line; furniture is drawn in a back layer and a front layer so the table or sofa hides the lower body. Copy that pattern (`SCENES` in that file and `character-sheet.html` show the result).
- Draw order for a seated group: back furniture, then characters, then front furniture (table, bed edge).

### 5.4 Pick the right pose
| Situation | Pose |
|---|---|
| Walking, talking, standing around | `stand` |
| Chair, sofa, bed edge, dining table | `sit` |
| Eating or chatting on the floor mat | `floor` |
| Baby | always as is (sitting); put it on a bed, a lap or the floor |

Seated adults have two arm styles. Mix them freely; use one style consistently inside one scene:
- **A, `side` (default):** elbows out, hands resting on the knees. Relaxed, a bit heavy. Good for elders and casual talk.
- **B, `front`:** elbows forward, hands together on the lap. Polite, quiet. Good for listening, meals, waiting.

### 5.5 Pick the right expression
| Expression | Use for |
|---|---|
| `neutral` | listening, narration, default |
| `smile` | warmth, greeting, small happiness |
| `laugh` | big joy, comedy, jokes |
| `sad` | disappointment, hurt, being scolded |
| `teary` | holding back tears, touched, about to cry |
| `cry` | full crying, a big emotional peak (use sparingly so it lands) |
| `angry` | arguments, scolding |
| `surprised` | shock, a reveal, comedy timing |
| `worried` | fear, doubt, waiting for news |

### 5.6 Animating
Characters are drawn as one SVG per (character, expression, pose). Practical ways to animate right now:
- **Swap** between pre-rendered expressions or poses at the right moment (blink, react, laugh, cry).
- **Transform** the whole figure: move, slight bob, scale-in, tilt, shake.
- **Move the camera** over the scene (slow push-in, pan, crop to `--crop head` for close-ups). The reference reel mixes close-ups and full-body shots.
- Talking: **there are no lip-sync mouth shapes yet.** Do not fake it with random mouth swaps without telling the owner; ask first.
- Voice: the owner's own cloned voice in ElevenLabs; how different characters will sound is **not decided**. Ask.

### 5.7 Writing story ideas
- Mix of family drama, comedy and educational content; shots should mix close-ups and full-body.
- Keep dialogue in natural spoken **Bengali**.
- Use the relationships (section 3 and `CHARACTERS.md`) so the family feels consistent: who is whose elder, who addresses whom as bhabi, dada, chachi and so on.
- Keep stories suitable for a general family audience.

## 6. If you must change a character
Only when the owner asked. Then:

1. Edit `src/Toon.dc.html` (it is the source of truth).
2. Run `node tools/build-sheet.js` to rebuild `character-sheet.html`, and look at the result.
3. Update `characters.json`, `CHARACTERS.md` and `README.md` if the look or cast changed.
4. **Show the owner and wait for approval before committing or pushing.** Pushing without approval is against the owner's instructions.

## 7. Quick checklist before you deliver a video
- [ ] Channel is Golpo Flicks, not Life Flicks; text and speech are Bengali.
- [ ] Skin is `#EBC29B` everywhere; blush only on female characters.
- [ ] Seated adults have bent arms, not hanging straight.
- [ ] Characters are in equal-size boxes with feet on the same floor line.
- [ ] No new regular characters, names or personalities invented without marking them as suggestions.
- [ ] Anything not built yet (lip-sync, hand poses, side views) was raised with the owner.
