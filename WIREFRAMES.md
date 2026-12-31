# Even Cargo wireframes

**Approved design baseline.** These annotated, low-fidelity wireframes cover the **8 Homepage sections** and **10 Our Impact sections** in assignment order. The bracketed regions show layout and reading sequence. Milestone 1 refines the shared header, implements H1 and uses the I1 copy for the Impact shell. Use the [requirements register](./REQUIREMENTS.md) and [assignment PDF](./Software%20Developer%20Assignment.pdf) for wording and figures, and the [design system](./DESIGN_SYSTEM.md) for type, color, spacing and responsive rules.

## Shared page frame

| Area | Desktop | Mobile and tablet | Interaction and accessibility |
| --- | --- | --- | --- |
| Header | Warm Paper in normal page flow. Even Cargo mark on the left, **Home** and **Our Impact** directly visible on the right. | Start with the mark, name and two links on one compact row. Allow content to wrap at narrow widths and larger text sizes. | Logo links to Home. The preview pairs a crop of Even Cargo’s pin with the name in text. Label the nav, expose the active page with `aria-current="page"` and a visible underline, and put the skip link first in tab order. |
| Main | Full-width bands alternate with Standard and Wide containers. Use one page title and a distinct heading for each required section. | Follow the same source order, with breathing room between sections and reading-width text where appropriate. | Route and anchor navigation should leave focus at a meaningful destination. Verify both keyboard traversal and browser Back behavior during implementation. |
| Footer | Ink background with orange headings. Brand, quick links, social links and contact details above the copyright row. | Stack the brand and address around two columns of links. | Use a labelled footer nav. Include only confirmed destinations. The closing CTA bands carry the assignment's partnership and inquiry actions. |

**Layout notation.** A desktop split starts at **1,024px**. Below it, use the four- or eight-column grid to stack major text and media regions. Where noted, compact items can sit side by side at intermediate widths. Reading order flows across each desktop row and down the page. Keep the same logical order in keyboard and screen-reader navigation.

## Homepage `/`

```text
Desktop                                      Narrow screens (top to bottom)
[ Logo                         Home  Impact ] [ Logo           Home Impact ]
[ H1 Mission and CTAs | Documentary photo   ] [ H1 Mission and CTAs        ]
                                              [ Documentary photo          ]
[ H2 Decade statement                       ] [ H2 Decade statement        ]
[    3 lead metrics   | Archive/work photo  ] [ 3 metrics → archive photo  ]
[ H3 Dates            | Two eras             ] [ H3 Two eras in date order  ]
[ H4 Mobility + Skills = Dignified Livelihoods] [ H4 Equation → definitions   ]
[ H5 Workstream name  | Description (3 rows) ] [ H5 Name → description × 3   ]
[ H6 Next chapter    | Copy → Explore link  ] [ H6 Heading → copy → link    ]
[ H7 Group headings  | Approved logos       ] [ H7 Heading → logos by group ]
[ H8 Closing copy    | Partner → Contact    ] [ H8 Closing → CTA pair       ]
[ Footer links                              ] [ Footer links                ]
```

### H1 · Hero

- **Put the mission first.** Use **Empowering Women. Delivering Change.** as the page title. Follow with **Making the Gig Economy Work for Women.**, both supplied statements covering work since 2016 and the opportunity for an independent future, then **Explore Our Work** and **Partner With Us** in that order.
- **Desktop.** Use a Wide-container 5/7 editorial split. Set the text on Warm Paper at left and put an approved `4:3` documentary image at right. Keep the full text in normal flow so the image aligns with the text block without setting a fixed hero height.
- **Mobile and tablet.** Place the title, copy and actions above a `3:2` crop. Stack actions on narrow phones and allow them to wrap into a row where both labels fit. Keep faces, scooters and the working context in the crop where the source permits it.
- **Assets and behavior.** Source an approved still of real Even Cargo delivery associates at work and include scooters or equipment where present in the source. Use a visible photo placeholder until it is cleared. Explore is the primary button-style link and Partner is secondary, subject to the destination review below. Keep text and controls out of the photograph. An editorial split gives the image room to tell part of the story and keeps the opening proposition readable across crops.

### H2 · Ten Years. Countless Journeys.

- **Turn the opening story into evidence.** Follow the section title with the decade framing, the 2016 founding context and the work on mobility, skills and employment. Put **10,000+** women employed, **18** cities across India and **10 Years** of creating opportunities for women immediately after that copy.
- **Desktop.** Use a White reading block for the text, followed by a full-width Ink band with a Wide-container 7/5 split. Set the three Orange values in a single stat rail with White labels, paired at right with a `3:2` photograph. The data has room to dominate without requiring another hero.
- **Mobile and tablet.** Keep the three metrics in source order. Use single stacked label/value groups at narrow widths, allow a three-item rail on the eight-column grid when labels fit, then place the photo below. Let **10 Years** wrap between the figure and unit if space is constrained.
- **Assets and behavior.** Use an approved Even Cargo photograph of women or an archive group photo from the journey. The stats and photo are static. Expose each value and complete label as a semantic pair, without animation or color-only distinctions. This is the homepage's short introduction to scale. The precise placement count belongs in I2.

### H3 · Our Journey

- **Make the change in scope clear.** Use the supplied line about a bold idea and a bigger ambition as the deck, followed by **2016–2025** and the logistics story, then **2026 onwards** and the wider gig-economy ambition.
- **Desktop.** Use a Standard-container vertical timeline with the date in the first three columns and an era heading and copy in the next eight. Connect the two entries using a thin Blue rule. Use the timeline to show sequence, with consistent spacing between rows.
- **Mobile and tablet.** Align both entries to a short vertical rule. Put each date directly above its era title and description, keeping their order from top to bottom.
- **Assets and behavior.** Use an ordered list and static CSS marks. The two visible dates supply the time information without relying on the rule or implied distances. This format makes the transition legible with the two dates the PDF provides.

### H4 · Our Philosophy

- **Show what must come together for employment.** Feature **Mobility + Skills = Dignified Livelihoods** as the central statement. Follow with the supplied explanation about access, relevant capabilities and actual employment, then define Mobility, Skills and Dignified Livelihoods.
- **Desktop.** On White, use one wide equation line followed by an aligned definition group with three terms across the Standard container. Keep the operators in the shared statement and use simple divider rules to bind the definitions as one unit.
- **Mobile and tablet.** Allow the statement to wrap naturally. Stack the definitions as term then description beneath the supporting paragraph. Keep the relation readable in text when the terms wrap.
- **Assets and behavior.** Use text, whitespace and optional CSS rules. Pair each definition with its term semantically. Keep the explanatory sentence visible to express the relationship in words. A single equation is appropriate for a model made of linked inputs and an outcome.

### H5 · What We Do

- **Make the workstreams straightforward to scan.** Under **Creating pathways from skills to employment.**, give **Employment & Platform Economy**, **Mobility & Skills**, and **Advisory & Ecosystem Development** equal heading rank and their complete supplied descriptions.
- **Desktop.** Use three full-width editorial rows with workstream titles in the first four columns, descriptions across the next seven and fine rules between rows. Keep a left alignment shared with the section heading.
- **Mobile and tablet.** Stack each name and description within its own row. Leave the descriptions visible as the titles wrap.
- **Assets and behavior.** The sections use static text and CSS dividers. This is the candidate `#what-we-do` destination for **Explore Our Work**. If approved, ensure the anchor reaches the heading and the reading position is evident to keyboard users. Aligned rows support comparison across three related descriptions without surrounding each one with a card.

### H6 · Our Next Chapter

- **State the forward direction.** Keep the section title and **Making the Gig Economy Work for Women.**, followed by both supplied statements about the changing world of work and expanding lessons from logistics. End with **Explore Our Work**.
- **Desktop.** Use a Warm Paper Standard-container split after a quiet divider. Span five columns for the heading and six for the prose and link. The right block has a reading-width cap.
- **Mobile and tablet.** Stack the heading, prose and text link at a common left edge. Give the standalone link the same practical target sizing as other actions.
- **Assets and behavior.** Use supplied copy and an underlined Explore link once its destination is confirmed. The shorter, text-led passage is a transition from the current work to the wider purpose. Keep the headline separate from the link's accessible name.

### H7 · Our Partners

- **Identify the organisations behind the work.** Keep **Building change through partnerships.** Group approved partner names and marks under corporate, government and development.
- **Desktop.** Use a White Standard container. Keep the group label in the first three columns and let approved marks with visible names wrap in the remaining columns. Let longer names and marks take the width they need. Leave enough negative space for legibility.
- **Mobile and tablet.** Put each group heading above its wrapping mark-and-name list. Keep artwork at its intrinsic aspect ratio and stack the names where the width is tight.
- **Assets and behavior.** Use the approved roster, category assignments and individual logos. Keep the group labels and a single visible pending notice in a preview without an approved roster. Marks are static by default. Use visible names and empty alt text on a redundant logo image. The grouped roster communicates the kinds of relationships without using logos as decoration.

### H8 · Closing

- **Make the invitation concrete.** Use **The future of work must work for women.** and the supplied invitation to create a more inclusive and accessible employment ecosystem. Place **Partner With Us** first and **Get In Touch** second.
- **Desktop.** Use a full-width Ink band with a Wide-container 7/5 split, White text, a primary Orange action and a secondary White outline. Allow the pair to wrap within the action region.
- **Mobile and tablet.** Let the headline and invitation lead. Place the two actions below in PDF order, stacking where needed.
- **Assets and behavior.** Both links need confirmed destinations. Keep preview labels visible as text while targets are pending. Use one section heading, distinct link names and a White focus ring on Ink. The closing band gives partnership a clear, final opportunity after the reader sees the organisation's work and partners.

## Our Impact `/impact`

```text
Desktop                                      Narrow screens (top to bottom)
[ Shared header                             ] [ Shared header               ]
[ I1 Impact title → lead → narrative        ] [ I1 Title → lead → narrative ]
[ I2 Placement + 3 measures | Map and cities] [ I2 4 measures → map → cities]
[ I3 Mobility context       | 4 evidence rows] [ I3 Context → 4 evidence rows]
[ I4 Workplace context → 3 values in a rail ] [ I4 Context → 3 metric rows  ]
[ I5 Lead income result     | 2 agency facts ] [ I5 Income → 2 agency facts  ]
[ I6 Process steps 1–3, then steps 4–6       ] [ I6 Steps 1–6 vertically      ]
[ I7 Mobilise → Train → Place                ] [ I7 Three stages             ]
[    Four aligned edition bars + state counts] [    Edition labels + bars × 4]
[ I8 Year                  | 3 project briefs] [ I8 Year → brief × 3          ]
[ I9 Featured portrait     | Story and quote ] [ I9 Portrait → story → quote ]
[    Named story disclosures                  ] [    Named story disclosures  ]
[ I10 Closing copy         | Partner → Explore] [ I10 Closing → CTA pair      ]
[ Footer links                              ] [ Footer links                ]
```

### I1 · Hero

- **Set the meaning of impact.** Use **10 Years. Countless Journeys.** as the page title, followed by the decade framing and the supplied paragraph on mobility, gains in family income, inclusive workplaces and opportunities.
- **Desktop.** Use a text-led opening on Warm Paper. Align the headline within up to eight Standard-container columns, then hold the lead and body to a Reading container below. A compact opening keeps the first evidence section near the top of the scroll.
- **Mobile and tablet.** Keep one left-aligned text column, fluid sizes and natural wrapping. Use whitespace between the lead and narrative so the section remains easy to scan.
- **Assets and behavior.** The hero uses the supplied text, with one page title and copy in real text. Its reading-only layout creates a different opening rhythm from the photographic homepage and leads directly into the evidence.

### I2 · Our Impact by the Numbers

- **Show scale, outcomes and geography together.** Lead with **10,821** women placed in last-mile logistics and supply chain roles across India. Follow with **89%** average family income growth among deployed women, **85%** retention rate and **18 Cities** in the employment footprint.
- **Desktop.** Use a White Standard-container 7/5 split. Place the lead value above smaller metric pairs and the **18 Cities** label in the left block. Put a static India map with labelled or keyed locations and a visible city list in the right block.
- **Mobile and tablet.** Show all four metric pairs before the map. Let **89%** and **85%** sit side by side where the complete labels fit. Keep the map at its intrinsic proportions and wrap the text list below it so readers can use it without pan or zoom.
- **Assets and behavior.** Use an approved India map source and the verified 18 employment-footprint cities with locations. Before data approval, keep the aggregate and use a text-labelled map placeholder. Keep the completed map a named figure with an adjacent city list and use labels or a key in addition to marker color. The split lets readers understand the scale immediately and then see where the work took place.

### I3 · Mobility: The First Step Towards Employment

- **Connect barriers to the programme design.** Start with **Before women can earn, they must be able to move.** Show **88%** without a vehicle before joining, **93%** with driving licences facilitated by Even Cargo, **90%** without formal digital literacy training and **72%** with an Android smartphone and no active internet/data plan before employment. Keep the explanatory conclusion about barriers beyond conventional skilling after the findings.
- **Desktop.** Put the heading, lead and opening context across four columns on Warm Paper. Use the next seven for four ruled evidence rows, each with a value, full label and the conclusion below the group.
- **Mobile and tablet.** Stack the context, the four rows in source order and the conclusion. At tight widths, let the full label move below its value.
- **Assets and behavior.** Use static numeric and explanatory text. Render each number and its meaning as a pair. The rows make the prerequisites easy to scan while retaining the distinct conditions and time frames described in each label.

### I4 · When Women Enter the Workforce, Workplaces Change

- **Show workplace outcomes.** Keep **We gathered the data. The data made the case.** and the delivery-operations context. Present **18%** reduction in losses at stations where women entered the workforce, **95%+** delivery success rate among women delivery executives and **9 in 10** customers preferring the experience when a woman delivered to their door. Keep the supplied performance and workplace-culture conclusion after the numbers.
- **Desktop.** Use a White Standard container with a reading-width intro, then a horizontal rail of three different measures aligned to a shared baseline. Keep full labels below each number and close with the concluding copy below the rail.
- **Mobile and tablet.** Use three stacked metric-and-label rows on narrow screens. Show side-by-side values only where each distinction remains readable.
- **Assets and behavior.** The rail uses visible text and subtle dividers. Keep **9 in 10** in its supplied form. A rail lets readers compare the types of evidence at a glance while the labels preserve their different meanings and denominators.

### I5 · Beyond Income: Greater Agency and Independence

- **Give agency its own space.** Use **Employment changes more than a woman's income. It changes her choices.** Keep the ten-year learning context. Present **89%** average family earnings growth among deployed women, **78%** reporting greater influence in household decision-making and **91%** initially believing logistics was a man's job. End with the supplied conclusion about confidence, agency and decision-making.
- **Desktop.** Use a Standard-container Warm Paper layout with the framing above. Set the **89%** outcome to the left as the familiar entry point and place the two agency and perception figures in a compact stack on the right. Set the conclusion below both groups.
- **Mobile and tablet.** Place the framing first, then the income figure and the two agency/perception facts in sequence. Maintain the qualifier **initially** where it can be scanned with **91%**.
- **Assets and behavior.** Use static text and value/label pairs. Keep the opening statement styled as editorial copy. The asymmetry gives the income outcome prominence and the adjacent measures explain the section's broader point.

### I6 · Our Employment Model

- **Explain the complete sequence.** Place the supplied confidence-to-employment framing above the six steps, ordered as in the PDF.
  1. Identification and mobilisation of women from resource-poor communities.
  2. Needs assessment and skill mapping.
  3. Mobility and driving training.
  4. Logistics and industry-specific training.
  5. Soft skills and self-defence training.
  6. Employer matching, onboarding and post-placement support.
- **Desktop.** On White, use a Standard-container process diagram with stages 1–3 across the first row and 4–6 across the second. Use legible sequence markers and simple Blue rules within each row. Give each step enough space for its full description.
- **Mobile and tablet.** Use one vertical sequence on phones and two steps per row on the eight-column grid where useful. Continue the same order across rows and down the page.
- **Assets and behavior.** The visual uses list semantics, visible stage numbers and CSS lines. Readable text and numbers establish the order. The list exposes every stage without requiring an interaction and fits the brief's visual-process instruction.

### I7 · Mahila Rozgar Maah

- **Explain how the campaign works, then how reach changed.** Display **Taking employment opportunities to women across India.** and the introduction to the annual pan-India mobilisation campaign launched in **2023**. Present **Mobilise** (community outreach and identification), **Train** (mobility and logistics training supported by financial and digital literacy), and **Place** (employer matching, documentation, onboarding and post-placement support). Follow with a clearly labelled **Women reached through mobilisation** display.
- **Desktop.** Use a Warm Paper Standard container with the three connected stages in a simple horizontal sequence above four aligned bar rows. Each row includes the edition label, a visible reach value and its state count. Use a common zero baseline and a 10,000-women reference length.
- **Mobile and tablet.** Stack the stages on phones. Keep each edition, reach label and state count together above its bar. Use a shared bar width across all editions within the section so the lower-bound lengths remain visually comparable.
- **Assets and behavior.** The PDF supplies the figures. Use CSS widths of **8%**, **21%**, **44%** and **100%** of the stated reference length. These encode the printed lower bounds for the first three editions and the printed value for Edition 4. Show a visible note to that effect and preserve the plus signs in the labels. Use visual bars as a supporting layer over a readable list or table of the same records. All values are available without hover, interaction or motion. This comparison works with CSS because it has four values with one unit and no interactive exploration requirement.

| Edition | Women reached through mobilisation | States |
| --- | ---: | ---: |
| 1 | 800+ | 2 |
| 2 | 2,100+ | 3 |
| 3 | 4,400+ | 5 |
| 4 | 10,000 | 10 |

### I8 · Institutionalising Inclusion

- **Show what each engagement contributed.** Use **Equipping organisations to absorb more women into the workforce.** and the paragraph about helping organisations build inclusive workplaces. Follow with the three project briefs in published order.
- **Desktop.** Use a White Standard-container editorial index with a year in the first two columns and the organisation, project focus and scope in the next eight. Separate the three entries with quiet rules. Keep year, project and description together visually and semantically.
- **Mobile and tablet.** Show each year above the corresponding organisation and project description. Let the organisation name wrap and use vertical spacing to separate entries.
- **Assets and behavior.** The required content is static. Use the supplied partner/project names and text, with no dependence on visual marks. Each project has a heading, year and distinct research scope. The index emphasizes the growing institutional remit without suggesting these engagements are milestones in the employment totals.

| Year | Organisation | Brief to retain |
| --- | --- | --- |
| 2024 | Don Bosco Mondo | Gender inclusion in EV skills training, with research on barriers across four vocational centres. |
| 2025 | Lodha Industrial & Logistics Park | Needs assessment for women's workforce participation to inform policies, infrastructure, recruitment and workplace practices. |
| 2026 | GIZ India | Research on barriers for women and transgender persons in transport and logistics in Surat and Bhubaneswar, informing discussions and recommendations. |

### I9 · Women's Stories

- **Give each woman space to speak.** Use **Every number has a story.** Preserve each supplied name and city in source order. Each complete story includes its own approved portrait, short personal narrative and direct quotation.
- **Desktop.** Feature the first complete, approved story in source order in a `4:5` portrait and text split. Arrange the remaining stories in a list of named disclosures, with each heading showing the woman's name and supplied city. Inside a disclosure, use a portrait and a reading-width narrative with a visibly set quotation.
- **Mobile and tablet.** Stack featured portrait, name, narrative and quote in a single column. Use the same content order inside each disclosure below. Give the disclosure summary a generous tap target and keep the following story discoverable while a disclosure is open.
- **Assets and behavior.** Request the original coffee-table book excerpts, portraits, consent and approved attribution. While materials are pending, show a single labelled story-section placeholder in the preview. Open disclosures with keyboard or touch, keep focus visible on the summary, and make the open state perceivable without color. Use a real quotation only with approved source material, and use contextual portrait alt text. The featured story and browseable list put individual voices ahead of card previews or carousel controls.

| Review order | Story |
| ---: | --- |
| 1 | Sarita · Nagpur |
| 2 | Alina · Nagpur |
| 3 | Manpreet Kaur · Ludhiana |
| 4 | Sita · Delhi |
| 5 | Hemlata · Udaipur |
| 6 | Shakuntala · Delhi |
| 7 | Maya · Delhi |
| 8 | Sweety · Beed |
| 9 | Samreen · Cuttack |
| 10 | Kiran · Indore |
| 11 | Sunita · Delhi |

### I10 · Closing

- **Invite action after the evidence.** Keep the full supplied headline about ten years of learning, building and opening doors. Include **Our journey continues.** and the ambition to apply that learning to the wider gig economy. Put **Partner With Us** first and **Explore Our Work** second.
- **Desktop.** Use an Ink closing band with a Wide-container 7/5 split and White copy. Use the Orange primary action for Partner and a reversed outline for Explore. Let actions wrap within their column.
- **Mobile and tablet.** Place the actions after the full invitation and keep their source order. Stack on small screens and use the dark-surface focus treatment.
- **Assets and behavior.** Use the approved target for Partner and the approved internal location for Explore. Pending actions are visibly annotated in previews. The closing layout repeats the homepage's action pattern for consistency, with copy and links appropriate to the Impact reader's next step.

## CTA and dependency review

| Label | Required placements | Proposed destination or content action |
| --- | --- | --- |
| Explore Our Work | H1 first, H6 only, I10 second | `/#what-we-do` on the Homepage, with an explicit route back from Impact. |
| Partner With Us | H1 second, H8 first, I10 first | Confirm the approved partnership endpoint. The existing contact page includes a **Become our partner** option. [Current contact page](https://evencargo.in/contact) |
| Get In Touch | H8 second | Confirm the public contact destination. [Current contact page](https://evencargo.in/contact) |

The review wireframes can use labelled slots while we wait for cleared hero and impact-strip photography, the official logo, partner marks, map data and story materials. All seven CTA placements are specified. Approve the destination mapping separately from the layout if the partnership and contact endpoints are still pending. The [requirements register](./REQUIREMENTS.md) tracks each dependency.

### Private review update for H7 and I2

H7 pairs project links under Our work with the partner categories. I2 keeps employment figures together above a separate map of story and research locations. The interactive city selector sits alongside the map on wider screens and follows it on mobile. Both groups link to their source sections.

### Published artwork in private review

H7 has a full-width responsive row of four published partner groups below the project and category columns. I2 places the expandable official presence graphic and city list between the metrics and contextual map.
