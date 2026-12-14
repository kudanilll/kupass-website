# Kupass Design

Brand guidelines v1.0, adopted on 2026-12-05. The Design System page of `Kupass.figcraft` is the brand source. The Android source is `core/designsystem` in the Kupass app repository, including `Color.kt`, `Type.kt`, `Theme.kt` and `MochiColors.kt`. When they disagree, update the stale source in the same change and record product decisions in the app's `docs/ai/prd.md`, section 8.

## Brand essence

Kupass is an offline, open-source password manager for Android. The campaign line is "your vault never leaves your phone".

1. **Offline by design.** Passwords stay on the phone, encrypted with the Android Keystore. No account, sync server or telemetry.
2. **Open source.** GPL-3.0. Anyone can read and build the code that guards their passwords.
3. **Calm, plain words.** Say what Kupass does and stop. Avoid fear, hype and jargon.

## Logo

The only mark is the Kupass key, with a bow, one eye, a shaft and two teeth, on a rounded badge.

| Rule | Value |
| --- | --- |
| Construction | 16 × 16 grid of 6.5 units in a 104-unit badge with a 29.25-unit corner radius (28.125%) |
| Clear space | A quarter of the badge on every side |
| Minimum size | 24 px on screen, 8 mm in print |
| Lockup | Badge plus the lowercase wordmark `kupass` in Google Sans Flex Regular, tracking −5% |
| Versions | Deep on light grounds, Mint on Deep or Green, Lime on Night for campaigns, Night on Mint or Lime |
| Restrictions | Keep the original orientation, proportions and palette. Keep the logo free of shadows, outlines and glows. |

Android's `drawable/ic_launcher_foreground.xml` draws the Mint key on the Deep `ic_launcher_background`. A monochrome layer supports themed icons. `drawable/splash_icon.xml` and `drawable-v31/splash_icon.xml` use the theme primary. The launcher remains Deep in light and dark.

## Color

### Brand palette

The brand follows a single green family with OKLCH hues from 118 to 154. Lime is the brightest highlight.

| Name | Hex | OKLCH | Role | Approximate share |
| --- | --- | --- | --- | --- |
| Deep | `#004D25` | 36.8% 0.095 153 | Wordmark, headlines, badge | 35% |
| Night | `#03200F` | 21.6% 0.049 154 | Darkest ground, type on Lime and Mint | 10% |
| Green | `#008C45` | 56.0% 0.148 152 | Accent fills and large type | 6% |
| Lime | `#AFEC2C` | 87.0% 0.212 127 | One focal highlight per layout | 4% |
| Mint | `#DFFBC0` | 95.3% 0.082 129 | Light grounds, text on Deep and Night | 25% |
| Surface | `#F7FAEE` | 98.0% 0.016 118 | Page background | 20% |

### Measured pairs

Ratios are WCAG 2.1. APCA lightness contrast is marked Lc where measured. Text needs 4.5:1, or 3:1 at 24 px regular or 18.7 px bold and above.

| Use | Pairs |
| --- | --- |
| Text of any size | Deep on Surface 9.51 (Lc 89), Deep on Mint 8.95, Deep on Lime 7.11, Night on Lime 12.20, Night on Mint 15.36, Mint on Deep 8.95, Lime on Deep 7.11, White on Deep 10.06, Mint on Night 15.36, Lime on Night 12.20 |
| Large type only | Green on Surface 4.11 (Lc 66), White on Green 4.34 (Lc 75), Mint on Green 3.87 (Lc 66) |
| Avoid for text | Night on Green 3.97 (Lc 33) |

### Android color roles

`Color.kt` holds the static Material 3 scheme, with tonal-spot roles seeded from Deep and tertiary seeded from Lime. Exact Deep is light `primary` and dark `primaryContainer`. Light `background` and `surface` use Surface. Dynamic color is the default on Android 12+ and can be disabled in Settings.

| Role | Light | Dark | Contrast (light / dark) |
| --- | --- | --- | --- |
| primary / onPrimary | `#004D25` / `#FFFFFF` | `#80D998` / `#00391A` | 10.06 / 7.68 |
| primaryContainer / onPrimaryContainer | `#9CF6B2` / `#004D25` | `#004D25` / `#9CF6B2` | 7.78 / 7.78 |
| secondaryContainer / onSecondaryContainer | `#B7CCB8` / `#0E1F12` | `#506352` / `#D2E8D3` | 10.09 / 5.00 |
| tertiaryContainer / onTertiaryContainer | `#D0ED97` / `#374E07` | `#374E07` / `#D0ED97` | 7.20 / 7.20 |
| onSurface on cards | `#191D19` on `#F2F5EE` | `#E0E3DD` on `#1D211D` | 15.49 / 12.58 |
| onSurfaceVariant on cards | `#404941` on `#F2F5EE` | `#C0C9BE` on `#1D211D` | 8.49 / 9.58 |
| outline / outlineVariant | `#707A70` / `#C0C9BE` | `#8A9389` / `#535C53` | Non-text |

- In light mode, pages use `surfaceContainerHigh` (`#E6E9E3`). Mochi reads `surfaceContainerLowest` for cards, the tab bar and bar buttons. `Theme.kt` maps that slot to `surfaceContainerLow` (`#F2F5EE`).
- In dark mode, pages use `background` (`#101411`), cards use `surfaceContainer` (`#1D211D`), and the tab bar uses `surfaceContainerHigh` (`#272B27`).
- The tab indicator is `secondaryContainer`, tone 80 in light and tone 40 in dark. Contrast on the tab bar is 1.55:1 and 2.22:1. The selected tab also has a filled icon.
- Static splash uses `surfaceContainerHigh` and `primary` in `values/colors.xml` and `values-night/colors.xml`. Dynamic splash follows the wallpaper via `values-v31` and `values-v34`.
- Read colors from `MaterialTheme.colorScheme` and `MochiTheme.colors`. Brand hex literals belong in `Color.kt` and launcher or splash resources. Pair fills with their corresponding `on` role and test the rendered pair in light and dark. Green is a brand accent and has no app role.

## Typography

| Family | Role |
| --- | --- |
| Google Sans Flex | Wordmark, campaign headlines and taglines, web body, Android body and labels |
| Heming | Campaign metadata, URLs, licenses and captions, Android display, headline and title roles |

Heming may appear as Unnamed in design tools because the font file has no family name. JetBrains Mono is retired.

| Campaign role at 1920 px | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Wordmark | Google Sans Flex | 200 px | 400 | 100% | −5% |
| Poster headline | Google Sans Flex | 180 px | 400 | 100% | −4% |
| Tagline | Google Sans Flex | 40 px | 300 | 118% | −3% |
| Web body | Google Sans Flex | 16 px | 400 | 155% | −2.5% |
| Metadata | Heming | 32 px | 400 | 120% | 0% |

Android retains Material 3 baseline sizes. Heming is used for display, headline and title roles and the Mochi `largeTitle` and `navTitle` styles. Google Sans Flex is used for body and labels and the Mochi `body`, `subhead` and `footnote` styles. The two families are variable fonts, with weights 400 and 700 set in Android font-family XML to support MIUI 14.

Use lowercase for the wordmark and headlines. Posters may use all caps. Use sentence case for everything else. Android strings live in `values/strings.xml` and `values-in/strings.xml`.

## Graphic elements

Choose one or two elements for each layout.

- **Dome.** A radial glow from Deep through `#006B34`, Green, `#26A73E`, `#5DC736`, `#8CE030`, Lime, `#CBF57A` and Mint, fading out. Place it at an edge or under the phone. Keep body text on a solid ground.
- **Grain.** Film grain at 20% opacity on campaign artwork.
- **Type blocks.** Stacked, offset lines of type using approved text and background pairs.
- **The app.** Real screens on a tilted phone with one soft Deep shadow at x −24, y 40, blur 70 and 25% opacity. Mask demonstration passwords.

The Android UI stays flat, with campaign gradients and grain reserved for artwork.

## Applications

The Banner Design page contains the Stay/Secure poster (1024 × 1536), the type-block poster (1024 × 1536), and the GitHub banner (1920 × 1080).

## Website

The website introduces the Android app, explains where passwords stay, and lets visitors download the APK and verify its checksum. The existing release, FAQ, privacy and project links support those jobs.

- Keep the Stay/Secure poster composition in the hero. The phone sits between two lowercase headline words on desktop, and the words stack around the phone on smaller screens. Place the dome under the phone and keep the tagline on one line above the download button.
- Use Surface and Deep across the homepage, Mint for supporting surfaces, Night for privacy, and Lime for the download panel. Apply static grain to the Surface page ground and white cards. Use the exported key for web lockups, favicon and the social card.
- Keep the 12-column, full-width grid. The side gutter is `clamp(16px, 3.2vw, 48px)` and the column gap is `clamp(12px, 1.6vw, 24px)`. Controls are pills and bento surfaces have rounded corners. The sections remain hero, idea, features, privacy, download, FAQ and footer.
- Use the unboxed key and an uppercase semibold wordmark in the navbar. Use a Mint pill for hover, focus and current sections. On mobile the Menu pill expands into the section links and download action. Use Mint for the key and wordmark over dark sections.
- The signature motion is a single phone that travels from hero to download. Lenis and the phone share the GSAP ticker. Use fast arrivals and restrained hover effects. Scroll emphasis may change text color within approved pairs while the words stay readable.
- On the first desktop visit, center the actual hero headline. Its muted Deep lettering fills from left to right as the fonts, screenshot and eligible 3D scene load. Fade in the dome while the words move into the hero layout, then bring in the phone before the fade ends. The header and actions enter as the phone settles. If 3D misses the intro deadline, keep the screenshot for that page load. The mobile hero stays one viewport tall and opens with a static headline, a larger phone, and the download button.
- Enable Three.js only for a fine pointer on eligible desktops with motion enabled and Save-Data off. Otherwise use the real WebP screenshot in the CSS phone frame. Cap the canvas pixel ratio at 1.5. Skip the intro on repeat visits and under reduced motion. Essential content and APK links work without JavaScript.
- The website social image adapts the type-block poster to 1200 × 630 at the existing `/opengraph-image` route. Keep the brand fonts self-hosted.
