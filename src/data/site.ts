// Personal details, experience, skills, and education used across the site.

export const site = {
  name: 'Rut Patel',
  title: 'Rut Patel - Computer Vision & Software Engineering',
  description:
    'Rut Patel is an MS CS student at USC (May 2027) building computer vision and 3D perception systems for driving, robotics, and spatial scenes, with production backend and cloud engineering experience.',
  location: 'Los Angeles, CA · Open to Relocation',
  graduation: 'MS CS @ USC · May 2027',
  email: 'rut.patel6684@gmail.com',
  github: 'https://github.com/rutpatel4003',
  linkedin: 'https://www.linkedin.com/in/rutpatel6684',
  resume: '/resume.pdf',
  ogImage: '/media/materialtrack/tasks-poster.jpg',
  // Privacy-first, cookie-free analytics (GDPR/CCPA compliant, no cookie banner needed).
  // Create a free private site at https://www.goatcounter.com and paste your site code here (e.g. 'rutpatel').
  goatcounterCode: '',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'About', href: '/about' },
];

export type HighlightStat = {
  value: string;
  label: string;
  source: string;
  href: string;
};

export const headlineStats: HighlightStat[] = [
  {
    value: '−12.7%',
    label: 'Real KITTI depth RMSE from simulated-only training',
    source: 'Mask2See',
    href: '/work/mask2see',
  },
  {
    value: '+8.5 pt',
    label: 'Visibility F1 tracking points on self-occluding cloth',
    source: 'MaterialTrack',
    href: '/work/materialtrack',
  },
  {
    value: '+23 pt',
    label: 'Base-class accuracy from learned multi-view 3D fusion',
    source: 'OpenSceneGuard',
    href: '/work/opensceneguard',
  },
  {
    value: '100K+',
    label: 'Trademark images in production visual search (0.73 mAP)',
    source: 'Iolite · Work',
    href: '/work/visual-search',
  },
];

export type Job = {
  role: string;
  org: string;
  place: string;
  period: string;
  type: 'industry' | 'research';
  summary: string;
  highlights?: string[];
  tags: string[];
};

export const experience: Job[] = [
  {
    role: 'Software Engineer Intern (Backend)',
    org: 'Samtek Inc.',
    place: 'Herndon, VA',
    period: 'Jun 2026 - Present',
    type: 'industry',
    summary:
      'Building multi-cloud backup & disaster recovery pipelines, cloud access search, and policy rollout safeguards in Go.',
    highlights: [
      'Built rate-limited Go and Temporal pipelines that pull GCP and Azure backup status (snapshots, continuous recovery, VM-to-disk coverage) into one view, isolating failures so outages never trigger false alerts.',
      'Cut cloud access investigations ("who can reach this resource, and why?") from hours to 1-2 seconds by indexing roles, users, scopes, and deny rules across 6+ governance tables in Go (GORM) with safe-to-rerun refreshes.',
      'Validated safety controls for multi-organization access-policy rollouts via end-to-end integration tests: no self-approval, edited changes lose approval, and any failure halts rollout to other organizations.',
    ],
    tags: ['Go', 'Temporal', 'GCP', 'Azure', 'GORM', 'PostgreSQL', 'RBAC', 'Integration Testing'],
  },
  {
    role: 'Research Assistant',
    org: 'USC Economics',
    place: 'Los Angeles, CA',
    period: 'Oct 2026 - Present',
    type: 'research',
    summary:
      'Developing computer vision pipelines to measure the condition of school buildings from aerial imagery.',
    tags: ['Computer Vision', 'Aerial Imagery', 'PyTorch'],
  },
  {
    role: 'Data Engineer Intern',
    org: 'Class Valuation',
    place: 'Troy, MI',
    period: 'Jan - Jul 2025',
    type: 'industry',
    summary:
      'Automated LLM classification pipelines on AWS Batch/Bedrock and Multi-AZ OpenSearch infrastructure.',
    highlights: [
      'Designed a weekly pipeline (cron, AWS Batch, C#) that classifies MongoDB records with LLMs on AWS Bedrock using versioned prompts, trimming runtime by 40% in benchmark testing after profiling bottlenecks.',
      'Automated OpenSearch deployment using infrastructure as code (CloudFormation) and Jenkins CI/CD, including Multi-AZ resilience, custom domain with HTTPS (ACM), and scheduled S3 backups, lowering manual operations work by 30%.',
    ],
    tags: ['AWS Batch', 'AWS Bedrock', 'C#', 'CloudFormation', 'OpenSearch', 'Jenkins'],
  },
  {
    role: 'Software Engineer Intern (Backend & ML)',
    org: 'Iolite Softwares',
    place: 'Gujarat, India',
    period: 'Jan - Jun 2025',
    type: 'industry',
    summary:
      'Shipped production trademark visual search, natural-language-to-SQL LLM tooling, and .NET Core APIs.',
    highlights: [
      'Developed a visual search service that flags look-alike marks across 100K+ trademark images (0.73 mAP on a custom test set) using DINOv2 image embeddings and OpenCV geometric matching, exposed through backend REST APIs.',
      'Replaced repetitive 10-15 line SQL queries with plain-English requests via a multi-stage LLM pipeline that retrieves context, checks, and executes generated SQL, reducing manual query writing by ~80%.',
      'Shipped a desktop app (Python, CustomTkinter) for tracking trademarks and patents, backed by .NET Core APIs with login, role-based permissions, caching, and data ingestion from multiple sources.',
    ],
    tags: ['DINOv2', 'OpenCV', 'PyTorch', 'LLM / SQL', '.NET Core', 'REST APIs'],
  },
];

export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'Computer Vision & 3D',
    items: [
      'PyTorch',
      'OpenCV',
      'Mask2Former',
      'Depth Anything V2',
      'CoTracker3',
      'DINOv2',
      'SigLIP 2',
      'SAM 2.1',
      'ByteTrack',
      'LiDAR & RGB-D Geometry',
      'Camera Calibration',
    ],
  },
  {
    title: 'Machine Learning & AI',
    items: [
      'Hugging Face Transformers',
      'LangChain & LangGraph',
      'Qdrant (Vector DB)',
      'llama.cpp & Ollama',
      'NF4 / Q5 Quantization',
      'Hybrid RAG & Reranking',
      'scikit-learn',
      'TensorFlow',
      'NumPy',
    ],
  },
  {
    title: 'Backend & Languages',
    items: [
      'Python',
      'Go (GORM)',
      'C++',
      'C# / .NET Core',
      'TypeScript & JavaScript',
      'SQL',
      'REST APIs & GraphQL',
      'FastAPI & Flask',
      'Role-Based Access Control',
    ],
  },
  {
    title: 'Cloud, Data & Infra',
    items: [
      'AWS (Batch, S3, Lambda, Bedrock)',
      'GCP & Azure (Backup & Cloud SDKs)',
      'Temporal Workflows',
      'CloudFormation (IaC)',
      'Docker',
      'Jenkins & GitHub Actions',
      'PostgreSQL & MySQL',
      'MongoDB',
      'OpenSearch',
      'Unit & Integration Testing',
    ],
  },
];

export const education = [
  {
    school: 'University of Southern California',
    degree: 'Master of Science in Computer Science',
    detail: 'GPA 3.6 / 4.0',
    period: 'Expected May 2027',
    location: 'Los Angeles, CA',
  },
  {
    school: 'Pandit Deendayal Energy University',
    degree: 'B.Tech in Information & Communication Technology',
    detail: 'GPA 9.76 / 10',
    period: 'May 2025',
    location: 'Gujarat, India',
  },
];

export const achievements = [
  {
    title: 'Chair, IEEE Computational Intelligence Society',
    meta: 'Student Chapter',
    detail:
      'Led a 20+ member team organizing 3+ technical events (40+ attendees each), taught a machine learning workshop, and hosted industry engineers for student networking.',
  },
  {
    title: 'Hackathon Finalist - Odoo Combat & SSIP 2.0',
    meta: '600+ Teams · Innovation Grant',
    detail:
      'Finalist out of 600+ teams at Odoo Combat and finalist at SSIP 2.0 (Gujarat), where the project earned a university innovation grant from PDEU.',
  },
];

// Check these titles against your transcript before publishing.
export const courses = [
  { code: 'CSCI 566', name: 'Deep Learning and Its Applications' },
  { code: 'CSCI 645', name: 'Robot Manipulation' },
  { code: 'CSCI 545', name: 'Robotics' },
  { code: 'CSCI 570', name: 'Analysis of Algorithms' },
  { code: 'CSCI 587', name: 'Geospatial Information Management' },
  { code: 'CSCI 522', name: 'Game Engine Development' },
];
