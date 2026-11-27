import {
  profile,
  type EducationEntryType,
  type ProjectCategory,
  type SkillCategory,
} from "./data";

export const siteMetadata = {
  title: `${profile.name} | Software, DevOps & QA Engineer`,
  description: `Portfolio of ${profile.name} in ${profile.location}. Covers Cloud & DevOps, Software Product Management (MSc at LUT University), QA Test Automation, and Full-Stack Engineering.`,
} as const;

export const cvMetadata = {
  title: `CV | ${profile.name}`,
  description: `Curriculum vitae for ${profile.name} in ${profile.location}. Covers Cloud & DevOps, MSc in Software Product Management and Business at LUT University, QA Test Automation, and Full-Stack Engineering.`,
} as const;

export const headerCopy = {
  wordmark: profile.name,
  shortWordmark: profile.shortName,
  skipToContent: "Skip to main content",
  navAriaLabel: "Primary navigation",
  cvLinkLabel: "CV",
  themeToggleToDark: "Switch to dark mode",
  themeToggleToLight: "Switch to light mode",
} as const;

export type DomainPillar = {
  id: string;
  title: string;
  description: string;
  targetHash: "#projects" | "#education";
  filterCategory: ProjectCategory | null;
};

export const domainPillars: readonly DomainPillar[] = [
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    description:
      "Azure AKS, Terraform IaC, AWS, Docker, Kubernetes, ArgoCD, Jenkins, and Trivy security checks.",
    targetHash: "#projects",
    filterCategory: "Cloud & DevOps",
  },
  {
    id: "product-lut",
    title: "Product & MSc LUT",
    description:
      "MSc in Software Product Management and Business at LUT University, linking user needs to shipped scope.",
    targetHash: "#education",
    filterCategory: null,
  },
  {
    id: "qa-automation",
    title: "QA Automation",
    description:
      "Page Object Model suites in Java and Python with Selenium, BDD, TestNG, JUnit, REST Assured, Jest, and Allure.",
    targetHash: "#projects",
    filterCategory: "QA & Backend",
  },
  {
    id: "fullstack-iot",
    title: "Full-Stack & IoT",
    description:
      "TypeScript, Next.js, React, Node.js, Express, PostgreSQL, Supabase, and Flutter apps for Arduino and ESP32.",
    targetHash: "#projects",
    filterCategory: "Full-Stack & IoT",
  },
] as const;

export const heroCopy = {
  statusBadge: `${profile.location} · MSc at LUT University · Open to Finland & EU roles`,
  name: profile.name,
  roleTitle: "Cloud, DevOps, QA Automation & Full-Stack Engineer",
  summary:
    "I am an MSc student in Software Product Management and Business at LUT University in Finland. Across internships and engineering projects, I have worked on Azure and Terraform infrastructure, CI/CD pipelines, automated test frameworks, and full-stack TypeScript applications.",
  portraitAlt: `Portrait of ${profile.name}`,
  portraitLocation: profile.location,
  portraitDegree: "LUT University · MSc 2026 - 2028",
  primaryCta: "Contact me",
  webCvCta: "View Web CV",
  downloadCvCta: "Download PDF",
  linkedinLabel: "LinkedIn profile",
  githubLabel: "GitHub profile",
  linkedinUrl: profile.linkedin,
  githubUrl: profile.github,
  matrixAriaLabel: "Core engineering and product disciplines",
} as const;

export const aboutCopy = {
  heading: "About me",
  paragraphs: [
    "I am pursuing an MSc (Tech) in Software Product Management and Business at LUT University in Finland (Aug 2026 - Jul 2028). Before moving to Finland, I completed a BSc in Computer Science at BRAC University, an MSc in Computer Science (PMSCS) at Jahangirnagar University, and a QA automation internship at A1QA.",
    "In engineering work, I move across four areas: provisioning Azure and AWS infrastructure with Terraform, Docker, and Kubernetes; wiring CI/CD pipelines with GitHub Actions, Jenkins, ArgoCD, and Trivy; writing Java, Python, Selenium, and Jest test suites; and building TypeScript applications with Next.js, React, Node.js, and PostgreSQL. Studying product management at LUT adds business framing, scoping, and release planning to that technical base.",
    "I am based in Tampere, Finland and looking for full-time roles in DevOps, Cloud, QA Automation, Product, or Software Engineering in Finland and across the EU. Outside work, I spend time on travel, photography, space exploration, and horology.",
  ],
} as const;

export const projectsCopy = {
  heading: "Projects",
  filterAriaLabel: "Filter projects by category",
  filters: [
    "All",
    "Cloud & DevOps",
    "QA & Backend",
    "Full-Stack & IoT",
  ] as readonly ("All" | ProjectCategory)[],
  githubLabel: "GitHub",
  liveDemoLabel: "Live demo",
  previewAriaPrefix: "Open preview for",
  githubAriaSuffix: "source code on GitHub",
  liveAriaSuffix: "live demo",
  emptyMessage: "No projects match this category.",
} as const;

export const skillsCopy = {
  heading: "Skills",
  filterAriaLabel: "Filter skills by domain",
  filters: [
    "All",
    "Cloud & DevOps",
    "QA & Test Automation",
    "Backend & Databases",
    "Frontend & Product",
  ] as readonly ("All" | SkillCategory)[],
  domainCountUnit: "skills",
} as const;

export const educationCopy = {
  heading: "Experience and education",
  typeLabels: {
    work: "Experience",
    education: "Education",
    learning: "Independent study",
  } satisfies Record<EducationEntryType, string>,
} as const;

export const contactCopy = {
  heading: "Contact",
  lead: "Send a message with this form or write directly to",
  email: profile.email,
  availabilityNote: `Based in ${profile.location}. Open to full-time DevOps, Cloud, QA Automation, Product, and Software Engineering roles in Finland and the EU.`,
  emailLabel: "Your email",
  emailPlaceholder: "name@example.com",
  messageLabel: "Your message",
  messagePlaceholder: "Write your message...",
  submitLabel: "Send message",
  submittingLabel: "Sending...",
  successToast: "Email sent.",
  validationEmailError: "Please enter a valid email address.",
  validationMessageError:
    "Message must not be empty or exceed 5,000 characters.",
  rateLimitError: `Too many messages sent recently. Please try again later or email ${profile.email} directly.`,
  genericSendError: `Unable to send message right now. Please try again later or email ${profile.email} directly.`,
} as const;

export const footerCopy = {
  webCvLabel: "Web CV",
  downloadCvLabel: "Download CV (PDF)",
  githubLabel: "GitHub",
  linkedinLabel: "LinkedIn",
  copyright: `© 2026 ${profile.name}.`,
  techNoteLabel: "About this site:",
  techNoteBody:
    "Built with Next.js 16 (App Router and Server Actions), React 19, TypeScript, Tailwind CSS v4, Framer Motion, React Email, Resend, and Vercel.",
} as const;

export const cvPageCopy = {
  backToPortfolio: "Back to portfolio",
  printButton: "Print / Save as PDF",
  downloadButton: "Download PDF file",
  updatedPrefix: "Updated",
  sections: {
    summary: "Summary",
    competencies: "Core areas",
    experience: "Experience",
    projects: "Selected projects",
    education: "Education",
    skills: "Technical skills",
  },
} as const;
