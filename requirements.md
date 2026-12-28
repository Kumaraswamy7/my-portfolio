# Portfolio requirements

## Purpose and audience

Build a polished, recruiter-focused portfolio for Adepu Kumaraswamy, an early-career web developer. A recruiter should understand his current strengths, projects, education, and growth toward software architecture, then inspect each project and reach him without hunting through a long single-page scroll. The site should feel considered and expressive, not generic or overdecorated.

## Navigation and routes

The site is multi-page, not a one-page anchor menu. The primary navigation must have separate Home (`/`), Works (`/works`), About (`/about`), and Contact (`/contact`) views. Selecting Works opens its own work index. Selecting an individual project opens an internal case-study route: `/works/monverse`, `/works/discrete-math-playground`, `/works/weather-monitoring`, `/works/interactive-world-map`, and `/works/tic-tac-toe`. Project detail pages explain the problem/idea, what the portfolio/resume says was built, the technologies, and skills demonstrated, with direct GitHub source and verified live-demo links where available.

The app must include a valid `public/manus-routes.json` manifest for every built-in route; project cards and internal navigation should use client-side routing and preserve normal browser back behavior. The primary navigation remains visible or easy to reopen at every viewport.

## Identity and content

The opening view identifies Adepu Kumaraswamy as a web developer / aspiring software engineer in Hyderabad, building responsive web experiences and growing toward software architecture. Do not describe him as an established architect. Use a clear, confident first-person voice with enough detail for a recruiter to explore, but no unsupported statements.

The About page should provide a fuller story: Computer Science student; interest in web development, system design, and emerging technologies; learning through practical projects; stated aim of designing reliable, scalable software systems; grouped skills; education; industrial training; courses/certifications; and current learning direction. Content may use facts from the supplied resume, user's own public GitHub/LinkedIn, and the user's own linked portfolio. Treat the updated resume as the default source of truth if it differs from older profile wording.

Education: B.Tech in Computer Science and Engineering at Pallavi Engineering College (2025–present); Diploma in CSE at Annamacharya Institute of Technology and Sciences (2022–2025, CGPA 9.87); SSC at ZPHS Koyyalagudem (2022, CGPA 9.5).

Skills to show with accurate grouping: Java, Python, C, C++; HTML, CSS, JavaScript, Tailwind CSS, React (used in project stacks); MySQL; Git and GitHub; API integration; problem solving. The public older portfolio also lists Node.js, PostgreSQL, and VS Code; only present these if clearly labeled as learning/practice rather than silently elevating them to resume-confirmed strengths. System design/software architecture are interests and growth direction, not claimed mastery.

Experience/learning: Industrial training at Pixel Quest. The 2026 TwinAI preventive healthcare assistant contribution listed on LinkedIn may appear as a project contribution with ZAIVIS Systems, not as a full-time job. Certifications/courses: Python Developer and Java Developer (Udemy, instructor Naveen Reddy), Cisco Networking Academy networking/Packet Tracer, and Pixel Quest industrial training.

Contact: `adepukumaraswamy22@gmail.com`, `+91 62812 68102`, Hyderabad, GitHub `https://github.com/Kumaraswamy7`, LinkedIn `https://www.linkedin.com/in/adepu-kumaraswamy`. Include the supplied resume as a direct downloadable PDF.

## Projects and source integrity

Include MONVERSE, Discrete Math Playground, Weather Monitoring System, Interactive World Map, and Tic-Tac-Toe. Ground features/tech stack in the user's resume, own public repository/readme, LinkedIn project descriptions, or old linked portfolio. Keep all demo links direct and previously verified: MONVERSE `https://monverse-kumarswamy7.vercel.app/`; Discrete Math Playground `https://discrete-math-playground.vercel.app/`; Interactive World Map `https://kumaraswamy7.github.io/Interactive_World_Map/`. Other projects may have repository links only unless a demo is verified.

Each case study should have helpful, honest content, not filler: what the project is for; its visible/verified features; technology choices; which of the user's skills it demonstrates; and a reflection or next-step stated as an aspiration rather than fabricated project work. Do not invent client use, collaboration/team size, production metrics, timeline, deployment, specific challenges or solutions, or design decisions that sources do not establish.

## Design and interaction

Respond directly to the user's feedback: remove the sage/lime-green color treatment from artwork/image backgrounds and produce a more distinctive, stronger color system. Use a warm neutral page surface with midnight/navy, cobalt or royal blue, coral/orange, and lilac/paper accents across distinct, project-specific preview artwork. No large generic green project backgrounds.

Use selective patterns from the supplied references rather than recreating them: crisp hero/role statement and case-study indexing; clear CTA hierarchy; illustrated/image-led project thumbnails; numbered navigation; optional playful motif; and concise per-project links. The user's works should be immediately findable from Works, and each work must lead to its own internal case study. Add restrained motion that improves perceived craft (page entry, hover/focus feedback, small diagram movement or project preview response), with keyboard support and `prefers-reduced-motion`. Avoid scroll-jacking, full-screen game-like navigation, noise, metrics without sources, and excessive effects.

The site must be responsive and accessible: semantic headings, descriptive links, visible focus, sufficient contrast, keyboard-operable mobile menu and filters, readable text at zoom, and no essential hover-only information. It should be light and fast, with no authentication, database, runtime API, remote fonts, or required external image service.

## Upgrade round (2026-12-26)

Apply these enhancements inside the existing design; do not switch to a new design model.

1. Typography: increase the smallest and medium text sizes materially, make display headings slightly larger on wide screens, and keep every size responsive across phone, tablet, and desktop widths.
2. Headings and messages: use clearer, stronger section headings and page titles throughout, with correct heading hierarchy.
3. Home page: add more substantive content (a proper self-introduction, skills preview, education/training snapshot, and social links) using only facts from the résumé and the user's public profiles.
4. Skills: present skills in more, smaller categorized groups with short explanations, both as a home-page preview and a dedicated `/skills` page linked from the top navigation.
5. Navigation: expand the top navigation beyond Home/Works/About/Contact (add Skills); every destination is a real page.
6. No hard-coded project totals in copy (no "all 5 projects"): counts must be computed from data or omitted so adding projects never requires copy edits.
7. Projects: the home page shows featured projects only. The Works page shows featured case studies plus a separate mini-projects section for small learning builds (React practice projects), so future mini projects can be added as data entries. Replace the Discrete Math Playground banner artwork; keep the other project artwork.
8. Live links: link the verified live deployments supplied by the user (Discrete Math Playground, Weather Monitoring, Interactive World Map, and the four mini React builds) with a clear "Visit live site" action. The supplied MONVERSE deployment URL currently returns HTTP 404, so it must not be linked until a working URL is supplied. GitHub source links stay as they are.
9. Introduction: write a clear "about me" introduction on the home page.
10. Reference sites: selectively borrow lightweight ideas (scrolling skills strip, social follow row, numbered project presentation) without copying any reference site.
11. Hero visual: replace the top-right landing visual with a better, more concrete image-like visual.
12. Logo: replace the header logo mark with a stronger one and keep the favicon/branding consistent.
13. Contact actions: "Contact me" buttons open Gmail compose (`mail.google.com/mail/?view=cm&fs=1...`) addressed to adepukumaraswamy22@gmail.com with a prefilled subject/body, in a new tab.
14. Social links: GitHub `https://github.com/Kumaraswamy7`, LinkedIn `https://www.linkedin.com/in/adepu-kumaraswamy`, X `https://x.com/kumaraswamy_2`, email `adepukumaraswamy22@gmail.com` — shown on Contact and in the footer/social rows.
15. Mini project live links: Food Cards `https://react-project1-foodcards.vercel.app/`, React Props Practice `https://react-props-project1.vercel.app/`, Skill Cards `https://react-project2-skillscards.vercel.app/`, Counter Karo `https://counter-karo.vercel.app/` (all revalidated HTTP 200 on 2026-12-26).

## Admin panel round (2026-12-26)

16. Mobile typography floor: no text below 12px anywhere; small labels/kickers/artwork microtext raised to 12–13px so phone reading is comfortable ("some little bit bigger, not that much").
17. Owner admin panel at `/admin` (unlisted, not in public navigation): the owner can edit profile/headline copy, contact details and social links, add/edit/remove projects (title, summary, overview, features, technologies, skills, live demo, GitHub source, artwork choice or uploaded image), and add/edit/remove skill groups — all without code changes.
18. Access control: admin editing requires Manus sign-in with the site `admin` role (granted to the project owner's account). A secret URL alone is not treated as security. Public visitors only read published content.
19. Persistence: editable content lives in the managed database (seeded from current site content on first run, never overwritten afterwards). Public pages fall back to built-in defaults if the database is unavailable, so the portfolio never goes blank.
20. Publishing model note: server + database enablement is one-way. The published site must run the container server (`deploy` config) so admin edits and login work on the live domain; static publishing alone cannot serve `/api/*`.

## Full page-text editing round (2026-12-26)

21. Everything editable: beyond profile/projects/skills, the admin panel's “Pages text” tab edits all fixed page wording — every heading, paragraph, kicker, button/link label, navigation and footer text, filter labels, hero artwork text, case-study labels, and the 404 copy. Repeated sections (direction steps, band facts, principles, snapshot cards, education, experience, courses) support add/remove entries, not just editing existing ones. Titles support line breaks (Enter) and italic words (`*asterisks*`).
22. MONVERSE live link: `https://monverse-kumarswamy7.vercel.app/` (owner-supplied) is set as the MONVERSE demo in both the built-in defaults and the saved database document, preserving all other saved owner edits. Note: the URL currently sits behind Vercel Authentication (“Protected by Vercel Authentication” login page for public visitors); the owner must disable deployment protection in Vercel for recruiters to open it.
23. Backward compatibility: content saved before this round (no `pages` field, or older nested shapes) is deep-merged with built-in defaults on read — both server-side and in the client hook and admin draft — so existing edits are never lost and no migration is required.

## Chartroom theme round (2026-12-26)

24. Theme replacement: the owner rejected the common ivory/navy/coral/lilac theme. New direction — **Chartroom**, a navy sea-chart identity inspired by the six reference sites (Guiferreira, Krupowies, Div27, Tadeas/Jalovec, Ming Shen Du, Autopilot) without copying any of them. Pale blue-grey chart paper with a faint grid, deep navy ink/panels, one burnt-orange signal accent, chart-blue links, and gold reserved for dark bands. Typefaces: self-hosted variable **Bricolage Grotesque** (sans) + **Fraunces** (italic serif accents), larger display sizes, no external font CDN. Content, routes, database-backed content and the `/admin` text editing are unchanged; no publication without an explicit request.

## Owner login, skill icons and hero colour round (2026-12-26)

25. Independent owner login: `/admin` must not depend on a Manus account. The owner creates one email/password account (Better Auth) at `/admin` the first time — when no account exists yet — and signs in with it from any browser. That first account is automatically the site admin. Once it exists, registration is closed server-side (further sign-ups are rejected, including simultaneous attempts — enforced atomically by a fixed owner primary key, so exactly one first account can ever be created and a losing attempt gets no account, credential, or session), so only the owner can ever hold an account. There is no Manus login backup. Password reset (added at the owner's request): the sign-in page offers “Forgot your password?”, which emails a one-hour, single-use reset link from the owner's Gmail (app-password secret, never in chat); the link lands on `/admin/reset-password` to set a new password, and all existing sessions are revoked. Until the mail secret is configured, reset requests are accepted but no mail is sent, and the assistant-assisted reset remains the fallback. Admin content mutations and image uploads stay behind the server-side admin check. This supersedes requirement 18 (Manus sign-in).
26. Skill icons: known technologies (Java, Python, C, C++, HTML, CSS, JavaScript, React, Tailwind CSS, MySQL, Git, GitHub, Vite) show their recognizable brand icon beside the skill name on Home, Skills, About, project cards, and case-study technology/skill lists. Unknown or newly added skills stay clean text. Icon paths are inlined (no runtime CDN).
27. Hero line colour: the entire first hero tagline line ("Building for the Web" — default copy capitalized “Web”, including in the stored content document and admin placeholder) renders in one uniform chart-blue (`--cobalt-deep`), including the italic emphasized word. The second hero line keeps its existing styling. The line stays editable in the admin panel.
