# Portfolio Project (Christian Maximillian)

A full-stack application containing a portfolio website and backend services.
Built with **React (Vite)**, **Node.js (Hono)**, **TypeScript**, and **Tailwind CSS**.

## Project Structure

- `client/`: Frontend React application (Vite + Tailwind).
- `src/` / `dist/`: Backend Node.js server (Hono) & Trpc.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Bun](https://bun.sh/) (Recommended for local dev) or npm

## 🚀 Getting Started

### 1. Installation

Install dependencies for both root and client:

```bash
# Root dependencies
bun install
# OR
npm install

# Client dependencies
cd client
bun install
# OR
npm install
cd ..
```

### 2. Local Development

To run the project locally (Server + Client):

```bash
# In the root directory
bun run dev
```

*Note: You may need to run the client separately if the root script doesn't cover parallel execution:*

```bash
# Terminal 1 (Server)
bun run dev

# Terminal 2 (Client)
cd client
npm run dev
```

Server runs on: `http://localhost:5000` (or similar)
Client runs on: `http://localhost:5173`

## 🛠 Building for Production

To build the project (Server + Client):

```bash
npm run build
```

This command will:
1. Compile the backend TypeScript to `dist/`.
2. Build the frontend React app to `client/dist/`.

## ☁️ Deploying to Vercel

This project is configured for Vercel deployment.

### Option 1: Vercel CLI

1. Install Vercel CLI: `npm i -g vercel`
2. Run deployment:
   ```bash
   vercel
   ```
3. Follow the prompts. Set the build command to `npm run build` if asked.
4. For production deployment:
   ```bash
   vercel --prod
   ```

### Option 2: Git Integration (Recommended)

1. Push this repository to GitHub/GitLab.
2. Import the project in Vercel.
3. **Build Settings**:
   - Framework Preset: **Other** (since it's a monorepo setup)
   - Build Command: `npm run build`
   - Output Directory: `client/dist` (The static frontend assets)
4. Environment Variables:
   - Add any required env vars from `.env` (e.g., `DATABASE_URL`).

### Configuration (`vercel.json`)

The `vercel.json` file handles routing:
- `/api/*` -> Backend Server function
- `/assets/*` -> Static assets
- `/*` -> Frontend `index.html` (SPA fallback)
