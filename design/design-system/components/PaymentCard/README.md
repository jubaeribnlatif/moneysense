A generic payment card face, drawn in CSS: bank name and tier in small capitals, an EMV chip, the product name in the serif and the network mark. It is never the bank's artwork. Click or tap flips it to the numbers: annual fee, renewal and income needed.

**Props:** `bank`, `product`, `network`, `tier`, `tone` (graphite, silver, mist), `orientation` (horizontal, vertical), `size` (lg, md, sm), `back` (`fee`, `renewal`, `income`), `flippable`, `flipped` and `onFlip` (controlled), `float`.

**Tones** come only from the system palette: `graphite` is the primary ink, `silver` the secondary silver and `mist` the muted surface. The back face is always silver. Each face has a hairline edge and a faint diagonal sheen.

**Orientation.** Many cards are vertical. Never rotate a vertical card into a horizontal slot: set `orientation="vertical"` and let the stage or tile give it height. Horizontal is 1.586 to 1, vertical is 1 to 1.586.

**Use** `float` only on the featured card; it moves 4px over 6 seconds and stops under reduced motion. Missing facts on the back read "Not stated". **Do not** put a bank logo or real artwork on the face unless the bank has given permission; use the real artwork in its own image component instead.