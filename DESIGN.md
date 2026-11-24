# Kupass Design System

## Brief

Official site for Kupass, a free, open-source, offline password manager for Android (beta). The site's job: show the app, earn trust with specific facts, and get the APK onto the visitor's phone. Audience: Android users who care about privacy, and developers who read the code. Facts come from the app repo (`README.md`, `SECURITY.md`, `CHANGELOG.md`); nothing is invented.

## Concept card

```
Idea:        Your phone is the vault, so one phone carries the whole page.
Metaphor:    A vault bolt. Things slide fast, then latch into place.
Signature:   A single 3D Pixel travels with the scroll and docks into each section:
             hero, the idea (shows its back), the bento cell, the device-boundary
             diagram, the download panel. (phone-stage.tsx: one driver, DOM slots.)
Emotion:     Calm certainty. Everything is here, and it is yours.
Motion verb: latch. expo.out arrivals with a hard stop, no bounce, no wobble.
Screenshot:  "Stay" and "secure" in giant green on either side of the tilted phone, over the grainy lime dome.
```

Genericness check: a generic answer would be a dark "cyber" page with padlocks and a matrix scramble. Changed to: daylight palette, one physical object that travels, a diagram of exactly what leaves the phone (two domain-only requests), and a loader that is a password field filling with dots.

## Palette

| Role | Value | Use |
| --- | --- | --- |
| Primary | `#008c45` | Hero type, large accents, signal dots |
| Deep | `#004d25` | Ink, CTA fills, small text on light |
| Mint | `#dffbc0` | Bento surfaces, hover glow, text on dark |
| Lime | `#afec2c` | Download panel, focus ring, success state |
| Surface | `#f7faee` | Ground, light text on dark |
| Night | `#03200f` | Privacy section ground (Deep, darkened) |

Contrast: Deep on Surface 9.6:1, Deep on Lime 7.4:1, Surface on Night 16:1. Primary on Surface is only used at display sizes.

## Type

- Google Sans Flex (variable, self-hosted WOFF2): display and body. Semibold (600) for every heading, never bold. Display tracking -0.05em to -0.035em, leading 0.95 to 1.1. Body 17px / 1.55.
- Heming (self-hosted WOFF2): short labels, versions, counters. 12 to 13px, uppercase.
- Type scale: 16px (text-base) is the reference for body copy; 14px (text-sm) is the floor and is used sparingly, for labels and code only. No eyebrow labels above headings.
- Tracking is tight everywhere: `--tight` (-0.025em) on body and labels, tighter on display sizes.
- SplitText masks get padding (`.line-mask`, `.char-mask`) so descenders and overhangs are never clipped.

## Grid, shape, motion

- Full width: no max-width container. 12 columns, gutter `clamp(12px, 1.6vw, 24px)`, side padding `--pad` = `clamp(16px, 3.2vw, 48px)`.
- Radius: pills for anything you press, 28px for surfaces, 14px for chips.
- No hairlines or outline borders. Separate things with space and filled surfaces (white, mint, translucent mint on dark). The only lines are the privacy diagram and link underlines.
- Eases: `expo.out` for arrivals, `power4.inOut` for the loader doors, `none` for scrubs. Big things 1 to 1.4s, small things 0.3 to 0.6s, stagger 30 to 80ms.
- One clock: Lenis and the phone driver run on `gsap.ticker`. No scroll listeners.
- Idle state: the phone floats and follows the pointer slightly; the privacy orbit turns; the clipboard ring counts down. All stop under reduced motion.
- Micro-interactions, one per role: primary buttons flood with a fill from the pointer's side and the icon rolls (two copies, transitions, so it never jumps); bento icons redraw their strokes on hover and each card's art answers (scan speeds up, ring spins, file lifts, frame tightens); nav links draw an underline; bento cards tilt toward the pointer with a glare; inline links keep an underline that rises; FAQ icons turn into a cross.

## Sections

```
HERO        [brand]      [features privacy faq]      [download]
            STAY        (phone)        SECURE      (mobile: stacked)
            meta                [Download APK]            scroll
IDEA        Big statement as the heading            |  phone (back)
            Big statement, words light up on scroll |
            45 s | 3.7 MB | 0
BENTO       h2 left                    p right
            [ dock: phone 2x2 ][ encryption 2x1   ]
            [                 ][ unlock ][ 45 s  ]
            [ backup 2x1      ][ import ][ shield]
            [ offline ][ vault/brankas ][ open source 2x1 ]
PRIVACY     night ground expands from a card to full bleed
            h2                                   lede
            STAYS (big list, locks draw shut) | phone | LEAVES (two cards, a streak runs out)
DOWNLOAD    lime panel: headline, CTA, SHA-256 check | phone lands
FAQ         h2 left | details list right
FOOTER      giant wordmark, project links
```

## Performance and fallbacks

- Three.js loads only on desktops with a fine pointer, no reduced motion and no Save-Data. Everyone else gets the real WebP screenshot in a CSS phone frame in each slot, tilted with cheap CSS 3D on scroll.
- On 3D desktops the screenshots stay hidden from first paint (`html.gl-wait`); the 3D phone flies in once both the hero is showing and the scene is drawn, so the two never appear together. If the scene fails, the screenshots come back.
- The canvas renders the phone at most at DPR 1.5, only while a slot is near the viewport.
- The loader reflects real work: fonts, the hero screenshot, and the 3D scene on eligible desktops. It is capped at 2.2s of progress and skipped on repeat visits in the same session and under reduced motion. Without JavaScript it never shows.
- The scrollbar is hidden; wheel, touch, keyboard and anchor navigation still work.
