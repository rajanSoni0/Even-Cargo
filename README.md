# Even Cargo redesign

An internship assignment preview of Even Cargo’s Homepage and Our Impact page. The two routes cover all 18 assignment sections, with explicit notices where the source assets or city-level data are still pending. [Requirements and release dependencies](./REQUIREMENTS.md)

## Local development

Use Node.js 22.18+ on the Node 22 LTS line or Node 24 LTS with npm. From the project root on Windows:

```powershell
npm.cmd ci
npm.cmd run dev
npm.cmd run lint
npm.cmd run build
```

Open the URL printed by Vite. `/` loads the Homepage and `/impact` loads Our Impact. `npm.cmd run preview` serves the production build locally. Cloudflare Pages remains the proposed host, with `npm run build` as the build command and `dist` as the output directory. The site is ready for private review before any public deployment.

## How it is organised

| Path | Responsibility |
| --- | --- |
| `src/main.jsx` and `src/App.jsx` | Start React and define both React Router routes as children of the same layout. |
| `src/components/layout/` | Shared header, footer and navigation. `RootLayout` updates titles, manages route focus and scrolls to the requested heading for fragment links, including `/#what-we-do` from Impact. |
| `src/components/ui/` | Shared CTA styles, section introductions, semantic metric lists and closing sections. |
| `src/features/` and `src/content/` | Route-specific editorial layouts and static modules for the copy, metric labels, dates, rosters and link destinations. Campaign bars use CSS and the four supplied reach figures. |
| `src/styles/` | Tailwind 4 via `@tailwindcss/vite`, theme aliases for editorial colors, shared type tokens, detailed component styles, focus states and reduced-motion-aware CTA transitions. Responsive grids and spacing for the main sections use Tailwind utilities in JSX. |
| `src/assets/` and `public/` | Local documentary photos, cropped brand pin, DM Sans font, favicon and license notice. |

## Preview assets and destinations

| Local asset | Source and treatment |
| --- | --- |
| Homepage scooter photograph, 800px and 1,440px WebP | Two resized versions of the same photograph from the live site, cropped by CSS for the hero frame. [Even Cargo original photograph](https://evencargo.in/static/media/IMG_1300.e43572429811fb52e15f.JPG) |
| Homepage decade section, delivery team WebP | A format conversion of the published 640 × 331 team photograph. [Even Cargo delivery team](https://evencargo.in/static/media/delivery-team.e20f68cca89de51fb8f2.jpg) |
| Impact mobility section, scooter group WebP | A format conversion of the published 700 × 413 group photograph. It illustrates mobility without identifying anyone in the story roster. [Even Cargo scooter group](https://evencargo.in/static/media/vision.a3ed109ace136bb8a5cc.png) |
| Header and footer pin | Cropped the pin from the existing header PNG and paired it with a live-text name. [Even Cargo original logo](https://evencargo.in/static/media/even-cargo-logo.c9ecb4a2e0830bea9a45.png) |
| Favicon | The published Even Cargo favicon. [Even Cargo favicon](https://evencargo.in/favicon.png) |
| DM Sans | Self-hosted Latin variable font for weights 400–700. The SIL Open Font License is included in `public/licenses/DM-Sans-OFL.txt`. [Google Fonts CSS](https://fonts.googleapis.com/css2?family=DM+Sans:wght@400..700&display=swap) |

Confirm image and mark reuse permissions, subject clearance and the official master mark before public deployment. The preview retains the verified total of 18 cities and maps the seven story cities and two research locations separately from the employment measure. It lists the supplied story names and cities while awaiting original portraits, narratives and quotations. The partnership section shows the published logo groups separately from the three requested categories. Confirm classifications and reuse before release.

**Explore Our Work** goes to `/#what-we-do`. **Partner With Us** opens an email draft to Even Cargo’s previously published `contact@evencargo.in`, with `Partnership enquiry` as the subject. **Get In Touch** opens a general draft to the same address. The previously published contact form returned HTTP 404 during verification. Confirm the preferred intake and mailbox before release. [Previous contact page](https://evencargo.in/contact)

## Complete preview verification

- ESLint and the Vite production build pass. The app uses the existing frontend dependencies.
- Chrome checks covered both routes from 320px through 1,920px, including 200% text at 390px, keyboard links and focus, reduced motion, active navigation, direct routes and fragments, and browser Back. See [REQUIREMENTS.md](./REQUIREMENTS.md) for the PDF comparison and remaining source dependencies.

## Interview walkthrough

1. **Trace a request.** Open `/impact/` directly. Follow `main.jsx` into `App.jsx`. The shared layout stays mounted while the outlet renders the selected page. Point to the tab title and the two current links. Explain how a trailing slash exposed a mismatch between routing and navigation, and how `useCurrentPage` resolves it.
2. **Demonstrate keyboard access.** Reload, press Tab and Enter to skip navigation. Activate Explore Our Work on Impact. Show that the URL changes to `/#what-we-do` and focus lands on the heading. React has to render the homepage before the layout can focus that target.
3. **Explain loading priorities.** In the Network panel, reload with caching disabled and filter for WOFF2. Show one font request initiated by the HTML preload. Compare the responsive, high-priority homepage hero with the lazy-loaded photos below it. On a cold homepage visit, verify one scooter image request initiated by the preload and no ImpactPage chunk. Navigate to Our Impact to see its chunk load. Reload there and confirm the homepage scooter photo is absent.
4. **Explain data integrity.** Distinguish 10,000+ women employed from 10,821 women placed and 10,000 women reached in the fourth campaign edition. Show where approved story materials and city data will replace the preview notices.

## Cloudflare Pages handoff

After release approval, use the repository root, Node 24, build command `npm run build` and output directory `dist`. Keep the default Pages single-page application fallback by leaving out a top-level `404.html`. On a private staging deployment, reload `/impact/` and `/#what-we-do` directly and verify the rendered content and focus before release. Local Vite preview only verifies the local build.

### Places and projects

The map uses the [MapSVG India outline](https://mapsvg.com/maps/india) from [@svg-maps/india 2.0.0](https://www.npmjs.com/package/@svg-maps/india/v/2.0.0), recoloured with interactive pins at approximate positions and a city selector. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Verify the outline and employment data with Even Cargo before release. The assignment supplies the city names in Impact sections 8 and 9. Shared project data in `src/content/projects.js` links the homepage to the corresponding research descriptions.

### Official site artwork for private review

The [published homepage](https://evencargo.in/) supplies four unchanged PNGs with fourteen marks. See [Business](https://evencargo.in/static/media/business.e0e5cc144dc8ba2707af.png), [Funding](https://evencargo.in/static/media/funding.b23a33af4ae0575abcf8.png), [Knowledge](https://evencargo.in/static/media/knowledge.963a6a8451273ebcc4e8.png) and [Resource](https://evencargo.in/static/media/resoure.816255d4f48045df5435.png). The [presence map](https://evencargo.in/static/media/map.f96d341ff6cebd56493f.png) names ten cities. Expand the presence summary under the Impact figures to read the full transcription. The separate story and research map uses the assignment as its source. Public availability does not establish reuse permission.

The homepage decade section links to the [supplied YouTube video](https://www.youtube.com/watch?v=8uCqWU-ZTyU). Its ID matches the player on Even Cargo’s homepage. The link loads no third-party player on page load. No profiles or statistics were inferred from the video.

The shared footer includes quick links, the organisation’s published address and email, social links and a keyboard-accessible return to the header. Contact and social data live in `src/content/site.js`.

On Our Impact, click, tap or activate a city with Enter or Space to keep it selected. The seven story cities and two GIZ study locations are separate from the 18 employment cities, whose full list awaits confirmation.

The Impact route uses a photo-led editorial opening, consistent report-style figures and a three-phase visual journey built from the PDF's six employment steps. The campaign chart labels mobilisation reach independently of confirmed placements. The 18-city total remains visible, while the contextual map labels only locations whose source is known. Each woman's name opens a modal story preview with a labelled placeholder portrait and Previous/Next controls. Authentic individual profiles require the original book portraits, narratives and quotations.

The private preview lists the eleven names and cities supplied by the brief. Original portraits, narratives and quotations remain unavailable.
