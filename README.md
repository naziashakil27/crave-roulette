# 🎰 Crave Roulette

LIVE ON VERCEL: https://crave-roulette-silk.vercel.app/

> Can't decide where to eat? Add your options, spin the wheel, and let fate choose.

---

## ✨ Features

- 🎡 **Animated spin wheel** — physics-based deceleration with `requestAnimationFrame`
- 🎉 **Confetti on win** — satisfying winner reveal with full-page confetti
- 🚫 **Veto & re-spin** — disagree with the result? Veto it and spin the remaining options
- 💾 **localStorage persistence** — your restaurant list survives page refreshes
- 🔗 **Shareable links** — share your list via a URL (base64-encoded query param)
- ⚡ **Quick-load presets** — jump-start with "Quick bites", "Date night", or "Healthy picks"
- 📜 **Pick history** — track your last 20 decisions with a toggle-able log
- 🗺️ **Google Maps integration** — one tap to open the winning restaurant on Maps
- 📱 **Fully responsive** — works great on all screen sizes
- ♿ **Accessible** — keyboard navigation, aria-labels, focus rings, reduced-motion support

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| **React 19** | Component architecture & state management |
| **Framer Motion** | List animations, winner card spring physics |
| **HTML Canvas API** | Spinning wheel via `requestAnimationFrame` |
| **CSS Modules** | Scoped component styling |
| **react-hot-toast** | Non-intrusive feedback toasts |
| **react-confetti** | Winner celebration effect |
| **Lucide React** | Icon system |
| **Vite** | Build tooling & HMR |

---

## 🚀 Getting Started

```bash
git clone https://github.com/naziashakil27/crave-roulette.git
cd crave-roulette
npm install
npm run dev
```

---

## 📐 Architecture

```
src/
├── components/
│   ├── SpinWheel.jsx        # Canvas-based animated wheel
│   ├── RestaurantItem.jsx   # Animated list card with veto state
│   ├── WinnerCard.jsx       # Winner reveal + Maps link
│   ├── HistoryLog.jsx       # Collapsible pick history
│   └── PresetGroups.jsx     # Quick-load restaurant packs
├── hooks/
│   └── useLocalStorage.js   # Persistent state hook
├── utils/
│   └── constants.js         # Colors, presets, helpers
├── App.jsx                  # Root state + spin logic
└── index.css                # Design tokens (CSS custom properties)
```

---

## 🎯 Key Engineering Decisions

**Quartic ease-out for spin physics** — `1 - (1-t)^4` gives a realistic initial burst and long satisfying tail.

**Canvas keyed to angle state** — the wheel redraws on every `requestAnimationFrame` tick via a `useEffect` on `currentAngle`.

**Veto system with ID tracking** — vetoed restaurants tracked by ID in a separate array, no data mutation.

**Shareable URLs via base64** — restaurant list is JSON-serialized, base64-encoded, appended as a query param, then cleared with `replaceState` after loading.

---

## 🌐 Deploy

```bash
# Vercel
npm i -g vercel && vercel

# Netlify — drag /dist after npm run build
```

---

## 🙋‍♀️ Author

**Nazia Shakil** — BCA @ Presidency University, Bangalore
[GitHub](https://github.com/naziashakil27) · [LinkedIn](https://linkedin.com/in/nazia-shakil-667057316/)

MIT License
