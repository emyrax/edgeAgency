rread  the /asset/edge_agent_docs.docx to full understant the brand 
 

Fast-moving startups do not always need a bigger ops team. They need a clearer way to automate onboarding, access requests, approvals, provisioning, and routine IT operations without adding more operational overhead🔥

For Zenith, we designed and built an AI ops automation landing page through our AI-native design-to-build workflow. The website explains how autonomous agents can support IT, HR, and startup workflows through clear product storytelling, integration sections, security signals, comparison blocks, workflow visuals, and a direct demo flow. The result is a product website that makes a complex automation platform feel clear, credible, and ready to scale..



strictly fully analye every details of the videos an fie uploaded in the ./asset folder they are very useful. you are a highly paid silicon valley ai brand and ui and ui , web developer team the first mp4 is the whole sturucture , animations and feel of the website , the second is the branded concept fo the website to be dynamic and in from of story telling as users scroll through the thrid image is the website logo and the last video decribles the hero section of the website . this is the brand theme :/* CSS HEX */

--#2f4d77: #2f4d77;

--#58697c: #58697c;

--#2f62a1: #2f62a1;

--#1c222f: #1c222f;

--#a1b0b6: #a1b0b6;

--#3b4653: #3b4653;

--#9bd6eb: #9bd6eb;

--#618eaf: #618eaf;

--#7b8c98: #7b8c98;



/* SCSS HEX */

$#2f4d77: #2f4d77;

$#58697c: #58697c;

$#2f62a1: #2f62a1;

$#1c222f: #1c222f;

$#a1b0b6: #a1b0b6;

$#3b4653: #3b4653;

$#9bd6eb: #9bd6eb;

$#618eaf: #618eaf;

$#7b8c98: #7b8c98;



/* SCSS RGB */

$#2f4d77: rgba(47,77,119,1);

$#58697c: rgba(88,105,124,1);

$#2f62a1: rgba(47,98,161,1);

$#1c222f: rgba(28,34,47,1);

$#a1b0b6: rgba(161,176,182,1);

$#3b4653: rgba(59,70,83,1);

$#9bd6eb: rgba(155,214,235,1);

$#618eaf: rgba(97,142,175,1);

$#7b8c98: rgba(123,140,152,1);. write a full detailed insturction and docs.md file to instruct a ai code agent to implement every detail of this

Python
def create_docs():
    content = """# System Architecture and Implementation Guide: emyrax AI Web Platform

## 1. Overview and Engineering Standards
This document serves as the absolute source of truth for the AI coding agent assigned to build the new **emyrax** digital platform. The experience is designed to be a premium, high-performance, dark-themed storytelling interface that positions the brand as a top-tier Silicon Valley AI entity. 

The application must be built using **React, Vite, TypeScript, and GSAP**, leveraging Vercel for deployment. 

## 2. Global Design System

### 2.1 Color Palette
Implement the following custom color properties globally. These dictate the entire dark-mode aesthetic, glowing accents, and glassmorphism borders:

```css
:root {
  --base-dark: #1c222f;
  --panel-bg: #3b4653;
  --text-primary: #a1b0b6;
  --text-muted: #7b8c98;
  --accent-blue-light: #9bd6eb;
  --accent-blue-mid: #618eaf;
  --primary-blue: #2f62a1;
  --secondary-blue: #2f4d77;
  --tertiary-blue: #58697c;
}
2.2 Typography & UI Elements
Fonts: Use a modern, highly legible geometric sans-serif (e.g., Inter or Geist).

Borders & Cards: Use 1px solid borders with rgba(155, 214, 235, 0.1) (derived from --accent-blue-light) and heavy background blurs (backdrop-filter: blur(16px)) for all overlapping cards.

Brand Asset: The primary logo (channels4_profile.jpg) is a metallic, circuit-styled emblem with a subtle cyan/blue glow. This must be placed in the top-left of the navigation, utilizing a drop-shadow CSS filter to match the --accent-blue-light glow.

3. Section-by-Section Implementation Instructions
3.1 The Hero Section (Ref: "Orbyte" structure)
Navigation: Sticky header, glassmorphic background. Logo on the left. Centered links (Platform, Solutions, Developers, Resources). Right-aligned CTA button ("Get Started").

Centerpiece (3D Canvas): Implement a React Three Fiber <Canvas> containing a glowing particle sphere. The sphere must slowly rotate on the Y-axis. The particles should map to the --accent-blue-light and --primary-blue colors.

Typography: Massive, bold headline: WHERE DATA ✦ MEETS BUSINESS WITH INTELLIGENT. Ensure the ✦ icon glows using a text-shadow effect.

Trust Bar: A horizontal scrolling marquee at the bottom of the viewport featuring grayscale SVG logos of integrated platforms (e.g., GitHub, Notion, AWS).

3.2 Scroll Storytelling & Dynamic Reveals (Ref: "TI" structure)
Interaction Model: As the user scrolls past the hero, use GSAP ScrollTrigger to pin the section and horizontally slide through value propositions.

Visuals:

Massive background text (INTELLIGENT SOLUTIONS FOR MODERN BRANDS) that translates left/right on scroll.

Overlapping glassmorphic cards containing statistics (e.g., "680+ Projects").

Use GSAP power3.out easing for all translate and opacity animations.

3.3 Interactive Dashboard & Features (Ref: "Zenith" structure)
Metrics Grid: Create a CSS Grid layout with 4 cards displaying dynamic metrics (90%, 10h, 5m, 2x). Include a pulsating green status dot (<div class="animate-pulse bg-green-500 rounded-full h-2 w-2"></div>) on each card.

Terminal/OS Mockup: Build a highly detailed, interactive macOS-style window mockup.

Left Sidebar: Navigation items (Inbox, Automations, IT Operations).

Main View: Render a mock onboarding workflow (e.g., "Onboard new VP of Engineering").

Animation: Use Framer Motion or GSAP to sequence typing animations in the prompt box, followed by staggered fade-ins of the automated tasks (Create GitHub user, Create Grafana user).

Bento Box Grid: Below the interactive demo, implement a bento-box style layout comparing legacy tools to the new platform. Use subtle gradient borders that activate on :hover.

3.4 Integration Ecosystem
Architecture: A dense grid of pills/badges representing connected applications (ServiceNow, Jira, Slack, AWS).

Animation: Use a continuous, slow CSS infinite scroll (marquee) for these rows.

4. Technical Execution Directives for the AI Agent
Repository Setup: Initialize Vite with React + TypeScript. Install gsap, framer-motion, three, @react-three/fiber, @react-three/drei, and lucide-react (for icons).

State Management: Use standard React hooks. No heavy global state (Redux) is needed; rely on Context if theme toggling is implemented later.

Animation Hook: Create a custom useScrollFadeIn hook leveraging GSAP ScrollTrigger to apply consistent y: 50, opacity: 0 -> 1 animations to all section headers and cards.

Performance:

Ensure the 3D particle sphere halts rendering when scrolled out of view using framer-motion's useInView or an Intersection Observer.

Use WebP/AVIF for all background textures.
"""
with open('docs.md', 'w') as f:
f.write(content)
return "docs.md created successfully"

print(create_docs())


```text?code_stdout&code_event_index=1
docs.md created successfully

Your implementation guide and architecture document is ready.

MD icon
docs
 MD 
Open
The document contains explicit instructions for the AI coding agent, detailing the component structure, the specific color palette integration, the 3D particle hero section, and the GSAP scroll-storytelling animations required to achieve this premium tier web experience.


.

Gemini is AI and can make mistakes.

# System Architecture and Implementation Guide: emyrax AI Web Platform

## 1. Overview and Engineering Standards
This document serves as the absolute source of truth for the AI coding agent assigned to build the new **emyrax** digital platform. The experience is designed to be a premium, high-performance, dark-themed storytelling interface that positions the brand as a top-tier Silicon Valley AI entity. 

The application must be built using **React, Vite, TypeScript, and GSAP**, leveraging Vercel for deployment. 

## 2. Global Design System

### 2.1 Color Palette
Implement the following custom color properties globally. These dictate the entire dark-mode aesthetic, glowing accents, and glassmorphism borders:

```css
:root {
  --base-dark: #1c222f;
  --panel-bg: #3b4653;
  --text-primary: #a1b0b6;
  --text-muted: #7b8c98;
  --accent-blue-light: #9bd6eb;
  --accent-blue-mid: #618eaf;
  --primary-blue: #2f62a1;
  --secondary-blue: #2f4d77;
  --tertiary-blue: #58697c;
}
```

### 2.2 Typography & UI Elements
*   **Fonts:** Use a modern, highly legible geometric sans-serif (e.g., *Inter* or *Geist*).
*   **Borders & Cards:** Use 1px solid borders with `rgba(155, 214, 235, 0.1)` (derived from `--accent-blue-light`) and heavy background blurs (`backdrop-filter: blur(16px)`) for all overlapping cards.
*   **Brand Asset:** The primary logo (`channels4_profile.jpg`) is a metallic, circuit-styled emblem with a subtle cyan/blue glow. This must be placed in the top-left of the navigation, utilizing a drop-shadow CSS filter to match the `--accent-blue-light` glow.

---

## 3. Section-by-Section Implementation Instructions

### 3.1 The Hero Section (Ref: "Orbyte" structure)
*   **Navigation:** Sticky header, glassmorphic background. Logo on the left. Centered links (Platform, Solutions, Developers, Resources). Right-aligned CTA button ("Get Started").
*   **Centerpiece (3D Canvas):** Implement a React Three Fiber `<Canvas>` containing a glowing particle sphere. The sphere must slowly rotate on the Y-axis. The particles should map to the `--accent-blue-light` and `--primary-blue` colors.
*   **Typography:** Massive, bold headline: `WHERE DATA ✦ MEETS BUSINESS WITH INTELLIGENT`. Ensure the `✦` icon glows using a text-shadow effect.
*   **Trust Bar:** A horizontal scrolling marquee at the bottom of the viewport featuring grayscale SVG logos of integrated platforms (e.g., GitHub, Notion, AWS).

### 3.2 Scroll Storytelling & Dynamic Reveals (Ref: "TI" structure)
*   **Interaction Model:** As the user scrolls past the hero, use **GSAP ScrollTrigger** to pin the section and horizontally slide through value propositions.
*   **Visuals:** 
    *   Massive background text (`INTELLIGENT SOLUTIONS FOR MODERN BRANDS`) that translates left/right on scroll.
    *   Overlapping glassmorphic cards containing statistics (e.g., "680+ Projects").
    *   Use GSAP `power3.out` easing for all translate and opacity animations.

### 3.3 Interactive Dashboard & Features (Ref: "Zenith" structure)
*   **Metrics Grid:** Create a CSS Grid layout with 4 cards displaying dynamic metrics (90%, 10h, 5m, 2x). Include a pulsating green status dot (`<div class="animate-pulse bg-green-500 rounded-full h-2 w-2"></div>`) on each card.
*   **Terminal/OS Mockup:** Build a highly detailed, interactive macOS-style window mockup. 
    *   *Left Sidebar:* Navigation items (Inbox, Automations, IT Operations).
    *   *Main View:* Render a mock onboarding workflow (e.g., "Onboard new VP of Engineering").
    *   *Animation:* Use Framer Motion or GSAP to sequence typing animations in the prompt box, followed by staggered fade-ins of the automated tasks (Create GitHub user, Create Grafana user).
*   **Bento Box Grid:** Below the interactive demo, implement a bento-box style layout comparing legacy tools to the new platform. Use subtle gradient borders that activate on `:hover`.

### 3.4 Integration Ecosystem
*   **Architecture:** A dense grid of pills/badges representing connected applications (ServiceNow, Jira, Slack, AWS).
*   **Animation:** Use a continuous, slow CSS infinite scroll (marquee) for these rows.

---

## 4. Technical Execution Directives for the AI Agent

1.  **Repository Setup:** Initialize Vite with React + TypeScript. Install `gsap`, `framer-motion`, `three`, `@react-three/fiber`, `@react-three/drei`, and `lucide-react` (for icons).
2.  **State Management:** Use standard React hooks. No heavy global state (Redux) is needed; rely on Context if theme toggling is implemented later.
3.  **Animation Hook:** Create a custom `useScrollFadeIn` hook leveraging GSAP ScrollTrigger to apply consistent `y: 50, opacity: 0 -> 1` animations to all section headers and cards.
4.  **Performance:** 
    *   Ensure the 3D particle sphere halts rendering when scrolled out of view using `framer-motion`'s `useInView` or an Intersection Observer.
    *   Use WebP/AVIF for all background textures.
docs.md
Displaying docs.md.