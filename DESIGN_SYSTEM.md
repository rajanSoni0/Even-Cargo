# Even Cargo design system

**Approved design baseline, with milestone 1 refinements for review.** Brand Orange and Brand Blue were verified against the existing site. The supporting palette is part of the redesign. The shared layout, Homepage hero and Impact shell use these tokens and locally served DM Sans. The [brand audit](./BRAND_AUDIT.md) records the evidence and the [decision log](./DECISIONS.md) explains the trade-offs.

The visual direction pairs solid reading surfaces and strong typography with approved documentary photography. Use the orange and blue where they communicate a role. Give data, people, partnerships and the organisation's journey different layouts, connected by shared typography, alignment and spacing.

## Color tokens

| Proposed token | Value | Origin | Role |
| --- | --- | --- | --- |
| `--color-brand-orange` | `#F79F2D` | Verified | Primary action fill with Ink text, and highlight numerals on Ink. |
| `--color-brand-blue` | `#3375CF` | Verified | Campaign bars on a Border track, timeline markers and decorative rules on light surfaces. Can carry large text on White or Warm Paper if needed. |
| `--color-ink` | `#17212B` | Proposed in brief | Headings, body, light-surface control borders and the dark section surface. |
| `--color-paper` | `#FAF8F4` | Proposed in brief | Default light reading surface and hero text background. |
| `--color-white` | `#FFFFFF` | Proposed in brief | Alternating light sections, reversed copy and dark-surface focus rings. |
| `--color-muted` | `#56616C` | Proposed in brief | Captions, supporting labels and metadata on light surfaces. |
| `--color-border` | `#E2DED7` | Proposed in brief | Subtle dividers and chart tracks, and the secondary action hover fill on light surfaces. |
| `--color-link` | `#245AA3` | Proposed in this review | Darker brand-derived blue for light-surface text links, meaningful icons and focus rings. Keep the verified blue available for stronger graphic roles. |

### Text and background pairings

Ratios use WCAG relative luminance for the exact opaque sRGB values above, with `(lighter luminance + 0.05) / (darker luminance + 0.05)`. The displayed ratios are rounded for reading. Compare the unrounded ratios to thresholds when evaluating a pairing. WCAG AA calls for 4.5:1 for ordinary text, 3:1 for qualifying large text, and 3:1 for applicable non-text indicators against adjacent colors. [W3C text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [W3C non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

| Foreground | Background | Ratio | Intended use |
| --- | --- | ---: | --- |
| Ink | Warm Paper | 15.36:1 | Default headings and copy, and outlined actions on the page surface. |
| Ink | White | 16.29:1 | Default headings and copy in White sections. |
| Muted Text | Warm Paper | 5.96:1 | Captions, dates and supporting labels. |
| Muted Text | White | 6.32:1 | The same supporting roles on White. |
| Link Blue | Warm Paper | 6.46:1 | Underlined text links and light-surface focus rings. |
| Link Blue | White | 6.85:1 | Underlined links, meaningful icons and focus rings on White. |
| Ink | Brand Orange | 7.72:1 | Primary CTA label on either surrounding surface. |
| Ink | Border | 12.15:1 | Secondary CTA label on its light-surface hover fill. |
| White | Ink | 16.29:1 | Dark-section copy, reversed secondary actions and the solid light-surface press state. |
| Brand Orange | Ink | 7.72:1 | Featured impact numbers and underlined links on dark surfaces. |
| Brand Blue | Warm Paper | 4.32:1 | Passes for qualifying large text and graphics. Use Link Blue for small text. |
| Brand Blue | White | 4.58:1 | Passes for ordinary text with a slim margin. Keep text links in Link Blue across both light backgrounds. |
| White | Brand Orange | 2.11:1 | Fails the text thresholds. Use Ink for action labels. |

### Component boundaries, graphics and focus

| Visible element | Adjacent surface | Ratio | Use |
| --- | --- | ---: | --- |
| Ink button outline | Warm Paper / White | 15.36:1 / 16.29:1 | Defines the primary action on light surfaces, where the Orange fill alone measures 1.99:1 / 2.11:1. Also defines a secondary outlined action. |
| Orange button fill | Ink | 7.72:1 | Defined visible boundary for the primary action in dark sections. |
| White CTA outline or focus ring | Ink | 16.29:1 | Defines the secondary dark-surface action and gives all dark-surface controls a visible focus state. |
| Link Blue focus ring | Warm Paper / White | 6.46:1 / 6.85:1 | Use outside the control with a gap showing the surrounding surface. |
| Brand Blue bars and timeline marks | Border / Warm Paper / White | 3.42:1 / 4.32:1 / 4.58:1 | Use solid blue for the comparison marks and for timeline geometry where it conveys sequence. Pair with visible labels. |
| Border divider | Warm Paper / White | 1.26:1 / 1.34:1 | Use only for non-essential separation. Use Ink or Link Blue where a boundary or state must be perceivable. |

Keep headings, data and actions on solid surfaces. The legacy video frames are variable, and this palette check covers solid-color pairings. Preserve link underlines within body copy and use text or shape as well as color for current-page, process and data indicators.

## Typography

Use **DM Sans** with `system-ui, sans-serif` as fallback. The current site imports DM Sans and applies it in some sections. Extending it to the whole experience keeps a recognisable cue and gives body copy, headings and dense impact labels a consistent voice. Use weights **400** for body, **500** for supporting labels and **700** for headings, metrics and actions. Confirm fallbacks, actual font delivery and line breaks in the browser when implemented. Use tabular numerals for aligned comparisons if the chosen font files support them.

Sizes below are token values for future implementation. Approximate pixel ranges assume a 16px root. Keep the browser root size relative so text settings can scale the display. Apply size roles independently of heading levels.

| Token | Size | Line height | Weight | Role |
| --- | --- | ---: | ---: | --- |
| `--text-display` | `clamp(2.5rem, 1.85rem + 3vw, 4.5rem)` · 40–72px | 1.08 | 700 | One page title per route. |
| `--text-section` | `clamp(1.875rem, 1.5rem + 1.6vw, 3rem)` · 30–48px | 1.14 | 700 | Section titles and the philosophy statement. |
| `--text-subhead` | `clamp(1.25rem, 1.05rem + 0.75vw, 1.75rem)` · 20–28px | 1.25 | 700 | Project names, process stages and story names. |
| `--text-lead` | `clamp(1.125rem, 1rem + 0.5vw, 1.375rem)` · 18–22px | 1.45 | 500 | Mission, section decks and key narrative statements. |
| `--text-body` | `clamp(1rem, 0.95rem + 0.25vw, 1.125rem)` · 16–18px | 1.6 | 400 | Paragraphs, fact descriptions and story narratives. |
| `--text-meta` | `0.875rem` · 14px | 1.5 | 500 | Captions, credits and dates. Use sentence case. |
| `--text-action` | `1rem` · 16px | 1.35 | 700 | Button and nav labels. |
| `--text-stat` | `clamp(2.5rem, 1.5rem + 5vw, 5rem)` · 40–80px | 1.05 | 700 | Homepage impact strip and lead placement figure on Impact. |
| `--text-stat-supporting` | `clamp(1.75rem, 1.3rem + 2vw, 3rem)` · 28–48px | 1.1 | 700 | Secondary data sequences and numerals within prose sections. |

Keep long copy within about `65ch` and pair each statistic with its complete visible label. Use natural line breaks in headings, CTA labels and captions. Keep digits and qualifiers such as `10,000+` on the same line while allowing a unit or description to wrap.

## Space, containers and grid

| Rule | Proposal |
| --- | --- |
| Spacing steps | `0, 0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 7rem` (0, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 112px). Use 8–12px for label-to-value or captions, 16px for related controls and paragraphs, 24–32px for groups, and 40–48px for distinct blocks within a section. |
| Section spacing | `clamp(3.5rem, 2.25rem + 4vw, 7rem)` for the interval between adjacent content groups on the same surface. For a distinct full-width band, apply that amount as vertical padding inside the band and leave the outer edge free of added margin. Use `clamp(2.5rem, 1.75rem + 3vw, 5rem)` for the quieter header-to-hero transition. |
| Wide container | Up to `80rem` (1,280px) of inner width to align the header, editorial hero, stats strip and footer. Full-bleed section colors extend outside it. |
| Standard container | Up to `72rem` (1,152px) of inner width for most section layouts, centered within the page gutters. |
| Reading container | Up to `42rem` and about `65ch` for sustained copy. Use within larger grids where needed. |
| Grid | Equal columns with fluid tracks and fixed gaps. Use column spans for editorial alignment. Keep DOM order consistent with the intended reading order. Primary sections can use the full grid or a pair of spans without adding card frames. |

| Viewport width | Grid | Gap | Page gutter each side | Changes |
| --- | ---: | ---: | ---: | --- |
| Below 480px | 4 columns | 16px | 16px | Single-column sections, compact single-row header that wraps when necessary, and stacked CTA pairs when labels need more room. |
| 480–767px | 4 columns | 16px | 24px | Header can sit in one row. Allow short metrics and actions to wrap into a row where they fit. |
| 768–1023px | 8 columns | 20px | 32px | Intermediate compositions and up to two process stages per row. Keep major reading splits stacked unless specified in the wireframe. |
| 1024px and above | 12 columns | 24px | 48px minimum | Enable the main editorial splits. Honor each container max width and expand the margins as the viewport grows. |

Treat these breakpoints as layout thresholds. At larger text sizes, let flex rows wrap and let grid content grow vertically. Resize checks should cover 320px, a 390px phone, each breakpoint boundary and a 1,440px desktop.

For the implemented Homepage hero, the second headline sentence uses Brand Blue at display size on Warm Paper. The desktop heading is bounded by the copy column width so that the type remains balanced next to the photograph around the 1,024px split. The 44px navigation targets remain in normal flow when the header wraps.

## Controls and shape

| Variant | Default | Hover and pressed | Typical placements |
| --- | --- | --- | --- |
| Primary | Ink label and 1px Ink border over Orange fill. | Underline the label on hover. On press, use White on Ink on light surfaces, and Ink on White on Ink surfaces. | Main action in the homepage hero and each closing band. |
| Secondary | Ink label and border over the local light surface. White label and border over Ink. | Light-surface hover uses Ink on Border. On Ink, underline on hover. Press uses the same inverted pairings as Primary for the respective surface. | The second action in a CTA pair. |
| Text link | Underlined Link Blue on Warm Paper or White. Underlined White on Ink. | Increase underline thickness on hover and press. On Ink, Brand Orange can mark hover while retaining the underline. | Inline links and the single action in Our Next Chapter. |

- Use `0.25rem` (4px) radii for outlined and filled actions. Use square image crops, dividers, chart bars and section edges. Keep effects flat and keep the surrounding surface opaque.
- Standalone links, nav items, summary controls and buttons should have at least a **44 × 44 CSS px** target where they are used here. Use 12px vertical and 20px horizontal button padding, let labels wrap, and use a 12–16px gap between adjacent actions. Inline links follow the body line rhythm. The 44px design target is more generous than the WCAG AA minimum of 24px with exceptions. [W3C target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- Show a **2px outline with a 3px offset** on `:focus-visible`. Use Link Blue on Warm Paper or White, and White on Ink. Retain enough room outside each target for the outline. Honor platform focus colors in forced-colors mode and keep focus in view. [W3C focus visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html), [W3C focus not obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
- Use links for navigation and a button or native disclosure for an in-place action. At the preview stage, show an unresolved destination as a labelled text annotation. Give controls working destinations or actions when they become available.

## Photography and graphics

| Slot | Aspect ratio | Treatment |
| --- | --- | --- |
| Homepage hero | `4:3` at 1,024px and above, `3:2` below | Use an approved still of women doing delivery work, with their equipment and context legible where the crop allows. Art-direct a smaller crop from an approved source if needed. |
| Homepage impact strip photo | `3:2` | Keep a distinct documentary image or approved archival group photo alongside the metrics. |
| Women's stories | `4:5` | Match each approved portrait to its own story. Keep the face and identifying context intact. Keep the caption outside the image. |
| Map and brand assets | Approved intrinsic aspect ratio | Reserve dimensions, contain the image and preserve proportions. Provide the geographic text next to the map, and provide visible partner names. |

Use meaningful alt text for documentary images, with verified captions and credits where supplied. Decorative lines and chart tracks carry no screen-reader text. Keep the underlying values in visible text. A labelled placeholder should name the asset that is pending and use the intended dimensions for review.

## Motion and accessibility

- Keep opening content, metrics, data bars and reading order static. Use optional 140–180ms transitions for text or control state, with no layout movement. Treat `prefers-reduced-motion: reduce` as immediate state changes. The design uses no autoplay media, parallax, animated counters or required motion.
- Target WCAG 2.2 AA. Use a skip link, semantic landmarks, one `h1` per route, ordered heading levels, and semantic lists or description lists for ordered steps and metric/value pairs. Mark the active route in the DOM and visually. Ensure keyboard access to every real control, including disclosures and links to section anchors. [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Verify text resizing to 200%, reflow at 320 CSS px, and zoom and text spacing without clipped headings, labels or actions. Use text for geography, process order, data and current state so the experience works without image recognition or color perception. [W3C resize text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html), [W3C reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), [W3C text spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html)
- Check implemented contrast including hover, press and focus, visible tab order, reduced motion, image alternatives, screen-reader route and anchor navigation, and image layout stability. The color math has been verified for the token pairs. Browser behavior and WCAG conformance remain to be verified after implementation.

## Editorial revision

The page now uses ivory, stone, muted sage and warm charcoal as its common foundation. Orange and blue retain Even Cargo recognition in calls to action, figures and selected details. Rules, image crops and type scale carry the hierarchy. The source photographs stay prominent. The city map and footer use the same light language. This treatment keeps the PDF's section sequence and distinct impact measures.

The Impact page adds a compact numbered reading index and a one-column women's roster at every viewport. The story heading and modal name use a system serif for publication-like contrast; all figures and body copy keep the existing sans-serif type. The index numbers represent reading order only, and the modal portrait remains visibly labelled as a placeholder.
