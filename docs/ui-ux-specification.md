# UI/UX & Design Specification: Brandon Sassin Portfolio
**Project:** Brandon Sassin Portfolio Redesign (`prj_d05cdl8s1n5pm0`)  
**Task ID:** `tsk_xxscq5bvplo33u`  
**Author:** Pixel, UI/UX Designer  
**Date:** December 17, 2026

---

## 1. Executive Summary & Brand Identity ("Oceanic Modernism")

This design specification establishes the comprehensive UI/UX layout, color palette, typography system, component architecture, and interactive states for Brandon Sassin’s professional portfolio (`brandonsassin.com`). 

Drawing inspiration from Virginia Beach's coastal atmosphere—crisp Atlantic waters, golden sunrise horizons, deep twilight skies, and refined minimalist architecture—the portfolio bridges high-end aesthetic appeal with top-tier technical authority. It moves away from static, dated resume templates toward an immersive, bento-grid modular experience that showcases Brandon's expertise in AI systems, full-stack engineering, and technical leadership.

---

## 2. Design System & Tokens

### 2.1 Color Palette ("Atlantic Dark Mode")
The color system is engineered around deep oceanic navy backgrounds paired with luminous cyan and electric blue highlights, symbolizing data flow and coastal light refraction.

| Token Name | Hex Value | Tailwind Class | Usage / Context |
| :--- | :--- | :--- | :--- |
| **Background Primary** | `#030712` | `bg-gray-950` / custom `#030712` | Deepest ocean trench base background |
| **Surface Card** | `#0b1329` | custom `#0b1329` | Bento cards, experience modals, navigation bar background |
| **Surface Card Hover**| `#111c3b` | custom `#111c3b` | Hover state for interactive cards |
| **Border Muted** | `rgba(6, 182, 212, 0.15)` | `border-cyan-500/15` | Subtle container borders with ocean glow |
| **Border Active** | `rgba(6, 182, 212, 0.50)` | `border-cyan-500/50` | Focused or hovered card borders |
| **Accent Primary** | `#06b6d4` | `text-cyan-400` / `bg-cyan-500` | Ocean Light / Primary interactive states & badges |
| **Accent Secondary** | `#3b82f6` | `text-blue-500` / `bg-blue-600` | Deep Atlantic / Gradient highlights |
| **Text Primary** | `#f8fafc` | `text-slate-50` | High-contrast headline text |
| **Text Muted** | `#94a3b8` | `text-slate-400` | Body copy, secondary metadata |
| **Glow Effect** | `rgba(6, 182, 212, 0.12)` | `shadow-[0_0_50px_rgba(6,182,212,0.12)]` | Ambient background radial glow |

### 2.2 Typography System
Brandon's portfolio uses a clean, authoritative type scale optimized for legibility and modern developer aesthetics.

* **Headings (Display & Section Titles):** `Inter` or `Plus Jakarta Sans`, Weights 600 (Semibold), 700 (Bold), 800 (Extrabold). Tight letter spacing (`tracking-tight`).
  * *Hero Title:* `clamp(2.5rem, 5vw, 4.5rem)` with leading 1.1.
  * *Section Header:* `text-3xl md:text-4xl font-bold tracking-tight`.
* **Body Copy:** `Inter`, Weight 400 (Regular) and 500 (Medium).
  * *Base Body:* `text-base text-slate-300 leading-relaxed`.
* **Technical Code & Metadata:** `JetBrains Mono` or `Fira Code`, Weight 500.
  * *Badges & Timestamps:* `font-mono text-xs text-cyan-400 bg-cyan-950/50 border border-cyan-800/50 px-2.5 py-1 rounded-md`.

---

## 3. Section-by-Section UI Specifications & Wireframes

### 3.1 Global Navigation Header (`Navbar`)
* **Layout:** Fixed top floating glassmorphism pill (`backdrop-blur-md bg-gray-950/80 border border-cyan-500/20 rounded-full mx-auto max-w-5xl mt-4 px-6 py-3 z-50 flex items-center justify-between`).
* **Left:** Brand monogram / logo (`BS.` in bold cyan font with subtle gradient glow).
* **Center (Desktop):** Navigation links with smooth scroll targets (`#about`, `#experience`, `#skills`, `#projects`, `#contact`). Hover state: `text-cyan-400 transition-colors`.
* **Right:** Quick CTA button ("Let's Talk" linking to `#contact`) + Mobile hamburger menu toggle.

### 3.2 Hero Section (`Hero`)
* **Background:** Looping high-definition Virginia Beach ocean wave video (`object-cover w-full h-full opacity-25 mix-blend-luminosity`) overlaid with a radial gradient fade (`bg-gradient-to-b from-gray-950/60 via-gray-950/90 to-gray-950`).
* **Content Stack (Centered or Left-Aligned Editorial):**
  1. **Status Badge:** `[●] Available for Select Roles & Strategic Projects` (animated pulsing green/cyan dot, pill badge).
  2. **Main Headline:** *"Engineering Intelligent Systems & Scalable Web Architecture"* (kinetic typography fade-in).
  3. **Sub-headline / Bio intro:** *"Full-Stack Software Engineer & AI Integrator based in Virginia Beach, VA. Building high-performance digital experiences with modern web technologies."*
  4. **Action Buttons:** 
     * Primary CTA: `Explore Work` (Solid Cyan background `#06b6d4`, dark text, hover glow).
     * Secondary CTA: `Download Resume` (Outlined slate/cyan with download icon).

### 3.3 Bento Grid Overview (`About & Quick Stats`)
* **Layout:** 4-card Asymmetric Bento Grid (`grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4`).
  * **Card 1 (Bio & Roots - Span 2 cols):** Highlights Brandon's background, passion for coastal living in Virginia Beach, and engineering philosophy.
  * **Card 2 (Location / Timezone):** Interactive map/radar visual pin showing `Virginia Beach, VA (EST)`.
  * **Card 3 (Core Philosophy):** *"Clean Code, Scalable Systems, User-Centric Design."*
  * **Card 4 (Key Metrics):** Years of professional experience, systems architected, and AI/Full-stack proficiency indicators.

### 3.4 Professional Experience Timeline (`Experience`)
* **Layout:** Vertical timeline with glowing node indicators (`border-l-2 border-cyan-500/30 pl-6 ml-4 space-y-12`).
* **Card Design:** Each role presented in a structured surface card (`bg-[#0b1329] border border-cyan-900/40 rounded-xl p-6 hover:border-cyan-500/50 transition-all`).
* **Content Structure per Role:**
  * **Role Title & Company:** Bold white headline with company name and location (`Virginia Beach, VA` / remote).
  * **Date Range:** Monopill tag (`font-mono text-xs text-cyan-400`).
  * **Quantified Achievements:** Bullet points emphasizing performance gains, system scalability, and leadership impact.
  * **Tech Stack Pills:** Small tags for tools used (e.g., `React`, `TypeScript`, `Node.js`, `Python`, `AWS`).

### 3.5 Skills & Tech Stack Matrix (`Skills`)
* **Layout:** Categorized grid tabs (`AI & Machine Learning`, `Frontend Architecture`, `Backend & Cloud`, `Tools & Practices`).
* **Visuals:** Icon + Tech Label in sleek glass cards with subtle border highlight on hover.

### 3.6 Projects Section with Prominent Placeholders (`Projects`)
* **Layout:** 3-column responsive grid (`grid grid-cols-1 md:grid-cols-3 gap-6`).
* **Card Design:** 
  * **Thumbnail Area:** 16:9 aspect ratio container with subtle ocean gradient or abstract tech pattern (`bg-gradient-to-br from-cyan-950 to-blue-950 border border-cyan-500/20 rounded-lg`).
  * **Badge:** `[Placeholder / Case Study Coming Soon]` badge centered or top-right.
  * **Project Title:** E.g., *"Enterprise AI Workflow Automation"* or *"Coastal Real Estate Platform"*.
  * **Description:** 2-line summary of problem and technical stack.
  * **Action Links:** Disabled or preview buttons ("Coming Q1 2027" / "View Repository").

### 3.7 Contact & Footer (`Contact`)
* **Layout:** Split layout (Left: Direct contact details & social links; Right: Sleek message inquiry form).
* **Social Links:** GitHub, LinkedIn, Email (`brandon@brandonsassin.com`), Location (Virginia Beach, VA).
* **Footer:** Copyright © 2026 Brandon Sassin. Built with Pixel & Forge. All rights reserved.

---

## 4. Deliverable Hand-Off for Forge
This UI/UX specification provides all necessary tokens, layout structures, and design guidelines for Forge to implement the responsive Tailwind CSS / Next.js components for Brandon Sassin's portfolio site.
