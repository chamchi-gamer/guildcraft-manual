# Guildcraft — The Field Manual

A bilingual, static companion site for Guildcraft. English is the first-visit default; Korean is available from the language dropdown. The selected language is stored locally. No backend, dependency installation, external fonts or CDN is required.

## v0.3 update

The supplied Guildcraft banner artwork replaces the text wordmark. Korean pages use a local sans-serif font stack (Pretendard, Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic and fallbacks) with more generous line spacing. No font downloads are required.

## Publish on GitHub Pages

1. Create a GitHub repository (for example `guildcraft-manual`).
2. Upload the contents of this folder to the root of the `main` branch, preserving the `assets/` folder. `index.html` must be at the root.
3. In the repository, open **Settings → Pages**. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. GitHub displays the published URL once deployment finishes. The five main sections are `#world`, `#factions`, `#races`, `#classes`, and `#art`. World subchapters use `#history`, `#realms`, `#guild`, and `#expeditions`. Chapter URLs use hashes, e.g. `#races`, so they work on project Pages without rewrite rules.

## Local preview

Open `index.html` in a browser, or run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Editing and translations

- `content.js`: chapter names, copy, lore, races, classes and artwork metadata. Most localized fields are `{en, ko}`; compact rows use English/Korean pairs. To add a third language, add its code and display name to `LANGUAGES`, then populate `EXTRA_TRANSLATIONS[code]` with English-source-to-translation mappings. This handles both compact pairs and inline headings. Localized objects can also receive a new locale key directly. Missing translations fall back to English. The dropdown is generated from `LANGUAGES`. Review chapter numbering, typography and direction for new locales.
- `public.js`: localized player-facing racial traits, class passives, signature skills, buffs and synergies, without internal coefficients.
- `app.js`: chapter rendering, role filtering, language preference and gallery lightbox.
- `style.css`: responsive two-page printed manual styling, including Korean typography.
- `assets/`: six supplied Guildcraft project images and four decorative engravings extracted from the generated site mockup. Third-party reference images were deliberately excluded. Verify ownership and publication permissions before publishing.

## Editorial notes

The user's core story and game loop are retained. Proper names, dates, class abilities, relationship details and building candidates are provisional; the public pages omit editorial status labels at the project owner’s request; removal of those labels does not itself finalize the lore. The sealed history disclosure was removed from the public source in v0.5. The title has not been trademark-cleared. No claim is made that the site or the game is already published.


## v0.4
- Added player-facing summaries for race traits, class identities, party buffs, combat synergies, and guild doctrines.
- Added original manual-style icon sets for races, classes, realms, and combat systems.
- Preserved bilingual manual structure (English / Korean).

## v0.5
- Public handbook aligned with the Unity Spark design v1.0: 10 races, 12 classes, 36 signature skills, 41 buffs/utility entries, 13 synergies.
- Added party composition, guild preparations, condition and bonds, and example tactical styles.
- Removed secret history payload and optimized existing 36 illustrated icons as WebP. No original atlases or internal game-design files are included.
- Replaced the previous realm-rendering error. Validated 22 localized page/filter renders using a JavaScript DOM stub; actual browser layout and Unity gameplay were not tested.
- Mechanics are design descriptions, not confirmation of implementation in the current game.

## v0.6
- New bilingual Factions chapter: 17 factions across four categories, 36 recorded diplomatic pairs, 13 background traditions, and six reputation tiers (no numeric progression thresholds).
- Retains five existing illustrated realm emblems; adds twelve original SVG heraldic UI symbols based on the faction design specifications. Click an emblem to enlarge it. These are not final painted game assets.
- Faction category filters, old realm links, and a home-page faction preview. Legacy chapter URLs remain valid.
- `factions.js` contains only player-facing localized summaries; no hidden lore, internal event payloads or reputation calculations. Mechanics describe intended design rather than verified gameplay.
- To deploy, overwrite the existing site contents with this archive, including the new script and SVG files.

## v0.7
- The supplied official Blood & Banners logo replaces the header artwork; page titles and footer use the full game title.
- World → Expeditions & Raids now opens with a bilingual, spoiler-free field guide to The Last Beacon: the outpost, commission, suggested party, exploration locations, threats and early equipment. The original expedition and raid guidance follows.
- The internal dungeon design document, precise encounter layout, combat coefficients, implementation notes and story revelations are not included.
