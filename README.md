# Pokedex Team Builder

A mobile-first web application built with Next.js (App Router), TypeScript, and Tailwind CSS that enables users to browse and assemble their dream team of up to 6 Pokemon using the official PokeAPI.

## Live Demo

🔗 Live Demo on Vercel https://pokedex-teambuilder-five.vercel.app

## Tech Stack & Key Libraries

- Framework: Next.js https://nextjs.org/ (App Router, React 19)
- Language: TypeScript
- Styling: Tailwind CSS https://tailwindcss.com/ & HeroUI https://heroui.com/
- Animation: Framer Motion https://www.framer.com/motion/
- State Management: Zustand https://github.com/pmndrs/zustand (LocalStorage persistence)
- Data Fetching & Cache: TanStack Query v5 https://tanstack.com/query/latest (IndexedDB cache via idb-keyval)
- Infinite Scroll: react-intersection-observer
- Icons: @gravity-ui/icons

## How to Run Locally

### Prerequisites

- Node.js 18.x or later
- npm, yarn, or pnpm

### Installation & Setup

1. Clone this repository:
   git clone https://github.com/maulanaghifar29/pokemon-team-builder.git
   cd pokemon-team-builder
2. Install dependencies:
   npm install
3. Run the development server:
   npm run dev
4. Open in browser:
   Navigate to http://localhost:3000
5. Run production build check:
   npm run build

## Architectural Thoughts

### 1. Solving the N+1 API Waterfall

The `/pokemon` endpoint on the PokeAPI returns only names and source URLs. If each card independently fetch data from the API for its specific details, it would trigger a cascading network "waterfall" effect and cause UI flickering due to sequential API calls.

This issue is addressed in the service layer (`src/services/pokeApi.ts`) using `Promise.all()`. Requests for the 20 Pokemon details are executed concurrently (in parallel) before the fully mapped data array is passed to the UI, ensuring the component remains lightweight in terms of rendering.

### 2. State Separation: Server vs. Client

- Server State (TanStack Query + IndexedDB): Offline catalog data, pagination, and caching are managed using TanStack Query. The use of `idb-keyval` stores query caches in IndexedDB rather than LocalStorage, thereby preventing storage quota issues associated with large datasets.
- Client State (Zustand + LocalStorage): Roster selection (maximum of 6 members, no duplicates) and Combined Base Experience calculations are handled via Zustand and persisted to LocalStorage using `zustand/middleware`.

## Future Improvements

- Advanced Filtering: Add search, type, generation, base stat total, category, and ability to optimize selecting roster in the team.
- Testing: Add unit tests for store validation, API service error handling, etc.
- Progressive Web App (PWA) Support: Adding a Web App Manifest and Service Worker so the application can be installed directly to the home screen ("Add to Home Screen") and opened in full mode without an internet connection (Because is already offlinefirst caching data by indexDb).
