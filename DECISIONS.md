# Even Cargo decision log

## Status

| Item | State |
| --- | --- |
| Requirements analysis, live-site audit, secondary reference study and missing-dependency review | Approved by the user. The evidence remains in [REQUIREMENTS.md](./REQUIREMENTS.md) and [BRAND_AUDIT.md](./BRAND_AUDIT.md). |
| Source content, responsive two-route scope, stack and incremental approval workflow | Set by the project brief and [AGENTS.md](./AGENTS.md). |
| Design decisions D01–D10 | Approved as the design baseline, subject to visual refinement. [Design system](./DESIGN_SYSTEM.md), [wireframes](./WIREFRAMES.md) |
| Asset selection, geographic data and CTA endpoints | The complete preview uses attributed Even Cargo photographs and marks. City-level verification, partner and story approvals, usage clearances, and the final public intake remain open. |
| Project architecture and implementation | The user approved the shared layout and Homepage hero in milestone 1. Both pages are assembled in the same feature-oriented frontend and ready for final review. [Implementation overview](./README.md) |

## Design baseline and implementation notes

### D01 · Keep verified brand colors and assign them accessible roles

- **Problem and importance.** The legacy white-on-orange CTA has 2.11:1 contrast. Blue on the proposed Warm Paper measures 4.32:1 for ordinary text. The redesign needs a recognisable identity and legible actions across both light surfaces.
- **Alternatives.** Use the existing colors for every text and control role, reserve both as minor accents, or assign roles based on contrast and add one darker link tone.
- **Proposal and rationale.** Put Ink on Orange for primary actions, use Orange for select stats on Ink, and use verified Blue in graphics. Add `#245AA3` as a proposed link and focus tone. Ink on Orange measures 7.72:1, and Link Blue measures 6.46:1 on Warm Paper and 6.85:1 on White.
- **Trade-off.** The extra blue creates another token to maintain, and the button labels differ from the original. Keep each blue tied to a documented role so the difference is easy to review.
- **Interview explanation.** “I measured the contrast of the existing brand colors before choosing how to use them. Dark text let me retain the original orange button fill, and a darker blue made small links readable on both light surfaces.”

### D02 · Use DM Sans and a bounded fluid type scale

- **Problem and importance.** Legacy pages mix a system stack and DM Sans assignments. Two editorial routes need a consistent reading rhythm and a clear distinction among title, prose and figures, even on small screens.
- **Alternatives.** Use system fonts everywhere, pair a serif for display with DM Sans for body, or use one primary family with distinct weights and a fluid scale.
- **Proposal and rationale.** Use DM Sans at 400, 500 and 700 with a system fallback, and bound type sizes with `clamp()` where scale should respond to width. Use large numerals with adjacent labels and a reading-width cap for prose. DM Sans links to the existing stylesheet and simplifies typography across both pages.
- **Trade-off.** One family puts more weight on spacing, size and weight for differentiation. Font delivery and fallback line breaks need browser checks. Keep the font file and weight plan for the technical milestone.
- **Interview explanation.** “I kept one type family with a connection to the live brand. The fluid scale gives the title and impact numbers room on desktop while setting a useful floor on mobile.”

### D03 · Use a documentary split hero and content-led layout

- **Problem and importance.** The opening needs to communicate the mission, show authentic work and expose two actions. A video overlay competes with text and makes contrast and mobile crops unpredictable.
- **Alternatives.** Rework the video hero, use full-bleed still imagery with overlaid text, or place text and approved photography in adjacent regions.
- **Proposal and rationale.** Use a 5/7 text-and-photo split at 1,024px and above, stacking text and actions before the photo on smaller screens. Give the Impact route a text-led opening. Use the same grid, containers and spacing to align each page while giving timelines, facts, projects and stories appropriate formats.
- **Trade-off.** The photo occupies a distinct block and the narrow layout uses more vertical space. The composition depends on cleared imagery that can hold its subject in the proposed crops.
- **Interview explanation.** “The photo shows the work, and a solid text region makes the mission and actions readable. When the split stacks, visitors still encounter the story in the same order.”

### D04 · Expose both routes on every screen

- **Problem and importance.** The legacy hamburger excluded keyboard users. The assignment has two routes and needs predictable navigation and a visible current location.
- **Alternatives.** Use a mobile disclosure, keep a single-line compact nav at all widths, or keep both links exposed with a second row on narrow screens.
- **Proposal and rationale.** Use two visible links at all widths, with a stacked header below 480px, a skip link and clear active-route treatment. Keep the header in normal flow so it can grow with text and reduce the chance of obscured focus.
- **Trade-off.** The small-screen header takes extra vertical room, and navigation scrolls with the page. Two links make that trade practical for this assignment.
- **Interview explanation.** “With two routes, a second row is a simpler and more discoverable mobile solution than a menu. The links stay in the normal keyboard path.”
- **Milestone 1 refinement.** The header tries a compact single row at phone widths. Flex wrapping gives enlarged text room while keeping both route links in the same visible, keyboard-accessible navigation.

### D05 · Present impact measures in their own contexts

- **Problem and importance.** The assignment includes placement, retention, workplace outcomes, agency and mobilisation reach. A single dashboard could imply they measure the same population or use the same scale.
- **Alternatives.** Put every number in one KPI grid, compare all results with charts, or place value-and-label pairs within their supplied sections.
- **Proposal and rationale.** Use a three-number strip on Home, the exact **10,821** placement figure as the Impact lead, annotated fact rows for barriers, a rail for workplace evidence and an asymmetric income/agency section. Repeat the **89%** where the PDF uses it, with its wording preserved each time.
- **Trade-off.** The longer reading flow needs strong section headings and careful spacing. Direct labels keep the content understandable without a visual key or data library.
- **Interview explanation.** “I gave each figure enough context to answer what was measured and where it belongs. When a metric appears twice in the source, each appearance supports that section's purpose.”
- **Implementation.** The shared metric list keeps the number and its label together. Layout CSS gives the Homepage employment figure, Impact placement figure and each evidence group an appropriate scale. Ink, Blue, Orange and the light surfaces define changes in subject and pace through the two pages.

### D06 · Use ordered text and CSS for the journey, philosophy and employment model

- **Problem and importance.** The two-era journey, philosophy equation and six-stage employment model describe different relationships. Visitors need the sequence or meaning without deciphering decorative connectors.
- **Alternatives.** Create graphic illustrations, use separate cards and icons, or use semantic text with CSS alignment and restrained rules.
- **Proposal and rationale.** Use a two-entry vertical timeline, one readable philosophy statement with a definition group, and a six-step ordered list laid out as a responsive process. Use left-to-right reading within each desktop row and the same source order on phones.
- **Trade-off.** The format is less illustrative than a bespoke diagram. It scales with longer labels and updates without revising an image.
- **Interview explanation.** “I used the structure of the material as the structure of the layout. The model keeps its order because it is a list, and CSS makes that order easier to see.”

### D07 · Show campaign growth with four directly labelled CSS bars

- **Problem and importance.** Readers need to compare four editions of Mahila Rozgar Maah. Three reach values carry plus signs. The state totals describe geographic reach and use a different unit.
- **Alternatives.** Use a table alone, use a charting library, or add a simple aligned graphic to direct labels.
- **Proposal and rationale.** Use a zero-based bar length for each printed value or lower bound, referenced to 10,000 women. Keep the exact display values **800+**, **2,100+**, **4,400+** and **10,000** visible beside the corresponding state counts. Explain the lower bounds once and keep the numbers available as text. Four static ratios suffice for this comparison.
- **Trade-off.** The bars communicate documented minimums and the provided Edition 4 figure. Exact comparison or calculated growth rates would require the exact totals for the earlier editions.
- **Interview explanation.** “I can show the expansion without claiming precision the source doesn't give. The numbers stay in the text, and the bars visualise the stated lower bounds on a shared scale.”
- **Implementation.** Each mark takes its width from the supplied reach divided by the 10,000 reference. The visible labels retain all plus signs and state counts. The decorative track is ignored by assistive technology, which can read the edition and values directly.

### D08 · Provide a static map with a visible city list once sourced

- **Problem and importance.** The PDF gives an aggregate of 18 cities but supplies no complete verified city roster. The reader needs an accessible way to understand the footprint.
- **Alternatives.** Use a map SDK, use only a city list, or pair a static approved map with a text list.
- **Proposal and rationale.** Pair a static, appropriately labelled India map with the verified city list when available. Keep the aggregate visible separately. Use a labelled preview slot while the geography and map asset await approval.
- **Trade-off.** A static map offers less interactive exploration. It is sufficient for a simple footprint and keeps the full information available on phones and in the reading order.
- **Interview explanation.** “The verified city data determines what goes on the map. The list gives readers the same geography without requiring a map interaction.”
- **Preview outcome.** The aggregate remains visible with an explicit map notice. Locations mentioned in the stories or the GIZ study have a separate meaning and were excluded from the footprint.

### D09 · Feature an authentic story and let readers browse the full set

- **Problem and importance.** Eleven stories each require a portrait, narrative and original quote. Readers should be able to find individual stories, and a long page needs a navigable reading rhythm.
- **Alternatives.** Render all stories expanded in sequence, create a carousel, or give one story a full editorial feature and expose the remaining story names in disclosures.
- **Proposal and rationale.** Feature the first complete, approved story in source order. Present the remaining eligible stories in named disclosures with their city and full approved material. Use a clearly labelled content slot while the stories await clearance.
- **Trade-off.** A reader takes one additional action to view a disclosure. Native disclosure behavior keeps that interaction small, but it still needs keyboard and screen-reader checks. Publication approvals remain a dependency.
- **Interview explanation.** “I wanted readers to encounter a real person and then browse all the other names. The format stays centred on a complete narrative and an attributed quote.”
- **Preview outcome.** The 11 supplied names and cities are visible in source order. The section labels the missing portraits, narratives and quotes. Once source material is cleared, a disclosure can offer a genuine story to open.

### D10 · Keep CTA labels consistent and let each placement have a clear priority

- **Problem and importance.** The assignment specifies seven CTA placements and three labels without destinations. Visitors need a reliable expectation when the same label appears on both routes.
- **Alternatives.** Route Explore to Impact, link it to the Home workstreams, or use an existing external services page. For partnership and general contact, consider the official form or another approved intake route.
- **Proposal and rationale.** Use the proposed `/#what-we-do` anchor for all Explore actions and provide direct access to Impact in the shared nav. Keep Partner primary in the closing bands, and seek approved partnership and general contact targets. In previews, unresolved targets appear as legible text annotations.
- **Trade-off.** Explore from Impact crosses back to a section on Home, so routing needs deliberate anchor scrolling and keyboard focus. The existing published form is evidence of a possible destination. The organisation or user still needs to confirm it.
- **Interview explanation.** “The CTA label should predict where it goes. I grouped Explore around the workstreams, made Impact directly available in navigation and kept external intake links pending confirmation.”
- **Implementation.** Explore now points to `/#what-we-do` from all three placements. The shared layout handles anchor focus and scrolling after React Router renders the target route. The previously published contact form returned 404, so Partner starts a draft to the published mailbox with a partnership-specific subject. Get In Touch starts a general draft. Confirm the approved intake before release.

### D11 · Keep fragment navigation in the shared router layout

- **Problem and alternatives.** A plain client-side route change can render a new page without scrolling to its fragment or moving keyboard focus. Per-link handlers would have to repeat that logic across the hero, closing bands and Impact section links.
- **Choice and trade-off.** Keep standard links and handle fragments once in `RootLayout`, after the relevant heading is rendered. Focus the heading with a visible ring and use its scroll margin for context. A frame defers fragment positioning until browser history restoration settles. This keeps direct fragment URLs and keyboard navigation usable on both routes.
- **Interview explanation.** “The hash is part of the URL, so links work when copied or revisited. The shared layout moves focus to the destination heading after the new route renders, without adding a routing or animation dependency.”

### D12 · Match the page title and current links to the rendered route

React Router rendered Our Impact at `/impact/`, while the exact pathname comparison used the default title and both navigation bars lost their current-page indicators. The shared `useCurrentPage` hook uses React Router’s `matchPath` against the two navigation paths. This keeps the URL intact, including fragments. Using `Link` means we supply `aria-current` ourselves. The benefit is that the same match drives the title and both sets of links.

### D13 · Discover the shared font in HTML

Both pages use one local DM Sans variable font. Waiting for the stylesheet to request it delays discovery. A single anonymous cross-origin preload lets the browser request it from HTML and reuse it for CSS. Vite fingerprints the URL in both places. Preloads compete for bandwidth, so the shared font is the only unconditional preload. Recheck the preload if the font or page templates change.

### D14 · Prioritise the homepage photo and defer Impact code

The homepage originally requested its main photograph only after React rendered. Both routes share one HTML file, so an unconditional preload would also download that photograph on direct Impact visits. A template keeps the link inactive until a small script checks the pathname. The browser picks the appropriate image before the app starts. Keep the candidate widths and sizes aligned with `HomeHero.jsx` when the layout changes. A future strict Content Security Policy must authorise the inline script for the preload to run.

React.lazy moves the Impact page into a separate chunk. The first Impact visit requires another request and the combined JavaScript size increases slightly. Suspense wraps the routes so the layout's focus effect runs with the destination heading available on direct fragment loads. Verify with a cold visit to `/impact/#womens-stories`.

### D15 · Identify the source of each location

The PDF gives a total of 18 employment cities without naming them. The approved interim map shows the places it does name, grouped by stories and GIZ research. Numbers link approximate positions to readable city names, with links to the source sections. A local SVG avoids a map service and limits the precision to city level. The source data still needs confirmation for an employment map. Home and Impact share three project records to keep their names, dates and links consistent.

### D16 · Keep published artwork in its original groups

Use the published sheets intact for private review. The original labels avoid implying a government endorsement or guessing which funding or knowledge organisations belong in a different group. The public presence map opens on demand with a text list. Keeping it separate preserves the meaning of the employment statistic and story locations.

### D17 · Shared footer

The footer gives visitors contact details and onward links after the closing calls to action. Both routes share the published address, email and social destinations from the [Even Cargo homepage](https://evencargo.in/). Text labels keep the destinations explicit without an icon dependency. YouTube opens the supplied film. The return link focuses the header for keyboard users.

### D18 · Interactive location map

Native buttons overlay the local outline. One selected city drives the pin, city selector and live description. Only explicit activation changes the selection. Overlapping detail panels reserve space for the longest text at each viewport width. The city selector offers larger targets and text alternatives to map positions. Story names come from the existing roster. Pins point directly to approximate locations. Cuttack and Bhubaneswar sit half a button width to opposite sides to keep their touch targets separate.

### D19 · Story source boundary

The brief supplies eleven names and cities, but not the original portraits, narratives or quotations. An invented profile would misrepresent a real woman. The roster therefore reveals a short source note for each name and leaves the individual profiles unpublished until the coffee-table book material is provided.

### D20 · Warm editorial direction

The previous navy and blue section blocks dominated the documentary photographs and made the impact page read like a template. Warm ivory, stone, muted sage and charcoal now form a shared foundation across both routes. Even Cargo's orange and blue remain accents for actions and figures. Large photographs, typographic scale, thin rules and purposeful whitespace carry the visual hierarchy. The journey uses a connected timeline, while campaign reach is explicitly labelled separately from placements. This keeps the figures legible without adding decorative cards or runtime dependencies.

### D21 · Use Tailwind for structural layout

Tailwind 4 was installed but only a few utilities appeared in the components. The hero and the main two-column compositions now declare their responsive grids, alignment and gaps in JSX. The shared metric list also uses utilities. Tailwind's theme aliases point to the existing editorial color tokens, while the remaining CSS handles distinctive typography, map geometry and component details. This makes the responsive structure visible where each section is rendered and reduces duplicate layout CSS without changing the design.

### D22 · Recompose the Impact narrative

The earlier Impact route followed the right content order but read as separate sections with similar treatments. A rider team photograph now anchors the opening, followed by a compact reading guide and a report-style evidence sequence. The three Beyond Income measures share one list and the same type treatment. The six PDF employment steps are grouped into mobilisation, capability building and employment, with their original wording and order intact. A single Impact stylesheet defines the page rhythm and responsive layouts. The contextual map remains clearly distinct from the 18-city employment total because the PDF does not supply the full city roster. The women's list remains an accessible source index until the original book materials are available. This avoids attributing invented stories to real people.

### D23 · Story viewer preview

The user requested a popup with a dummy image and Previous/Next navigation for the eleven women. A native modal dialog provides focus management, Escape closing and keyboard operation without another dependency. Each roster button opens the selected woman; the controls move through the supplied order and stop at the ends. A local SVG explicitly says that the portrait is pending. The viewer shows only the verified name and city, with a clear note that her narrative and quotation await the original coffee-table book. This makes the interaction reviewable without fabricating personal details.

### D24 · Use editorial references as design principles

The user supplied annual-report, documentary and social-impact website screenshots. Their useful common patterns are a clear reading path, documentary photography, strong typographic contrast and indexes that help readers move through long narratives. The Impact opening now uses a numbered section index, while the women's roster reads as a single editorial index with visible sequence numbers. A restrained serif distinguishes the story heading and modal name from the site's sans-serif data typography. These changes use Even Cargo's own copy, colors and assets, without reproducing reference layouts or visual assets.

### D25 · Give the employment journey one alignment system

At intermediate desktop widths, the previous layout squeezed the three phases into a narrow right column beside an oversized heading and photograph. The heading and image now share the opening row, and the three phases run across the full width below them. Each phase uses the same label and step columns, with the six PDF steps unchanged. On mobile, the same elements follow in reading order. This makes the process legible without adding decorative cards or new assets.

### D26 · Give the women's index the full section width

The story heading previously occupied a mostly empty left column while all eleven names were compressed into the right. The heading and source note now share the opening row; the index runs below across the full width. Two readable columns fit on desktop, while mobile keeps one column and the same source order. All names still open the existing modal viewer.
