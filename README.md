# Advanced Portfolio (`advanced-portfolio-nextjs-v3`)

Personal engineering portfolio for **Sowmik Shovon Karmakar**, covering DevOps & Cloud, Software Product Management (MSc at LUT University), QA Test Automation, and Full-Stack Engineering. Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript 5**, **Tailwind CSS v4**, **Framer Motion**, and **Resend**.

Live demo: [sowmik-portfolio-nextjs.vercel.app](https://sowmik-portfolio-nextjs.vercel.app)

---

## Features

- **Portfolio (`/`)**: Introduction, About, filterable Projects across Cloud & DevOps, QA & Backend, and Full-Stack & IoT, grouped Skills across four core engineering domains, Experience & Education timeline, and a Server Action contact form powered by Resend.
- **Web CV (`/cv`)**: Print-ready A4 web CV with one-click print and PDF export support.
- **CV Download Redirect (`/api/cv`)**: Dynamic `307` redirect endpoint (`force-dynamic`, `Cache-Control: no-store, max-age=0`) resolving `CV_URL` (or `NEXT_PUBLIC_CV_URL`) to a direct download link, with fallback to `/SowmikShovonKarmakarCV.pdf`.
- **Theme Persistence & Accessibility**: Pre-paint theme detection (light/dark) with `localStorage` persistence, reduced-motion support, keyboard navigation, and accessible contrast across light and dark surfaces.

---

## Local Development Setup

### Prerequisites

- **Node.js** `>=20.0.0`
- **npm**

### Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root (`.env*` files are gitignored):

   ```env
   # Required for the contact form Server Action (actions/sendEmail.ts)
   RESEND_API_KEY=re_your_api_key

   # Optional: Override contact form recipient email (defaults to sowmikmitv@gmail.com)
   # CONTACT_TO_EMAIL=sowmikshovon@gmail.com

   # Optional: Override the CV download URL used by /api/cv at runtime
   # Supports Google Drive, Dropbox, direct HTTPS PDF URLs, or a local /path.pdf
   CV_URL=https://drive.google.com/file/d/10Eeuk0-Sefn8RYVn4oB3ggZg-BI24QRs/view?usp=drive_link
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) for the main portfolio and [http://localhost:3000/cv](http://localhost:3000/cv) for the web CV.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm test` | Runs the automated test suite (`node --test tests/*.test.mjs`) |
| `npm run lint` | Runs ESLint across the repository (`eslint .`) |
| `npm run build` | Builds the optimized production bundle (`next build`) |
| `npm start` | Serves the production build (`next start`) |

---

## CI/CD Pipeline

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs on pushes and pull requests to `main` and `master` (and manual `workflow_dispatch`):

1. Checks out the repository and sets up Node.js 20.
2. Installs dependencies (`npm ci || npm install`).
3. Runs `npm test`.
4. Runs `npm run lint`.
5. Runs `npm run build`.

---

## Deploy on Vercel

1. Import the repository in the [Vercel Dashboard](https://vercel.com/new) using the default **Next.js** framework preset.
2. Configure environment variables under **Project Settings -> Environment Variables**:
   - `RESEND_API_KEY` (required for contact form email delivery)
   - `CONTACT_TO_EMAIL` (optional contact form recipient override)
   - `CV_URL` (optional runtime CV redirect target for `/api/cv`)
3. Enable a Vercel Firewall rate-limit rule on `POST /` to back up the built-in honeypot and per-instance IP limiter on the contact form.
4. Deploy. Security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`) are configured in `next.config.js`.
