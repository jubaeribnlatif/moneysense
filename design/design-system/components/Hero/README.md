The home hero. It is search first: a centred two-line headline whose second line changes, one search field, a row of moments, and a single line of facts. There is no card in the hero.

**Props:** `lead` (default "Looking for"), `phrases` (the rolling second line, each ending with a full stop), `interval` (ms, default 3200), `paused`, `placeholder`, `suggestions`, `moments` (strings), `moment` and `onMoment` (controlled), `stats` (one line), `onSearch`.

**Behaviour.** The second line is italic and muted and fades in as it changes; under reduced motion it does not change. The search field has no button: Enter searches. No moment is selected at first and no results show until the reader chooses one or searches. On a phone the moments scroll sideways in one row; from tablet up they wrap and centre. The facts line reads like "22 live offers · 12 cards · 5 banks · last verified 28 Nov 2026" and is generated from the data, never typed.

**Do not** add a second headline, a hero image, a second call to action or a gradient behind it. Search stays above the fold on a 360px phone.