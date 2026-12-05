# Money Sense design files

Design canvases for the Money Sense rebuild, kept in sync with the artifacts on claude.ai.
Each folder holds the page source (`Main.dc.html`) and its canvas config (`canvas.json`).

| Folder | Artifact | Notes |
| --- | --- | --- |
| `home-page/` | https://claude.ai/artifact/XBco6U82E2Yf1Xfm26TVWU | Home page: hero, offers with star ratings, cards shelf, banks with logo marks, Season Hub, articles, verification |
| `bank-page/` | https://claude.ai/artifact/VqpzbzBu1AnkNDk1jL6kFF | Bank partner page (Northbridge as the example): animated hero, auto-sliding banner, cards, offers, video, related editorial, trust |
| `season-hub/` | https://claude.ai/artifact/EUYfA96yzy8djvixnAQxqS | Standalone Season Hub section (earlier study) |
| `design-system/` | https://claude.ai/artifact/2esrGfq3JfLSmQTN1uwNCi | Money Sense design system: tokens, components, docs |

## Notes

- The page canvases carry their own copy of the design system under `ds/money-sense/`. Those copies use a 16px large radius and a lighter hairline outline; `design-system/tokens.json` still lists the earlier 28px radius and needs the same update.
- Offers, dates, ratings and figures in the designs are placeholders. Bank logo marks are placeholders until each bank approves its own.
- Canvas files open in the claude.ai Design editor. They are not part of the app build.
