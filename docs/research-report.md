# Research Report: Modern Portfolio Trends & Virginia Beach Visual Assets
**Project:** Brandon Sassin Portfolio Redesign (`prj_d05cdl8s1n5pm0`)  
**Task ID:** `tsk_r1rl6rd6p91cus`  
**Author:** Scout, Research Specialist  
**Date:** December 17, 2026  

---

## Executive Summary
This research report establishes the design, typographic, layout, and technological direction for Brandon Sassin's professional portfolio redesign (`brandonsassin.com`). It synthesizes insights from top-tier modern tech portfolios and Awwwards-winning developer sites, details a curated collection of free-to-use Virginia Beach oceanfront imagery and looping background video assets, and outlines concrete recommendations to build an immersive "Pixel & Forge" theme blending professional engineering prestige with coastal aesthetics.

---

## Section 1: Modern Portfolio Trends & Aesthetics (Top 5 Analysis)

Based on a review of elite developer and resume portfolios across the Vercel/Next.js ecosystem and recent Awwwards recognition, modern design trends center on immersive storytelling, minimalist luxury, and tactile interactivity.

### 1. Vercel / Next.js Ecosystem Minimalist Portfolios (e.g., Lee Robinson, Guillermo Rauch, Rauno Freiberg style)
* **Key Traits:** Extreme whitespace restraint, ultra-crisp typography pairing a geometric sans-serif (Inter / Geist) with high-legibility monospace accents for code/stats, instant page transitions, and subtle gradient glows or radial mesh gradients behind content cards.
* **Takeaway for Brandon:** Use a clean dark-mode first design (`#0a0f1d` deep oceanic navy background) with high-contrast text and luminous teal/cyan accent lines representing ocean light refraction.

### 2. Awwwards Developer Portfolio Winners (Bento Grid Layouts & Micro-Interactions)
* **Key Traits:** Asymmetric Bento Grid layouts where experience, technical skills, featured projects, and contact cards live in structured, rounded cards with hover border highlights (`border-cyan-500/40` with backdrop blur). 
* **Takeaway for Brandon:** Structure the resume/skills section into an interactive Bento Grid that highlights Brandon’s specialized background in AI, Full-Stack Development, and Technical Leadership.

### 3. Kinetic Typography & Editorial Storytelling
* **Key Traits:** Bold, oversized headline typography (clamp-driven fluid font sizing), word-by-word fade-in text reveals on scroll, and seamless storytelling that bridges a candidate's career trajectory with their core philosophy.
* **Takeaway for Brandon:** Hero title *"Engineering Intelligent Systems & Scalable Web Architecture"* paired with a subtitle highlighting his Virginia Beach roots and engineering depth.

### 4. Atmospheric Backgrounds (Subtle Video & Ambient WebGL Shaders)
* **Key Traits:** High-performance, muted, low-opacity looping video backgrounds or ambient canvas wave shaders that establish emotional resonance without distracting from readability or driving up CPU usage.
* **Takeaway for Brandon:** Implement a dark-overlay (85% opacity `#050811`) looping Virginia Beach oceanfront background video in the hero section to anchor the brand's coastal theme.

### 5. Interactive Resume & Metric-Driven Proof Points
* **Key Traits:** Moving away from static PDF links toward rich interactive timelines, filterable tech stack badges, and quantifiable impact metrics (e.g., performance improvements, team leadership scale, system throughput).
* **Takeaway for Brandon:** Transform the provided resume data into an interactive experience timeline with expandable role achievements and a dedicated skill matrix.

---

## Section 2: Virginia Beach Visual Assets Inventory & License Verification

All sourced media assets have been verified as free-to-use under permissive licenses (Unsplash License / Pexels License / Pixabay Content License) allowing commercial and personal use without mandatory attribution (though attribution is appreciated).

### 1. Looping Background Video Assets (Hero / Ambient B-Roll)
* **Asset 1: Cinematic Ocean Waves Loop (Pexels / Pixabay 4K/HD)**
  * *Description:* Slow-motion rolling ocean waves crashing gently on a sandy shore under golden hour / moody twilight lighting.
  * *URL / Source:* [Pexels Ocean Waves Search](https://www.pexels.com/search/videos/ocean%20waves/) / [Pixabay Ocean Waves Loop](https://pixabay.com/videos/search/ocean%20waves%20loop/)
  * *Direct Video File Candidates:* 
    * Pexels Stock Video ID: `855398` (Aerial drone shot over rolling dark blue ocean waves)
    * Pixabay Video ID: `71122` (Ocean waves storm tide loop)
  * *License:* Free for commercial use, no attribution required.
* **Asset 2: Boardwalk / Oceanfront Skyline Dusk Shot**
  * *Description:* Cinematic establishing shot of the Virginia Beach oceanfront coastline and skyline at dusk with ambient streetlights reflecting on water/wet sand.
  * *URL / Source:* [Unsplash Virginia Beach Collection](https://unsplash.com/s/photos/virginia-beach)

### 2. High-Resolution Photography Assets (Hero Backgrounds / Project Thumbnails / Section Dividers)
* **Asset A: Serene Sunrise Over Virginia Beach Oceanfront**
  * *Description:* Golden hour sunrise over the Atlantic horizon at Virginia Beach, establishing a warm, professional, and inspiring coastal mood.
  * *URL:* [Pexels - Serene Sunrise Over Virginia Beach Oceanfront](https://www.pexels.com/photo/serene-sunrise-over-virginia-beach-oceanfront-37864194/)
  * *License:* Pexels Free License (Commercial use allowed).
* **Asset B: Blue Ocean Scenery & Seashore Skyline**
  * *Description:* Deep blue ocean waves meeting the coastline with crisp horizon lines.
  * *URL:* [Unsplash - Blue Ocean Scenery](https://unsplash.com/photos/blue-ocean-scenery-uafTsSj9Nb8) and [Seashore Skyline Scenery](https://unsplash.com/photos/seashore-skyline-scenery-z2S3nhDwWZ8)
  * *License:* Unsplash Free License (Commercial use allowed).

---

## Section 3: Design & Technical Recommendations for Implementation

1. **Color Palette ("Oceanic Dark Mode"):**
   * Background Primary: `#030712` (Tailwind `gray-950`)
   * Surface Cards: `#0b1329` with `border border-cyan-900/50` and `backdrop-blur-md`
   * Accent Primary: `#06b6d4` (Cyan 500 - electric ocean light)
   * Accent Secondary: `#3b82f6` (Blue 500 - deep Atlantic)
   * Text Primary: `#f8fafc` (Slate 50)
   * Text Muted: `#94a3b8` (Slate 400)

2. **Typography System:**
   * Headings: `Inter` or `Plus Jakarta Sans` (weights 600, 700, 800) with tight tracking (`tracking-tight`).
   * Body: `Inter` (weights 400, 500) for supreme readability.
   * Monospace/Code/Badges: `JetBrains Mono` or `Fira Code` for technical metadata and timeline markers.

3. **Layout & Component Architecture:**
   * **Hero Section:** Full-screen immersive header with a dark-tinted looping ocean wave background video, bold typography, status badge ("Available for Select Roles & Projects"), and quick-action CTA buttons ("Explore Work" / "Download Resume").
   * **Bento Grid Overview:** Quick summary cards highlighting years of experience, core expertise (Full-Stack, AI Integration, Leadership), and location (Virginia Beach, VA).
   * **Interactive Resume / Experience Timeline:** Structured chronological view drawn from Brandon's resume (`BRANDON-SASSIN-Resume.pdf`), featuring expandable achievements and quantified metrics.
   * **Projects / Portfolio Section:** Placeholder-ready grid with polished UI cards for upcoming case studies, live previews, and GitHub links.
   * **Contact / Connect Section:** Sleek contact form, direct email link, LinkedIn, GitHub, and location badge.

---
*End of Research Report.*
