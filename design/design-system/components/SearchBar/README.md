The discovery field that sits directly under the hero. It accepts free text, shows a suggestion list on focus, and supports arrow keys, Enter and Escape. Pressing / focuses it.

**Props:** `placeholder`, `suggestions` (icon, text, meta), `hints` (strings shown as chips below), `onSearch(text)`, `defaultValue`, `cta`.

**Consumer provides** the suggestion list and handles search. The bar has a hairline border, darkens it on hover, and shows a soft green focus ring from the keyboard. The suggestion list is a translucent material. **Do not** place a second search bar on the same view.
