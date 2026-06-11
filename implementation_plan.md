# Cinematic Landing Page for MSI Vector 16 HX AI

This document outlines the architecture and implementation steps for building the ultra-premium, cinematic scrollytelling landing page using Next.js 14, Tailwind CSS, and Framer Motion.

## User Review Required

> [!IMPORTANT]
> The target image sequence directory contains 240 frames (`ezgif-frame-001.jpg` to `ezgif-frame-240.jpg`), though the prompt mentioned a "120-frame image sequence". I will assume we should use all 240 frames for smoother interpolation, mapping the 0-100% scroll progress across all 240 frames. Let me know if you only want exactly 120 frames used.
>
> Additionally, I will bootstrap a new Next.js 14 App Router project in the `d:/AI DEVELOPMENT/3D_website_laptop` directory (which currently only contains the frames).

## Open Questions

> [!NOTE]
> 1. Do you want me to copy the frames into the `public` folder of the new Next.js project during the setup phase so they can be easily loaded via the Next.js static file server?
> 2. Do you have a preference for `npm`, `yarn`, `pnpm`, or `bun` for project setup? I'll default to `npm`.

## Proposed Changes

### Setup and Configuration

#### [NEW] `npx create-next-app@latest .`
- Initialize the Next.js 14 app directly in the target directory with Tailwind CSS.

#### [MODIFY] `tailwind.config.ts`
- Add custom colors (e.g., `#050505`, `#0A0A0C`, `#FF003D`, `#00D6FF`).
- Add typography settings for the selected fonts (Inter/SF Pro).

#### [NEW] `package.json`
- Add `framer-motion` to dependencies.

### Core Components

#### [NEW] `components/Navbar.tsx`
- Apple-style ultra-minimal sticky top nav.
- Framer Motion used to fade it in after a slight scroll.

#### [NEW] `components/CanvasSequence.tsx`
- HTML5 Canvas component that loads all frames (001 to 240) into memory.
- Uses `requestAnimationFrame` and a scroll listener (or Framer Motion's `useScroll`) to draw the correct frame based on the vertical scroll progress.
- Sticky positioning (`position: sticky; top: 0; height: 100vh`) to remain locked in the viewport.

#### [NEW] `components/ScrollSections.tsx`
- Container for all the text overlays and storytelling beats.
- 5 main scroll beats:
  1. 0–15%: Hero / Intro
  2. 15–40%: Engineering Reveal
  3. 40–60%: AI & Processing Power
  4. 60–75%: GPU & Visual Performance
  5. 75–88%: Cooling & Sustained Performance
  6. 88–95%: Storage, Memory & Complete System Flow
  7. 95–100%: Reassembly & CTA
- Text overlays use Framer Motion to fade, slide, and scale based on scroll position.

### Pages

#### [MODIFY] `app/page.tsx`
- The main landing page integrating `Navbar`, `CanvasSequence`, and `ScrollSections`.
- The layout will have a very tall height (e.g., `450vh` or `500vh`) to allow continuous scrolling through the sequence.

#### [MODIFY] `app/globals.css`
- Core CSS resetting, dark theme overrides, and hiding scrollbars if necessary.

## Verification Plan

### Automated Tests
- Build process: `npm run build` to verify no compilation errors.

### Manual Verification
- Run `npm run dev` and test the scroll behavior, text animations, and Canvas drawing performance in the browser.
- Verify the frame edge blending is invisible against the `#050505` background.
