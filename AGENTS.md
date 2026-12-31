# Working on the Even Cargo redesign

These instructions apply throughout the repository. Work with the user as an engineering mentor. The goal is a responsive Homepage (`/`) and Our Impact page (`/impact`) for a Software Developer Internship assignment. The user should be able to explain every significant architecture, engineering and design decision independently in an interview.

## Current milestone

The user approved the design baseline, project foundation, shared layout and Homepage hero. Both routes are now implemented for final private review. [README.md](./README.md) describes the implementation and asset sources. [REQUIREMENTS.md](./REQUIREMENTS.md) tracks the remaining release dependencies and approvals. Public deployment awaits the user's approval.

## Approval and review workflow

Deliver the site in small, reviewable milestones. Before each significant implementation, present a proposal that covers:

1. The problem, why it matters, the proposed changes and how the user can verify them.
2. The alternatives, the recommended approach, why it fits this assignment, and its disadvantages or trade-offs.
3. The files and directories to create or change, including any dependency or architecture changes.
4. A short interview explanation that connects the decision to the problem it solves.

Wait for explicit approval before making the proposed changes. Keep implementation within the approved milestone. If scope changes significantly, explain the change and get approval before proceeding. Use the same proposal and review process for significant design decisions.

After each implementation milestone:

1. Summarise what actually changed and how the code works through its normal entry points. Explain the significant choices in terms the user can use in an interview.
2. Run the checks relevant to the change and report the results, including failures, known limitations and any verification still pending.
3. Update the relevant project documents and requirements statuses to reflect the result. Keep proposed, approved, implemented and verified work distinguishable.
4. Bring the result to the user for review at the milestone boundary.

## Development order

1. Read and analyse the assignment PDF.
2. Audit the live Even Cargo site and verify its visual identity with browser tools.
3. Study the secondary design references.
4. Identify missing assets, data and CTA destinations.
5. Propose the design system.
6. Propose section-by-section wireframes for both routes.
7. Finalise the technical architecture.
8. Initialise the project.
9. Implement shared layout and UI.
10. Implement the homepage in small milestones.
11. Implement the impact page in small milestones.
12. Check responsiveness, accessibility and performance on both routes.
13. Review the assignment requirements and documentation.
14. Prepare deployment and the interview walkthrough.

## Technology and engineering principles

- Use React with JavaScript and JSX, Vite, Tailwind CSS, React Router, CSS variables for design tokens, ESLint and Git. Cloudflare Pages is the proposed deployment target.
- Keep the assignment frontend-only and scoped to the two routes. Keep backend services, databases, authentication, Redux, Axios and heavy charting libraries out of the baseline. Consider Motion or Lucide React only when a specific design need justifies the dependency and the user approves it.
- Use a feature-oriented architecture. Keep shared layout, genuinely reusable UI, homepage components, impact-page components, content data, static assets, design tokens and routing easy to locate. Introduce custom hooks when a concrete need arises.
- Prefer readable JSX, semantic HTML and straightforward CSS. Reuse patterns when they share real behavior or presentation requirements. Keep abstractions proportional to the work and explain significant trade-offs.
- Check changes through the affected route and interaction. Once available, use lint and build checks alongside browser verification. Check responsive layout, keyboard operation, focus, contrast, reduced-motion behavior, image alternatives and any relevant performance or routing behavior.

## Design constraints

- Build an original, human-centred editorial site with documentary photography, expressive typography, prominent impact figures, intentional whitespace and asymmetric layouts where the content benefits. Give each section a treatment suited to its subject.
- Preserve recognisable Even Cargo cues. Verify colors, fonts, mark, controls and responsive behavior using the live site's CSS and browser evidence. Use Acumen, charity: water and Women Deliver as references for editorial hierarchy, photography, storytelling and impact communication. Develop an original layout and brand application. [Even Cargo](https://evencargo.in/), [Acumen](https://acumen.org/), [charity: water](https://www.charitywater.org/), [Women Deliver](https://womendeliver.org/)
- Design mobile-first. Use predictable reading order, clear CTA labels, accessible contrast, visible focus, keyboard-operable navigation and appropriate text alternatives. Keep animation restrained and respect reduced-motion preferences.
- Avoid generic SaaS-style templates, repeated three-column grids, excessive rounded cards, glass effects, unnecessary gradients, glows, decorative shapes and animation that distracts from the story.

## Content integrity

- Treat the [assignment PDF](./Software%20Developer%20Assignment.pdf) as the source of truth for content. Preserve all required sections, approved wording, names, dates, statistics and qualifiers, CTA labels and placements, and visual instructions. Use [REQUIREMENTS.md](./REQUIREMENTS.md) as the checklist. Flag ambiguities and unresolved dependencies explicitly.
- Keep **10,000+ women employed**, **10,821 women placed**, and **10,000 women reached** in the fourth campaign edition attached to their own definitions. Use the PDF's figures and preserve the distinction between mobilisation reach and employment outcomes.
- Use approved, authentic Even Cargo photography and partner artwork, original women's stories and quotations with publication permission, and verified employment-footprint data for the India map. Confirm CTA destinations. The live site is brand evidence, and its assets, numbers and links require separate confirmation for the redesign.
- Where inputs are missing, use clearly labelled, replaceable preview placeholders and document the limitation. Avoid fabricated photographs, testimonials, narratives, quotes, city data, partner relationships or achievements. Preserve the voice of each woman when approved story materials are available.

## Project documentation

| File | What to maintain |
| --- | --- |
| `REQUIREMENTS.md` | Source requirements, acceptance criteria, dependencies and completion status. |
| `BRAND_AUDIT.md` | Verified findings from the existing site, audit scope and secondary reference observations. |
| `DECISIONS.md` | For each major decision, record the problem and why it matters, alternatives, chosen approach, rationale, trade-offs and interview explanation. |
| `DESIGN_SYSTEM.md` | Verified brand colors, proposed and approved design tokens, typography, spacing, layout, controls and accessibility. |
| `WIREFRAMES.md` | Proposed and approved section layouts, responsive behavior, interactions and asset dependencies for both routes. |
| `README.md` | Project overview, setup, architecture, deployment and known limitations. |

Create or update each document at the milestone where its content is established. Keep it aligned with the approved design and the implementation that exists in the repository.
