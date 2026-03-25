# React Performance Practice Project

A modern, high-performance React application built with best practices in mind. This project serves as a training ground for implementing clean architecture, efficient state management, and optimized UI rendering using the latest ecosystem tools.

## 🚀 Key Features & Performance Highlights

- **Lightning Fast HMR & Builds:** Powered by [Vite](https://vitejs.dev/), ensuring an optimized developer experience and highly performant production bundles.
- **Modern React (v19):** Leveraging the latest React features and concurrent rendering improvements.
- **Type Safety at Scale:** Strict [TypeScript](https://www.typescriptlang.org/) configuration prevents runtime errors and improves code maintainability.
- **Zero-Runtime CSS:** Leveraging [Tailwind CSS v4](https://tailwindcss.com/) for utility-first styling with minimal footprint.
- **Accessible & Unstyled Components:** Using [shadcn/ui](https://ui.shadcn.com/) and [Radix UI](https://www.radix-ui.com/) for fully accessible, highly customizable UI components that don't bloat the bundle size.
- **Clean Architecture Patterns:**
  - **Custom Hooks:** Separation of concerns by extracting complex state and side effects into reusable hooks.
  - **Data Mappers:** Decoupling API/external data contracts from the internal UI state, ensuring predictable data flows.
- **Optimized Typography:** Uses `@fontsource-variable/geist` for a modern, performant, and variable font loading strategy.

## 📂 Project Architecture

The project follows a scalable directory structure:

```text
src/
├── assets/       # Static assets (images, generic styles, etc.)
├── components/   # Reusable UI components (including shadcn/ui)
├── hooks/        # Custom React hooks for business logic and state
├── interfaces/   # TypeScript interfaces and types definition
├── lib/          # Utility functions and shadcn/ui helpers
├── mappers/      # Data transformation functions (e.g., API to View models)
├── App.tsx       # Main application component
├── main.tsx      # React entry point
└── index.css     # Global styles and Tailwind directives
```

## 🛠️ Tech Stack

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite
- **Styling:** Tailwind CSS v4 + Tailwind Merge + CLSX + tw-animate-css
- **UI Components:** shadcn/ui + Radix UI + Lucide React (Icons)
- **Code Quality:** ESLint + Prettier

## 🧩 Modifying & Adding UI Components

This project uses **shadcn/ui** for its component ecosystem. Note that components are **owned by the project** rather than installed as complete npm packages. You will find all added components in the `src/components/ui` folder.

To add new components, you can use the shadcn-ui CLI directly. For example, to add a Dialog and a Card component:

```bash
npx shadcn@latest add dialog card
```

This will automatically scaffold the required code into your project. For full documentation on available components, check the [shadcn/ui documentation](https://ui.shadcn.com/docs/components).

## 📦 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository and navigate into the project directory.
2. Install the dependencies:

```bash
npm install
```

### Running the Application

To start the development server, run:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## 📜 Available Scripts

- `npm run dev` - Starts the Vite development server.
- `npm run build` - Compiles TypeScript and builds the app for production.
- `npm run preview` - Boots up a local static web server that serves the files of the production build.
- `npm run lint` - Runs ESLint to check for code quality issues.
- `npm run format` - Formats the codebase using Prettier.
- `npm run typecheck` - Runs the TypeScript compiler to verify types without emitting compiled files.
