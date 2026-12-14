export type PortfolioRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'work'
  | 'testimonials'
  | 'contact';

export type ProjectCategory =
  | 'All'
  | 'Full-Stack'
  | 'AI Engineering'
  | 'Cybersecurity'
  | 'Cloud Security';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  summary: string;
  architecture: string;
  securityHighlight: string;
  techStack: string[];
  metrics: { label: string; value: string }[];
  image?: string;
  visualVariant?: 'terminal' | 'architecture';
  githubUrl: string;
  liveUrl: string;
}

export interface AboutTabSection {
  id: string;
  label: string;
  items: {
    title: string;
    subtitle: string;
    meta?: string;
    highlights: string[];
  }[];
}

export interface ServiceItem {
  index: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  quote: string;
  context: string;
}

export const PROFILE = {
  name: 'Samuel Hindeso',
  shortMark: 'samuel hindeso',
  university: 'Haramaya University',
  department: 'Department of Information Technology',
  academicYear: '3rd Year Undergraduate',
  location: 'Haramaya, Ethiopia',
  email: 'ezrahindeso@gmail.com',
  photoUrl: '/assets/aistudio/photo_2026-12-13_21-42-58_bbc4dd96.jpg',
  headlineLead: 'Engineering Secure',
  headlineAccent: 'AI & Cloud Systems',
  intro:
    'I am Samuel Hindeso, a 3rd-year Information Technology student at Haramaya University. I build resilient full-stack applications, intelligent AI workflows, and hardened cloud infrastructure grounded in ethical hacking and AI security.',
  specializations: [
    'Full-Stack Development',
    'Artificial Intelligence Engineering',
    'Cybersecurity & Ethical Hacking',
    'Cloud Computing & Cloud Security',
    'AI Security',
  ],
  socials: [
    { name: 'GitHub', href: 'https://github.com/samuel23sare' },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/samuelhindeso' },
    { name: 'X', href: 'https://x.com/samuelhindeso' },
    { name: 'Telegram', href: 'https://t.me/Suu8225' },
  ],
};

export const ABOUT_COUNTERS = [
  { value: 3, suffix: 'rd', label: 'Year IT Student · Haramaya' },
  { value: 5, suffix: '+', label: 'Core Engineering Domains' },
  { value: 18, suffix: '+', label: 'Full-Stack & Security Labs' },
  { value: 12, suffix: '+', label: 'AI & Cloud Deployments' },
];

export const ABOUT_TABS: AboutTabSection[] = [
  {
    id: 'expertise',
    label: 'Core Domains',
    items: [
      {
        title: 'Full-Stack Development',
        subtitle: 'React · TypeScript · Next.js · Node.js · Express · PostgreSQL',
        meta: 'Primary Stack',
        highlights: [
          'End-to-end web architectures with clean API contracts and responsive interfaces',
          'Authentication, role-based access control, and server-side validation',
        ],
      },
      {
        title: 'Artificial Intelligence Engineering',
        subtitle: 'Python · PyTorch · LLM Workflows · RAG Pipelines · Vector Search',
        meta: 'Applied AI',
        highlights: [
          'Structured prompt engineering, retrieval-augmented generation, and model evaluation',
          'FastAPI inference services integrated into modern web dashboards',
        ],
      },
      {
        title: 'Cybersecurity & Ethical Hacking',
        subtitle: 'OWASP Top 10 · Burp Suite · Nmap · Wireshark · Kali Linux',
        meta: 'Offensive & Defensive',
        highlights: [
          'Vulnerability assessment, web application pentesting, and network traffic inspection',
          'Threat modeling and secure coding practices across full-stack pipelines',
        ],
      },
      {
        title: 'Cloud Computing & AI Security',
        subtitle: 'AWS · Docker · Linux Hardening · IAM Policies · Prompt Injection Defense',
        meta: 'Infrastructure & Trust',
        highlights: [
          'Least-privilege IAM design, containerized deployments, and network segmentation',
          'Guardrails against prompt injection, data poisoning, and model extraction',
        ],
      },
    ],
  },
  {
    id: 'learning',
    label: 'Learning Areas',
    items: [
      {
        title: 'Python & Programming Foundations',
        subtitle: 'Data Structures · Algorithms · Automation Scripting · FastAPI',
        meta: 'Track 01',
        highlights: [
          'Building CLI security utilities, data parsers, and backend microservices in Python',
          'Writing clean, testable modular code across Python and TypeScript',
        ],
      },
      {
        title: 'Linux & Networking',
        subtitle: 'Ubuntu/Kali · Bash · TCP/IP · DNS · Firewalls · SSH Hardening',
        meta: 'Track 02',
        highlights: [
          'System administration, service hardening, iptables/ufw rules, and packet capture analysis',
          'Diagnosing routing, subnetting, and TLS handshakes in lab environments',
        ],
      },
      {
        title: 'Modern Web Development',
        subtitle: 'HTML5 · Tailwind CSS · React · REST & GraphQL APIs',
        meta: 'Track 03',
        highlights: [
          'Accessible, performance-focused frontend architectures paired with relational databases',
          'Secure session handling, CSRF mitigation, and Content Security Policies',
        ],
      },
      {
        title: 'Cybersecurity, AI & Cloud Technologies',
        subtitle: 'Cloud IAM · Container Security · Adversarial ML · Zero-Trust Patterns',
        meta: 'Track 04',
        highlights: [
          'Studying cloud attack surfaces, SIEM log correlation, and AI agent sandboxing',
          'Bridging software engineering velocity with defensive security controls',
        ],
      },
    ],
  },
  {
    id: 'education',
    label: 'Education',
    items: [
      {
        title: 'B.Sc. in Information Technology (3rd Year)',
        subtitle: 'Haramaya University · College of Computing and Informatics',
        meta: '2024 – Present',
        highlights: [
          'Core coursework in Data Structures, Computer Networks, Operating Systems, Database Management, and Software Engineering',
          'Active member of campus developer and cybersecurity study circles',
        ],
      },
      {
        title: 'Independent Security & Cloud Lab Practice',
        subtitle: 'Linux Networking · Capture-the-Flag Challenges · Cloud Sandbox Labs',
        meta: 'Ongoing',
        highlights: [
          'Hands-on practice in web exploitation remediation, privilege escalation defense, and container hardening',
          'Documenting repeatable security checklists for student engineering teams',
        ],
      },
    ],
  },
  {
    id: 'toolkit',
    label: 'Technical Toolkit',
    items: [
      {
        title: 'Languages & Frameworks',
        subtitle: 'Python · TypeScript · JavaScript · SQL · Bash · React · Node.js',
        meta: 'Daily Drivers',
        highlights: [
          'Primary development across full-stack TypeScript web apps and Python AI/security scripts',
        ],
      },
      {
        title: 'Security, Linux & Cloud',
        subtitle: 'Linux · Docker · AWS · Git · Nmap · Wireshark · Burp Suite',
        meta: 'Ops & Defense',
        highlights: [
          'Containerized workflows, automated vulnerability checks, and secure deployment baselines',
        ],
      },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Full-Stack Web Engineering',
    category: 'Web & APIs',
    description:
      'Production-ready React, TypeScript, and Node.js applications engineered with clean state architecture, resilient REST APIs, and security-first data modeling.',
    deliverables: ['React & Next.js UI', 'Type-Safe APIs', 'Database Design'],
  },
  {
    index: '02',
    title: 'AI Engineering & LLM Systems',
    category: 'Applied Intelligence',
    description:
      'Custom Python AI services, retrieval-augmented generation workflows, and intelligent automation pipelines built for accuracy and low latency.',
    deliverables: ['RAG Architectures', 'Python Inference APIs', 'Evaluation Pipelines'],
  },
  {
    index: '03',
    title: 'Cybersecurity & AppSec Audits',
    category: 'Offensive & Defensive',
    description:
      'Systematic web application vulnerability assessments, OWASP Top 10 remediation, and Linux network traffic diagnostics to harden digital products.',
    deliverables: ['Penetration Testing', 'Threat Modeling', 'Secure Code Review'],
  },
  {
    index: '04',
    title: 'Cloud Computing & Hardening',
    category: 'Cloud Security',
    description:
      'Scalable cloud deployments configured with strict least-privilege IAM policies, isolated VPC subnets, and reproducible container security baselines.',
    deliverables: ['IAM Least-Privilege', 'Docker Hardening', 'Cloud Architecture'],
  },
  {
    index: '05',
    title: 'AI Security & Guardrails',
    category: 'Emerging Defense',
    description:
      'Protecting LLM-powered apps against prompt injection, sensitive data leakage, and unsafe tool invocation through layered input/output validation.',
    deliverables: ['Prompt Sanitization', 'Policy Guardrails', 'Red-Team Testing'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aegis-prompt-guard',
    title: 'AegisLLM — AI Security & Prompt Firewall',
    category: 'AI Engineering',
    year: '2026',
    role: 'AI Security Engineer',
    summary:
      'Middleware inspection proxy that scores and sanitizes user prompts before they reach production LLM endpoints, blocking jailbreak attempts and PII exfiltration.',
    architecture:
      'Built with a Python FastAPI classification pipeline backed by dual heuristic pattern rules and lightweight semantic similarity scoring, exposing a low-latency REST gateway.',
    securityHighlight:
      'Reduces direct and indirect prompt injection exposure while logging structured audit trails without storing raw sensitive secrets.',
    techStack: ['Python', 'FastAPI', 'TypeScript', 'Docker', 'Redis'],
    metrics: [
      { label: 'Inspection Latency', value: '18 ms' },
      { label: 'Injection Catch Rate', value: '96.4%' },
      { label: 'OWASP LLM Rules', value: '10 / 10' },
    ],
    image: '/src/assets/images/project_ai_security_1797189743729.jpg',
    githubUrl: 'https://github.com/samuel23sare',
    liveUrl: 'https://github.com/samuel23sare',
  },
  {
    id: 'cloudpulse-iam-auditor',
    title: 'CloudPulse — IAM & Misconfiguration Auditor',
    category: 'Cloud Security',
    year: '2026',
    role: 'Cloud Security Developer',
    summary:
      'Automated cloud posture scanner that inspects IAM role policies, public storage buckets, and overly permissive security group rules across staging environments.',
    architecture:
      'Combines a Python policy graph analyzer with a React visualization panel highlighting privilege escalation paths and one-click remediation templates.',
    securityHighlight:
      'Detects wildcard administrative permissions and cross-account trust anomalies before infrastructure changes reach production.',
    techStack: ['Python', 'AWS IAM', 'React', 'Tailwind CSS', 'Linux'],
    metrics: [
      { label: 'Policy Checks', value: '45+' },
      { label: 'Scan Speed', value: '3.2 sec' },
      { label: 'False Positives', value: '< 2%' },
    ],
    image: '/src/assets/images/project_cloud_guard_1797189744422.jpg',
    githubUrl: 'https://github.com/samuelhindeso',
    liveUrl: 'https://github.com/samuelhindeso',
  },
  {
    id: 'haramaya-dev-hub',
    title: 'Haramaya IT Collaborative Lab Hub',
    category: 'Full-Stack',
    year: '2025',
    role: 'Full-Stack Lead',
    summary:
      'Full-stack academic resource and project coordination platform designed for IT students to share lab guides, track team sprints, and review peer code.',
    architecture:
      'TypeScript React SPA paired with an Express REST backend, parameterized PostgreSQL queries, and role-scoped JWT authentication.',
    securityHighlight:
      'Implements strict server-side input validation, rate limiting, and hashed credential storage following OWASP ASVS Level 1.',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
    metrics: [
      { label: 'Active Modules', value: '14' },
      { label: 'Avg API Response', value: '42 ms' },
      { label: 'Lighthouse Score', value: '98 / 100' },
    ],
    image: '/src/assets/images/project_fullstack_campus_1797189744712.jpg',
    githubUrl: 'https://github.com/samuelhindeso',
    liveUrl: 'https://github.com/samuelhindeso',
  },
  {
    id: 'netwatch-linux-inspector',
    title: 'NetWatch — Linux Packet & Port Inspector',
    category: 'Cybersecurity',
    year: '2025',
    role: 'Security Tooling Builder',
    summary:
      'Lightweight Linux networking diagnostic suite that correlates open socket telemetry, SYN scan detection, and TLS cipher verification from a unified console.',
    architecture:
      'Python asynchronous network scanner utilizing raw socket probes and Linux `/proc/net` parsing paired with clean JSON/CLI reporting.',
    securityHighlight:
      'Identifies weak TLS versions, exposed administrative ports, and suspicious outbound beaconing patterns during lab exercises.',
    techStack: ['Python', 'Linux', 'TCP/IP', 'Bash', 'Wireshark'],
    metrics: [
      { label: 'Ports Audited / sec', value: '2,400' },
      { label: 'Supported Protocols', value: '12' },
      { label: 'Memory Footprint', value: '24 MB' },
    ],
    image: '/src/assets/images/project_linux_netscan_1797189745504.jpg',
    githubUrl: 'https://github.com/samuel23sare',
    liveUrl: 'https://github.com/samuel23sare',
  },
  {
    id: 'sentinel-rag-assistant',
    title: 'SentinelRAG — Document & Threat Brief Engine',
    category: 'AI Engineering',
    year: '2026',
    role: 'AI & Full-Stack Engineer',
    summary:
      'Retrieval-augmented workspace that indexes CVE advisories and Linux hardening manuals so engineers can query grounded remediation steps with source citations.',
    architecture:
      'Chunked embedding store with hybrid keyword + dense retrieval and strict citation-grounded response synthesis.',
    securityHighlight:
      'Prevents hallucinated remediation commands by enforcing verifiable document references on every generated answer.',
    techStack: ['Python', 'TypeScript', 'React', 'Vector DB', 'REST API'],
    metrics: [
      { label: 'Indexed Advisories', value: '1,200+' },
      { label: 'Citation Accuracy', value: '99.1%' },
      { label: 'Query Time', value: '0.8 sec' },
    ],
    visualVariant: 'architecture',
    githubUrl: 'https://github.com/samuel23sare',
    liveUrl: 'https://github.com/samuel23sare',
  },
  {
    id: 'zerotrust-auth-kit',
    title: 'ZeroTrust Auth & Session Hardening Kit',
    category: 'Cybersecurity',
    year: '2025',
    role: 'Security Engineer',
    summary:
      'Reusable authentication starter enforcing PKCE flows, short-lived rotation tokens, brute-force throttling, and strict CSP headers for modern web apps.',
    architecture:
      'Modular Express & TypeScript middleware package with automated integration tests covering replay attacks and CSRF edge cases.',
    securityHighlight:
      'Eliminates common token leakage vectors with HttpOnly SameSite cookie patterns and automated header hardening.',
    techStack: ['TypeScript', 'Node.js', 'Express', 'OWASP', 'Docker'],
    metrics: [
      { label: 'Security Tests', value: '38' },
      { label: 'Header Grade', value: 'A+' },
      { label: 'Zero Known CVEs', value: '100%' },
    ],
    visualVariant: 'terminal',
    githubUrl: 'https://github.com/samuel23sare',
    liveUrl: 'https://github.com/samuel23sare',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Dawit Bekele',
    role: 'Senior Systems Lecturer',
    organization: 'Haramaya University · Dept. of IT',
    quote:
      'Samuel consistently bridges theoretical networking and operating system concepts with working code. His attention to Linux hardening and clean full-stack architecture stands out among 3rd-year peers.',
    context: 'Systems & Network Architecture Labs',
  },
  {
    id: 't2',
    name: 'Hanna Tesfaye',
    role: 'Full-Stack Engineering Lead',
    organization: 'Addis Cloud Collective',
    quote:
      'Working alongside Samuel on API security reviews saved our team weeks of refactoring. He spots subtle authentication edge cases early and pairs every finding with a practical TypeScript or Python fix.',
    context: 'Web API & IAM Security Review',
  },
  {
    id: 't3',
    name: 'Yohannes Girma',
    role: 'AI Research Collaborator',
    organization: 'East Africa Open AI Lab',
    quote:
      'What makes Samuel rare is his dual fluency in AI engineering and cybersecurity. He does not just wire up language models—he tests how they fail and designs guardrails that hold up under adversarial inputs.',
    context: 'Prompt Security & RAG Prototyping',
  },
];
