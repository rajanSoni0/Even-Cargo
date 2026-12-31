# Even Cargo interview prep

Use the `design/editorial-direction` branch for this walkthrough. The public Cloudflare Pages deployment may still show `main`, so confirm the URL and commit before sharing a demo.

## One-minute introduction

> I built a responsive two-page redesign for Even Cargo's internship assignment using React, Vite, React Router and Tailwind CSS. The homepage explains the mission and work; the Impact page turns the supplied figures, employment process and campaign reach into an editorial narrative. I used the assignment PDF for the content and kept different measures, such as women employed, placed and reached, in their own contexts. I also made the map and story viewer keyboard accessible. Where the brief did not provide the full 18-city list or the original women's portraits and stories, the interface identifies the gap instead of inventing information.

Say this in your own words. Do not claim that the 18-city map or eleven original profiles are complete.

## Five-minute demo route

1. **Homepage, 45 seconds.** Start at `/`. Point out the mission and photograph, then the impact strip directly after the introductory copy. Show the three workstreams and the project links under “Our work.” Explain that project links are separate from partner logos.
2. **Impact figures, 60 seconds.** Open `/impact`. Show 10,821 women placed, 89% family income growth, 85% retention and the 18-city total. Open the published ten-city presence disclosure, then select a story or research city on the contextual map. Explain why these are labelled separately from the unverified employment-city list.
3. **Outcomes and process, 60 seconds.** Show the mobility barriers and the matching treatment of 89%, 78% and 91% in Beyond Income. At the employment model, follow the six PDF steps through Mobilise, Build capability and Employment. The same order becomes a vertical reading flow on mobile.
4. **Campaign and stories, 60 seconds.** Compare the four campaign editions. Read the “Mobilisation reach” label aloud: 10,000 women reached in Edition 4 is not a count of jobs. Open a woman's story preview, use Next and Previous, then press Escape. Mention that the portrait is a labelled placeholder until original book material is supplied.
5. **Engineering, 60 seconds.** Narrow the browser to phone width. Show both navigation links, the readable map city selector and no horizontal scrolling. If asked, open the code paths below and explain how content, components and styling are separated.

## Code map

| Question | Show | Explain |
| --- | --- | --- |
| Where does the app start? | `src/main.jsx`, `src/App.jsx` | `BrowserRouter` wraps two routes. The Impact route loads on demand. |
| What is shared? | `src/components/layout/RootLayout.jsx`, `src/components/ui/` | Header, footer, section introductions, metrics and actions stay consistent across routes. |
| Where is content kept? | `src/content/home.js`, `src/content/impact.js`, `src/content/projects.js` | PDF copy, labels and figures are separate from layout JSX. Shared project records prevent name and year drift. |
| How does navigation work? | `src/components/layout/useCurrentPage.js`, `RootLayout.jsx` | Route matching sets the title and current-page state. Fragment navigation moves focus to the target heading. |
| How does the map work? | `src/features/impact/LocationMap.jsx` | One selected city drives pins, the text selector and its description. Native buttons support keyboard use. The mapped locations are contextual, not the full employment footprint. |
| How does the story popup work? | `src/features/impact/ImpactStories.jsx` | A native `dialog` handles modal focus and Escape. React state tracks the selected woman; Previous/Next uses the source roster order. Focus returns to the opening button. |
| Where is Tailwind used? | `src/styles/global.css`, page JSX | Tailwind handles responsive layout utilities. CSS variables and feature styles handle the editorial type, map geometry and specific compositions. |

## Questions to practise

**Why React Router for only two pages?**  It makes direct URLs, shared navigation and fragment links explicit. `RootLayout` keeps the header and footer consistent. The Impact bundle is lazy loaded so a homepage visit does not need its code immediately.

**Why Tailwind and custom CSS together?**  Tailwind makes common grid and spacing decisions visible in JSX. The map, type scale and section-specific visual treatments need a small set of named styles. Both are compiled by Vite; the app adds no styling runtime.

**How did you make it accessible?**  The page uses semantic sections, heading IDs, lists, labelled buttons, alt text, visible focus and a skip link. The map has a text selector as well as pins. The native story dialog supports Escape and focus return. Reduced-motion preferences are respected for the small transitions.

**Why is the India map not showing 18 employment cities?**  The PDF gives the total but does not provide all city names or coordinates. The published presence graphic names ten cities; the PDF also names story and research locations. The page keeps those sources distinct. Mapping unnamed employment cities would be a false claim.

**Why are the story portraits placeholders?**  The PDF gives eleven names and cities, but no individual photographs, narratives or quotes. The popup demonstrates the intended interaction without attributing invented experiences to real women. Replacing the placeholder requires the original book and permission to publish it.

**What is the difference between employed, placed and reached?**  The homepage says **10,000+ women employed**. The Impact page reports **10,821 women placed** in specified roles. Campaign Edition 4 reports **10,000 women reached through mobilisation**. These are source statements with different definitions; do not add them or describe reach as employment.

**Why use CSS bars for campaign reach?**  There are four values. Direct labels carry the meaning, and CSS bars give a quick comparison without a chart library. The plus signs indicate lower bounds for the first three editions, so the bars are not exact conversion or growth rates.

**What would you improve with more time and source access?**  Replace the contextual map with verified employment locations, add approved portraits and original stories, confirm partner classifications and asset permissions, then retest the published deployment. These are data and clearance tasks, not reasons to fabricate a complete-looking page.

## Before the interview

Stop any running Vite process with Ctrl+C before reinstalling packages on Windows.

```powershell
git fetch origin
git switch design/editorial-direction
git pull origin design/editorial-direction
npm.cmd ci --include=dev
npm.cmd run lint
npm.cmd run build
npm.cmd run dev
```

Open the localhost URL shown by Vite. Check both `/` and `/impact`, a map selection, the story popup, Previous/Next, Escape, and one phone-width view. Keep the PDF and `REQUIREMENTS.md` open if an interviewer asks where a figure came from. If you present `https://even-cargo.pages.dev/`, verify that it contains the same branch first.
