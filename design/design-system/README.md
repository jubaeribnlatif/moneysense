Money Sense is The Daily Star's consumer-finance platform: cards, offers and plain-language guides, checked and dated. The interface should feel like a calm, credible private bank, not a bank advert: light by default, quiet, precise, with one green that anchors action and selection. Black and white carry the structure, silver frames neutral controls, and lime is a small supporting highlight. This file tells an agent how to build with it.

## Content fundamentals

- Write plainly and specifically. Say what a card is good for, what it costs and when the facts were checked. Avoid superlatives and promotional phrasing: never "best", "unbeatable", "exclusive", "amazing".
- Rank no one. Say "Best suited for frequent travellers", never "Best card in Bangladesh". Profiles describe fit for a use case.
- Headlines are short sentences in sentence case, ending with a full stop. Examples: "Find the card that fits." "Understand. Compare. Make your move." "What can I use today?"
- Address the reader as "you". Describe the platform as "we" only when stating a method ("We check every offer against the bank's page").
- Every fact about a product carries a date: "Verified 12 Nov 2026". Dates are written day, short month, year.
- Money is written "Tk 2,000" (the revised guide samples show the taka sign, "৳ 12,500"; one form must be chosen for the product, see the open note in Visual foundations). Large figures use "bn", "tn", "M": "Tk 500 bn", "51.8M+". Percentages have no space: "20%".
- Paid content is always labelled `Badge` kind "sponsored", a neutral hairline capsule. Editorial copy never names a sponsor as the best option.
- Buttons and chips are two or three words in sentence case, set in a bold weight: "Find your card", "Compare".
- No emoji. No exclamation marks.

## Visual foundations

**Colour.** The default theme is `light`; `dark` is the same system at night. Page on `surface-100` (white / near-black), cards and inputs on `surface-200`, hovered or resting chips on `surface-300` (silver). Text is `ink` for headlines, `ink-soft` for body, `ink-muted` for captions and placeholders. The semantic names from the shadcn export (`background`, `foreground`, `primary`, `secondary`, `muted`, `border`, `ring` and the rest) carry the same values and are there for consumers that expect them. Both themes are required to work; never hard-code a hex.

**Green anchors action and selection.** `accent` (#19906d, sampled from the logo) is the only signature colour. Use it for focus rings, hover and selected states, the verified dot, and the fill a primary button turns into on hover. Keep it to roughly 5% of any screen. On light grounds `accent` as text is 4.0:1, so green words and thin icons use `accent-text` (#0f6b50 light, #3fd99a dark). Text on a solid accent fill is `on-accent`. `lime` (#c5e8a8) is a small supporting highlight and the first chart colour, never a second identity.

**Sponsored is neutral.** The Sponsored label is a white capsule with a hairline border and ink text. It has no colour of its own and nothing gold, yellow or amber appears anywhere in the system. Paid placements sit apart from guidance and never change matching, scores or comparisons.

**Status.** Status is written in words, never in colour alone. `danger` marks ended or invalid offers. "Expiring soon" is plain ink with a dot and the words; `warn` is ink, not an amber.

**Type.** Titles are set in Instrument Serif (`display-xl` down to `title-sm`), body and controls in DM Sans (`body-lg`, `body`, `body-sm`, `label`, `caption`), and compact figures in Space Grotesk (`figure-xl`, `figure-md`; proportional, use tabular numerals only where columns must align). Instrument Serif has a single weight (400), so hierarchy comes from size and tight tracking (-0.035em at display sizes). Body copy is 16px or larger on product screens. Small uppercase labels use `eyebrow`; button labels use `button`, set in sentence case. Do not set the serif below 20px. Instrument Serif is the open-source stand-in for licensed Denton Condensed; when production files are approved, replace the `display` family and keep the style names. The Denton Test files stay in `fonts/` for reference and are not used.

**Spacing and layout.** 4px base from `space-1` to `space-10`. Content max width `container` (1200px), guide text `reading` (680px). Sections are separated by `space-9` on desktop, `space-8` on tablet. Cards use `space-5` padding. The hero sits on `surface-100` with no gradient and no image: type, a search field and chips only.

**Surfaces.** Edges before shadows. Cards are white (`card`) with a 1px hairline (`shadow-hair`, a silver border in light) and no fill. `shadow-lift` is a soft 8px 30px shadow used only on the featured card stage and floating panels. Green on a surface is a one-pixel line on hover (`shadow-glow`) and a soft four-pixel ring on keyboard focus (`shadow-focus`). There is no blur, halo or glow. The nav and floating panels use `material`, a translucent surface with a 20px backdrop blur.

**Motion.** Every transition uses `ease-premium`, a soft-settling spring curve. Hover colour changes take `dur-fast`; arrows and panels take `dur-base`; the card flip takes 420ms and the card float is 4px over 6 seconds. Buttons press down to 98%. Cards lift at most 1px on hover. Arrows nudge 1 to 2px. Under `prefers-reduced-motion` all motion becomes a plain change with no travel.

**Imagery.** No stock photography of people and no bank logos above the fold. Cards are shown as generic faces drawn in CSS (`PaymentCard`) in three tones from the palette: `graphite` (primary ink), `silver` (secondary) and `mist` (muted). A face carries the bank name, tier, an EMV chip, the product name and the network, and says it is the generic face, not the bank's artwork. Real card artwork appears only with the bank's permission, in its own image component. Partner logos appear only inside a partner module, in a single ink, labelled Sponsored.

**Cards are not all horizontal.** Every card has an `orientation`. Vertical cards are never rotated into a horizontal slot: the featured stage has a fixed height that holds either shape, and the shelf tiles are equal in height with narrow vertical faces and wide horizontal faces.

**Hero.** The home hero is search first: a centred two-line serif headline ("Looking for" and a rolling italic phrase), one search field without a button, a row of moment chips, and one line of facts from the data. No card, image or gradient.

**Focus and contrast.** Focus on every interactive element is the `shadow-focus` ring: a 2px gap and a soft 4px green ring. Control borders use `line-strong` or `border`. Do not use `line` as a control border. Text must hold 4.5:1 on the surface it sits on in both themes.

**Inspired by Apple.** The system borrows the discipline of Apple's website and operating systems: large, quiet type with generous space; one accent colour; capsule controls; hairlines instead of heavy shadows; translucent materials for navigation and floating panels; soft spring motion; and restraint in every effect. It does not copy Apple's colours, fonts or icons.

## Iconography

One custom line set, 24px grid, 1.5px stroke, round caps and joins, `currentColor`, no fills. Render through `Icon` with a `name`; sizes are 16 (inside chips and badges), 18 to 20 (buttons, rows), 24 to 28 (standalone). Icons inherit text colour and turn `accent` only with their parent's hover or focus. Icons that carry meaning on their own pass a `title`; decorative icons are hidden from screen readers by default. Names: search, arrow-right, arrow-up-right, chevron-down, chevron-right, plus, close, check, plane, dining, bag, globe, moon, sprout, card, percent, shield-check, clock, pin, compare, bell, book, calendar, sliders, calc, lounge.

## Components

- `Nav`: sticky translucent page header, serif wordmark, text links that stay ink, one primary call to action.
- `Hero`: the search-first home hero. Rolling headline, search field, moment chips and a facts line. Use once, at the top of the home page.
- `SearchBar`: the discovery field. Pass `suggestions` for the dropdown and `hints` for chips below it; `hideButton` removes the button (the hero uses it). Press / to focus it.
- `Chip`: single-select moment and filter chip. White capsule with a hairline at rest, solid green when selected.
- `Button`: `primary` (solid ink), `secondary` (silver), `outline` (hairline), `selected` (solid green), `ghost` (green text link). One primary per view.
- `OfferCard`: one offer with value, validity, a Verified or Expiring badge and an optional neutral Sponsored badge.
- `PaymentCard`: a generic card face in graphite, silver or mist, horizontal or vertical, that flips to the numbers.
- `CardFeature`: the featured card: stage and face on the left; bank, title, suits line, tags, three facts, offers count, actions and source note on the right.
- `CardTile`: a shelf tile with a small face, name, bank and two tags; the shelf is the `ms-shelf` list.
- `Tag`: a small outlined keyword about a card, two to four words.
- `SourceNote`: the one-line source status (bank-confirmed, bank-supplied, editor-checked) with a link to How we verify.
- `Badge`: `verified`, `live`, `expiring`, `sponsored`.
- `Stat`: one figure, one label, one source.

Consumers provide the data (cards, offers, dates, sources). Components never invent figures, ranks or verified dates; any preview data in this system is illustrative.


---

## Consuming this system (generated — do not edit)

Every path named below is under `project/` in this design system: read `project/api/tokens.md`, not `api/tokens.md`.

`components/bundle.js` defines `window.MoneySense` (10 components); `components/bundle.css` is its stylesheet; `tokens.css` is every token as a CSS variable plus `@font-face` for the fonts. `components/bundle.css` reads its variables from `tokens.css`. The bundle needs react 18 (not packed in this system: bring your own copy) (`window.React`), react-dom 18 (not packed in this system: bring your own copy) (`window.ReactDOM`), loaded before it. Build any UI by mounting these components; never hand-build a control or draw an icon the system provides.

- **Standalone page:** inline `tokens.css` and `components/bundle.css` in a `<style>`, then the library files and `components/bundle.js` as classic scripts (a file containing `</style`, `</script` or `<!--` breaks an inline element: write the sequence `<\/style`, `<\/script` or `\x3C!--` in your copy, or load that file by URL).
- **Design canvas:** bring `tokens.css`, `components/bundle.css`, `components/bundle.js` and `components/index.d.ts` (for the editor’s props panel) onto the canvas in full, as the canvas type’s design-system components reference says (a server-side copy first where it offers one); in each artboard that uses this system, right after the `support.js` line, load `tokens.css` first, then the stylesheet, then the script; skip the library files (the artboard supplies React); mount with `<x-import component-from-global-scope="MoneySense.<Comp>" …>`.
- **Slides deck, or any surface that cannot run the bundle:** tokens and fonts — the values are on `api/tokens.md`; the deck takes `tokens.json` by file path for its colour pickers, and fonts as “Fonts” below says.

Fonts: `tokens.css` loads each font from its file, by path.

- **Design canvas:** copy `fonts/Denton-Light.otf`, `fonts/Denton-Regular.otf`, `fonts/Denton-Medium.otf` and `fonts/Denton-Bold.otf` to the same paths under the canvas’s `project/ds/<folder>/` (`<folder>` is the folder you install this system under; `fonts/Denton-Light.otf` lands on `project/ds/<folder>/fonts/Denton-Light.otf`), in the same call that installs this system; the copy of `tokens.css` that each artboard links loads them from there. If the install’s reply leaves a font out, bring that font in as for any other page.
- **Slides deck:** for each family you use in the deck (`faces` holds at most the number of typefaces Slides’ `deck-files.md` gives), install its file with the system and name the path it lands on as that family’s `src` in `project/deck.json` `faces`, under the key in the Slides column. A deck takes a font as a file only under the rule in Slides’ `fonts.md` (no space or leading underscore in its path, for two): any other font, or one kept by id, is uploaded as `fonts.md` says.
- **Any other page:** one file per family is enough (below: the upright face nearest regular weight; bold and italic synthesize). Fetch it as the fetch column says (Artifact tool `read`, that id or path as `path`), upload it as an asset (`publish`, `file_path`, `asset:true`) and declare it with an `@font-face { font-family: "<family>"; src: url(<uploaded>) }` rule.

| family | file | fetch | CSS | Slides `faces` key |
| --- | --- | --- | --- | --- |
| Denton | `fonts/Denton-Regular.otf` (weight 400) | `read` the file with `project/` in front | `var(--font-display)` | `denton` |

**Read, per thing:** a component’s props, parts and examples: `api/components/<Comp>.md`; icon names: `api/icons.md`; token values: `api/tokens.md`. After this README, fetch the cards and fonts you need in ONE message as parallel calls — none depends on another.

**Two rules.** Before you use a thing — a component, a token group, an icon, an asset — read its card from the index below; a value you did not read from a card is a guess. `tokens.json`, `manifest.json`, `components/index.d.ts` and `design-system.json` are sources for tools: hand them over. `components/<Comp>/README.md` is the long-form second read a card links to; `SKILL.md` and `artifact-type/` beside them are authoring guidance, not needed to consume the system.

## Index (generated — do not edit)

**Tokens**

- `api/tokens.md` — Every token: surface, text, fill, palette, type, spacing, radius, shadow, timing, layout. (15.8k)

**Icons and assets**

- `api/icons.md` — 26 icon names for `Icon` and every `icon=` prop. (0.6k)

**Components** (`api/components/<Comp>.md`, 11; 1 of them showcase pages)

- **Actions**: `Button` — Buttons trigger the next step · `Chip` — A chip selects one option from a short set, such as the hero moments or an offer filter
- **Status**: `Badge` — A badge states the status of a fact in a word
- **Foundations**: `Icon` — The Money Sense line icon set: 24px grid, 1.5px stroke, round caps, currentColor · `Stat` — A single market figure with a label and its source, set in Denton
- **Navigation**: `Nav` — The page header: Denton wordmark with "The Daily Star" beneath, text links, a search icon and one primary call to action
- **Discovery**: `SearchBar` — The discovery field that sits directly under the hero · `OfferCard` — One live offer: merchant, category, value, title, validity and a verified or expiring status · `CardProfile` — The fixed profile every card gets: name, "Best suited for" tags, annual fee, eligibility, current offers, verified date and a Compare toggle
- **Hero**: `MorphCard` — The hero card
- **Pages**: `HomeHero` (showcase page) — The home hero composition: Nav, a Denton headline with a short paragraph and two buttons on the left, the MorphCard on the right, and the SearchBar directly be…
