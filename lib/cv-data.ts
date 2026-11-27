import {
  cvConfig,
  educationData,
  projectsData,
  skillCategories,
} from "./data";

export { cvConfig };

/**
 * Resolves a configured CV URL (Google Drive, Dropbox, direct HTTPS PDF, or local path)
 * into a direct downloadable target URL, falling back to the bundled local PDF.
 */
export function resolveDirectCvUrl(rawUrl?: string): string {
  const trimmed = rawUrl?.trim();
  if (!trimmed) {
    return cvConfig.fallbackLocalPath;
  }

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return cvConfig.fallbackLocalPath;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return cvConfig.fallbackLocalPath;
  }

  const hostname = parsed.hostname.toLowerCase();

  if (hostname === "drive.google.com" || hostname === "docs.google.com") {
    const fileIdMatch = parsed.pathname.match(/\/file\/d\/([^/]+)/);
    const driveId = fileIdMatch?.[1] ?? parsed.searchParams.get("id");
    if (driveId) {
      return `https://drive.google.com/uc?export=download&id=${driveId}`;
    }
  }

  if (hostname === "dropbox.com" || hostname.endsWith(".dropbox.com")) {
    parsed.searchParams.set("dl", "1");
    return parsed.toString();
  }

  return trimmed;
}

const tertiaryEducationTitles = new Set([
  "MSc in Software Product Management and Business",
  "PMSCS",
  "BSc",
]);

export const cvProfile = {
  name: "Sowmik Shovon Karmakar",
  headline:
    "Software, Cloud, DevOps & QA Automation Engineer | MSc at LUT University",
  location: "Tampere, Finland · Open to Finland & EU",
  availability:
    "MSc at LUT University (Aug 2026 - Jul 2028) · Open to roles in Finland & EU",
  email: "sowmikshovon@gmail.com",
  linkedin: "https://linkedin.com/in/sowmikshovon",
  github: "https://github.com/sowmikshovon",
  summary:
    "Software, Cloud, DevOps, and QA Automation engineer pursuing an MSc (Tech) in Software Product Management and Business at LUT University in Finland (Aug 2026 - Jul 2028). Holds an MSc in Computer Science (PMSCS) from Jahangirnagar University, a BSc in Computer Science from BRAC University, and QA automation internship experience at A1QA. Works across Azure AKS and Terraform infrastructure, CI/CD pipelines, automated test frameworks, and full-stack TypeScript web applications for engineering teams in Finland and the EU.",
  coreCompetencies: [
    "Cloud & DevOps (Terraform, Azure AKS, AWS, Docker, Kubernetes)",
    "CI/CD & Security (GitHub Actions, Jenkins, ArgoCD, SonarQube, Trivy)",
    "QA & Test Automation (Java, Python, Selenium, BDD, TestNG, JUnit, Allure)",
    "Product & Full-Stack (Software Product Management at LUT, TypeScript, Next.js, React, Node.js, PostgreSQL)",
  ],
  experience: [
    {
      role: "QA Automation Intern",
      company: "A1QA",
      period: "2023 - 2024",
      highlights: [
        "Built Page Object Model UI test suites in Java with Selenium WebDriver, TestNG, and Cucumber BDD.",
        "Connected automated test runs and Allure reports to Jenkins CI pipelines to catch regressions early.",
      ],
    },
  ],
  education: educationData
    .filter((item) => tertiaryEducationTitles.has(item.title))
    .map((item) => ({
      title: item.title,
      institution: item.location,
      period: item.date.trim(),
      description: item.description,
    })),
  skillCategories,
  featuredProjects: projectsData.slice(0, 6).map((project) => ({
    title: project.title,
    category: project.category,
    description: project.description,
    tags: project.tags,
    url: project.url,
  })),
} as const;
