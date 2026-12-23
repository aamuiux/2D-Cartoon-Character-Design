# Characters of Golpo Flicks

Who each character is, how they are related, what they look like and what they are typically used for.
Read `AGENTS.md` first for the rules. Data version of this file: `characters.json`.

> **What is decided and what is not.**
> **Final (confirmed by the channel owner on 2026-12-24):** the cast list, the family structure, the look, colours, poses and expressions.
> **Not decided yet:** names, personalities, voices, ages in numbers (except the children, 5-7) and any plot.
> The "Typically used for" lines below are the *usual job of that person in a Bengali joint-family story*. They are starting suggestions, not fixed character traits. Do not treat them as canon, and do not invent permanent traits without asking the owner.

## Why this cast

A Bengali family story needs the same few people, in the same house, again and again. The cast is a **medium joint family** (three generations under one roof) plus the people who most often walk in: the wife's parents and the neighbours. With these 13 characters you can tell family drama (in-law tension, family decisions, a child's worry), comedy (the neighbours, the younger siblings, the children) and educational stories (a grandparent or parent teaching a child).

## Family map

```
 Household (one house)
 ┌──────────────────────────────────────────────────────────┐
 │  শ্বশুর (fatherInLaw) ══ শাশুড়ি (motherInLaw)              │
 │              │ children of the grandparents               │
 │   ┌──────────┼───────────────┐                            │
 │ স্বামী (husband) ══ স্ত্রী (wife)   দেবর (debor)  ননদ (nonod) │
 │        │ their children (assumed, not confirmed)          │
 │   ┌────┼──────────┐                                       │
 │ ছেলে 5-7   মেয়ে 5-7   কোলের শিশু (baby)                    │
 └──────────────────────────────────────────────────────────┘

 Visitors:   বাবা (wifeFather) ══ মা (wifeMother)   (the wife's parents)
 Neighbours: প্রতিবেশী চাচা (neighborUncle),  প্রতিবেশী আন্টি (neighborAunty)
```

Who calls whom what (useful for dialogue): the wife is "bou/bouma" to the in-laws and **bhabi** to the debor and nonod; the husband's parents are her *shoshur* and *shashuri*; the children call the husband's parents *dadu/dida* (or similar) and the wife's parents *nanu/nani*. The owner has not fixed these forms; check before using specific words repeatedly.

---

## Household

### শ্বশুর · `fatherInLaw` · Father-in-law
- **Relation:** the husband's father; grandfather of the children.
- **Typically used for:** the elder of the house whose word settles things; advice, rules, blessings; the one the children run to.
- **Look:** white panjabi, grey hair, round glasses, short white beard, forehead lines. Broad build (body width 1.22; only the two neighbours are wider).
- **Colours:** cloth `#F2EEE6`, hair `#A6A29E`.
- **Poses:** all three. Suits arm style A (relaxed) when sitting.

### শাশুড়ি · `motherInLaw` · Mother-in-law
- **Relation:** the husband's mother; grandmother of the children.
- **Typically used for:** the senior woman of the house, the classic mother-in-law of family drama; the household routine and the kitchen.
- **Look:** purple saree, **aanchal over the head** with a golden border, grey hair, glasses.
- **Colours:** cloth `#7E3B86`, hair `#A8A4A0`.
- **Poses:** all three. Female, so she has cheek blush.

### স্বামী · `husband` · Husband
- **Relation:** the son of the house; the wife's husband; father of the children (assumed).
- **Typically used for:** the man between his parents and his wife; scenes of decision, patience, humour.
- **Look:** orange panjabi, short black hair, faint stubble shadow. No blush.
- **Colours:** cloth `#E8702A`, hair `#161211`.

### স্ত্রী (বউ) · `wife` · Wife / daughter-in-law
- **Relation:** the husband's wife; the *bou* of the joint family; mother of the children (assumed).
- **Typically used for:** the character most family-drama situations touch; the emotional centre. Has the full range, including `teary` and `cry`.
- **Look:** teal kameez, cream orna, long braid, small earrings, cheek blush.
- **Colours:** cloth `#2A9A8E`, hair `#161211`.
- **Note:** her braid hangs at the back; when she sits, her arm partly covers it.

### দেবর · `debor` · Younger brother of the husband
- **Relation:** the husband's younger brother; the wife's *debor*.
- **Typically used for:** the young man of the house; comedy, youthful trouble, teasing his bhabi.
- **Look:** yellow T-shirt, jeans, messy black hair. Short sleeves, so his forearms show.
- **Colours:** cloth `#D9A22E`, jeans `#3C5A8A`.

### ননদ · `nonod` · Younger sister of the husband
- **Relation:** the husband's younger sister; the wife's *nonod*.
- **Typically used for:** the young woman of the house; the classic sister-in-law, friend or rival of the wife, ally of the debor.
- **Look:** coral kameez, high ponytail, orna around the neck, cheek blush.
- **Colours:** cloth `#E05A4E`.

### ছেলে (৫-৭) · `boy` · Boy, age 5-7
- **Relation:** a child of the house; assumed to be the couple's son.
- **Typically used for:** innocent questions, mischief, learning moments; big reactions.
- **Look:** red T-shirt, shorts, spiky hair. Drawn at 0.9 scale inside the standard box.
- **Poses:** all three. Kid arms and chair are built for him, so seated style A/B do not apply to him.

### মেয়ে (৫-৭) · `girl` · Girl, age 5-7
- **Relation:** a child of the house; assumed to be the couple's daughter.
- **Typically used for:** cuteness, innocence, learning moments.
- **Look:** yellow frock, two pigtails with red ribbons, cheek blush. 0.9 scale.
- **Poses:** all three.

### কোলের শিশু · `baby` · Lap baby
- **Relation:** the youngest in the house.
- **Typically used for:** warmth, laughing, crying; usually in someone's arms or on a bed. Does not speak. A baby held in the mother's lap is **not built yet**.
- **Look:** light blue romper, one tuft of hair. 0.7 scale, always drawn sitting (it ignores the `--pose` option).

---

## Visitors (the wife's side)

### বাবা (বউয়ের) · `wifeFather` · Wife's father
- **Typically used for:** a gentle visitor when the wife is in trouble; a counterweight to the in-laws; warmth with the grandchildren.
- **Look:** sky-blue panjabi, side-parted grey hair, grey moustache.
- **Colours:** cloth `#7FB3D5`, hair `#8E8A86`.

### মা (বউয়ের) · `wifeMother` · Wife's mother
- **Typically used for:** worry for her daughter; comforting and emotional scenes.
- **Look:** red saree, **aanchal over the head** with a golden border, salt-and-pepper hair, no glasses (so she is easy to tell apart from the mother-in-law). Cheek blush.
- **Colours:** cloth `#B8323A`, hair `#4E4A47`.

---

## Neighbours

### প্রতিবেশী চাচা · `neighborUncle` · Neighbour uncle
- **Typically used for:** comic relief, gossip, unasked advice, sometimes the peacemaker.
- **Look:** bald with side hair, thick moustache, cream fotua and blue lungi, round belly. The widest body in the cast.
- **Colours:** cloth `#E9DFC6`, lungi `#3C5A8A`.

### প্রতিবেশী আন্টি · `neighborAunty` · Neighbour aunty
- **Typically used for:** gossip, comedy, the "everyone knows everything" feel of a Bengali neighbourhood.
- **Look:** pink saree, hair in a bun on top, big earrings, cheek blush.
- **Colours:** cloth `#C94A7A`.

---

## Telling similar characters apart

| Pair | Difference |
|---|---|
| শাশুড়ি vs বউয়ের মা | Purple saree, grey hair, **glasses** vs red saree, darker hair, **no glasses** |
| শ্বশুর vs বউয়ের বাবা | White panjabi, white beard, round glasses vs sky-blue panjabi, moustache, no glasses |
| স্ত্রী vs ননদ | Teal kameez, long braid vs coral kameez, high ponytail |
| স্বামী vs দেবর | Orange panjabi vs yellow T-shirt and jeans, messy hair |

## Scenes that already exist (samples)

Four sample group scenes are in `tools/furniture.js` and on `character-sheet.html`: dining table (chairs), floor mat meal, sofa, bed with the baby. They are examples of how to place characters, not final backgrounds.
