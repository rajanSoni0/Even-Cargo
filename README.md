# Even Cargo redesign

An internship assignment preview of Even Cargo’s Homepage and Our Impact page. The two routes cover all 18 sections of the supplied assignment, with explicit notices where source assets or city-level data are still pending.

## Local development

Use Node.js 22.18+ on the Node 22 LTS line or Node 24 LTS with npm. From the project root on Windows:

```powershell
npm.cmd ci --include=dev
npm.cmd run dev
npm.cmd run lint
npm.cmd run build
```

Open the URL printed by Vite. `/` loads the Homepage and `/impact` loads Our Impact. `npm.cmd run preview` serves the production build locally. Cloudflare Pages serves the `main` deployment; the current `design/editorial-direction` branch has not been merged into `main`. The build command is `npm run build` and the output directory is `dist`.

## How it is organised

| Path | Responsibility |
| --- | --- |
| `src/main.jsx` and `src/App.jsx` | Start React and define both React Router routes as children of the same layout. |
| `src/components/layout/` | Shared header, footer and navigation. `RootLayout` updates titles, manages route focus and scrolls to the requested heading for fragment links, including `/#what-we-do` from Impact. |
| `src/components/ui/` | Shared CTA styles, section introductions, semantic metric lists and closing sections. |
| `src/features/` and `src/content/` | Route-specific editorial layouts and static modules for the copy, metric labels, dates, rosters and link destinations. Campaign bars use CSS and the four supplied reach figures. |
| `src/styles/` | Tailwind 4 via `@tailwindcss/vite`, theme aliases for editorial colors, shared type tokens, detailed component styles, focus states and reduced-motion-aware CTA transitions. Responsive grids and spacing for the main sections use Tailwind utilities in JSX. |
| `src/assets/` and `public/` | Local documentary photos, cropped brand pin, DM Sans font and favicon. Source credits are below. |

## Preview assets and destinations

| Local asset | Source and treatment |
| --- | --- |
| Homepage scooter photograph, 800px and 1,440px WebP | Two resized versions of the same photograph from the live site, cropped by CSS for the hero frame. [Even Cargo original photograph](https://evencargo.in/static/media/IMG_1300.e43572429811fb52e15f.JPG) |
| Homepage decade section, delivery team WebP | A format conversion of the published 640 × 331 team photograph. [Even Cargo delivery team](https://evencargo.in/static/media/delivery-team.e20f68cca89de51fb8f2.jpg) |
| Impact mobility section, scooter group WebP | A format conversion of the published 700 × 413 group photograph. It illustrates mobility without identifying anyone in the story roster. [Even Cargo scooter group](https://evencargo.in/static/media/vision.a3ed109ace136bb8a5cc.png) |
| Header and footer pin | Cropped the pin from the existing header PNG and paired it with a live-text name. [Even Cargo original logo](https://evencargo.in/static/media/even-cargo-logo.c9ecb4a2e0830bea9a45.png) |
| Favicon | The published Even Cargo favicon. [Even Cargo favicon](https://evencargo.in/favicon.png) |
| DM Sans | Self-hosted Latin variable font for weights 400–700. Copyright and SIL Open Font License terms are included at the end of this README. [Google Fonts CSS](https://fonts.googleapis.com/css2?family=DM+Sans:wght@400..700&display=swap) |

Confirm image and mark reuse permissions, subject clearance and the official master mark before public deployment. The preview retains the verified total of 18 cities and maps the seven story cities and two research locations separately from the employment measure. It lists the supplied story names and cities while awaiting original portraits, narratives and quotations. The partnership section shows the published logo groups separately from the three requested categories. Confirm classifications and reuse before release.

**Explore Our Work** goes to `/#what-we-do`. **Partner With Us** opens an email draft to Even Cargo’s previously published `contact@evencargo.in`, with `Partnership enquiry` as the subject. **Get In Touch** opens a general draft to the same address. The previously published contact form returned HTTP 404 during verification. Confirm the preferred intake and mailbox before release. [Previous contact page](https://evencargo.in/contact)

## Complete preview verification

- ESLint and the Vite production build pass. The app uses the existing frontend dependencies.
- Chrome checks covered both routes from 320px through 1,920px, including 200% text at 390px, keyboard links and focus, reduced motion, active navigation, direct routes and fragments, and browser Back. The source dependencies are listed below.

## Interview walkthrough

**One-minute introduction:** “I built a responsive two-page Even Cargo site with React, Vite, React Router and Tailwind CSS. The homepage explains the mission; the Impact page turns verified figures and the employment process into an editorial narrative. I kept employed, placed and reached in their own contexts. The map and story viewer support keyboard use. Where the assignment lacked city-level data or original stories, I labelled the gap rather than inventing content.”

**Five-minute demo:** Start at `/` and show the hero, impact strip and three workstreams. Open `/impact` and explain the four headline figures. Select a contextual map city and clarify that the PDF does not name all 18 employment cities. Follow the six employment steps through Mobilise, Build capability and Employment. Compare the four Mahila Rozgar Maah editions, then open a woman's story preview, use Next and Previous, and close it with Escape. End at phone width to show the reading order and visible navigation.

**Code to explain:** `src/main.jsx` starts React, `src/App.jsx` declares the routes, `src/components/layout/RootLayout.jsx` handles the shared shell and fragment focus, `src/content/` holds assignment copy and figures, and `src/features/` holds the two page layouts. `src/features/impact/LocationMap.jsx` uses one selected city for pins and the accessible text selector. `src/features/impact/ImpactStories.jsx` uses a native dialog and returns focus to the name that opened it. Tailwind provides responsive layout utilities; CSS variables and feature styles provide the editorial treatments.

**Definitions to keep straight:** The homepage says **10,000+ women employed**. The Impact page says **10,821 women placed** in last-mile logistics and supply chain roles. Mahila Rozgar Maah Edition 4 says **10,000 women reached through mobilisation**. These are different source measures; do not add or equate them. The PDF supplies the **18-city** employment total without the complete city list. It supplies eleven women’s names and cities without their original portraits, narratives or quotes. The map therefore distinguishes published presence, story and research locations, and the story viewer uses a labelled placeholder portrait. Partner classification, asset reuse rights and final CTA destinations also need confirmation before broader publication.

**Before the interview:** Stop a running Vite server with Ctrl+C before reinstalling packages on Windows. Check out `design/editorial-direction`, run `npm.cmd ci --include=dev`, `npm.cmd run lint`, `npm.cmd run build`, then `npm.cmd run dev`. Confirm both routes and the popup on localhost. The public Pages URL serves `main` until this branch is merged and deployed.

## Cloudflare Pages handoff

When updating the existing Pages deployment, use the repository root, Node 24, build command `npm run build` and output directory `dist`. Keep the default Pages single-page application fallback by leaving out a top-level `404.html`. After publishing the review branch, reload `/impact/` and `/#what-we-do` directly and verify the rendered content and focus. Local Vite preview only verifies the local build.

### Places and projects

The map uses the [MapSVG India outline](https://mapsvg.com/maps/india) from [@svg-maps/india 2.0.0](https://www.npmjs.com/package/@svg-maps/india/v/2.0.0), recoloured with interactive pins at approximate positions and a city selector. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Verify the outline and employment data with Even Cargo before release. The assignment supplies the city names in Impact sections 8 and 9. Shared project data in `src/content/projects.js` links the homepage to the corresponding research descriptions.

### Official site artwork for private review

The [published homepage](https://evencargo.in/) supplies four unchanged PNGs with fourteen marks. See [Business](https://evencargo.in/static/media/business.e0e5cc144dc8ba2707af.png), [Funding](https://evencargo.in/static/media/funding.b23a33af4ae0575abcf8.png), [Knowledge](https://evencargo.in/static/media/knowledge.963a6a8451273ebcc4e8.png) and [Resource](https://evencargo.in/static/media/resoure.816255d4f48045df5435.png). The [presence map](https://evencargo.in/static/media/map.f96d341ff6cebd56493f.png) names ten cities. Expand the presence summary under the Impact figures to read the full transcription. The separate story and research map uses the assignment as its source. Public availability does not establish reuse permission.

The homepage decade section links to the [supplied YouTube video](https://www.youtube.com/watch?v=8uCqWU-ZTyU). Its ID matches the player on Even Cargo’s homepage. The link loads no third-party player on page load. No profiles or statistics were inferred from the video.

The shared footer includes quick links, the organisation’s published address and email, social links and a keyboard-accessible return to the header. Contact and social data live in `src/content/site.js`.

On Our Impact, click, tap or activate a city with Enter or Space to keep it selected. The seven story cities and two GIZ study locations are separate from the 18 employment cities, whose full list awaits confirmation.

The Impact route uses a photo-led editorial opening, consistent report-style figures and a three-phase visual journey built from the PDF's six employment steps. The campaign chart labels mobilisation reach independently of confirmed placements. The 18-city total remains visible, while the contextual map labels only locations whose source is known. Each woman's name opens a modal story preview with a labelled placeholder portrait and Previous/Next controls. Authentic individual profiles require the original book portraits, narratives and quotations.

The private preview lists the eleven names and cities supplied by the brief. Original portraits, narratives and quotations remain unavailable.

## DM Sans font license

```text
Copyright 2014 The DM Sans Project Authors (https://github.com/googlefonts/dm-fonts)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```
