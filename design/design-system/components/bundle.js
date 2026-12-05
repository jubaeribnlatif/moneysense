/* @ds-bundle: {"format":4,"namespace":"MoneySense","components":[{"name":"Button"},{"name":"Chip"},{"name":"Badge"},{"name":"Icon"},{"name":"Nav"},{"name":"SearchBar"},{"name":"OfferCard"},{"name":"Stat"},{"name":"PaymentCard"},{"name":"Tag"},{"name":"SourceNote"},{"name":"CardFeature"},{"name":"CardTile"},{"name":"Hero"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  var useState = React.useState, useRef = React.useRef, useEffect = React.useEffect;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(" ");
  }

  /* Icons: 24px grid, 1.5px stroke, round caps and joins, currentColor. ---- */
  function C(cx_, cy, r) { return "M" + (cx_ - r) + " " + cy + "a" + r + " " + r + " 0 1 0 " + r * 2 + " 0a" + r + " " + r + " 0 1 0 " + -r * 2 + " 0"; }
  function R(x, y, w, hh, r) {
    return "M" + (x + r) + " " + y + "h" + (w - 2 * r) + "a" + r + " " + r + " 0 0 1 " + r + " " + r + "v" + (hh - 2 * r) +
      "a" + r + " " + r + " 0 0 1 " + -r + " " + r + "h" + -(w - 2 * r) + "a" + r + " " + r + " 0 0 1 " + -r + " " + -r +
      "v" + -(hh - 2 * r) + "a" + r + " " + r + " 0 0 1 " + r + " " + -r + "z";
  }
  var ICONS = {
    "search": [C(11, 11, 6.5), "M16 16l4.5 4.5"],
    "arrow-right": ["M4 12h16", "M14 6l6 6-6 6"],
    "arrow-up-right": ["M7 17L17 7", "M8 7h9v9"],
    "chevron-down": ["M6 9l6 6 6-6"],
    "chevron-right": ["M9 6l6 6-6 6"],
    "plus": ["M12 5v14", "M5 12h14"],
    "close": ["M6 6l12 12", "M18 6L6 18"],
    "check": ["M5 12.5l4.5 4.5L19 7"],
    "plane": ["M21 3L10 14", "M21 3l-7 18-4-7-7-4 18-7z"],
    "dining": ["M6 3v6a2 2 0 0 0 4 0V3", "M8 3v18", "M16 21V3c-2 1.5-3 4-3 7 0 1.8 1.2 2.8 3 3"],
    "bag": ["M5 8h14l-1 12H6L5 8z", "M9 8V6a3 3 0 0 1 6 0v2"],
    "globe": [C(12, 12, 9), "M3 12h18", "M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9S9.5 5.5 12 3z"],
    "moon": ["M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z"],
    "sprout": ["M12 21V11", "M12 11c0-4 3-6 7-6 0 4-3 6-7 6z", "M12 14c0-3-2.5-5-6-5 0 3 2.5 5 6 5z"],
    "card": [R(3, 5, 18, 14, 3), "M3 10h18", "M7 15h3"],
    "percent": ["M19 5L5 19", C(7.5, 7.5, 2), C(16.5, 16.5, 2)],
    "shield-check": ["M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z", "M9 12l2.2 2.2L15.5 10"],
    "clock": [C(12, 12, 9), "M12 7v5l3 2"],
    "pin": ["M12 21s-6.5-5.5-6.5-11a6.5 6.5 0 0 1 13 0c0 5.5-6.5 11-6.5 11z", C(12, 10, 2.3)],
    "compare": [R(3, 4, 7, 16, 2), R(14, 4, 7, 16, 2)],
    "bell": ["M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15L6 16z", "M10 21h4"],
    "book": ["M4 5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2V5z", "M4 20a2 2 0 0 1 2-2h14v3H6a2 2 0 0 1-2-1z"],
    "calendar": [R(3, 5, 18, 16, 3), "M3 10h18", "M8 3v4", "M16 3v4"],
    "sliders": ["M4 7h10", "M18 7h2", "M4 17h2", "M10 17h10", C(16, 7, 2), C(8, 17, 2)],
    "calc": [R(5, 3, 14, 18, 3), "M8 7h8", "M8 12h.01", "M12 12h.01", "M16 12h.01", "M8 16h.01", "M12 16h.01", "M16 16h.01"],
    "lounge": ["M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3", "M3 13a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v5H3v-5z", "M6 18v2", "M18 18v2"]
  };

  function Icon(p) {
    var d = ICONS[p.name];
    if (!d) return null;
    var s = p.size || 24;
    return h("svg", {
      className: cx("ms-icon", p.className), width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
      strokeWidth: p.strokeWidth || 1.5, strokeLinecap: "round", strokeLinejoin: "round",
      "aria-hidden": p.title ? undefined : true, role: p.title ? "img" : undefined, "aria-label": p.title
    }, d.map(function (path, i) { return h("path", { key: i, d: path }); }));
  }

  /* Button ------------------------------------------------------------------ */
  function Button(p) {
    var v = p.variant || "primary", s = p.size || "md";
    var Tag = p.href ? "a" : "button";
    var icon = p.icon === undefined ? (v === "ghost" ? "arrow-right" : null) : p.icon;
    var left = p.iconPosition === "left";
    var iconSize = s === "sm" ? 16 : 18;
    var props = {
      className: cx("ms-btn", "ms-btn--" + v, "ms-btn--" + s, "ms-focusable", p.className),
      onClick: p.disabled ? undefined : p.onClick,
      href: p.href && !p.disabled ? p.href : undefined,
      disabled: !p.href ? p.disabled : undefined,
      "aria-disabled": p.disabled || undefined,
      "aria-pressed": p.pressed
    };
    if (!p.href) props.type = p.type || "button";
    return h(Tag, props,
      icon && left ? h(Icon, { name: icon, size: iconSize }) : null,
      h("span", null, p.children),
      icon && !left ? h(Icon, { name: icon, size: iconSize }) : null);
  }

  /* Chip -------------------------------------------------------------------- */
  function Chip(p) {
    return h("button", {
      type: "button", className: cx("ms-chip", "ms-focusable", p.selected && "is-selected", p.className),
      "aria-pressed": !!p.selected, onClick: p.onClick
    }, p.icon ? h(Icon, { name: p.icon, size: 16 }) : null, h("span", null, p.children));
  }

  /* Badge ------------------------------------------------------------------- */
  function Badge(p) {
    var kind = p.kind || "verified";
    var label = p.children || (kind === "sponsored" ? "Sponsored" : kind === "expiring" ? "Expiring soon" : kind === "live" ? "Live now" : "Verified");
    return h("span", { className: cx("ms-badge", "ms-badge--" + kind, p.className) },
      kind === "sponsored" ? null : h("span", { className: "ms-badge__dot", "aria-hidden": true }),
      h("span", null, label));
  }

  /* Nav --------------------------------------------------------------------- */
  function Nav(p) {
    var links = p.links || [{ label: "Cards", href: "#" }, { label: "Offers", href: "#" }, { label: "Compare", href: "#" }, { label: "Guides", href: "#" }];
    return h("header", { className: cx("ms-nav", p.className) },
      h("a", { className: "ms-nav__brand ms-focusable", href: p.homeHref || "#" },
        h("span", { className: "ms-nav__word" }, "Money Sense"),
        h("span", { className: "ms-nav__by" }, "The Daily Star")),
      h("nav", { "aria-label": "Primary" },
        h("ul", { className: "ms-nav__links" }, links.map(function (l, i) {
          return h("li", { key: i }, h("a", { className: "ms-nav__link ms-focusable", href: l.href, "aria-current": l.current ? "page" : undefined }, l.label));
        }))),
      h("div", { className: "ms-nav__tools" },
        h("button", { type: "button", className: "ms-nav__icon ms-focusable", "aria-label": "Search", onClick: p.onSearch }, h(Icon, { name: "search", size: 20 })),
        h(Button, { size: "sm", href: p.ctaHref || "#" }, p.cta || "Find your card")));
  }

  /* SearchBar --------------------------------------------------------------- */
  var DEFAULT_SUGGESTIONS = [
    { icon: "lounge", text: "Airport lounge access", meta: "Cards" },
    { icon: "dining", text: "Dining offers in Dhaka", meta: "Offers" },
    { icon: "calc", text: "Instalments on electronics", meta: "Offers" },
    { icon: "card", text: "Entry-level cards", meta: "Cards" }
  ];
  function SearchBar(p) {
    var st = useState(p.defaultValue || ""), value = st[0], setValue = st[1];
    var op = useState(false), open = op[0], setOpen = op[1];
    var ac = useState(-1), active = ac[0], setActive = ac[1];
    var ref = useRef(null);
    var all = p.suggestions || DEFAULT_SUGGESTIONS;
    var shown = all.filter(function (s) { return !value || s.text.toLowerCase().indexOf(value.toLowerCase()) > -1; });
    var showPanel = open && shown.length > 0;
    useEffect(function () {
      function onKey(e) {
        if (e.key === "/" && ref.current && document.activeElement !== ref.current && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || "")) {
          e.preventDefault(); ref.current.focus();
        }
      }
      window.addEventListener("keydown", onKey);
      return function () { window.removeEventListener("keydown", onKey); };
    }, []);
    function submit(text) {
      setValue(text); setOpen(false); setActive(-1);
      if (p.onSearch) p.onSearch(text);
    }
    function onKeyDown(e) {
      if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((active + 1) % Math.max(shown.length, 1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive((active - 1 + shown.length) % Math.max(shown.length, 1)); }
      else if (e.key === "Escape") { setOpen(false); setActive(-1); }
      else if (e.key === "Enter") { submit(active > -1 && shown[active] ? shown[active].text : value); }
    }
    return h("div", { className: cx("ms-search", p.className) },
      h("div", { className: "ms-search__field", role: "search" },
        h(Icon, { name: "search", size: 22, className: "ms-search__lead" }),
        h("input", {
          ref: ref, className: "ms-search__input", type: "text", value: value, placeholder: p.placeholder || "Try “airport lounge” or “dining in Gulshan”",
          role: "combobox", "aria-expanded": showPanel, "aria-controls": "ms-search-list", "aria-label": p.label || "Search cards and offers", autoComplete: "off",
          "aria-activedescendant": active > -1 ? "ms-opt-" + active : undefined,
          onChange: function (e) { setValue(e.target.value); setOpen(true); setActive(-1); },
          onFocus: function () { setOpen(true); }, onBlur: function () { setTimeout(function () { setOpen(false); }, 120); }, onKeyDown: onKeyDown
        }),
        value ? null : h("span", { className: "ms-search__key", "aria-hidden": true }, "/"),
        p.hideButton ? null : h(Button, { size: "sm", onClick: function () { submit(value); } }, p.cta || "Search")),
      showPanel ? h("ul", { className: "ms-search__panel", id: "ms-search-list", role: "listbox" }, shown.map(function (s, i) {
        return h("li", { key: s.text, id: "ms-opt-" + i, role: "option", "aria-selected": i === active, className: "ms-search__opt", onMouseDown: function (e) { e.preventDefault(); submit(s.text); } },
          h(Icon, { name: s.icon || "search", size: 20 }), h("span", null, s.text), s.meta ? h("span", { className: "ms-search__meta" }, s.meta) : null);
      })) : null,
      p.hints && p.hints.length ? h("div", { className: "ms-search__hints" }, p.hints.map(function (t) {
        return h(Chip, { key: t, onClick: function () { submit(t); } }, t);
      })) : null);
  }

  /* OfferCard --------------------------------------------------------------- */
  function OfferCard(p) {
    var Tag = p.href ? "a" : "div";
    return h(Tag, { className: cx("ms-offer", p.href && "ms-focusable", p.className), href: p.href },
      h("div", { className: "ms-offer__top" },
        h("span", { className: "ms-offer__mono", "aria-hidden": true }, (p.merchant || "?").charAt(0)),
        h("span", { className: "ms-offer__cat" }, p.category ? h(Icon, { name: p.category, size: 16 }) : null, p.merchant),
        p.sponsored ? h(Badge, { kind: "sponsored", className: "ms-offer__spon" }) : null),
      h("div", { className: "ms-offer__value" }, h("span", { className: "ms-offer__figure" }, p.value), p.unit ? h("span", { className: "ms-offer__unit" }, p.unit) : null),
      h("p", { className: "ms-offer__title" }, p.title),
      h("div", { className: "ms-offer__foot" },
        h("span", null, p.valid),
        p.expiring ? h(Badge, { kind: "expiring" }) : h(Badge, { kind: "verified" }, p.verified ? "Verified " + p.verified : "Verified"),
        p.href ? h(Icon, { name: "arrow-up-right", size: 18, className: "ms-offer__go" }) : null));
  }

  /* PaymentCard ------------------------------------------------------------- */
  function PaymentCard(p) {
    var o = p.orientation === "vertical" ? "v" : "h", size = p.size || "lg";
    var st = useState(false), own = st[0], setOwn = st[1];
    var flipped = p.flipped !== undefined ? !!p.flipped : own;
    var back = p.back || {};
    var label = p.bank + " " + p.product + ", " + (o === "v" ? "vertical" : "horizontal") + (p.network ? " " + p.network : "") + " card. Generic face, not the bank's artwork.";
    var rows = [["Annual fee", back.fee], ["Renewal", back.renewal], ["Income needed", back.income]];
    return h("div", { className: cx("ms-pc", "ms-pc--" + o, "ms-pc--" + size, p.float && "is-float", p.className) },
      h("div", {
        className: cx("ms-pc__inner", flipped && "is-flipped"), role: "img", "aria-label": label,
        onClick: p.flippable ? function () { if (p.onFlip) p.onFlip(!flipped); else setOwn(!flipped); } : undefined
      },
        h("div", { className: cx("ms-pc__face", "ms-pc__face--" + (p.tone || "graphite")), "aria-hidden": flipped },
          h("div", { className: "ms-pc__top" }, h("span", { className: "ms-pc__bank" }, p.bank), p.tier ? h("span", { className: "ms-pc__tier" }, p.tier) : null),
          h("span", { className: "ms-pc__emv", "aria-hidden": true }),
          h("div", { className: "ms-pc__base" }, h("span", { className: "ms-pc__name" }, p.product), p.network ? h("span", { className: "ms-pc__net" }, p.network) : null)),
        h("div", { className: "ms-pc__face ms-pc__face--back", "aria-hidden": !flipped },
          h("dl", { className: "ms-pc__facts" }, rows.map(function (r) {
            return h("div", { key: r[0] }, h("dt", null, r[0]), h("dd", null, r[1] || "Not stated"));
          })))));
  }

  /* Tag --------------------------------------------------------------------- */
  function Tag(p) {
    return h("span", { className: cx("ms-tag", p.className) }, p.children);
  }
  function TagList(p) {
    var items = (p.items || []).slice(0, p.max || 4);
    return items.length ? h("ul", { className: cx("ms-taglist", p.className), "aria-label": "Keywords" }, items.map(function (t) {
      return h("li", { key: t }, h(Tag, null, t));
    })) : null;
  }

  /* SourceNote -------------------------------------------------------------- */
  var SOURCES = {
    "bank-confirmed": ["Bank-confirmed.", "The bank confirmed these details to us in writing on the date shown."],
    "bank-supplied": ["Bank-supplied.", "Published as the bank sent it. We have not yet had it confirmed."],
    "editor-checked": ["Editor-checked.", "Our editors checked these details against the bank's published terms on the date shown."]
  };
  function SourceNote(p) {
    var s = SOURCES[p.status || "bank-supplied"] || SOURCES["bank-supplied"];
    return h("div", { className: cx("ms-source", p.className) },
      h(Icon, { name: "shield-check", size: 16 }),
      h("p", null, h("strong", null, s[0]), " ", s[1], p.date ? " " + p.date + "." : "", " ", h("a", { href: p.href || "#", className: "ms-focusable" }, "How we verify")));
  }

  /* CardFeature ------------------------------------------------------------- */
  function CardFeature(p) {
    var c = p.card || {};
    var st = useState(false), flipped = st[0], setFlipped = st[1];
    var offers = c.offers === undefined ? null : (c.offers === 0 ? "No live offers" : c.offers + (c.offers === 1 ? " live offer" : " live offers"));
    return h("article", { className: cx("ms-feature", p.className) },
      h("div", { className: "ms-feature__art" },
        h("div", { className: "ms-stage" },
          h(PaymentCard, { bank: c.bank, product: c.product, network: c.network, tier: c.tier, tone: c.tone, orientation: c.orientation, back: { fee: c.fee, renewal: c.renewal, income: c.income }, flipped: flipped, flippable: true, onFlip: setFlipped, float: true })),
        h("div", { className: "ms-feature__flip" }, h(Button, { variant: "outline", size: "sm", icon: "card", iconPosition: "left", pressed: flipped, onClick: function () { setFlipped(!flipped); } }, flipped ? "Flip back" : "Flip to the numbers"))),
      h("div", { className: "ms-feature__body" },
        h("div", { className: "ms-feature__head" },
          h("p", { className: "ms-feature__bank" }, c.bank),
          c.sponsored ? h(Badge, { kind: "sponsored" }) : null),
        h("h3", { className: "ms-feature__title" }, c.href ? h("a", { href: c.href, className: "ms-focusable" }, c.product) : c.product),
        c.suits ? h("p", { className: "ms-feature__suits" }, c.suits) : null,
        h(TagList, { items: c.tags, max: 4 }),
        h("dl", { className: "ms-feature__facts" }, [["Annual fee", c.fee], ["Renewal", c.renewal], ["Income needed", c.income]].map(function (r) {
          return h("div", { key: r[0] }, h("dt", null, r[0]), h("dd", null, r[1] || "Not stated"));
        })),
        offers ? h("p", { className: "ms-feature__offers" }, offers) : null,
        h("div", { className: "ms-feature__actions" },
          h(Button, { size: "sm", icon: "arrow-up-right", href: c.applyHref || "#" }, "Apply at " + c.bank),
          h(Button, { size: "sm", variant: "secondary", icon: "arrow-right", href: c.offersHref || "#" }, "See offers"),
          p.onCompare ? h(Button, { size: "sm", variant: "outline", icon: p.compared ? "check" : "compare", iconPosition: "left", pressed: !!p.compared, onClick: p.onCompare }, p.compared ? "Added" : "Compare") : null),
        h(SourceNote, { status: c.status, date: c.verified })));
  }

  /* CardTile ---------------------------------------------------------------- */
  function CardTile(p) {
    var c = p.card || {};
    return h("button", { type: "button", className: cx("ms-tile", "ms-focusable", p.selected && "is-selected", p.className), "aria-pressed": !!p.selected, onClick: p.onSelect },
      h("span", { className: "ms-tile__art" }, h(PaymentCard, { bank: c.bank, product: c.product, network: c.network, tone: c.tone, orientation: c.orientation, size: "sm", back: { fee: c.fee, renewal: c.renewal, income: c.income } })),
      h("span", { className: "ms-tile__name" }, c.product),
      h("span", { className: "ms-tile__bank" }, c.bank),
      h(TagList, { items: c.tags, max: 2 }));
  }

  /* Hero -------------------------------------------------------------------- */
  var HERO_PHRASES = ["a lounge pass.", "a dinner offer.", "a no-fee card.", "an instalment plan."];
  var HERO_MOMENTS = ["Dinner tonight", "Flying soon", "Weekend plans", "Big purchase", "Weekly groceries", "First card", "No-fee card"];
  function Hero(p) {
    var phrases = p.phrases && p.phrases.length ? p.phrases : HERO_PHRASES;
    var moments = p.moments || HERO_MOMENTS;
    var st = useState(0), i = st[0], setI = st[1];
    var ms = useState(p.moment || null), picked = ms[0], setPicked = ms[1];
    var chosen = p.moment !== undefined ? p.moment : picked;
    useEffect(function () {
      var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (calm || phrases.length < 2 || p.paused) return undefined;
      var t = setInterval(function () { setI(function (n) { return (n + 1) % phrases.length; }); }, p.interval || 3200);
      return function () { clearInterval(t); };
    }, [phrases.length, p.interval, p.paused]);
    return h("section", { className: cx("ms-hero", p.className), "aria-labelledby": "ms-hero-title" },
      h("div", { className: "ms-hero__inner" },
        h("h1", { id: "ms-hero-title", className: "ms-hero__title" },
          h("span", null, p.lead || "Looking for"),
          h("span", { className: "ms-hero__phrase", "aria-live": "off" }, h("span", { key: i, className: "ms-hero__word" }, phrases[i]))),
        h("div", { className: "ms-hero__search" }, h(SearchBar, { hideButton: true, placeholder: p.placeholder || "Offers, cards, banks or shops", suggestions: p.suggestions, onSearch: p.onSearch })),
        h("div", { className: "ms-hero__moments", role: "group", "aria-label": "Moments" }, moments.map(function (m) {
          return h(Chip, { key: m, selected: chosen === m, onClick: function () { var n = chosen === m ? null : m; setPicked(n); if (p.onMoment) p.onMoment(n); } }, m);
        })),
        p.stats ? h("p", { className: "ms-hero__stats" }, p.stats) : null));
  }

  /* Stat -------------------------------------------------------------------- */
  function Stat(p) {
    return h("figure", { className: cx("ms-stat", p.size === "md" && "ms-stat--md", p.className) },
      h("div", { className: "ms-stat__figure" }, p.figure),
      h("figcaption", null, h("div", { className: "ms-stat__label" }, p.label), p.source ? h("div", { className: "ms-stat__source" }, "Source: " + p.source) : null));
  }

  window.MoneySense = { Icon: Icon, Button: Button, Chip: Chip, Badge: Badge, Nav: Nav, SearchBar: SearchBar, OfferCard: OfferCard, Stat: Stat, PaymentCard: PaymentCard, Tag: Tag, TagList: TagList, SourceNote: SourceNote, CardFeature: CardFeature, CardTile: CardTile, Hero: Hero, iconNames: Object.keys(ICONS) };
})();
