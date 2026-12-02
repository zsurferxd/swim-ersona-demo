---
version: 1
slug: "src-app-jsx"
primary_target: "src/App.jsx"
related_targets:
  - "src/components/LandingPage.jsx"
  - "src/components/LoginPage.jsx"
  - "src/components/PortalShell.jsx"
  - "src/components/portals/MemberPortal.jsx"
  - "src/components/portals/CoachPortal.jsx"
  - "src/components/portals/StaffPortal.jsx"
  - "src/components/portals/OwnerPortal.jsx"
---

# Surface Brief — Ersona Swim School (`/`)

- **Scope & Mode:** Combined Persuade landing profile (`LandingPage.jsx`), accessible Demo Login (`LoginPage.jsx`), and Operate 4-role management workspace (`MemberPortal.jsx`, `CoachPortal.jsx`, `StaffPortal.jsx`, `OwnerPortal.jsx`) sharing live `localStorage` state. Member and Coach ship mobile-focused stacked card flows on narrow screens and distinct two-column master-detail / split-desk layouts on desktop. Only Owner and Staff can edit swimmer schedules; Members request schedule changes via Admin Chat.
- **Audience & Job:** Families registering children or themselves, coaches marking poolside attendance, staff assigning coaches and answering chats, and owners tracking package revenue.
- **Proof & Constraints:** Six exact tuition packages and eight learning benefits transcribed from the user's pricing poster; zero fake reviews, zero fake customer counts; bilingual `ID / EN` switcher; `Live Demo · Ersona` attribution linking to `ersona.site` and WhatsApp `0895629460463`.

## Direction contract

- **THESIS:** Ersona's editorial light architecture paired with deep pool-teal actions delivers a calm, verifiable swim club profile that opens directly into four connected operational role portals without a single dead control.
- **OWN-WORLD:** Single light theme (`#FFFFFF` canvas, `#F4F4F5` band surfaces, `#121512` obsidian contrast sidebar & footer, `#09090B` display ink, `#52525B` body ink), pool-teal primary `#0F766E` / hover `#115E59` / dark-surface aqua `#2DD4BF`, self-hosted `Bricolage Grotesque`, `Onest`, and `JetBrains Mono`.
- **STORY:** Sticky single-row header -> 50/50 Hero with verified indoor pool frames & 4-account launch card -> filterable 6-package tuition grid -> obsidian 8-benefit training band -> pool schedule & 4-role quick entry -> Demo Login -> Obsidian-sidebar 4-role portals.
- **FIRST VIEWPORT:** Sticky white header with `SwimLogo`, 4 nav links, `ID / EN` toggle, and `Masuk Portal`; Hero H1 (`#hero-primary-cta` button wholly inside fold at 1440x900 and 390x844) beside full-ratio indoor pool lanes photo.
- **FORM:** Pinned whole via `e:\Ersona\ERSONA_DEMO_RULES.md` + user answer ("Struktur Ersona dengan aksen Swim School — Tetap pakai layout & tipografi Ersona, tetapi ganti aksen utama ke biru kolam/teal"). seed: none (pinned).
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
