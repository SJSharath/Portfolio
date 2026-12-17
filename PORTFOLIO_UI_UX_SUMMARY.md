# Portfolio UI/UX Architecture Summary

## 1. Product identity

- **App name:** Y. Sharath Chandra Reddy Portfolio
- **Owner:** Y. Sharath Chandra Reddy
- **Purpose:** Present the owner's AI engineering, full-stack development, cloud, education, community leadership, projects, certifications, coding activity, and contact information.
- **Positioning:** "AI Engineer. Full Stack Developer. Future Founder."
- **Primary experience:** One long-form, single-page portfolio with anchored section navigation.
- **Visual language:** Modern editorial technology aesthetic; light and dark themes; gold and purple accents; rounded cards; restrained gradients; motion and depth.
- **Primary technologies:** React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, GSAP, Three.js, Radix UI, React Hook Form, Zod, Wouter, Lucide icons.

## 2. Route and page structure

The app uses Wouter.

- `/` renders the Home page.
- Every other route renders `NotFound`.
- The main page does not use separate route changes for sections. Each section has an `id` and is reached through an anchor or scroll command.
- A base URL may be applied by Wouter in the app configuration.

### Home section order

1. Loading overlay
2. Fixed top scroll-progress bar
3. Custom pointer effect
4. Command palette
5. Fixed navbar
6. Hero
7. About
8. Projects
9. Experience
10. Leadership
11. Certifications
12. Skills
13. GitHub
14. LeetCode
15. Contact
16. Footer

This is the DOM and visual-reading order. The navbar is fixed, while all portfolio sections are in normal document flow.

## 3. Global visual system

### Typography

- Sans-serif: Geist
- Monospace: Space Mono
- Serif accent: Georgia
- Large display headings use heavy tracking and tight line height.
- Section labels use uppercase monospace with gold text.
- Italic serif spans emphasize selected words.

### Theme colors

| Token | Light | Dark |
|---|---|---|
| Background | `#FAFAFA` | `#050505` |
| Surface | `#FFFFFF` | `#0D0D12` |
| Foreground | `#0F172A` | `#FFFFFF` |
| Muted | `#475569` | `#A1A1AA` |
| Gold | `#D4AF37` | `#D4AF37` |
| Purple | `#8B5CF6` | `#8B5CF6` |

The dark theme is the default and is applied before React renders by reading `localStorage.theme`.

### Shape and spacing

- Base radius: `0.75rem`
- Primary cards commonly use `1.5rem` to `3rem` radius.
- Section spacing is `py-24` on mobile and `py-32` on desktop.
- Horizontal page padding is `px-6` on mobile and `px-12` on desktop.
- Containers are centered with `container mx-auto`.
- Borders are restrained and become colored on hover.
- Backdrop blur is used in the navbar and for translucent decorative surfaces.

## 4. Loading and startup

- A fixed full-screen loading overlay appears on first render.
- The overlay displays `Y.SCR` for 1.5 seconds.
- It fades out over 0.8 seconds.
- Loading does not block route or component rendering in the DOM; it only covers the viewport.
- The page can remain hidden behind the overlay during startup.

## 5. Navigation

### Desktop navbar

- Fixed to the top of the viewport.
- Transparent at page top.
- After 50px of vertical scroll, it becomes translucent, blurred, and receives a bottom border.
- Vertical padding transitions from 20px to 12px.
- Brand: `Y.SCR`, split across neutral, gold, and purple text.
- Desktop links:
  - About
  - Projects
  - Experience
  - Skills
  - GitHub
  - LeetCode
  - Contact
- It includes theme and command-palette controls.
- The command-palette control displays `Cmd K`; it listens for both Command and Control plus `K`.
- Section links prevent default URL behavior and call `scrollIntoView({ behavior: "smooth" })`.

### Mobile navbar

- Visible below the `md` breakpoint.
- Includes theme and menu buttons.
- The menu expands below the navbar and shows every navigation link plus Command Palette.
- Selecting a section closes the menu and smooth-scrolls.
- The menu does not implement focus trapping or an explicit backdrop.

### Scroll and location behavior

- No active-section highlight is implemented.
- The URL hash is not updated by navbar scroll actions.
- Browser refresh and direct route visits do not expose stable section anchors beyond the browser's normal fragment behavior.
- Footer scroll-to-top uses `window.scrollTo({ top: 0, behavior: "smooth" })`.
- A top-fixed progress bar visually reflects document scroll position.

## 6. Section specifications

### Hero

**Purpose:** Immediate identity and primary conversion area.

**Content**
- Availability status: "Available for opportunities"
- Main headline:
  - AI Engineer.
  - Full Stack Developer.
  - Future Founder.
- Summary: "Building intelligent products, cloud solutions, and scalable software experiences."

**Actions**
- `View Projects` -> `#projects`
- `Download Resume` -> `/resume.pdf`
- `Contact Me` -> `#contact`

**Visual behavior**
- Full viewport height, vertically and horizontally centered.
- Includes a Three.js particle background and decorative blur orbs.
- Headline and paragraph enter with staggered Framer Motion animations.
- Primary and outline buttons have a magnetic pointer transformation on non-mobile pointer devices.
- Primary button has a gold-purple glow on hover.
- A bottom "Scroll" indicator animates vertically.

**State and edge cases**
- `/resume.pdf` is referenced but no resume PDF currently exists in `public/`.
- Missing external assets or WebGL produce no text fallback for the missing resume; the link may return an error page or 404.
- Three.js is skipped for reduced-motion users.
- Touch devices do not receive the custom cursor or magnetic behavior.

### About

**Purpose:** Personal biography and headline metrics.

**Content**
- Label: `01. About Me`
- Heading: "Engineering intelligence into every product."
- Identity: Y. Sharath Chandra Reddy
- Education: B.Tech in Computer Science (Data Science), Malla Reddy University
- Professional focus: AI and scalable web architecture
- Community role: Founder of the AWS Cloud Club Initiative

**Metrics**
- 7.6 CGPA
- 11+ GitHub repositories
- 63+ LeetCode problems
- AWS Club: Founder & Lead

**Behavior**
- Numeric metrics animate from zero once they enter the viewport.
- Text and metric blocks reveal with GSAP from below.
- On desktop, biography and metrics occupy half-width columns.
- On mobile, sections stack and metrics use a two-column grid.

**Edge cases**
- Metrics are static hard-coded values and are not fetched from GitHub or LeetCode.
- The displayed GitHub and LeetCode values can become stale.
- Reduced motion is not explicitly applied to GSAP counters, so counters may still animate where motion preferences are not integrated.

### Projects

**Purpose:** Showcase four featured projects.

**Cards**

| Project | Description | Technology tags |
|---|---|---|
| LegAI | AI legal assistant using Gemini API + Firebase. | React, Gemini API, Firebase, NLP |
| Sentinel | Sentiment analysis for social media growth. | Python, NLP, React, Analytics |
| Luxury Automotive Showcase | Premium automotive experience on AWS. | React, AWS, Framer Motion, Three.js |
| AI Storyboard Generator | Generative AI for storyboards. | React, Generative AI, Python |

**Behavior**
- Desktop uses two columns.
- Mobile uses one column.
- Cards reveal one by one with a stagger delay.
- Each card includes GitHub and live-demo icon actions.
- Cards lift visually through border and gradient hover feedback.

**Edge cases**
- Every project currently points GitHub to the same `https://github.com/SJSharath` profile.
- Every demo currently uses `#`, so it does not open a real demo.
- Clicking a `#` demo sets an empty fragment and does not navigate away.
- Project descriptions and links are hard-coded data.

### Experience

**Purpose:** Display work/virtual-internship chronology.

**Timeline item**
- Android Developer Virtual Intern
- Google AICTE EduSkills
- 2023 — Present
- Summary: Android app development, architecture patterns, app lifecycle, UI/UX, and API integration.

**Behavior**
- Desktop timeline uses a vertical center line with the item on the left.
- Mobile timeline uses a left-offset vertical line.
- Gold dot marks the event.
- Cards animate upward when visible.

**Edge cases**
- Only one item is implemented.
- Its start date is a known placeholder boundary and does not include a month or day.
- Content is not data-driven and may require code editing to add entries.

### Leadership

**Purpose:** Highlight community leadership.

**Content**
- AWS Cloud Club Initiative
- Founder & Lead
- Community built at Malla Reddy University.
- 10+ organized technical workshops.
- 50+ students mentored in cloud architecture.

**Behavior**
- Desktop uses two columns.
- Mobile stacks text and the AWS visual panel.
- The visual panel is a styled text composition rather than an uploaded image.
- Card reveals with scale and fade motion.

**Edge cases**
- Values are static marketing claims and are not validated by live data.
- There is no direct external AWS Club link or call to action.

### Certifications

**Purpose:** Show continuing-learning credentials.

**Certificates**
- NPTEL Software Project Management
- Google AICTE EduSkills Internship Certificate
- AI Tools & ChatGPT Workshop
- AWS Generative AI Program

**Behavior**
- Four columns on large screens, two on medium, one on mobile.
- Cards have staggered scale reveal.
- Check-circle icon communicates completion.

**Edge cases**
- No issue date, issuer detail, credential URL, or PDF/view action is stored.
- Certification names are static text, not verifiable objects.

### Skills

**Purpose:** Categorize technical capabilities.

**Categories**
- Languages: Java, Python, JavaScript, SQL
- Frontend: React, HTML, CSS, Tailwind CSS
- Cloud: AWS, Firebase
- AI: NLP, Generative AI, Prompt Engineering, Gemini API
- Core Subjects: DSA, DBMS, OOP, Operating Systems

**Behavior**
- Three columns on large screens, two on medium, one on mobile.
- Skills use pill-shaped badges.
- Cards reveal downward into view.
- No proficiency values or interactive filtering are provided.

**Edge cases**
- Skills communicate presence only, not experience level.
- Categories and items are static.

### GitHub

**Purpose:** Present open-source profile information.

**Content**
- 11+ public repositories
- Language distribution: JavaScript/TypeScript 60%, Python 25%, Java 15%
- 52-week contribution-style grid
- Repository preview cards: LegAI and Sentinel

**External action**
- "View on GitHub" -> `https://github.com/SJSharath`

**Behavior**
- Desktop has a one-third summary card and two-thirds activity card.
- Mobile stacks the cards.
- The activity grid scrolls horizontally on narrow screens.

**Edge cases**
- Repository count and language percentages are static mock/summary data.
- The 52-week grid is randomly generated in the browser with `Math.random()`, not live GitHub contribution data.
- The grid can change on re-render and has no date labels.
- LegAI and Sentinel preview links use `href="#"` and are inert.
- Star/fork counts are hard-coded mock values.
- No loading, API error, or offline state exists.

### LeetCode

**Purpose:** Present coding problem-solving metrics.

**Metrics**
- Total solved: 63
- Easy: 40
- Medium: 18
- Hard: 5

**Profile action**
- "View Profile" -> `https://leetcode.com/u/SharathchandrareddySJ/`

**Behavior**
- The card stacks on mobile and becomes two-column on desktop.
- It contains a total ring, three difficulty rings, progress bars, and an external profile action.
- The ring labels and totals are static.

**Edge cases**
- Counts are not fetched live.
- The total ring progress is calculated against 100 rather than the total platform problem count.
- Medium and hard ring components receive `count === total`, making those rings appear 100% full.
- External profile availability and account privacy are not controlled by the app.

### Contact

**Purpose:** Direct visitors to owner contact channels and collect a message.

**Direct links**
- Email: `cherryreddy1th@gmail.com`
- GitHub: `https://github.com/SJSharath`
- LinkedIn: `https://www.linkedin.com/in/sharath-chandra-reddy-b4231a2a8/`
- LeetCode: `https://leetcode.com/u/SharathchandrareddySJ/`

**Form fields**
- Name
- Email
- Message

**Validation**
- Name: required, minimum 2 characters
- Email: required and valid email format
- Message: required, minimum 10 characters
- Validation errors appear below each field.
- Submit is handled locally.

**Success behavior**
- A toast title says "Message sent!"
- Toast description says "Thanks for reaching out. I'll get back to you soon."
- The form resets after submission.

**Edge cases**
- The form does not send data to a backend, email service, API, or third-party provider.
- `console.log(values)` is the only data handling before the success toast.
- The success state is therefore simulated, not a delivery confirmation.
- Refreshing or leaving loses entered values.
- Name, email, and message values are not persisted or sanitized by a server.
- There is no submission loading state or duplicate-submit protection.
- The toast remains in the queue for a very long configured removal delay unless dismissed.

### Footer

**Content**
- Brand: `Y.SCR`
- Dynamic copyright year
- "Built with React, TypeScript & Framer Motion."
- Scroll-to-top circular button

**Behavior**
- Stacks on mobile and becomes three-column on medium and larger screens.
- Scroll-to-top smoothly moves to position 0.

## 7. Command palette

**Opening**
- `Ctrl+K`
- `Cmd+K`
- Navbar `Cmd K` button
- Mobile menu Command Palette button

**Navigation commands**
- Home -> `hero`
- About -> `about`
- Projects -> `projects`
- Experience -> `experience`
- Skills -> `skills`
- Contact -> `contact`

**Action commands**
- Toggle Theme
- Download Resume -> `/resume.pdf`

**Link commands**
- GitHub
- LinkedIn

**Behavior**
- A blurred full-screen overlay appears around a search dialog.
- Typing filters commands.
- Empty search shows "No results found."
- Selecting a command closes the palette and executes it.
- Clicking the overlay closes the palette.
- Resume and profile links open in a new browser tab/window through `window.open`.

**Edge cases**
- GitHub and LeetCode are not included in every command category despite their presence elsewhere.
- Escape behavior is delegated by the cmdk package, while no explicit app-level state handling defines it.
- Cross-route navigation is not meaningful because there is only `/` and `NotFound`.

## 8. Theme behavior

- Default theme: dark
- Stored key: `localStorage.theme`
- Valid stored values: `dark` or `light`
- Invalid or missing values: dark behavior is effectively selected when no valid theme is present.
- The HTML script applies the initial theme before React loads to reduce theme flash.
- The hook adds or removes the `dark` class on `document.documentElement`.
- Theme controls exist in desktop navbar and mobile navbar.
- The command palette can also toggle the theme.
- Theme selection is local to the browser and not synchronized across tabs automatically.
- Local storage exceptions are tolerated by the pre-render script but may vary in privacy-blocked contexts.

## 9. Motion and accessibility behavior

### Motion

- Framer Motion is used for section reveals, loading transitions, cards, navbar, buttons, and 404.
- GSAP and ScrollTrigger are used for selected heading and text reveals.
- A top scroll-progress indicator tracks document scroll.
- Hero particles use Three.js.
- Decorative orbs pulse.
- Scroll button bounces continuously.
- Custom cursor follows pointer movement.
- Magnetic buttons react to pointer position.

### Reduced motion

- `useReducedMotion` detects `(prefers-reduced-motion: reduce)`.
- Three.js and custom cursor are disabled.
- Mobile menu height animations are simplified.
- Decorative motion may still occur outside explicit reduced-motion guards:
  - GSAP counter and section reveals
  - decorative CSS pulses
  - Framer Motion default animations
  - scroll indicator motion
  - loading transition

### Touch and pointer

- Custom cursor appears only on fine pointers and is disabled for touch or reduced-motion preferences.
- Magnetic button positioning is disabled by visual outcome on touch, though its component logic does not itself distinguish touch from mouse.
- Desktop-only navbar controls become hidden below `md`.

### Accessibility strengths

- All contact form fields have associated labels.
- External links use `noopener noreferrer`.
- Theme, menu, cursor, project, profile, and scroll-to-top controls include aria labels or visible text.
- Semantic `nav`, `main`, `footer`, and section elements are used.
- Form validation messages are textual.
- Command palette input has placeholder text and auto focus.

### Accessibility gaps

- No skip-to-content link.
- No explicit active navigation state or `aria-current`.
- Mobile menu state is not tied to `aria-expanded` or `aria-controls`.
- Custom cursor is pointer-only but nonessential.
- GSAP/Framer Motion animations do not consistently honor reduced-motion preferences.
- Command palette has no explicit dialog role or described-by relationship.
- External icon-only project links have aria labels.
- GitHub preview `href="#"` links are keyboard-usable but lead nowhere meaningful.
- Project demo links are keyboard-usable but lead nowhere meaningful.
- Color is used to communicate LeetCode difficulty and GitHub activity intensity; labels provide partial context.
- The LeetCode SVG rings do not expose text alternatives beyond adjacent totals.
- Decorative cards and progress bars do not all expose semantic progress roles.
- Focus styles rely on browser defaults and selected Tailwind focus classes; no unified global focus design is declared.
- Loading overlay has no `role="status"` or progress announcement.
- The 404 page has no page-level title change or SEO-specific metadata.

## 10. Responsive behavior matrix

| Viewport | Navbar | Main grids | Cards | Notes |
|---|---|---|---|---|
| Mobile | Menu, theme only | Mostly 1 column | Stacked | 2-column About metrics; horizontal GitHub grid scroll |
| Tablet | Desktop begins at `md` | Mixed 1-2 columns | 2-column projects/About; 2-column LeetCode stack until `md` | Footer becomes multi-column |
| Desktop | Full links and utility controls | 2-4 columns | 2 project columns, 3 skill columns, 4 cert columns | Three.js and custom cursor are possible |

## 11. Three.js and WebGL fallback

- The hero creates 1,200 randomly positioned particles.
- Gold and purple particles use additive blending.
- Particle rotation responds weakly to mouse position.
- Pixel ratio is capped at 2.
- Renderer resizes with the window.
- Resources and event listeners are disposed on unmount.
- If WebGL construction fails, `webglFailed` is set and a CSS gradient/orb fallback renders.
- If reduced motion is requested, the CSS fallback renders immediately.
- If a WebGL context is unavailable after renderer construction, the app disposes it and uses fallback UI.

## 12. 404 behavior

- `/unknown` and all unmatched Wouter routes render `NotFound`.
- The route is a centered full-height page.
- It displays 404, "Page Not Found", and a playful explanation.
- The "Return to Base" action navigates to `/`.
- It retains the themed background and animated purple orb.
- Browser title and route-specific metadata do not change for this state.

## 13. Known edge cases and implementation risks

1. **Resume missing:** Hero and command palette point to `/resume.pdf`, but the file is absent from `public`.
2. **Contact form is local-only:** It produces a success toast but sends no message.
3. **Demo links are placeholders:** All project demo links use `#`.
4. **GitHub preview links are placeholders:** LegAI and Sentinel use `#`.
5. **GitHub profile data is static:** Repository, language, and project values can become stale.
6. **Contribution heatmap is random:** It does not represent real GitHub activity.
7. **LeetCode data is static:** Counts are not live.
8. **LeetCode ring math:** The total ring compares 63 with 100; medium/hard ring components may render full rings.
9. **Randomized UI:** The heatmap will produce different output between renders and makes visual regression tests unstable.
10. **Scroll progress division:** At a page with no meaningful overflow, scroll height minus viewport height can be zero, creating an invalid `0 / 0` state.
11. **Theme flash:** The HTML script handles initial theme, but local-storage exceptions or later hook behavior can still vary.
12. **Navbar hash behavior:** Smooth scrolling does not update URL fragments or browser history.
13. **No active-section tracking:** The navbar cannot communicate the current section visually or semantically.
14. **No mobile menu focus trap:** Keyboard focus can move behind the open menu.
15. **No global reduced-motion baseline:** Some GSAP, CSS, and Framer Motion effects bypass the reduced-motion hook.
16. **No real loading/error/empty states:** External profile cards and data views rely on static content.
17. **No form network failures:** Since no network call occurs, network and server error states do not exist.
18. **No SEO enhancements:** Description metadata contains placeholder text and the app does not provide route-specific descriptions or structured data.
19. **No favicon alternative state:** The favicon is present, but no image fallbacks for the OpenGraph asset are implemented.
20. **No tests:** The project scripts do not include an automated test runner.

## 14. Content update locations

- Page section order: `src/pages/Home.tsx`
- Route behavior: `src/App.tsx`
- Global theme and typography: `src/index.css`
- Document metadata: `index.html`
- Navbar: `src/components/Navbar.tsx`
- Hero: `src/components/Hero.tsx`
- About: `src/components/About.tsx`
- Projects: `src/components/Projects.tsx`
- Experience: `src/components/Experience.tsx`
- Leadership: `src/components/Leadership.tsx`
- Certifications: `src/components/Certifications.tsx`
- Skills: `src/components/Skills.tsx`
- GitHub: `src/components/GitHub.tsx`
- LeetCode: `src/components/LeetCode.tsx`
- Contact: `src/components/Contact.tsx`
- Footer: `src/components/Footer.tsx`
- Loading overlay: `src/components/LoadingScreen.tsx`
- Command palette: `src/components/CommandPalette.tsx`
- Three.js hero: `src/components/ThreeBackground.tsx`
- Theme state: `src/hooks/useTheme.ts`
- Reduced motion: `src/hooks/useReducedMotion.ts`
- Scroll progress: `src/hooks/useScrollProgress.ts`
- Projects data: `src/data/projects.ts`
- Certifications data: `src/data/certifications.ts`
- Skills data: `src/data/skills.ts`

## 15. AI implementation guidance

When modifying or recreating this portfolio:

- Preserve the single-page route model unless the requested change explicitly requires route separation.
- Preserve section IDs exactly because navbar and command-palette actions depend on them.
- Keep external profile links separate from placeholder project demos.
- Replace static mock data with typed data or API data rather than inlining new values in components.
- If adding new projects or skills, update the corresponding data file instead of duplicating markup.
- Do not present simulated contact success as real delivery unless a backend or email provider is integrated.
- Do not claim live GitHub or LeetCode data unless an API or server-side fetch is added.
- For new motion, check both reduced-motion mode and touch/pointer mode.
- Add real focus, dialog, menu, status, and navigation semantics when changing interactive components.
- Test desktop, tablet, mobile, dark, light, WebGL-enabled, WebGL-disabled, reduced-motion, keyboard-only, and offline states.
