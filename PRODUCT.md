# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS v4 (`@tailwindcss/postcss`), Framer Motion, Resend + React Email (`@react-email/render`), React Hot Toast, React Intersection Observer, deployed for web with A4 print CSS support for `/cv`.

## Users

Primary users are software engineering recruiters, hiring managers, and technical leads in Finland and across the European Union evaluating candidates for full-time or thesis/junior-to-mid roles across four engineering tracks:

- DevOps & Cloud Engineering (Terraform, Azure AKS, AWS, Docker, Kubernetes, ArgoCD, CI/CD, DevSecOps)
- Software Product Management & Business (MSc in Software Product Management and Business at LUT University, Aug 2026 - Jul 2028)
- QA & Test Automation Engineering (Java, Python, Selenium, Cucumber BDD, TestNG, JUnit, Allure, REST Assured, Jest, A1QA internship)
- Full-Stack Software Engineering (TypeScript, Next.js, React, Node.js, Express, PostgreSQL, Supabase, Flutter/IoT)

Their job on arrival is to verify Sowmik Shovon Karmakar's engineering range, inspect concrete repository and live deployment proof, scan his structured CV or save an A4 PDF, and contact him directly.

## Product Purpose

Present Sowmik Shovon Karmakar's verified engineering body of work, technical stack, academic progression, and printable CV in a single recruiter-verifiable web portfolio so Finnish and EU hiring teams can evaluate fit across Cloud/DevOps, Product Management, QA Automation, and Full-Stack roles without hunting across disconnected links.

Success means a hiring reviewer can verify his location and availability (Tampere, Finland; open to Finland & EU roles; MSc at LUT University Aug 2026 - Jul 2028), inspect relevant projects by engineering domain, examine all 45 technical skills across 4 domains, open or print `/cv` or download the PDF CV via `/api/cv`, and submit an inquiry through the contact form.

## Positioning

Unlike generic single-track developer portfolios or abstract resume sites, this portfolio gives equal, verifiable weight to four complementary engineering disciplines—Cloud & DevSecOps infrastructure, Software Product Management (LUT University MSc), QA & Test Automation (A1QA internship + test frameworks), and Full-Stack TypeScript/IoT systems—backed directly by 9 open repositories and live deployments.

## Operating Context

- Recruiters and engineering managers review candidates on desktop monitors during screening and on mobile devices from LinkedIn or email links, often comparing multiple candidates under time pressure.
- Hiring teams in Finland and the EU expect direct access to GitHub source repositories, live demos where hosted, a scannable web CV (`/cv`), an A4-formatted print stylesheet, and a direct downloadable PDF (`/api/cv` resolving to `NEXT_PUBLIC_CV_URL` or `/SowmikShovonKarmakarCV.pdf`).
- Light and dark reading environments are supported across both `/` and `/cv` with persisted user preference and system-preference fallback.

## Capabilities and Constraints

- Preserve 100% of verified data from v2:
  - 9 projects across 3 project filter categories (`Cloud & DevOps`, `QA & Backend`, `Full-Stack & IoT`) with `All` filter.
  - 45 unique skills grouped across 4 categories (`Cloud & DevOps`, `QA & Test Automation`, `Backend & Databases`, `Frontend & Product`) with category filtering.
  - 6 reverse-chronological timeline entries (`Looking for a fulltime Job` 2026 - Present; `MSc in Software Product Management and Business` at LUT University Aug 2026 - Jul 2028; `PMSCS` at Jahangirnagar University 2023-2025; `Internship` at A1QA 2023-2024; `Skill Improvement` 2022-2023; `BSc` at BRAC University 2017-2022). No SSC/HSC entries.
  - Dedicated `/cv` route with web CV layout, browser A4 print/PDF export, and `/api/cv` redirect route.
  - Direct contact form (`actions/sendEmail.ts` + `email/contact-form-email.tsx` via Resend) with validation, toast feedback, and direct `sowmikshovon@gmail.com` fallback.
  - Light/dark theme toggle (`ThemeContextProvider` + `ThemeSwitch`) and active section navigation.
- Geographic accuracy constraint: standardize location references to `Tampere, Finland`, `LUT University, Finland`, and `Finland & EU` (no Lahti or Helsinki references).
- Truthfulness constraint: zero invented testimonials, employer endorsements, metrics, certifications, or commercial claims; every project title, stack tag, repository URL, and live URL must match verified facts.

## Brand Commitments

- Name: Sowmik Shovon Karmakar (`sowmikshovon@gmail.com`, `github.com/sowmikshovon`, `linkedin.com/in/sowmikshovon`).
- Portrait: `public/Untitled-3.jpg`.
- Bundled CV PDF: `public/SowmikShovonKarmakarCV.pdf` (downloaded as `Sowmik_Shovon_Karmakar_CV.pdf`).
- Voice: direct, clear, grounded engineering prose tailored to Finnish and EU technical recruiters, free of hype or vague claims.

## Evidence on Hand

- `public/Untitled-3.jpg` — portrait photograph of Sowmik Shovon Karmakar.
- `public/SowmikShovonKarmakarCV.pdf` — downloadable PDF resume.
- 9 verified project preview assets in `public/`:
  - `public/azure-terraform-aks.png` (Azure Cloud Platform IaC)
  - `public/devops-pipeline.webp` (DevOps CI/CD Pipeline)
  - `public/acquisitions-api-devops.png` (Acquisitions API & CI/CD)
  - `public/test-automation-qa.png` (Automated QA & Test Suite)
  - `public/spotifyclone.png` (Spotify Full-Stack Clone)
  - `public/advport.png` (Advanced Portfolio)
  - `public/parkingappiot.jpg` (IoT Parking Manager)
  - `public/anime_vault.png` (Anime Vault)
  - `public/terport.png` (Terminal Portfolio)
- 4 live project deployments (`spotify-clone-seven-tau.vercel.app`, `sowmik-portfolio-nextjs.vercel.app`, `anime-vault-peach.vercel.app`, `sowmikshovon.github.io/portfolio_terminal/`) and 9 GitHub repositories under `github.com/sowmikshovon`.
- Absences that must not be fabricated: no client testimonials, no salary figures, no synthetic user counts or uptime percentages, and no work experience beyond the A1QA internship and documented projects/degrees.

## Product Principles

1. **Equal discipline visibility:** Cloud & DevOps, Software Product Management (LUT University), QA Test Automation, and Full-Stack Engineering are represented as co-equal pillars rather than burying three under one headline.
2. **Unclipped proof over decorative framing:** Project screenshots, technical tags, and source/live links remain intact and immediately inspectable rather than cropped or tilted behind decorative shells.
3. **Fast recruiter scan and A4 readiness:** Both `/` and `/cv` prioritize legible hierarchy, domain filtering, and clean single-action paths to source code, live demos, printable A4 CV, and direct contact.
4. **Honest geographic and career truth:** All location, degree, internship, and repository facts remain strictly verified and consistent across portfolio copy, structured CV, and metadata.

## Accessibility & Inclusion

- Semantic landmarks, skip-to-content link, single-row or clean non-overlapping mobile navigation, visible keyboard focus indicators, `>= 4.5:1` body text contrast and `>= 3:1` UI/large text contrast across both Light and Dark themes, and `prefers-reduced-motion` support via `MotionConfig reducedMotion="user"` and CSS fallbacks.
