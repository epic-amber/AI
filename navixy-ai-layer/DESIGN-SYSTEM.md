# Modern Premium Dark Theme – Implementation Summary

## Design tokens (globals.css)

| Token | Value | Usage |
|-------|--------|--------|
| `--bg` | #070A12 | Page base |
| `--bg-secondary` | #0B1020 | Panels, inputs |
| `--surface-card` | #0F172A | Cards, modals |
| `--surface-hover` | #16213A | Hover states |
| `--bd` | rgba(148,163,184,0.15) | Subtle borders |
| `--bd-strong` | rgba(148,163,184,0.28) | Strong borders |
| `--tx` | #F1F5FF | Primary text |
| `--tx-secondary` | #B8C4E0 | Secondary text |
| `--tx-muted` | #7C8BAA | Muted text |
| `--ac` | #2563EB | Primary button, links |
| `--ac-hover` | #1D4ED8 | Button hover |
| `--ac-glow` | #60A5FA | Accent glow, focus |
| `--focus-ring` | rgba(96,165,250,0.55) | Focus outline |
| `--success` | #22C55E | Healthy / success |
| `--warning` | #F59E0B | Warning |
| `--danger` | #EF4444 | Critical / danger |
| `--radius-card` | 12px | Cards |
| `--radius-card-lg` | 16px | Large cards, sheet |
| `--radius-btn` | 8px | Buttons, inputs |
| `--shadow-card` | Blue-tinted soft shadow | Cards |
| `--shadow-card-hover` | Stronger blue-tinted shadow | Card hover |

**Typography:** Inter (body 14px), JetBrains Mono (data). Min font size 12px. Headings 18 / 22 / 28px.

**Background:** Layered blue–white glow gradient (no neon cyan).

---

## Checklist – screens and areas updated

- [x] **Home** – Headline gradient (blue), input (solid blue button, focus ring), capability chips (card radius, shadow), trust line 12px
- [x] **Trackers** – Alert banners (radius, status tokens), period tabs (12px), KPI cards (surface-card, 12px copy, blue-tinted shadow), KPI detail sheet (tokens, primary button)
- [x] **Reports** – Report cards (radius, shadow, 12px+), report KPI cells (12px), report detail sheet (surface-hover, buttons)
- [x] **Builder** – Left panel (surface-card, 12px+ typography, input focus), thinking steps (blue tint), AI message (card style), right top bar (surface-card, 12px), flow canvas (grid with --bd), node cards (radius, focus ring, 12px), edge connector (success/danger), explain panel, JSON panel (tokens), non-IoT answer block
- [x] **Layout** – NavBar (bg token, 12px, blue accent), BottomSheet (backdrop, surface-card, radius, shadow)
- [x] **UI primitives** – HealthBadge (12px), ProgressBar (--bd), PulsingDot (--ac), Sparkline (receives token colors)
- [x] **Data** – NODE_TYPE_META colors aligned to blue/success/warning/danger/glow

**Removed:** Neon cyan (#00d8a0, #0099ff), old teal gradients, old blob glows, font sizes &lt; 12px, hard-coded #07090e and legacy --ac2/--al/--bdh in components.

**Consistency:** All interactive elements use --ac / --ac-hover and focus ring; cards use --surface-card, --bd, --radius-card, --shadow-card; copy uses --tx / --tx-secondary / --tx-muted at 12px or 14px.
