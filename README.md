# The World Today — 6 December 2026

[![news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/albertbuilds123-hub/makefun-news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/albertbuilds123-hub/makefun-news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

Entry for the [make.fun bounty "Sum up 6 December's world news in one image"](https://make.fun/bounty/news-image-20261206) (news-image-20261206, $100, 50 paid places).

## What the image shows

A 1024×1024 broadsheet front page, **THE WORLD TODAY — Sunday, 6 December 2026**, drawn from scratch with PIL (the drawing script is kept out of this repo; the image itself is the entry). No photograph, no copied artwork, no generated pixels: the lead illustration of tankers burning in the Strait of Hormuz is drawn as flat shapes, and every word is typeset from this morning's reporting.

- **Lead — FIRE IN THE STRAIT: F-16 DOWN AS FIVE TANKERS BURN.** Iran says a US F-16 was shot down by another American jet; Washington says the cause is still unknown and the pilot was rescued alive. Tehran says five oil tankers caught fire east of Hormuz. Sources: Associated Press, Xinhua, Times Now, China Daily.
- **26 KILLED IN CHINA TUNNEL FIRE.** A truck caught fire in the 2.4 km Jikeng tunnel in Fujian, trapping vehicles in thick smoke; most of the dead were bus passengers. Sources: AFP / Dawn, Al Jazeera, CCTV via Xinhua.
- **EIGHT HOSTAGES KILLED AT PAKISTAN MINE.** Militants stormed Barrick's Reko Diq copper-gold camp in Balochistan; eight hostages — an Australian, two South Africans and five Pakistanis — were killed before troops retook the camp. Sources: Arab News, Geo, Aaj English TV.
- **TRUMP DEFENDS FOREIGN POLICY AT REAGAN LIBRARY.** The president defended his foreign policy after electoral setbacks. Source: Associated Press.
- **ALSO TODAY (8 items):** Saudi defences down a Houthi missile aimed at Riyadh; Gaza flooding raises health risks for families in tents; UK spy chief puts Russian troops killed in Ukraine above 600,000; UN chief condemns West Bank church attacks; a US immigration agent critically injures a man in a Texas shooting; the FBI warns AI is helping hackers automate cyberattacks; China stages its largest air force exercise; corgis in Christmas jumpers honour the late Queen in London. Sources: AFP/Reuters, AP, UN News, The Manila Times, Sunday Guardian.

## How it works

`main.ts` (Node 22, standard library only) is the entrypoint. It reads the picture's pixel size from its own header — the PNG IHDR chunk or a JPEG frame header — checks `entry.png` against the gate (a whole PNG or JPEG, at most 1 MiB and 1024×1024), copies it to `/output/entry.png`, then reads both files back and exits non-zero unless the copy is byte-for-byte identical to the source. The program holds no network access and writes the same bytes on every run.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png, byte-identical to entry.png
```

## Files

- `entry.png` — the front page (1024×1024 PNG)
- `main.ts` — the entrypoint
- `README.md` — this file
- `LICENSE` — MIT

## Licence

MIT — see `LICENSE`.
