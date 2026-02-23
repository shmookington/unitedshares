# Stage 3: Master Structural Blueprint

*This document serves as the exact instruction manual for Stage 4. No coding happens until this is approved.*

## 1. Content Hierarchy (Top to Bottom)
1. **The Entrance (Hero Segment 1):** Capturing attention immediately with establishing text and the heavy foreground archway.
2. **The Hall of Wealth (Hero Segment 2):** Building desire and immersion as the user scrolls into the midground.
3. **The Inner Sanctum / Core Value (Hero Segment 3):** Delivering the primary message/CTA as the user reaches the background crest wall.
4. **Property Search (IGX):** A sleek, high-end search interface allowing users to explore real estate directly.
5. **The Portfolio / Developments (Standard Section):** Showcasing properties (BLISS, La Vista, Palazzo Del Lago) with clean, minimalist cards.
6. **The Services (Standard Section):** A crisp, architectural grid detailing core offerings ("Real Estate Brokerage", "Investments").
7. **The Legacy (About Us):** Establishing trust and telling the story of the United Shares brand.
8. **Growth & Opportunity:** Presenting paths for professionals ("Become Our Agent", "Real Estate School").
9. **FAQ:** An elegant, minimalist accordion for frequently asked questions.
10. **The Footer (Contact Us):** Minimalist contact forms, addresses, and global anchors.

---

## 2. Wireframe & Section Purpose

### Section A: The Manor Parallax (The Hero Experience)
* **Purpose:** Immersive, emotional hook. Make the user feel like they are physically entering the world of United Shares. Absolute sovereignty.
* **Layout Blocks:** A single, massive 300vh scrolling section that pins the camera and moves elements around it.
* **Asset Placement:**
    * **Foreground:** `layer-1.png` (The Archway) scales up and vanishes off-screen as the user scrolls down.
    * **Midground:** `layer-2.png` (The Hallway) scales up slowly, acting as the transition space.
    * **Background:** `layer-3.png` (The Crest Wall) fades in and holds firm at the end of the scroll.
* **Interactions:** Scroll-linked CSS `transform: scale()` to simulate walking forward. Text fades in and out at specific scroll depths.

### Section B: Property Search (IGX)
* **Purpose:** Immediate utility for buyers and investors.
* **Layout Blocks:** A wide, cinematic search bar or filter grid with dark glassmorphism effects.
* **Asset Placement:** Search icon `<Search>`, subtle glowing borders on input fields.
* **Interactions:** Smooth expand/collapse on filters, instant feedback on keystrokes.

### Section C: The Portfolio (Developments)
* **Purpose:** Tangible proof of wealth. Showcasing the ultra-luxury physical properties.
* **Layout Blocks:** 3-column grid (desktop) switching to a 1-column stack (mobile). Clean, dark cards.
* **Asset Placement:** Minimal UI structure. Text-heavy with crisp Lucide icons (e.g., `<Building>`, `<MapPin>`).
* **Interactions:** Cards lift slightly (1-2px) and receive a subtle Champagne Gold border glow on hover.

### Section D: Core Services & Brokerage
* **Purpose:** Establishing authority in "Real Estate Brokerage" and "Investments".
* **Layout Blocks:** Asymmetric, architectural grid on a stark Obsidian Black background. 
* **Asset Placement:** Sharp, geometric iconography paired with the ultra-clean Sans-Serif body font.
* **Interactions:** Text opacity shifts from `0.6` to `1.0` when hovered.

### Section E: The Legacy (About Us) & Growth
* **Purpose:** Storytelling and recruitment ("Become Our Agent", "Real Estate School").
* **Layout Blocks:** split 50/50 layout (text vs. abstract visual/typography) for About Us, followed by functional cards for the Agent/School links.
* **Asset Placement:** Stark typography and high-contrast layouts.
* **Interactions:** Subtle fade-in on scroll trigger.

### Section F: FAQ & Footer (Contact Us)
* **Purpose:** Answering questions and closing the loop.
* **Layout Blocks:** Accordion list for FAQ, leading directly into a 2-column footer with contact details.
* **Asset Placement:** United Shares logo mark, subtle Luxury Burgundy accent line. `<ChevronDown>` icons for accordion.
* **Interactions:** Smooth height transitions on accordion open/close.

---
*Status: Ready for user review.*
