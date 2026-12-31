# Even Cargo brand and website audit

**Observed 31 December 2026.** The live site makes its subject recognisable through orange and blue, a pin-shaped mark and footage of women at work in delivery. The first-screen promo, variable contrast and inaccessible mobile menu make the underlying message harder to reach. The redesign has two complementary jobs: explain what Even Cargo does today, and give readers a clear path to the evidence in the assignment. [Even Cargo homepage](https://evencargo.in/)

## Method and scope

I inspected the rendered homepage using browser developer capabilities: loaded asset inventory, CSS rules through the CSS Object Model, computed styles, DOM and accessibility trees, screenshots and keyboard interaction. Viewport widths below are the browser-reported CSS values. I checked the linked About, Service, Blog and Contact routes for content and navigation context. This was a targeted browser audit. Actual typeface delivery, device-specific behavior, assistive-technology behavior and performance benchmarks remain unverified. [Homepage](https://evencargo.in/), [About](https://evencargo.in/about), [Service](https://evencargo.in/service), [Blog](https://evencargo.in/blog), [Contact](https://evencargo.in/contact)

## Verified visual identity

### Color

The values below come from the live stylesheet or computed declarations. They describe the site as deployed, including variants introduced by individual components. [Live stylesheet](https://evencargo.in/static/css/main.1bae4046.css)

| Value | Observed use |
| --- | --- |
| `#F79F2D` · `rgb(247, 159, 45)` | Desktop nav text, hero button fill, the top visible layer of the operation buttons, Mission text panels and footer background. |
| `#3375CF` · `rgb(51, 117, 207)` | Vision heading and text panels. |
| `#0F73FF` · `rgb(15, 115, 255)` | Desktop nav link hover. |
| `#4C9AFF` · `rgb(76, 154, 255)` | Base background color for operation buttons, beneath the opaque orange gradient layer. |
| `#FFA500` · `rgb(255, 165, 0)` | Promotional story link background and the CSS `orange` used in a decorative underline. |
| `#FFFFFF`, `#000000`, `#808080` | White hero, CTA and footer text, and a white popup surface. Black is the computed body color. Gray is the promo dismissal text. |
| `rgba(131, 131, 131, 0.7)` | Fixed nav surface. Final contrast depends on the image or video behind it. |

White on `#F79F2D` measures **2.11:1** and white on `#FFA500` **1.97:1**. Both fall below WCAG AA for regular and large text. Black on `#F79F2D` measures **9.95:1**. White on `#3375CF` measures **4.58:1**, just above the **4.5:1** minimum for regular text. `#808080` on white measures **3.95:1**, below the threshold for the promo's 16px dismissal label. These are solid-color calculations. Hero and nav text need separate checks over media. [WCAG 2.2 contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

### Typography and spacing

- The stylesheet imports **DM Sans** at weights **400, 500 and 700**. Selected elements explicitly compute to `"DM Sans", sans-serif`, including the footer and styled operation buttons. The computed stack on the body, desktop nav, main hero and hero CTA is `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif`. These are the verified CSS declarations and computed family stacks. The precise face selected by the browser was outside this audit. [Live stylesheet](https://evencargo.in/static/css/main.1bae4046.css), [DM Sans import](https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap)
- At 1,200 CSS px, the body computes to **16px / 24px**, the nav links to **24px / 36px** at weight 500, and the hero headline to **80px / 120px** at weight 400. The hero subtitle uses **30px / 45px** and a **−20px** top margin. Vision, Mission, operation and major lower-page headings use **50px / 75px** on desktop. Several sections therefore compete at similar scale, and the body text and numerals have little separation in the legacy impact strip's heading structure. [Homepage](https://evencargo.in/), [live stylesheet](https://evencargo.in/static/css/main.1bae4046.css)
- Desktop nav spacing is **20px** of padding and **15px** horizontal margins per link. Its measured height is **104px**. The hero is **100vh** with centered, absolutely positioned text. The Vision and Mission panels use **40px** padding, and separate sections use fixed gaps such as **80px** before the partners block. The footer uses more fluid horizontal spacing, `clamp(24px, 8vw, 120px)`, with **48px** vertical padding and column gap on desktop. [Live stylesheet](https://evencargo.in/static/css/main.1bae4046.css)

### Buttons and links

| Live element | Computed or observed styling |
| --- | --- |
| Hero **Our Story** | White text, visually solid brand orange implemented as a flat gradient, 40px radius, 15px type, 20px × 30px padding vertically × horizontally. On mobile, type falls to 12px and padding to 6px × 12px. The measured mobile hit area is about 74 × 30px. |
| Operation **Read More** | Repeated button labels. Styled examples use white 16px DM Sans, 30px radius and 14px × 18px padding. Orange is layered over blue in the background declaration. Other visible instances use the inherited system stack and a transparent background. |
| Promotional story link and dismissal | The story link is white on `#FFA500`. The 16px dismissal text is gray on the white popup. Both use 10px × 20px padding. |
| Desktop navigation links | Orange over translucent gray and changing footage. Hover changes to blue and weight 700, which can change link width. The sampled nav links have no `aria-current` attribute. |

Style references for the inspected controls. [Homepage](https://evencargo.in/), [live stylesheet](https://evencargo.in/static/css/main.1bae4046.css)

### Assets and photography

| Asset | Observed use and implication |
| --- | --- |
| Header mark | A 200 × 200 PNG with a blue pin-shaped mark and orange detail, rendered at 64 × 64 CSS px with `alt="Even Cargo"`. The site also links to a PNG favicon. Request a master logo and approved variants for the redesign. [Header logo](https://evencargo.in/static/media/even-cargo-logo.c9ecb4a2e0830bea9a45.png), [favicon](https://evencargo.in/favicon.png) |
| Homepage footage | The hero loops a muted local MP4 showing riders, scooters and deliveries. It fills the viewport with `object-fit: cover`. The primary image of the rider is tightly cropped at phone widths. The element has no visible playback control, explicit poster or text track. Ask for approved stills and any available crop guidance. [Homepage](https://evencargo.in/) |
| Documentary stills | The delivery-team photo shows a group with scooters. The original is 640 × 331 and measured at 640 × 450 with `object-fit: fill` on desktop, stretching its aspect ratio. The Vision and Mission banners use on-site photographs as CSS backgrounds with blue and orange tints. These assets are useful leads for approved originals. [Team photo](https://evencargo.in/static/media/delivery-team.e20f68cca89de51fb8f2.jpg), [live stylesheet](https://evencargo.in/static/css/main.1bae4046.css) |
| Presence map | Raster map, 626 × 608 original pixels, with `alt="indian-map"`. The heading and image leave the location information unavailable as adjacent text. The assignment's 18-city employment map needs its own verified data and a text equivalent. [Legacy map](https://evencargo.in/static/media/map.f96d341ff6cebd56493f.png) |
| Partner marks | Four composite PNGs for Business, Funding, Knowledge and Resource partners. Every image has `alt="partner-img"`. Readers cannot recover individual names from those alternatives. Confirm the roster and request individual files for the PDF's corporate, government and development categories. [Homepage](https://evencargo.in/) |

## Navigation, hierarchy and responsive behavior

Desktop navigation contains **Home, About, Service, Blog, Contact and Login**. On the homepage, the reading order goes from the hero to the delivery team, Vision and Mission, the four-stage operations model, statistics, geographic presence, press, partners and contact links. The story and delivery photography establish the subject early. The large Vision/Mission treatments and operation illustrations occupy a substantial part of the scroll before the site presents quantitative evidence. The existing numbers belong to different measures from the PDF, which is the source for all redesign figures. The About page contains organisational history and team profiles, Service describes the existing four-stage model, Blog links to press pieces and Contact offers an inquiry form with a partnership option. None of these routes supplies the assignment's approved CTA mapping. [Homepage](https://evencargo.in/), [About](https://evencargo.in/about), [Service](https://evencargo.in/service), [Blog](https://evencargo.in/blog), [Contact](https://evencargo.in/contact)

| Measured width | Browser observations |
| --- | --- |
| **1,200 CSS px** | Exposed desktop links, fixed translucent nav, 80px two-line hero. Footer uses three columns and the partner categories sit side by side. The story promo overlays the opening headline and CTA on arrival. |
| **750 CSS px** | Nav links give way to a hamburger. The full-height hero uses a 48px heading and the footer stacks into one column. The delivery photo precedes its intro text. |
| **390 CSS px** | The hamburger remains and the video fills the hero with a tighter crop. The subtitle sits close to the headline, using the retained negative margin, and the button measures about 30px tall. The root and body widths matched the content width at this sample. |

The main nav, hero and footer change at **`max-width: 768px`**. The compiled stylesheet also includes `768px` and `1024px` minimum-width utilities and `1169px` / `1170px` queries for other layouts. These describe the legacy site's behavior and provide evidence for testing, with redesign breakpoints to be chosen during design. [Live stylesheet](https://evencargo.in/static/css/main.1bae4046.css)

## Accessibility and usability findings

| Finding | Evidence | Design implication |
| --- | --- | --- |
| Mobile menu is inaccessible from the normal tab order | The hamburger is an unlabeled `div` with `tabIndex` −1. Clicking opened the overlay while focus remained on the body. The close SVG lacks a button role and accessible label. Escape left it open. | Give the menu a named native button, explicit expanded state, predictable focus and keyboard dismissal. |
| Promotional overlay obscures the hero | The overlay sits over the opening content, has no dialog semantics, and Tab moved to the underlying **Our Story** button while the overlay was still visible. The dismissal is available by click. | Let the brief's mission and CTAs be the first interaction. |
| Hierarchy and landmarks are uneven | The homepage has three `h1`s and no `main` landmark or skip link. Decorative splitting is read as broken words in the operation and presence headings. Carousel focus outlines are suppressed in CSS, with an opacity change on the controls. | Use one clear page title, descriptive ordered headings, a main landmark, a skip link and conspicuous focus states. |
| Text sits over volatile or low-contrast surfaces | White on the observed CTA oranges fails the solid-color contrast checks above. The video and translucent nav change the effective contrast frame to frame. | Verify foreground/background pairs under all interaction states, and keep the nav and primary actions on predictable surfaces. |
| Some image alternatives carry little information | The map and partner strings are generic. The promo image alternative is `Popup`. The animated hero plays in a continuous loop, and the sampled stylesheet exposes no reduced-motion media query. | Use contextual alt text, readable city and partner names, and a still-first media treatment. If motion is proposed, validate reduced-motion and playback behavior. |

Evidence source for the interaction and markup findings. [Homepage](https://evencargo.in/), [live stylesheet](https://evencargo.in/static/css/main.1bae4046.css)

## Secondary editorial references

| Site | Observed design and editorial approach | Principle for Even Cargo |
| --- | --- | --- |
| Acumen | Oversized type and generous margins establish the editorial hierarchy. A mission-led opening leads to impact figures, regional context and further reading, with imagery changing at those transitions. [Acumen](https://acumen.org/) | Give the change in scope from logistics to the gig economy a clear editorial transition, and place the headline figures early enough to scan. |
| charity: water | The photographed campaign hero makes a single action prominent. Further down, campaign storytelling connects individual experience and outcomes with evidence such as project coordinates and photos. [charity: water](https://www.charitywater.org/) | Ask imagery to show the work and give each figure its subject, geography or reporting context wherever the brief supplies it. |
| Women Deliver | The opening pairs a substantial statement and distinct primary and secondary actions with a large campaign visual. The page distinguishes strategy, convening outcomes and the organisation's ongoing work, using images at those shifts. [Women Deliver](https://womendeliver.org/) | Give the mission, employment programme and inclusion research their own levels of emphasis, with layouts that reflect the kind of content in each section. |

## Decisions for the design review

| Problem and why it matters | Alternatives | Recommendation and trade-off | Interview explanation |
| --- | --- | --- | --- |
| The orange identifies Even Cargo, but white type over it is hard to read. | Use orange with dark type, introduce a darker action color, or keep orange for accents on a neutral layout. | Keep the verified orange and blue as recognisable cues and test dark type on orange for high-priority actions. This changes the look of the original orange buttons and requires checking hover and focus pairings as well. | “I used the site's computed colors to preserve recognition, then picked text colors by measured contrast for each use.” |
| The hero competes with an immediate popup and moving imagery. Readers need to find the mission and CTAs quickly. | Keep the motion-led hero, use an approved documentary still, or use a text-led opening with a smaller image. | Start the wireframes with approved documentary photography beside or around readable mission text. Still imagery loses some movement but makes framing, reading order and mobile crops easier to control. | “The photography shows the women and the work. Keeping the message in real text on a predictable surface makes both easier to read.” |
| Aggregate metrics, campaign reach and personal outcomes answer different questions. Readers need to know what each figure measures. | Use a large dashboard, display one metric strip, or place measures in their relevant sections. | Feature the three required homepage numbers prominently. On Impact, keep each group under its own heading and use direct labels. This takes more room on the longer page and makes section order and typography important. | “The source measures placement, retention, family outcomes and campaign reach. I kept each figure with the label and section that give it meaning.” |
| Six legacy nav links include destinations outside the new two-page scope, and the mobile control excludes keyboard users. | Repeat the current nav, use a small two-route nav with explicit actions, or expose section anchors in navigation. | Prototype direct access to Home and Our Impact with a compact, named mobile control. Choose secondary anchors during the wireframe review. A short top-level nav puts more responsibility on page-level headings and CTA links. | “The assignment needs two clear routes. I would prioritise those and make each link usable from the keyboard at every width.” |

The design review can use the verified colors and font evidence as its starting point. It should settle type roles, contrast-tested token pairings, content and image rhythm, the two routes' section layouts, and the treatment of pending assets. The [requirements register](./REQUIREMENTS.md) tracks the dependencies and candidate CTA destinations for that review.
