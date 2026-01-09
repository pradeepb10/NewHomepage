# Dell G15 5530 Landing Page

A premium, high-performance landing page for the Dell G15 5530 Gaming Laptop.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Smooth Scroll:** Lenis

## Prerequisites

- Node.js 18.20.7 or compatible (tested with `^18`)

## Getting Started

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

    *Note: If you encounter peer dependency warnings, you can try `npm install --legacy-peer-deps`.*

2.  **Run Development Server:**
    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

3.  **Build for Production:**
    ```bash
    npm run build
    npm start
    ```

## Features

- **Smooth Scrolling:** Integrated Lenis for a premium feel.
- **Scroll-Driven Animations:** Parallax effects, sticky scroll storytelling, and reveal animations.
- **Interactive Components:** Ports diagram with hotspots, battery capacity toggle, and software visualization.
- **Responsive Design:** Mobile-first approach ensuring compatibility across devices.

## Project Structure

- `app/`: Next.js App Router pages and layouts.
- `components/`: Reusable UI components.
- `lib/`: Utility functions and static data.
- `public/`: Static assets.

## Notes

- This project uses purely static content (`lib/data.ts`) and does not require a backend.
- Images are CSS-generated placeholders or generic accessible shapes where actual assets were not provided.
