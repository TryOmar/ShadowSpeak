# ⛩️ ShadowSpeak Discord Server Design Preferences & Blueprint

This document records the exact architectural standards, naming conventions, typography rules, role hierarchy guidelines, and agent workflow preferences established for the **ShadowSpeak** Discord server.

---

## 🛑 1. Agent Workflow & Execution Policy

1. **Explicit Approval Required Before Execution**:
   - The AI agent must **never** auto-proceed to execute implementation plans or run modifying commands without explicit permission.
   - Always present the implementation plan first, then **pause and wait** for explicit user approval.
2. **Strict Modularity & Isolated Execution**:
   - Never generate or edit the server via one monolithic script.
   - Run only the specific, isolated script needed for a requested change:
     - `npm run sync:roles`: Role hierarchy & permissions.
     - `npm run sync:channels`: Categories, channels, and permission overwrites.
     - `npm run sync:onboarding`: Programmatic Community Onboarding & Auto-Roles.
     - `npm run sync:welcome`: Programmatic Welcome Screen.
     - `npm run post:info`, `npm run post:rules`, `npm run post:roles`, `npm run post:resources`: Channel embeds.
     - `npm run inspect`: Live server layout inspector.

---

## 👑 2. Role Architecture & Hierarchy Rules

1. **STRICTLY NO EMOJIS in Role Names**:
   - Role names must use clean, professional text only.
   - Example: `Founder`, `Admin`, `Bot`, `Supporter`, `Member`, `English Learner`, `Native English`, `Daily Shadowing`.
2. **Hoisted Administrative Tiers**:
   - `Founder` (`#F59E0B` Amber Gold) — Administrator
   - `Admin` (`#10B981` Emerald) — Moderation & Management
   - `Bot` (`#06B6D4` Cyan) — Integrations & Architecture
   - `Supporter` (`#8B5CF6` Royal Purple) — VIPs & Donators
   - `Member` (`#99AAB5` Slate) — Default verified member
3. **Native Auto-Member Role Pattern**:
   - Attach the **`Member`** role to all options in Question 1 (Languages - Pre-Join Required) of Discord Onboarding.
   - 100% of new members automatically receive the `Member` role instantly with zero 24/7 bot hosting required.

---

## 📁 3. Category & Channel Naming Standards

1. **Category Ordering in Sanctuary**:
   1. `#💎・info` *(1st channel at top!)*
   2. `#📜・rules`
   3. `#📢・announcements`
   4. `#📚・resources`
   5. `#🎭・roles` *(Last channel at bottom!)*
2. **Short, Focused Channels**:
   - `#💬・general`, `#🗣️・daily-shadowing`, `#🎯・pronunciation-feedback`, `#💡・feedback`, `#💻・github`.
3. **Voice Rooms**:
   - `🔊・Shadowing Lounge`, `👥・Duo Practice Room` (Limit 2), `🎙️・Speaking Stage`, `🌙・Silent Study / AFK`.
