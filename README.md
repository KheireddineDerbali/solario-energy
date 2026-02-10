# Solario Energy

**Solario Energy** is a modern, responsive, and fully localized web application for a leading solar energy company in Tunisia. It showcases services, projects, and company information with a premium design and seamless user experience.

![Solario Energy](public/projects/logo-soloario.png)

## 🌟 Features

-   **🌍 Full Localization**: Supports **French** (default), **English**, and **Arabic** (RTL support).
-   **🌙 Dark Mode**: value-added global dark mode with smooth transitions and optimized color palettes.
-   **✨ Advanced Animations**:
    -   Complex SVG animations (spinning sun, tilting panel, bouncing elements).
    -   Smooth scroll reveal effects using `framer-motion`.
    -   Interactive hover states and micro-interactions.
-   **📱 Fully Responsive**: Optimized for all devices, from mobile phones to large desktop screens.
-   **⚡ High Performance**: Built with Next.js 14 for server-side rendering and optimal speed.
-   **🎨 Modern UI**: detailed design using Tailwind CSS, featuring glassmorphism, gradients, and custom components.

## 🛠️ Tech Stack

-   **Framework**: [Next.js 15](https://nextjs.org/) (App Directory)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/) & Tailwind Animate
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Font**: Geist Sans & Mono
-   **Theme Management**: `next-themes`
-   **Localization**: Custom React Context key-based translation system

## 🚀 Getting Started

### Prerequisites

-   Node.js 18+
-   npm or pnpm

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/solario-energy.git
    cd solario-energy
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    pnpm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    # or
    pnpm dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

```bash
solario/
├── app/                  # Next.js App Directory (Routes & Layouts)
│   ├── globals.css       # Global styles & Tailwind directives
│   ├── layout.tsx        # Root layout with providers & metadata
│   └── page.tsx          # Main landing page
├── components/           # Reusable UI Components
│   ├── ui/               # Generic UI elements (buttons, dropdowns, etc.)
│   ├── hero.tsx          # Hero section with animations
│   ├── navbar.tsx        # Responsive navigation bar
│   └── ...               # Other sections (About, Projects, Contact, etc.)
├── lib/                  # Utilities & Contexts
│   ├── translations.ts   # Dictionary for FR/EN/AR translations
│   ├── language-context  # Context provider for localization
│   └── theme-context     # Context provider for dark mode
└── public/               # Static Assets
    └── projects/         # Project images & branding assets
```

## 🌐 Localization

Translations are managed in `lib/translations.ts`. To add a new language or update text:

1.  Open `lib/translations.ts`.
2.  Add the new keys to the `translations` object for each language (`fr`, `en`, `ar`).
3.  The `LanguageProvider` will automatically handle language switching and direction (LTR/RTL).

## 🎨 Theming

The application uses `next-themes` for dark mode support.
-   **Colors**: Defined in `tailwind.config.ts` and `app/globals.css`.
-   **Dark Mode**: Uses the `dark:` prefix in Tailwind classes (e.g., `bg-white dark:bg-[#0a0e27]`).

## 📄 License

This project is proprietary property of Solario Energy. All rights reserved.
