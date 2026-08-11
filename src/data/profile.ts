export type ExperienceItem = {
  company: string;
  role: string;
  start: string;
  end: string;
  bullets: string[];
};

export type ProjectItem = {
  title: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  repoUrl: string;
  image?: string;
};

export type EducationItem = {
  degree: string;
  school: string;
  year: string;
  highlights?: string[];
};

export type CertificationItem = {
  title: string;
  issuer: string;
  date: string;
  url?: string;
  status?: "completed" | "in-progress";
  showOnResume?: boolean;
};

export type Profile = {
  name: string;
  title: string;
  email: string;
  location: string;
  links: {
    github: string;
    linkedin: string;
    portfolio: string;
  };
  summary: string;
  about: string;
  stats: { label: string; value: string }[];
  skills: {
    languages: string[];
    frontend: string[];
    backend: string[];
    tools: string[];
    soft: string[];
  };
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
};

export const profile: Profile = {
  name: "Moosa Sahib PM",
  title: "AI & ML Student & Web Craftsman",
  email: "moosasahib10@gmail.com",
  location: "Thoothukudi, Tamil Nadu, India",
  links: {
    github: "https://github.com/MOOSASAHIB",
    linkedin: "https://www.linkedin.com/in/moosa-sahib-pm-885a30384",
    portfolio: "https://moosasahib.github.io/PORTFOLIO/",
  },
  summary:
    "First-year B.E. Artificial Intelligence and Machine Learning student at Noorul Islam Centre for Higher Education, pioneering the intersection of intelligence systems and high-end frontend craftsmanship. I shape immersive, user-friendly digital experiences that bridge elegant UI architecture with robust algorithmic fundamentals.",
  about:
    "I'm passionate about building digital experiences that feel alive — where intelligent systems meet pixel-perfect design. My journey started with curiosity about how websites work and evolved into a deep fascination with AI, cybersecurity, and modern web architectures. When I'm not coding, I'm exploring new frameworks, contributing to open source, or diving into research papers on machine learning. I believe great software is built at the intersection of technical excellence and thoughtful design, and I strive to bring that philosophy to every project I undertake.",
  stats: [
    { label: "Projects Built", value: "3+" },
    { label: "Certifications", value: "10" },
    { label: "Tech Stack", value: "10+" },
    { label: "Internships", value: "1" },
  ],
  skills: {
    languages: ["HTML", "CSS", "JavaScript", "Python Basics"],
    frontend: ["React", "Next.js", "Responsive Web Design", "Tailwind CSS"],
    backend: ["REST API Basics", "JSON Handling"],
    tools: ["Git", "GitHub", "VS Code", "Nmap", "Wireshark", "Linux Shell"],
    soft: [
      "Analytical Problem Solving",
      "Technical Writing",
      "Agile Collaboration",
      "Team Communication",
    ],
  },
  experience: [
    {
      company: "CodeAlpha",
      role: "Cyber Security Intern",
      start: "June 2026",
      end: "July 2026",
      bullets: [
        "Conducted vulnerability assessments and sandbox network scanning on 5+ target environments, identifying 12 security vulnerabilities using Nmap and Wireshark.",
        "Authored 4 technical security logs and reporting summaries outlining remediation steps, improving simulated system integrity by 30%.",
        "Configured secure local firewalls and basic intrusion detection scripts, mitigating simulated credential leakage threat scenarios.",
      ],
    },
    {
      company: "Personal and Academic Projects",
      role: "Junior Web Developer",
      start: "2024",
      end: "Present",
      bullets: [
        "Engineered 3 responsive React web applications utilizing REST APIs, lowering client-side loading times by 15%.",
        "Developed modular layouts and dynamic states, reducing codebase redundancy by 25% through reusable components.",
        "Versioned project code bases systematically on GitHub, coordinating documentation, issue tracking, and clean commits.",
      ],
    },
  ],
  projects: [
    {
      title: "QuickCart",
      description:
        "An ultra-smooth, lightweight shopping cart interface engineered for low-latency state changes and high-end micro-interactions, reducing component re-render frequency by 40%.",
      tech: ["React", "JavaScript", "CSS"],
      repoUrl: "https://github.com/MOOSASAHIB/quickcart",
      image: "/projects/quickcart.svg",
    },
    {
      title: "FoodFacts App",
      description:
        "An intelligent web directory focused on real-time nutritional exploration and visual data mining, optimizing API data payloads by 25% for low-bandwidth devices.",
      tech: ["JavaScript", "HTML", "CSS"],
      repoUrl: "https://github.com/MOOSASAHIB/foodfacts-app",
      image: "/projects/foodfacts.svg",
    },
    {
      title: "Country Peek",
      description:
        "A high-performance geographical analyzer that compiles and visualizes comprehensive global metrics instantly, utilizing local storage techniques to cache queries.",
      tech: ["JavaScript", "HTML", "CSS"],
      repoUrl: "https://github.com/MOOSASAHIB/country-peek",
      image: "/projects/countrypeek.svg",
    },
  ],
  education: [
    {
      degree: "B.E. in Artificial Intelligence and Machine Learning",
      school: "Noorul Islam Centre for Higher Education",
      year: "1st Year (Ongoing)",
      highlights: [
        "Core coursework in Data Structures, Linear Algebra, and Probability",
        "Active member of the college coding community",
      ],
    },
  ],
  certifications: [
    {
      title: "Google Cybersecurity Professional Certificate",
      issuer: "Google / Coursera",
      date: "2026",
      status: "in-progress",
      showOnResume: true,
    },
    {
      title: "Python Using AI Workshop",
      issuer: "AI for Techies",
      date: "August 2025",
      status: "completed",
      url: "/certificates.pdf#page=7",
      showOnResume: true,
    },
    {
      title: "FIND YOUR PATH: Choose the right career, Set the right goal",
      issuer: "Al-Faruq Charity Foundation",
      date: "April 2025",
      status: "completed",
      url: "/certificates.pdf#page=4",
      showOnResume: false,
    },
    {
      title: "Data Science",
      issuer: "Infosys Springboard",
      date: "April 2025",
      status: "completed",
      url: "/certificates.pdf#page=3",
      showOnResume: true,
    },
    {
      title: "AI Tools and ChatGPT Workshop",
      issuer: "be10x",
      date: "March 2025",
      status: "completed",
      url: "/certificates.pdf#page=2",
      showOnResume: true,
    },
    {
      title: "Responsive Web Design & React Certification",
      issuer: "freeCodeCamp",
      date: "2025",
      status: "completed",
      url: "https://www.freecodecamp.org/certification",
      showOnResume: true,
    },
    {
      title: "Frontend Developer (React) - Skill Verified",
      issuer: "HackerRank",
      date: "2025",
      status: "completed",
      url: "https://www.hackerrank.com/certificates",
      showOnResume: true,
    },
    {
      title: "National Automobile Olympiad",
      issuer: "Central Board of Secondary Education (CBSE) & ASDC",
      date: "September 2024",
      status: "completed",
      url: "/certificates.pdf#page=1",
      showOnResume: false,
    },
    {
      title: "International Olympiad of Mathematics (IOM) 2023-24",
      issuer: "SilverZone Foundation",
      date: "2024",
      status: "completed",
      url: "/certificates.pdf#page=6",
      showOnResume: true,
    },
    {
      title: "Inter-School Football Tournament",
      issuer: "Pearls Public School",
      date: "2024",
      status: "completed",
      url: "/certificates.pdf#page=5",
      showOnResume: false,
    },
  ],
};
