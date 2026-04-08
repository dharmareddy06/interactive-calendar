# Interactive Wall Calendar

**Interactive Calendar** is a premium interactive wall calendar built with modern web technologies. Designed with a focus on realism and aesthetic excellence, it transforms the traditional digital calendar into a tactile experience.

---

## Key Features

### Realistic Multi-Dimensional Design
- **Spiral Binding**: Meticulously crafted spiral bind that aligns perfectly with the layout.
- **3D Page Transitions**: Smooth animations.
- **Paper Stack Effect**: Visual depth cues that suggest a stack of months underneath.

### Advanced Scheduling
- **Dynamic Views**: Seamlessly switch between **Monthly**, **Yearly**, and **Archive** views.
- **Interactive Ledger**: A dedicated side panel for managing notes, priorities, and creative ideas.
- **Quick Selection**: Click or drag across dates to select ranges or specific days.

### 🛠️ Personalization & Productivity
- **Custom Hero Images**: Every month can be personalized with your own images (standard headers included).
- **Dual-Pane Experience**: Keep your calendar and your "ledger" (notes) in view simultaneously.
- **Smart Search**: Quickly find any note or event with an integrated search overlay.
- **Theme Native**: Full support for Light, Dark, and System-preferred modes.

### 📤 Export & Persistence
- **PDF Export**: Generate a high-quality PDF of your calendar for printing.
- **Image Capture**: Download a "snapshot" of your current month as a PNG/JPG.
- **Local Persistence**: All your notes and settings are saved locally for privacy and speed.

---

## 🚀 Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4.0](https://tailwindcss.com/)
- **Date Logic**: [date-fns](https://date-fns.org/)
- **Exports**: `html-to-image` & `jspdf`
- **Typing**: [TypeScript](https://www.typescriptlang.org/)

---

## 📂 Project Structure

```bash
interactive-calendar/
├── app/
│   ├── components/      # UI Components (Ledger, CalendarGrid, etc.)
│   ├── lib/             # Context (CalendarContext), Hooks, and Utils
│   ├── globals.css      # Core Design System & Tokens
│   └── page.tsx         # Main entry point
├── public/
│   └── images/          # Monthly header assets
├── package.json         # Dependencies and scripts
└── tsconfig.json        # TypeScript configuration
```

---

## 🛠️ Getting Started

Follow these steps to get the project running locally:

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

---

## ⌨️ Available Scripts

- `npm run dev` – Starts the development server.
- `npm run build` – Creates an optimized production build.
- `npm run start` – Starts the production server.
- `npm run lint` – Runs ESLint for code quality checks.

---

## 🎨 Customizing the Calendar

You can personalize the monthly headers by replacing the images in `public/images/`. The application looks for image names corresponding to month abbreviations:
- `jan.png`
- `feb.png`
- ...and so on.

---

<p align="center">
  Crafted with intention by <strong>Dharma Reddy Ponguru</strong>
</p>
