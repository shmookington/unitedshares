---
description: The 6-Stage System for Premium Website Creation
---

# The 6-Stage System

This workflow defines the systematic, compartmentalized approach to building a premium website. We will move through these stages sequentially.

## Stage 1: Ideation & Inspiration (The Mood Board)
**Goal:** Define the "vibe" visually before writing a line of code.
*   **Action:** Browse reference sites (Awwwards, Dribbble) to establish mood, color palette, typography, and interactions.
*   **Why:** Provides a concrete target for prompts.
*   **Output:** Curated references and a defined color palette.

## Stage 2: Asset Curation (The Toolkit)
**Goal:** Gather unique, high-quality assets to serve as building blocks.
*   **Action:** Collect hero backgrounds (mesh gradients), consistent icon sets (Lucide/Radix), illustrations, and Lottie animations.
*   **Why:** AI arranges polished, unique assets rather than inventing them from scratch.

## Stage 3: Structure & Layout (The Wireframe)
**Goal:** Sketch the information architecture and component placement.
*   **Action:** Outline page hierarchy (header, hero, features, footer) and decide where custom assets vs. icons are needed.
*   **Why:** Guides the AI with a clear, logical structural flow.

## Stage 4: AI-Powered Coding (The Generation)
**Goal:** Use AI to generate code *incrementally* via atomic prompts.
*   **Action:** Break down "build a site" into tiny steps (e.g., "Write HTML for hero structure", then "Style hero background", then "Add hover animation").
*   **Why:** Maintains tight control, making it easy to swap assets/styles without fighting previous AI output.

## Stage 5: Integration & Customization (The Stitch)
**Goal:** Manually combine AI-generated code with curated assets.
*   **Action:** Inject SVG codes, icon links, or Lottie scripts directly into the generated structure.
*   **Why:** Ensures assets are implemented exactly as intended without AI misinterpretation.

## Stage 6: Refinement & Polish (The Iteration)
**Goal:** Test, tweak, and add "wow" details.
*   **Action:** Implement media queries for responsiveness, add micro-interactions/transitions, and optimize performance.
*   **Why:** These small touches are what elevate a functional site to a professional, premium standard.


---

## Detailed Breakdown

### Stage 1: Ideation & Inspiration
**Tools:**
* Awwwards – Premium site gallery
* Dribbble – Design concepts and trends
* Land-book – Real website gallery
* Pinterest – Visual mood boarding
* Coolors – Color palette extraction and generation
* Google Fonts – Font browsing
* Fontshare – Free fonts by Indian Type Foundry
* Figma – Digital mood board creation
* Notion or Apple Notes – Save references and write brief

**The Steps:**
1. **Define the Emotional Target:** Write down three words that describe how you want the user to feel when they land on your site (e.g., "playful yet trustworthy"). These words become your filter.
2. **Mine for References:** Spend 30–45 minutes on Awwwards, Dribbble, and Land-book or Pinterest. Collect 5–7 screenshots of sites or designs that capture the exact vibe you're after.
3. **Extract the Palette:** Take your strongest reference images and upload them to Coolors (or a similar tool). Save 2–3 potential palettes that emerge.
4. **Identify Typography Patterns:** Note which font categories dominate your references. Save 2–3 font pairings from Google Fonts or Fontshare that match the vibe.
5. **Create the Mood Board:** Build a single folder or Figma file containing your reference screenshots, extracted color palettes, and font pairings all in one place.
6. **Write the One-Page Brief:** Write 3–4 sentences summarizing what you've collected—the vibe, the colors, the typography direction. This brief will guide every decision after this stage.

**Stage 1 Checklist:**
- [ ] I have written down 3 words that describe how I want users to feel
- [ ] I have collected 3–5 reference screenshots that match those words
- [ ] I have extracted 1 color palette from those references (using Coolors)
- [ ] I have chosen 1 primary font and 1 secondary font from Google Fonts
- [ ] I have saved everything in one folder called "stage-1-reference"
- [ ] I have written 3 sentences summarizing the vibe, colors, and fonts

---

### Stage 2: Asset Curation
**Tools:**
* Haikei – Generative SVG backgrounds
* BGJar – Free SVG background patterns
* MeshGradient – Mesh gradient generator
* Hero Patterns – Repeatable SVG patterns
* Gradienta – Multi-layered gradients
* Lucide – Clean line icons
* Radix Icons – Geometric precision icons
* Bootstrap Icons – Large icon library
* Icones – Icon search and comparison
* Open Doodles – Free illustrations
* Undraw – Customizable illustrations
* Humaaans – Mix-and-match people illustrations
* Blush – Customizable illustration platform
* Lordicon – Animated icons
* LottieFiles – Free Lottie animations
* SVG Spinners – Loading indicators

**The Steps:**
1. **Audit Your Needs:** Look at your Stage 1 wireframe sketch or mental layout and list exactly what assets you need (e.g., "Hero background, 12 UI icons, 1 character illustration, 1 loading animation").
2. **Source the Background:** Generate 3–5 background options from Haikei or BGJar that match your color palette. Download as SVGs. Save in a "backgrounds" folder.
3. **Source the Icon Set:** Pick one consistent set (Lucide, Radix, Bootstrap) and download necessary icons as SVGs. Browse Icones to compare styles if unsure.
4. **Source Illustrations:** Find or customize 1–3 illustrations from Open Doodles, Undraw, or Humaaans. Download as SVGs.
5. **Source Animations:** Find 1–2 subtle animations from Lordicon or LottieFiles matching your emotional words. Download as JSON/Lottie or GIFs.
6. **Organize and Document:** Create an "assets" master folder with subfolders: `/backgrounds`, `/icons`, `/illustrations`, `/animations`. Rename every file clearly. List assets and sources in a text file.

**Stage 2 Checklist:**
- [ ] Opened Obsidian vault and created the 02-Assets folder with all required files
- [ ] Listed every asset needed based on Stage 1 brief
**Backgrounds**
- [ ] Generated 3 background options from Haikei, BGJar, or MeshGradient
- [ ] Downloaded as SVG files
- [ ] Renamed clearly (e.g., "hero-gradient-main.svg")
- [ ] Saved in project's assets folder (not just Obsidian)
- [ ] Documented in Backgrounds.md with source and why it fits
**Icons**
- [ ] Chosen one consistent icon set (Lucide, Radix, or Bootstrap)
- [ ] Downloaded all needed icons as SVGs
- [ ] Renamed each clearly (e.g., "icon-arrow-right.svg")
- [ ] Saved in project's assets/icons folder
- [ ] Documented in Icons.md with notes on sizing and color
**Illustrations**
- [ ] Found 1–3 illustrations (Open Doodles, Undraw, Humaaans)
- [ ] Mixed/matched parts if using Humaaans
- [ ] Downloaded as SVGs
- [ ] Renamed clearly
- [ ] Saved in project's assets/illustrations folder
- [ ] Documented in Illustrations.md with placement ideas
**Animations**
- [ ] Found 1–2 subtle animations (Lordicon, LottieFiles)
- [ ] Downloaded as JSON or GIF
- [ ] Renamed clearly (e.g., "animation-button-pulse.json")
- [ ] Saved in project's assets/animations folder
- [ ] Documented in Animations.md with trigger ideas
**Final Organization**
- [ ] Project assets folder contains: `/backgrounds`, `/icons`, `/illustrations`, `/animations`
- [ ] Every file named descriptively (lowercase, no spaces)
- [ ] Obsidian Asset-Inventory.md has complete list
- [ ] Linked each asset back to Stage 1's three words
- [ ] Closed all browser tabs; ready for Stage 3

---

### Stage 3: Structure & Layout
**Tools:**
* Pen and paper – Quick sketching
* Figma – Digital wireframing
* Whimsical – Simple wireframing tool
* Excalidraw – Hand-drawn style wireframes
* Miro – Collaborative whiteboard
* Apple Notes or Notion – Document annotations

**The Steps:**
1. **Map the Content Hierarchy:** List every piece of content that must appear on the page (headline, subheadline, CTA, features, etc.). Prioritize from most to least important to prevent cramming.
2. **Sketch the Wireframe:** Draw rough boxes for each section in order (header, hero, features). Focus purely on content blocks—no colors or fonts. Takes 5–10 mins.
3. **Define Section Purpose:** Label each box with its job (e.g., "Hero section: capture attention"). Ensure every part has a reason; delete if not.
4. **Plan Asset Placement:** Look at Stage 2 assets and assign them to sections directly on the sketch (e.g., "Background X goes in hero").
5. **Annotate Interactions:** Note special behaviors next to each section (e.g., "Header sticks to top on scroll"). Keep to 1–2 interactions per page.
6. **Create the Blueprint Document:** Take a photo/export of the sketch. Below it, list each section with its purpose, assigned assets, and interactions. These are the exact instructions for Stage 4.

**Stage 3 Checklist:**
- [ ] Opened Obsidian vault and created the 03-Layout folder with all required files
- [ ] Opened Wireframe-Notes.md in Obsidian
- [ ] Listed every section needed in order from top to bottom
- [ ] Drawn a rough wireframe for each section (Pen/paper, Apple Notes, Excalidraw, etc.)
- [ ] Saved wireframe image in the 03-Layout folder
- [ ] Labeled each box with what content goes there
- [ ] Opened Section-Breakdown.md and written the purpose of each section
- [ ] Opened Asset-Placement.md and assigned specific Stage 2 assets to specific sections
- [ ] Noted any special interactions for each section
- [ ] Reviewed wireframe confirmed every section has a clear purpose (deleted if not)
- [ ] Updated Master-Brief.md to show Stage 3 as complete
- [ ] Closed sketches; ready for Stage 4

---

### Stage 4: AI-Powered Coding (Antigravity Version)
**Tools:**
* Antigravity (Primary Coding Assistant)
* VS Code / Cursor
* Chrome DevTools

**The Strategy: Atomic Generation**
Instead of a single "make a website" prompt, code is generated section by section. This maintains control, prevents context overflow, and ensures styling matches the blueprint perfectly.

**The Steps:**
1. **Set The Foundation:** Instruct the AI on role, organization, and the section-by-section rule.
2. **Upload Reference:** Provide the Stage 3 wireframe or a visual reference to establish the structural target.
3. **Define Visual Foundation:** Set base CSS variables (primary, secondary, accent, background colors) and font families based on the Stage 1 emotional target.
4. **Build Hero Section:** Prompt the AI for the hero structure, describing the exact content and layout (e.g., "Left side: Heading, Right side: placeholder image. Two columns desktop, stack mobile.").
5. **Build Subsequent Sections:** Repeat the atomic prompting process for Features, Testimonials, Footer, etc. visually verifying each step against the wireframe.
6. **Implement Assets:** Instruct the AI to replace placeholders with the specific assets curated in Stage 2.
7. **Mobile Fixes:** Review the entire site at mobile breakpoints and direct the AI to fix specific stacking or padding issues.
8. **Polish Pass:** Add global hover effects, subtle section transitions, and micro-interactions that align with the core emotional keywords.

**Stage 4 Checklist:**
**Setup**
- [ ] Created a new project in Antigravity
- [ ] Stage 1 brief (colors, fonts, keywords) is open and accessible
- [ ] Stage 2 assets are downloaded and ready
- [ ] Stage 3 wireframe is visible for reference
**Execution**
- [ ] Set foundation prompt: "Act as senior dev, write HTML/CSS section by section, wait for instructions."
- [ ] Uploaded wireframe/layout inspiration
- [ ] Set visual foundation (colors, fonts, vibe)
- [ ] Prompted and verified Hero section
- [ ] Prompted and verified Features section
- [ ] Prompted and verified all remaining sections from the wireframe
- [ ] Replaced all placeholders with actual curated assets from Stage 2
- [ ] Directed specific mobile-responsive fixes
- [ ] Added polish pass (hover effects, transitions)
**Validation**
- [ ] Site matches the three emotional target words
- [ ] Every section from the wireframe exists
- [ ] All assets loaded correctly
- [ ] Scrolling layout is confirmed on both desktop and mobile
- [ ] Master-Brief.md updated to show Stage 4 complete

---

### Stage 5: Integration & Customization (Antigravity Version)
**Tools:**
* SVGOMG – SVG optimization and cleanup
* TinyPNG / Squoosh – Image compression
* Icomoon / Font Squirrel – Icon font / Webfont generator
* Lottie Web Player – Lottie animation integration
* CSS Gradient – Gradient generator
* ColorZilla / WhatFont – Browser extensions

**The Steps:**
1. **Background Integration:** Inject curated SVG backgrounds directly into the HTML or CSS. Adjust viewBox and scaling. Add overlays if text readability is compromised.
2. **Icon Integration:** Swap out placeholder icons with the cohesive SVG set chosen in Stage 2. Enforce consistent sizing and `currentColor` styling.
3. **Illustration Integration:** Place custom illustrations into the layout with appropriate responsive constraints (max-width) and alt text.
4. **Animation Integration:** Add Lottie scripts and JSON files, or inject CSS keyframes. Bind them to specific triggers (hover, scroll, load) established in the blueprint.
5. **Typography & Color Fine-Tuning:** Review headers, body text, and colors against the Stage 1 emotional words. Nudge line-heights, letter-spacing, and accents to achieve premium cohesion.
6. **Spacing, Alignment & Hover States:** Execute a full-page audit for uneven gaps, vertical alignment issues, and mobile padding. Add subtle, consistent hover states to all interactive elements.

**Stage 5 Checklist:**
**Setup**
- [ ] Antigravity project with Stage 4 code is open
- [ ] Stage 2 assets folder is open and ready
- [ ] Stage 3 wireframe is visible for reference
- [ ] Three emotional words from Stage 1 are front of mind
**Integration**
- [ ] Backgrounds integrated correctly (scaling works, text is readable)
- [ ] Placeholder icons replaced with actual SVG icons (sized uniformly)
- [ ] Illustrations placed correctly without breaking layout
- [ ] Animations integrated and triggering correctly (Lottie/CSS)
**Fine-Tuning Pass**
- [ ] Prompted AI to review typography against the 3 emotional words; applied tweaks
- [ ] Prompted AI to review color cohesion; applied subtle tweaks
- [ ] Audited spacing/alignment page-by-page; fixed uneven gaps and margins
- [ ] Added subtle, on-brand hover states to all buttons, links, and cards
**Final Polish & Consistency**
- [ ] Executed Consistency Check (buttons identical, icon sizing uniform, header behavior correct)
- [ ] Visually confirmed entire site matches the Stage 1 emotional target
- [ ] Clicked every interactive element to ensure functionality
- [ ] Confirmed all assets load properly (no broken links)
- [ ] Scrolled through mobile and desktop final views
- [ ] Master-Brief.md updated to show Stage 5 complete
- [ ] Saved/Exported final code

---

### Stage 6: Refinement & Polish
**Tools:**
* BrowserStack / Can I Use – Cross-browser & compatibility
* PageSpeed Insights / Lighthouse – Performance testing
* WebAIM WAVE / axe DevTools – Accessibility
* Contrast Checker – Color validation
* Grammarly / Hemingway – Copy & readability
* Favicon.io – Favicon generator
* Netlify / Vercel / GitHub – Hosting & version control
* Umami / Plausible / Google Analytics – Analytics

**The Steps:**
1. **Cross-Browser Testing:** Test in Chrome, Safari, Firefox. Ensure SVGs and gradients render identically.
2. **Mobile Deep Dive:** Scroll through on an actual phone or emulator. Fix tiny tap targets, overflows, and unreadable text.
3. **Performance Optimization:** Check for unoptimized images, unused CSS, and render-blocking resources.
4. **Accessibility Audit:** Keyboard navigate (check for focus rings), verify alt text, and validate color contrast.
5. **Content Final Pass:** Read all copy out loud. Fix typos, verify links, and ensure the tone still matches the Stage 1 emotional words.
6. **Micro-Interactions Polish:** Inject subtle, brand-aligned interactions (e.g., button lifts, link underlines). Ensure 60fps performance without distraction.
7. **Launch Prep & Deployment:** Export final code, trim unused assets, set up hosting/analytics/favicon, and do a final live smoke test.

**Stage 6 Checklist:**
**Quality Assurance**
- [ ] Antigravity project with Stage 5 code open
- [ ] Three emotional target words visible
- [ ] Cross-Browser Quick Check (Chrome, Safari, Firefox); prompted AI to fix inconsistencies
- [ ] Mobile Deep Dive (checked read sizes, tap targets, overflows); prompted AI for specific mobile fixes
- [ ] Speed Check; prompted AI for 3 performance optimizations and implemented them
- [ ] Accessibility Basics (alt text, contrast, semantic headers); tabbed through to verify focus rings
- [ ] Content Final Pass; read out loud, checked placeholders/links, prompted AI for copy corrections
**Final Polish**
- [ ] Prompted AI for 3 subtle, vibe-appropriate micro-interactions; implemented the best one
- [ ] Triggered AI for "Final Polish Pass" (spacing consistency, smooth animations, no side-scroll)
**Launch Prep**
- [ ] Prompted AI: "I'm ready to launch. Give me final code, asset list, and deployment instructions."
- [ ] Saved all final code to "[project-name]-final"
- [ ] Cleaned up the assets folder of unused files
- [ ] Uploaded to host (Netlify, Vercel, etc.)
- [ ] (Optional) Prompted AI for simple Analytics snippet and added it
- [ ] (Optional) Prompted AI for Favicon code and added it
**The Final Test**
- [ ] Visited live URL and confirmed 1:1 match with development environment
- [ ] Clicked every link on live site
- [ ] Tested live URL on mobile
- [ ] Sent to a friend: "Does this feel [word1], [word2], [word3]?"
- [ ] Master-Brief.md updated to show Stage 6 complete
- [ ] Launch screenshot saved to Obsidian
- [ ] **Project Complete.**
