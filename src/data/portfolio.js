export const hero = {
  name: "Bongani Venkatasivakumar",
  title: "Full Stack Developer | AI-pOWERED Applications",
  tagline:
    "Building scalable web applications, backend systems, and AI-powered solutions that solve real-world problems.",
  email: "bonganisivakumar203@gmail.com",
  phone: "+91 9154705882",
  github: "https://github.com/BVSK203",
  linkedin: "https://www.linkedin.com/in/bongani-venkatasivakumar-3337b1265/",
  location: "Bengaluru, India",
  techBadges: ["Python", "React.js", "Laravel", "Docker", "MongoDB", "AI", "RAG", "Qdrant"],
};

export const about = {
  paragraphs: [
    "Hey there! I'm Sivakumar, a Computer Science graduate passionate about technology, coding, and building useful products.",
    "I enjoy developing APIs, building features that solve real-world problems, and turning ideas into working software. Professionally, I have experience in Full Stack Development, Backend Engineering, AI-powered applications, REST API development, and system integrations.",
    "I have worked with Laravel, Python Flask, React.js, MongoDB, Docker, and modern web technologies. My interests include Generative AI, Machine Learning integrations, RAG systems, vector databases, and chatbot development.",
    "I enjoy collaborating with teams, learning new technologies, and building products that create real value for users.",
  ],
  stats: [
    { value: "2+", label: "Internships" },
    { value: "4+", label: "Major Projects" },
    { value: "AI & ML", label: "Integrations" },
    { value: "Full Stack", label: "Development" },
  ],
};

export const experiences = [
   {
    title: "Full Stack Developer Intern",
    company: "Pinaca Technologies Private Limited",
    period: "may 2026 – present",
    location: "nagpur, India",
    tags: ["Python", "Flask", "MongoDB", "Qdrant", "Docker", "REST APIs","LLMs","RAG"],
responsibilities: [
"Developed and maintained backend services and REST APIs using Python Flask for production-grade applications.",
"Built and integrated AI-powered features, including a Medical RAG chatbot using Python, MongoDB, and Qdrant Vector Database.",
"Designed document ingestion pipelines for file uploads, text processing, metadata extraction, chunking, and vector storage.",
"Contributed to frontend and mobile application development using React.js and React Native, supporting applications used by 1,000+ users.",
"Worked with Docker, Docker Compose, prompt optimization, testing, debugging, deployment, and performance enhancement of scalable applications."
]

,
  },
  {
    title: "Full Stack Developer Intern",
    company: "Myteknoland Software Pvt. Ltd.",
    period: "December 2025 – april 2026",
    location: "rayachoty, India",
    tags: ["Laravel",  "my sql","REST APIs","Blade","Firebase"],
    responsibilities: [
      "Developed backend modules for attendance management, student lifecycle management, and fee tracking using Laravel.",
      "Built secure REST APIs consumed by Flutter mobile applications.",
      "Implemented authentication, role-based access control, and permission workflows.",
      "Developed queue-based automation and cron jobs for attendance and notification systems.",
      "Integrated Firebase Cloud Messaging and WhatsApp APIs."
    ],
  },
  {
    title: "Backend Developer Intern",
    company: "Yoktha Technologies",
    period: "September 2024 – March 2025",
    location: "Hyderabad,India",
    tags: ["React.js", "Node.js", "WebSockets", "REST APIs"],
    responsibilities: [
      "Worked on a QR-code-based pizza ordering web application using React.js and backend APIs.",
      "Contributed to authentication, order management, and WebSocket integration.",
      "Developed REST APIs and collaborated with senior developers on backend enhancements.",
      "Implemented workflows that automatically routed customer orders to the admin dashboard.",
      "Assisted in frontend development and user experience improvements.",
    ],
  },
];

export const skills = [
  {
    category: "Programming Languages",
    icon: "code",
    items: ["Python", "JavaScript", "PHP"],
  },
  {
    category: "Frontend",
    icon: "monitor",
    items: ["React.js", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "Backend",
    icon: "server",
    items: ["Laravel", "Flask", "Django", "Node.js", "Express.js"],
  },
  {
    category: "Databases",
    icon: "database",
    items: ["MongoDB", "MySQL", "SQL", "Qdrant"],
  },
  {
    category: "AI & RAG",
    icon: "brain",
    items: ["Prompt Engineering", "Vector Embeddings", "Semantic Search", "RAG", "LLMs"],
  },
  {
    category: "Cloud & DevOps",
    icon: "cloud",
    items: ["Docker", "Docker Compose", "Git", "GitHub"],
  },
  {
    category: "Technologies",
    icon: "zap",
    items: ["REST APIs", "JWT", "WebSockets", "Firebase Cloud Messaging"],
  },
  {
    category: "Operating Systems",
    icon: "cpu",
    items: ["Linux", "Windows"],
  },
];

export const projects = [
  {
    title: "Medical RAG Chatbot",
    description:
      "An intelligent medical chatbot powered by Retrieval-Augmented Generation (RAG). Processed and indexed 20GB+ of medical documents for semantic search and context-aware response retrieval with prompt optimization.",
    tags: ["Python", "Flask", "MongoDB", "Qdrant", "Docker", "RAG"],
    github: "https://github.com/BVSK203",
    live: null,
    gradient: "from-indigo-500 to-purple-600",
    icon: "🤖",
  },
  {
    title: "School Management System",
    description:
      "Full-featured school management platform with attendance tracking, student lifecycle management, fee tracking, and notification modules. Secure REST APIs for Flutter mobile applications with role-based access control.",
    tags: ["Laravel", "MySQL", "REST APIs", "JWT", "Firebase"],
    github: "https://github.com/BVSK203",
    live: null,
    gradient: "from-blue-500 to-cyan-600",
    icon: "🏫",
  },
  {
    title: "QR-Based Pizza Ordering System",
    description:
      "Real-time pizza ordering system with QR code scanning, WebSocket-based live order tracking, and admin workflow automation. Customers scan a QR code, place orders, and track them in real time.",
    tags: ["React.js", "Node.js", "WebSockets", "REST APIs"],
    github: "https://github.com/BVSK203",
    live: null,
    gradient: "from-orange-500 to-red-600",
    icon: "🍕",
  },
  {
    title: "Face Detection Attendance System",
    description:
      "AI-powered attendance system using real-time face detection via OpenCV. Automatically marks attendance, stores records in MongoDB, and provides a React.js dashboard for monitoring.",
    tags: ["Python", "OpenCV", "Flask", "React.js", "MongoDB"],
    github: "https://github.com/BVSK203",
    live: null,
    gradient: "from-emerald-500 to-teal-600",
    icon: "👁️",
  },
];

export const education = {
  degree: "Bachelor of Technology in Computer Science and Engineering",
  institution: "Siddartha Educational Academy Group of Institutions",
  location: "Tirupati, Andhra Pradesh",
  period: "2020 – 2024",
  cgpa: "7.4",
};

export const certifications = [
  {
    title: "NPTEL Cloud Computing Certification",
    issuer: "NPTEL – IIT",
    icon: "☁️",
    color: "from-blue-500 to-indigo-600",
  },
  {
    title: "Python Full Stack Development",
    issuer: "Harsha Trainings",
    icon: "🐍",
    color: "from-green-500 to-emerald-600",
  },
];
