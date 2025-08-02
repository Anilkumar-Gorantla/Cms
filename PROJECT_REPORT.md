# Project Report: Fusion Starter Blog CMS

## 1. Project Overview
Fusion Starter is a modern blog content management system (CMS) built with a React frontend and an Express backend. The project is structured as a full-stack TypeScript application, leveraging shared types between client and server for type safety and consistency. The frontend is a single-page application (SPA) using React Router for navigation, React Query for data fetching and caching, and TailwindCSS for styling. The backend is an Express server providing REST API endpoints. The project also includes serverless functions deployed via Netlify.

## 2. Models
The project uses TypeScript interfaces as data models, shared between the client and server to ensure consistency. These shared types are located in the `shared/api.ts` file. For example, the `DemoResponse` interface defines the shape of the response from the `/api/demo` endpoint:

```typescript
export interface DemoResponse {
  message: string;
}
```

This approach allows both client and server to use the same type definitions, reducing errors and improving developer experience.

## 3. Modules
The project is divided into several key modules:

- **Client (`client/`)**: The React frontend application.
  - `pages/`: Contains React components for each route/page (e.g., Blog, About, Contact, AdminDashboard).
  - `components/ui/`: Reusable UI components, many built using Radix UI primitives.
  - `contexts/`: React context providers, such as authentication context.
  - `hooks/`: Custom React hooks for reusable logic.
  - `lib/`: Utility functions and helpers.
  - `App.tsx`: The main application component setting up routing, providers, and global UI elements.

- **Server (`server/`)**: The Express backend API.
  - `index.ts`: Server entry point, sets up middleware and routes.
  - `routes/`: API route handlers, e.g., `demo.ts` for demo endpoint.

- **Shared (`shared/`)**: Shared code between client and server.
  - `api.ts`: Shared TypeScript interfaces and types.

- **Netlify Functions (`netlify/functions/`)**: Serverless functions for deployment on Netlify.

## 4. Tools and Dependencies
The project uses a variety of tools and libraries to enhance development and production quality:

- **Build and Development Tools**:
  - [Vite](https://vitejs.dev/): Fast frontend build tool and development server.
  - [TypeScript](https://www.typescriptlang.org/): Typed superset of JavaScript.
  - [Vitest](https://vitest.dev/): Testing framework.
  - [Prettier](https://prettier.io/): Code formatter.

- **Frontend Libraries**:
  - [React](https://reactjs.org/): UI library.
  - [React Router](https://reactrouter.com/): Client-side routing.
  - [React Query](https://tanstack.com/query/latest): Data fetching and caching.
  - [Radix UI](https://www.radix-ui.com/): Accessible UI primitives.
  - [TailwindCSS](https://tailwindcss.com/): Utility-first CSS framework.
  - [Sonner](https://sonner.toastui.dev/): Toast notifications.

- **Backend Libraries**:
  - [Express](https://expressjs.com/): Web framework for Node.js.
  - [Cors](https://www.npmjs.com/package/cors): Middleware for enabling CORS.
  - [Dotenv](https://www.npmjs.com/package/dotenv): Loads environment variables.
  - [Zod](https://zod.dev/): TypeScript-first schema validation.

- **Others**:
  - Various Radix UI components and React utilities.
  - Three.js and related libraries for 3D rendering.

## 5. Setup Instructions

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd blog-cms
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment variables**:
   Create a `.env` file in the root directory and define any necessary environment variables. For example:
   ```
   PING_MESSAGE=ping
   ```

## 6. Running the Project

- **Development mode** (runs the frontend dev server):
  ```bash
  npm run dev
  ```
  This starts the Vite development server for the client application.

- **Build for production**:
  ```bash
  npm run build
  ```
  This builds both the client and server for production.

- **Start the production server**:
  ```bash
  npm start
  ```
  This runs the built Express server from the `dist` directory.

- **Run tests**:
  ```bash
  npm test
  ```

- **Format code**:
  ```bash
  npm run format.fix
  ```

- **Type check**:
  ```bash
  npm run typecheck
  ```

---

This report provides a concise overview of the project structure, models, modules, tools, and instructions to set up and run the project. For more detailed information, please refer to the source code and documentation within the repository.
