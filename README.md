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
| `src/styles/` | Tailwind 4 via `@tailwindcss/vite`, shared color and type tokens, layout styles, focus states and reduced-motion-aware CTA transitions. |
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

Confirm image and mark reuse permissions, subject clearance and the official master mark before public deployment. The preview retains the verified total of 18 cities and labels the missing city map. It lists the supplied story names and cities while awaiting original portraits, narratives and quotations. The partnership section identifies the three groups and awaits an approved roster and logos.

**Explore Our Work** goes to `/#what-we-do`. **Partner With Us** opens an email draft to Even Cargo’s previously published `contact@evencargo.in`, with `Partnership enquiry` as the subject. **Get In Touch** opens a general draft to the same address. The previously published contact form returned HTTP 404 during verification. Confirm the preferred intake and mailbox before release. [Previous contact page](https://evencargo.in/contact)

## Complete preview verification

- ESLint and the Vite production build pass. The app uses the existing frontend dependencies.
- Chrome checks covered both routes from 320px through 1,920px, including 200% text at 390px, keyboard links and focus, reduced motion, active navigation, direct routes and fragments, and browser Back. See [REQUIREMENTS.md](./REQUIREMENTS.md) for the PDF comparison and remaining source dependencies.
