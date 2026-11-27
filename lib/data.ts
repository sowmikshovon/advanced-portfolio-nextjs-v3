import azureTerraformAksImg from "@/public/azure-terraform-aks.png";
import devops1 from "@/public/devops-pipeline.webp";
import acquisitionsApiImg from "@/public/acquisitions-api-devops.png";
import testAutomationQaImg from "@/public/test-automation-qa.png";
import spotifycloneImg from "@/public/spotifyclone.png";
import advportImg from "@/public/advport.png";
import flutterapp from "@/public/parkingappiot.jpg";
import animevault from "@/public/anime_vault.png";
import terportImg from "@/public/terport.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Education",
    hash: "#education",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export type EducationEntryType = "work" | "education" | "learning";

export const educationData = [
  {
    title: "Looking for a fulltime Job",
    location: "Finland & EU",
    description:
      "Seeking full-time Software Engineering, DevOps, Cloud, QA Automation, and Product roles in Finland and across the EU.",
    entryType: "work" as EducationEntryType,
    date: "2026 - Present",
  },
  {
    title: "MSc in Software Product Management and Business",
    location: "LUT University, Finland",
    description:
      "Pursuing a Master of Science (Technology) in Software Product Management and Business at LUT University in Finland.",
    entryType: "education" as EducationEntryType,
    date: "Aug 2026 - Jul 2028",
  },
  {
    title: "PMSCS",
    location: "Jahangirnagar University",
    description:
      "Completed a Master of Science in Computer Science under the PMSCS program at Jahangirnagar University.",
    entryType: "education" as EducationEntryType,
    date: "2023 - 2025",
  },
  {
    title: "Internship",
    location: "A1QA",
    description:
      "Completed a QA automation internship at A1QA, writing Selenium and BDD test suites and running them in Jenkins.",
    entryType: "work" as EducationEntryType,
    date: "2023 - 2024",
  },
  {
    title: "Skill Improvement",
    location: "Dhaka, Bangladesh",
    description:
      "Spent the year after graduation building personal full-stack and automation projects to expand my technical stack.",
    entryType: "learning" as EducationEntryType,
    date: "2022 - 2023",
  },
  {
    title: "BSc",
    location: "BRAC University",
    description:
      "Graduated with a Bachelor of Science (BSc) in Computer Science from BRAC University in 2022.",
    entryType: "education" as EducationEntryType,
    date: "2017 - 2022",
  },
] as const;

export type EducationEntry = (typeof educationData)[number];

export const projectsData = [
  {
    title: "Azure Cloud Platform IaC",
    category: "Cloud & DevOps",
    description:
      "Terraform configuration that provisions Azure AKS, ACR, and Resource Groups in North Europe with OIDC authentication, Calico network policies, and Trivy checks in CI.",
    tags: ["Terraform", "Azure", "AKS", "GitHub Actions", "Trivy", "IaC"],
    imageUrl: azureTerraformAksImg,
    url: "https://github.com/sowmikshovon/azure-cloud-platform-terraform",
    githubUrl: "https://github.com/sowmikshovon/azure-cloud-platform-terraform",
    liveUrl: null,
  },
  {
    title: "DevOps CI/CD Pipeline",
    category: "Cloud & DevOps",
    description:
      "Multi-stage CI/CD pipeline on AWS using Jenkins, Docker, Kubernetes, and ArgoCD, with SonarQube, OWASP, and Trivy scans before deployment.",
    tags: [
      "Jenkins",
      "AWS",
      "Docker",
      "Kubernetes",
      "ArgoCD",
      "SonarQube",
      "Trivy",
    ],
    imageUrl: devops1,
    url: "https://github.com/sowmikshovon/DevOps-pipeline-1",
    githubUrl: "https://github.com/sowmikshovon/DevOps-pipeline-1",
    liveUrl: null,
  },
  {
    title: "Acquisitions API & CI/CD",
    category: "QA & Backend",
    description:
      "Containerized Node.js and Express API backed by PostgreSQL and Drizzle ORM, with JWT and Arcjet protection, Jest tests, and multi-arch Docker builds in GitHub Actions.",
    tags: [
      "Node.js",
      "PostgreSQL",
      "Docker",
      "GitHub Actions",
      "Jest",
      "Express",
    ],
    imageUrl: acquisitionsApiImg,
    url: "https://github.com/sowmikshovon/acquisitions",
    githubUrl: "https://github.com/sowmikshovon/acquisitions",
    liveUrl: null,
  },
  {
    title: "Automated QA & Test Suite",
    category: "QA & Backend",
    description:
      "Java and Maven test automation framework built with Selenium WebDriver, Page Object Model, TestNG, and Allure Reports, alongside BDD and JUnit suites.",
    tags: ["Java", "Selenium", "BDD", "TestNG", "JUnit", "Allure", "Maven"],
    imageUrl: testAutomationQaImg,
    url: "https://github.com/sowmikshovon/test_automation",
    githubUrl: "https://github.com/sowmikshovon/test_automation",
    liveUrl: null,
  },
  {
    title: "Spotify Full-Stack Clone",
    category: "Full-Stack & IoT",
    description:
      "Full-stack music streaming web app built with Next.js, TypeScript, and Tailwind CSS, using Supabase PostgreSQL for auth and file storage and Stripe for subscriptions.",
    tags: [
      "TypeScript",
      "Next.js",
      "React",
      "Supabase",
      "PostgreSQL",
      "Stripe",
    ],
    imageUrl: spotifycloneImg,
    url: "https://spotify-clone-seven-tau.vercel.app",
    githubUrl: "https://github.com/sowmikshovon/spotify-clone",
    liveUrl: "https://spotify-clone-seven-tau.vercel.app",
  },
  {
    title: "Advanced Portfolio",
    category: "Full-Stack & IoT",
    description:
      "Portfolio site built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion, React Email, Resend, and automated CI checks.",
    tags: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Resend",
    ],
    imageUrl: advportImg,
    url: "https://github.com/sowmikshovon/advanced-portfolio-nextjs",
    githubUrl: "https://github.com/sowmikshovon/advanced-portfolio-nextjs",
    liveUrl: "https://sowmik-portfolio-nextjs.vercel.app",
  },
  {
    title: "IoT Parking Manager",
    category: "Full-Stack & IoT",
    description:
      "Flutter and Firebase mobile app for booking parking spots with Google Maps, generated QR pass PDFs, and Bluetooth Serial control for Arduino and ESP32 hardware.",
    tags: ["Flutter", "Dart", "IoT", "Firebase", "Bluetooth", "Arduino"],
    imageUrl: flutterapp,
    url: "https://github.com/sowmikshovon/parking_manager_app_iot",
    githubUrl: "https://github.com/sowmikshovon/parking_manager_app_iot",
    liveUrl: null,
  },
  {
    title: "Anime Vault",
    category: "Full-Stack & IoT",
    description:
      "Server-rendered Next.js 14 app with Server Actions, infinite-scroll API fetching, TypeScript, Tailwind CSS, and Framer Motion.",
    tags: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
    ],
    imageUrl: animevault,
    url: "https://anime-vault-peach.vercel.app/",
    githubUrl: "https://github.com/sowmikshovon/Anime_vault",
    liveUrl: "https://anime-vault-peach.vercel.app/",
  },
  {
    title: "Terminal Portfolio",
    category: "Full-Stack & IoT",
    description:
      "Browser-based resume and project explorer styled like a Linux Bash shell, built with plain JavaScript, HTML, and CSS.",
    tags: ["Linux", "Bash", "JavaScript", "HTML", "CSS"],
    imageUrl: terportImg,
    url: "https://sowmikshovon.github.io/portfolio_terminal/",
    githubUrl: "https://github.com/sowmikshovon/portfolio_terminal",
    liveUrl: "https://sowmikshovon.github.io/portfolio_terminal/",
  },
] as const;

export type ProjectItem = (typeof projectsData)[number];
export type ProjectCategory = ProjectItem["category"];

export const skillsData = [
  "Terraform",
  "Azure",
  "AKS",
  "AWS",
  "Docker",
  "Kubernetes",
  "ArgoCD",
  "GitHub Actions",
  "Jenkins",
  "CI/CD",
  "Linux",
  "Bash",
  "Ansible",
  "SonarQube",
  "Trivy",
  "OWASP",
  "Git",
  "Python",
  "Java",
  "Selenium",
  "BDD",
  "TestNG",
  "JUnit",
  "Allure",
  "Maven",
  "REST Assured",
  "Jest",
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "Express.js",
  "JavaScript",
  "Tailwind CSS",
  "Bootstrap",
  "Framer Motion",
  "PostgreSQL",
  "MongoDB",
  "Supabase",
  "MySQL",
  "Firebase",
  "Flutter",
  "Dart",
  "IoT",
  "Arduino",
] as const;

export const skillCategories = {
  "Cloud & DevOps": [
    "Terraform",
    "Azure",
    "AKS",
    "AWS",
    "Docker",
    "Kubernetes",
    "ArgoCD",
    "GitHub Actions",
    "Jenkins",
    "CI/CD",
    "Linux",
    "Bash",
    "Ansible",
    "SonarQube",
    "Trivy",
    "OWASP",
    "Git",
  ],
  "QA & Test Automation": [
    "Java",
    "Python",
    "Selenium",
    "BDD",
    "TestNG",
    "JUnit",
    "Allure",
    "Maven",
    "REST Assured",
    "Jest",
  ],
  "Backend & Databases": [
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "MongoDB",
    "Supabase",
    "MySQL",
    "Firebase",
  ],
  "Frontend & Product": [
    "TypeScript",
    "Next.js",
    "React",
    "JavaScript",
    "Tailwind CSS",
    "Bootstrap",
    "Framer Motion",
    "Flutter",
    "Dart",
    "IoT",
    "Arduino",
  ],
} as const;

export type SkillCategory = keyof typeof skillCategories;

export const cvConfig = {
  externalUrl:
    process.env.NEXT_PUBLIC_CV_URL ||
    "https://drive.google.com/file/d/10Eeuk0-Sefn8RYVn4oB3ggZg-BI24QRs/view?usp=drive_link",
  fallbackLocalPath: "/SowmikShovonKarmakarCV.pdf",
  downloadFilename: "Sowmik_Shovon_Karmakar_CV.pdf",
  lastUpdated: "November 2026",
} as const;
