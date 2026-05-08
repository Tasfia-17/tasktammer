# MomGlow Kitchen 🍃

**Your fridge is already your best skincare routine. You just didn't know it.**

Built for the **Nori Mother's Day AI Challenge 2026** — powered by Perfect Corp YouCam API.

---

## The Core Insight

Moms make 80% of household food decisions. They buy the blueberries, pack them in lunchboxes, and eat the bruised ones at the bottom. They cook salmon for the family and forget to eat it themselves.

**72% of moms eat whatever is left after feeding the kids.**

MomGlow Kitchen scans your kitchen, scores every food for your skin, and uses Perfect Corp's Skin Simulation API to show you your actual face after consistently eating those foods. No new products. No new budget. Just the food you already have.

---

## Features

- **Kitchen Scanner** — Photo of your fridge/pantry → AI detects foods → skin nutrition score per item with "Mom Notes"
- **Skin Simulation** — Upload selfie → see your face after 4 weeks of eating your kitchen foods (Perfect Corp Skin Simulation API)
- **Skin Analysis HD** — 12 concerns scored with overlay masks + food fix recommendations per concern
- **Skin-Smart Meal Planner** — Kid-friendly recipes with high mom skin scores. You don't have to choose between feeding your family and taking care of yourself.
- **Progress Tracker** — Weekly skin score chart, per-concern improvement over time with food attribution
- **Cinematic Onboarding** — 3-step flow with animated food scan demo and skin simulation wipe demo

---

## Perfect Corp APIs Used

| API | Endpoint | Use Case |
|---|---|---|
| Skin Simulation | `POST /s2s/v2.0/task/skin-simulation` | Core feature — renders face after eating kitchen foods |
| Skin Analysis HD | `POST /s2s/v2.1/task/skin-analysis` | 12 concerns + overlay masks + food fix mapping |
| Makeup VTO | `POST /s2s/v2.0/task/makeup-vto` | Quick look while food works long-term |

### API Workflow (all 3 APIs follow same pattern)
```
1. POST /api/vto/upload          → get file_id (pre-signed S3 upload)
2. POST /api/vto/skin-simulation → submit task, get task_id
3. GET  /api/vto/skin-simulation/[taskId] → poll until success
4. Display result image URL
```

### Skin Simulation Request Format
```json
{
  "src_file_id": "...",
  "wrinkle": 0.7,
  "radiance": 0.7,
  "acne": 0.7,
  "redness": 0.7,
  "texture": 0.7,
  "eye_bags": 0.7,
  "dark_circle": 0.7,
  "pores": 0.7,
  "spots": 0.7
}
```
The `impact_score` (0–1) is computed from the nutritional ratings of the user's selected foods — the more skin-beneficial the foods, the higher the score, the more dramatic the simulation.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | CSS custom properties + utility classes |
| AI/AR | Perfect Corp YouCam API |
| Font | Inter (Google Fonts) |
| Deploy | Vercel |

---

## Run Locally

```bash
git clone https://github.com/Tasfia-17/momglow.git
cd momglow
pnpm install
pnpm dev
```

Open http://localhost:3000

---

## Pages

| Route | Description |
|---|---|
| `/` | Landing page — hero, mom tax stats, how it works |
| `/onboarding` | 3-step cinematic onboarding with animated demos |
| `/kitchen` | Kitchen scanner + food inventory + skin simulation |
| `/skin` | AI skin analysis HD with food fix recommendations |
| `/meals` | Skin-smart family meal planner |
| `/dashboard` | Dashboard with sidebar, weekly chart, progress tracker |

---

## The Mom Tax

> "You buy the blueberries. You pack them in the lunchbox. You eat the bruised ones at the bottom."

Moms spend $1,200/year on skincare products on average — yet the most effective skin nutrients cost nothing extra because they're already in the family grocery cart. MomGlow Kitchen makes that visible.

---

## Competition

Built for: **Nori Mother's Day AI Challenge 2026**  
Submit at: https://aiformom.heynori.com/  
Deadline: May 13, 2026
