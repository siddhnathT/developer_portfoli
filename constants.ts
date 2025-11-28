
import { ExperienceItem, ProjectItem, SkillCategory, EducationItem, CertificationItem, CareerTrajectoryItem } from './types';



export const LINKS = {
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  email: "siddhnathtiwari7@gmail.com",
  phone: "+49 015510833938",
};

const DATA_EN = {
  PERSONAL_INFO: {
    name: "Siddhnath",
    role: "Full-Stack Developer",
    roles: ["Full-Stack Developer", "Blockchain Developer", "AI Engineer"],
    tagline: "Innovative technology professional seeking to leverage expertise in AI, IoT, and full-stack development.",
    location: "Magdeburg, Germany",
    bio: "Innovative technology professional seeking to leverage expertise in AI, IoT, and full-stack development to create cutting-edge smart systems. With hands-on experience in computer vision, blockchain, and cybersecurity, I aim to develop secure, intelligent solutions that bridge hardware and software for real-world impact.\n\nCurrently pursuing my Masters in Medical Systems Engineering in Germany, I combine a strong foundation in Electronics and Communication with advanced software engineering skills.",
    highlights: [
      "Master's Student in Medical Systems",
      "Expertise in AI & Computer Vision",
      "Blockchain & Smart Contract Development",
      "Cybersecurity & Penetration Testing",
      "Full Stack Web Development"
    ],
    ...LINKS
  },
  STATS: [
    { label: "Years Experience", value: "1+" },
    { label: "Projects", value: "15+" },
    { label: "Technologies", value: "12+" },
    { label: "Certifications", value: "5+" },
  ],
  EXPERIENCE: [
    {
      id: 0,
      role: "Research Assistant – MEC",
      company: "Otto-von-Guericke University",
      period: "2025 – Present",
      description: [
        "Conducting PDAC CT image analysis for medical research.",
        "Developing AI-assisted image processing pipelines.",
        "Collaborating with NCT Heidelberg on clinical AI projects."
      ],
      technologies: ["AI", "Medical Imaging", "CT Analysis", "Image Processing"]
    },
    {
      id: 1,
      role: "Data Quality Specialist",
      company: "Deep Cognition",
      period: "Aug 2023 – Sep 2024",
      description: [
        "Built OCR models with Tesseract, EasyOCR, and OpenCV for data extraction.",
        "Visualized data using Power BI, Matplotlib, and Seaborn.",
        "Fine-tuned LLMs with Hugging Face, PyTorch, and TensorFlow.",
        "Optimized pipelines using Pandas, NumPy, and SQL.",
        "Merged CV (OpenCV, YOLO) and NLP (SpaCy, NLTK) for document automation."
      ],
      technologies: ["OCR", "LLMs", "Python", "Power BI", "TensorFlow"]
    },
    {
      id: 2,
      role: "Web Application Penetration Testing Intern",
      company: "Indian Server Pvt. Ltd.",
      period: "Mar 2023",
      description: [
        "Conducted vulnerability assessments using Burp Suite, OWASP ZAP, Nmap, Wireshark, and Nessus.",
        "Performed network scanning, traffic analysis, and port enumeration.",
        "Identified injection flaws, authentication issues, and misconfigurations.",
        "Prepared security reports with risk assessments and mitigation strategies."
      ],
      technologies: ["Burp Suite", "OWASP", "Network Security", "Nmap"]
    },
    {
      id: 3,
      role: "Data Analysis Intern",
      company: "Deloitte",
      period: "Jun 2022 – Aug 2022",
      description: [
        "Performed data analysis using Excel, Python, and MATLAB for comprehensive analytics.",
        "Cleaned and transformed data with Python (Pandas, NumPy), SQL, and MATLAB.",
        "Automated tasks using Python scripts, MATLAB automation, and Power Query."
      ],
      technologies: ["Python", "SQL", "MATLAB", "Excel"]
    },
    {
      id: 4,
      role: "Consulting Intern (Strategy & UX Design)",
      company: "Accenture",
      period: "Jan 2022 – Apr 2022",
      description: [
        "Created stakeholder presentations using PowerPoint and Canva.",
        "Developed business strategies using SWOT, PESTLE, and Porter’s Five Forces.",
        "Managed projects with Jira and Trello using agile methodologies."
      ],
      technologies: ["Strategy", "UX Design", "Agile", "Jira"]
    }
  ] as ExperienceItem[],
  PROJECTS: [
    {
      id: 1,
      title: "Web-based Malaria Detection System",
      description: "A real-time malaria detection system using VGG19 with a React–Flask web app, providing fast and reliable parasite classification from blood smear images.",
      metric: "97% Accuracy",
      architectureFlow: ["User", "React UI", "Flask", "VGG19 Model", "Prediction"],
      tags: ["React", "Flask", "VGG19", "Deep Learning"],
      link: "#",
    },
    {
      id: 2,
      title: "Handwriting Recognition",
      description: "Machine learning model for recognizing handwritten text.",
      metric: "95% Recognition Rate",
      architectureFlow: ["Input Image", "Preprocessing", "CNN", "Softmax", "Text Output"],
      tags: ["CNN", "Deep Learning", "OCR"],
      link: "#",
    },
    {
      id: 3,
      title: "Hybrid Approach for Liver Tumor Detection",
      description: "Utilized ResNet50 and VGG16 CNN architectures for CT image feature extraction.",
      metric: "97% F1-Score",
      architectureFlow: ["CT Scan", "Preprocessing", "ResNet50/VGG16", "Segmentation", "Tumor Mask"],
      tags: ["CNN", "ResNet50", "VGG16"],
      link: "#",
    },
    {
      id: 4,
      title: "IoT-Based Medical Monitoring System",
      description: "Developed an IoT-enabled real-time patient monitoring system.",
      metric: "Real-time Latency < 200ms",
      architectureFlow: ["Sensors", "Microcontroller", "Wi-Fi", "Cloud Dashboard", "Alert System"],
      tags: ["IoT", "Sensors", "Cloud"],
      link: "#",
    },
    {
      id: 5,
      title: "CratePass: Blockchain Gate Pass Management",
      description: "Developed decentralized application (dApp) on Stellar blockchain.",
      metric: "100% Tamper-Proof",
      architectureFlow: ["User", "Frontend", "Soroban SDK", "Stellar Network", "Smart Contract"],
      tags: ["Blockchain", "Stellar", "Rust"],
      link: "#",
    },
    {
      id: 6,
      title: "Aptos Blockchain To-Do List Application",
      description: "Built full-stack dApp on Aptos blockchain with secure wallet integration.",
      metric: "Secure Wallet Integration",
      architectureFlow: ["User", "Wallet", "Aptos Client", "Move Module", "Blockchain State"],
      tags: ["Aptos", "Blockchain", "Smart Contracts"],
      link: "#",
    }
  ] as ProjectItem[],
  EDUCATION: [
    {
      degree: "Master of Science in Medical Systems Engineering",
      institution: "Otto-von-Guericke Universität Magdeburg, Germany",
      year: "April 2025 – Present",
      description: "Focusing on Medical Imaging, AI in Medicine, and Healthcare IoT."
    },
    {
      degree: "Bachelor of Engineering in Electronics and Communication",
      institution: "Technocrats Institute of Technology",
      year: "2019 – 2023",
      description: ""
    }
  ] as EducationItem[],
  CERTIFICATIONS: [
    {
      name: "Google Cloud Skill Badges",
      issuer: "Google Cloud",
      date: "2022 - Present",
      link: "https://www.skills.google/public_profiles/d80c0530-2bc9-439a-97dc-9dbf012ae17a"
    },
    {
      name: "Strategy Consulting Virtual Internship",
      issuer: "Accenture Australia",
      date: "Sep 2022",
      link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Accenture%20Australia/MD2p8dDih7zoQ9KRC_Accenture%20Australia_sPYePqsxtYhAib4Lm_1662718306482_completion_certificate.pdf"
    },
    {
      name: "Elements of AI",
      issuer: "University of Helsinki",
      date: "Aug 2021",
      link: "https://certificates.mooc.fi/validate/ais3wnkgyx8"
    },
    {
      name: "Blockchain Developer",
      issuer: "Various",
      date: "Mar 2022",
      link: "#"
    }
  ] as CertificationItem[],
  CAREER_TRAJECTORY: [
    {
      id: 1,
      institution: "Accenture",
      role: "Strategy & UX Design Intern",
      level: 1.5,
      date: "2022-01-01",
      end: "2022-04-30",
      icon: "Briefcase",
      description: "Strategy & UX Design"
    },
    {
      id: 2,
      institution: "Deloitte",
      role: "Data Analysis Intern",
      level: 1.8,
      date: "2022-06-01",
      end: "2022-08-31",
      icon: "BarChart3",
      description: "Data Analysis"
    },
    {
      id: 3,
      institution: "Indian Server Pvt. Ltd.",
      role: "Web App Pen-Testing Intern",
      level: 2.2,
      date: "2023-03-01",
      end: "2023-03-31",
      icon: "Shield",
      description: "Cybersecurity"
    },
    {
      id: 4,
      institution: "Deep Cognition",
      role: "Data Quality Specialist",
      level: 3.0,
      date: "2023-08-01",
      end: "2024-09-30",
      icon: "Brain",
      description: "AI & Data Quality"
    },
    {
      id: 5,
      institution: "Otto-von-Guericke University",
      role: "Research Assistant",
      level: 4.0,
      date: "2025-01-01",
      end: "2025-12-31",
      icon: "GraduationCap",
      description: "Medical Imaging & AI"
    }
  ] as CareerTrajectoryItem[],
  UI: {
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      hireMe: "Hire Me"
    },
    hero: {
      greeting: "Hi, I'm",
      viewWork: "View Work",
      openToWork: "Open to Work"
    },
    stats: {
      yearsExperience: "Years Experience",
      projects: "Projects",
      technologies: "Technologies",
      certifications: "Certifications"
    },
    sectionTitles: {
      about: "About Me",
      experience: "Work Experience",
      projects: "Featured Projects",
      skills: "Technical Skills",
      education: "Education",
      certifications: "Certifications",
      contact: "Get In Touch",
      careerGrowth: "Career Growth"
    },
    contact: {
      getInTouch: "Let's Connect",
      email: "Email",
      phone: "Phone",
      location: "Location",
      sendMessage: "Send Message",
      namePlaceholder: "Your Name",
      emailPlaceholder: "Your Email",
      messagePlaceholder: "Your Message",
      sending: "Sending...",
      send: "Send Message"
    }
  },
  SKILLS: [
    {
      category: "Programming Languages",
      items: ["Python", "Java", "C++", "SQL", "R", "Rust"]
    },
    {
      category: "Artificial Intelligence",
      items: ["TensorFlow", "PyTorch", "OpenCV", "YOLO", "LLMs", "Hugging Face", "Scikit-learn"]
    },
    {
      category: "Web & Cloud",
      items: ["React", "TypeScript", "Tailwind CSS", "Google Cloud", "AWS", "Docker"]
    },
    {
      category: "Data Analytics",
      items: ["Power BI", "Tableau", "Pandas", "NumPy", "Matplotlib", "Excel"]
    },
    {
      category: "Security Tools",
      items: ["Burp Suite", "OWASP ZAP", "Nmap", "Wireshark", "Nessus"]
    },
    {
      category: "Hardware / IoT",
      items: ["Raspberry Pi", "Arduino", "MQTT", "Embedded Systems", "Sensors"]
    }
  ] as SkillCategory[]
};

const DATA_DE = {
  PERSONAL_INFO: {
    ...DATA_EN.PERSONAL_INFO,
    role: "Full-Stack Entwickler",
    roles: ["Full-Stack Entwickler", "Blockchain Entwickler", "KI Ingenieur"],
    tagline: "Innovativer Technologie-Profi mit Expertise in KI, IoT und Full-Stack-Entwicklung.",
    location: "Magdeburg, Deutschland",
    bio: "Innovativer Technologie-Profi, der Expertise in KI, IoT und Full-Stack-Entwicklung nutzt, um intelligente Systeme zu schaffen. Mit praktischer Erfahrung in Computer Vision, Blockchain und Cybersicherheit entwickle ich sichere Lösungen, die Hardware und Software verbinden.\n\nDerzeit absolviere ich meinen Master in Medical Systems Engineering in Deutschland und kombiniere eine starke Basis in Elektronik mit fortgeschrittener Softwaretechnik.",
    highlights: [
      "Master-Student in Medical Systems",
      "Expertise in KI & Computer Vision",
      "Blockchain & Smart Contract Entwicklung",
      "Cybersicherheit & Penetration Testing",
      "Full Stack Web Entwicklung"
    ]
  },
  STATS: [
    { label: "Jahre Erfahrung", value: "1+" },
    { label: "Projekte", value: "15+" },
    { label: "Technologien", value: "12+" },
    { label: "Zertifikate", value: "5+" },
  ],
  EXPERIENCE: [
    {
      id: 0,
      role: "Wissenschaftliche Hilfskraft – MEC",
      company: "Otto-von-Guericke Universität",
      period: "2025 – Heute",
      description: [
        "Durchführung von PDAC-CT-Bildanalysen für die medizinische Forschung.",
        "Entwicklung von KI-gestützten Bildverarbeitungspipelines.",
        "Zusammenarbeit mit dem NCT Heidelberg an klinischen KI-Projekten."
      ],
      technologies: ["KI", "Medizinische Bildgebung", "CT Analyse", "Bildverarbeitung"]
    },
    {
      id: 1,
      role: "Data Quality Specialist",
      company: "Deep Cognition",
      period: "Aug 2023 – Sep 2024",
      description: [
        "Erstellung von OCR-Modellen mit Tesseract, EasyOCR und OpenCV.",
        "Datenvisualisierung mit Power BI, Matplotlib und Seaborn.",
        "Feinabstimmung von LLMs mit Hugging Face, PyTorch und TensorFlow.",
        "Optimierung von Pipelines mit Pandas, NumPy und SQL.",
        "Verbindung von CV (OpenCV, YOLO) und NLP (SpaCy, NLTK) für Dokumentenautomatisierung."
      ],
      technologies: ["OCR", "LLMs", "Python", "Power BI", "TensorFlow"]
    },
    {
      id: 2,
      role: "Praktikant für Web-App-Penetrationstests",
      company: "Indian Server Pvt. Ltd.",
      period: "Mär 2023",
      description: [
        "Durchführung von Schwachstellenanalysen mit Burp Suite, OWASP ZAP, Nmap.",
        "Netzwerk-Scanning, Verkehrsanalyse und Port-Enumeration.",
        "Identifizierung von Injektionsfehlern und Authentifizierungsproblemen.",
        "Erstellung von Sicherheitsberichten mit Risikobewertungen."
      ],
      technologies: ["Burp Suite", "OWASP", "Netzwerksicherheit", "Nmap"]
    },
    {
      id: 3,
      role: "Praktikant für Datenanalyse",
      company: "Deloitte",
      period: "Jun 2022 – Aug 2022",
      description: [
        "Datenanalyse mit Excel, Python und MATLAB.",
        "Bereinigung und Transformation von Daten mit Python (Pandas, NumPy) und SQL.",
        "Automatisierung von Aufgaben mit Python-Skripten und MATLAB."
      ],
      technologies: ["Python", "SQL", "MATLAB", "Excel"]
    },
    {
      id: 4,
      role: "Consulting Intern (Strategie & UX Design)",
      company: "Accenture",
      period: "Jan 2022 – Apr 2022",
      description: [
        "Erstellung von Präsentationen mit PowerPoint und Canva.",
        "Entwicklung von Geschäftsstrategien (SWOT, PESTLE).",
        "Projektmanagement mit Jira und Trello (Agile)."
      ],
      technologies: ["Strategie", "UX Design", "Agile", "Jira"]
    }
  ] as ExperienceItem[],
  PROJECTS: [
    {
      id: 1,
      title: "Webbasierte Malaria-Erkennung",
      description: "Entwicklung einer Web-App zur Malaria-Erkennung mittels Bildanalyse.",
      metric: "97% Genauigkeit",
      architectureFlow: ["Nutzer", "Web UI", "Flask", "VGG19 Modell", "Vorhersage"],
      tags: ["VGG19", "Transfer Learning", "Flask", "Web App"],
      link: "#",
    },
    {
      id: 2,
      title: "Handschrifterkennung",
      description: "Machine-Learning-Modell zur Erkennung handschriftlicher Texte.",
      metric: "95% Erkennungsrate",
      architectureFlow: ["Eingabebild", "Vorverarbeitung", "CNN", "Softmax", "Textausgabe"],
      tags: ["CNN", "Deep Learning", "OCR"],
      link: "#",
    },
    {
      id: 3,
      title: "Hybrider Ansatz zur Lebertumorerkennung",
      description: "Nutzung von ResNet50 und VGG16 CNN-Architekturen für CT-Bildanalyse.",
      metric: "97% F1-Score",
      architectureFlow: ["CT Scan", "Vorverarbeitung", "ResNet50/VGG16", "Segmentierung", "Tumormaske"],
      tags: ["CNN", "ResNet50", "VGG16"],
      link: "#",
    },
    {
      id: 4,
      title: "IoT-basiertes medizinisches Überwachungssystem",
      description: "Entwicklung eines IoT-fähigen Echtzeit-Patientenüberwachungssystems.",
      metric: "Echtzeit-Latenz < 200ms",
      architectureFlow: ["Sensoren", "Mikrocontroller", "WLAN", "Cloud Dashboard", "Alarmsystem"],
      tags: ["IoT", "Sensoren", "Cloud"],
      link: "#",
    },
    {
      id: 5,
      title: "CratePass: Blockchain Gate Pass Management",
      description: "Entwicklung einer dezentralen Anwendung (dApp) auf der Stellar-Blockchain.",
      metric: "100% Manipulationssicher",
      architectureFlow: ["Nutzer", "Frontend", "Soroban SDK", "Stellar Netzwerk", "Smart Contract"],
      tags: ["Blockchain", "Stellar", "Rust"],
      link: "#",
    },
    {
      id: 6,
      title: "Aptos Blockchain To-Do Listen App",
      description: "Full-Stack dApp auf der Aptos-Blockchain mit sicherer Wallet-Integration.",
      metric: "Sichere Wallet-Integration",
      architectureFlow: ["Nutzer", "Wallet", "Aptos Client", "Move Modul", "Blockchain Status"],
      tags: ["Aptos", "Blockchain", "Smart Contracts"],
      link: "#",
    }
  ] as ProjectItem[],
  EDUCATION: [
    {
      degree: "Master of Science in Medical Systems Engineering",
      institution: "Otto-von-Guericke Universität Magdeburg, Deutschland",
      year: "April 2025 – Heute",
      description: "Fokus auf Medizinische Bildgebung, KI in der Medizin und Healthcare IoT."
    },
    {
      degree: "Bachelor of Engineering in Electronics and Communication",
      institution: "Technocrats Institute of Technology",
      year: "2019 – 2023",
      description: ""
    }
  ] as EducationItem[],
  CERTIFICATIONS: [
    {
      name: "Google Cloud Skill Badges",
      issuer: "Google Cloud",
      date: "2022 - Heute",
      link: "https://www.skills.google/public_profiles/d80c0530-2bc9-439a-97dc-9dbf012ae17a"
    },
    {
      name: "Strategy Consulting Virtual Internship",
      issuer: "Accenture Australia",
      date: "Sep 2022",
      link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Accenture%20Australia/MD2p8dDih7zoQ9KRC_Accenture%20Australia_sPYePqsxtYhAib4Lm_1662718306482_completion_certificate.pdf"
    },
    {
      name: "Elements of AI",
      issuer: "University of Helsinki",
      date: "Aug 2021",
      link: "https://certificates.mooc.fi/validate/ais3wnkgyx8"
    },
    {
      name: "Blockchain Developer",
      issuer: "Verschiedene",
      date: "Mär 2022",
      link: "#"
    }
  ] as CertificationItem[],
  CAREER_TRAJECTORY: [
    {
      id: 1,
      institution: "Accenture",
      role: "Strategy & UX Design Intern",
      level: 1.5,
      date: "2022-01-01",
      end: "2022-04-30",
      icon: "Briefcase",
      description: "Strategy & UX Design"
    },
    {
      id: 2,
      institution: "Deloitte",
      role: "Data Analysis Intern",
      level: 1.8,
      date: "2022-06-01",
      end: "2022-08-31",
      icon: "BarChart3",
      description: "Data Analysis"
    },
    {
      id: 3,
      institution: "Indian Server Pvt. Ltd.",
      role: "Web App Pen-Testing Intern",
      level: 2.2,
      date: "2023-03-01",
      end: "2023-03-31",
      icon: "Shield",
      description: "Cybersecurity"
    },
    {
      id: 4,
      institution: "Deep Cognition",
      role: "Data Quality Specialist",
      level: 3.0,
      date: "2023-08-01",
      end: "2024-09-30",
      icon: "Brain",
      description: "AI & Data Quality"
    },
    {
      id: 5,
      institution: "Otto-von-Guericke University",
      role: "Research Assistant",
      level: 4.0,
      date: "2025-01-01",
      end: "2025-12-31",
      icon: "GraduationCap",
      description: "Medical Imaging & AI"
    }
  ] as CareerTrajectoryItem[],
  UI: {
    nav: {
      about: "Über Mich",
      experience: "Erfahrung",
      projects: "Projekte",
      skills: "Fähigkeiten",
      contact: "Kontakt",
      hireMe: "Engagieren"
    },
    hero: {
      greeting: "Hallo, ich bin",
      viewWork: "Arbeit ansehen",
      openToWork: "Offen für Arbeit"
    },
    stats: {
      yearsExperience: "Jahre Erfahrung",
      projects: "Projekte",
      technologies: "Technologien",
      certifications: "Zertifikate"
    },
    sectionTitles: {
      about: "Über Mich",
      experience: "Berufserfahrung",
      projects: "Ausgewählte Projekte",
      skills: "Technische Fähigkeiten",
      education: "Ausbildung",
      certifications: "Zertifizierungen",
      contact: "Kontaktieren",
      careerGrowth: "Karriereentwicklung"
    },
    contact: {
      getInTouch: "Lass uns verbinden",
      email: "E-Mail",
      phone: "Telefon",
      location: "Standort",
      sendMessage: "Nachricht senden",
      namePlaceholder: "Dein Name",
      emailPlaceholder: "Deine E-Mail",
      messagePlaceholder: "Deine Nachricht",
      sending: "Senden...",
      send: "Nachricht senden"
    }
  },
  SKILLS: [
    {
      category: "Programmiersprachen",
      items: ["Python", "Java", "C++", "SQL", "R", "Rust"]
    },
    {
      category: "Künstliche Intelligenz",
      items: ["TensorFlow", "PyTorch", "OpenCV", "YOLO", "LLMs", "Hugging Face", "Scikit-learn"]
    },
    {
      category: "Web & Cloud",
      items: ["React", "TypeScript", "Tailwind CSS", "Google Cloud", "AWS", "Docker"]
    },
    {
      category: "Datenanalyse",
      items: ["Power BI", "Tableau", "Pandas", "NumPy", "Matplotlib", "Excel"]
    },
    {
      category: "Sicherheitstools",
      items: ["Burp Suite", "OWASP ZAP", "Nmap", "Wireshark", "Nessus"]
    },
    {
      category: "Hardware / IoT",
      items: ["Raspberry Pi", "Arduino", "MQTT", "Embedded Systems", "Sensoren"]
    }
  ] as SkillCategory[]
};

export const CAREER_DATA = [
  { year: '2022', roles: 2, projects: 2 },
  { year: '2023', roles: 2, projects: 4 },
  { year: '2024', roles: 1, projects: 6 },
  { year: '2025', roles: 1, projects: 8 },
];

// Export helpers to get data based on language
export const getData = (lang: 'en' | 'de') => {
  return lang === 'de' ? DATA_DE : DATA_EN;
};

// Default exports for backward compatibility (defaults to EN)
export const PERSONAL_INFO = DATA_EN.PERSONAL_INFO;
export const EXPERIENCE = DATA_EN.EXPERIENCE;
export const PROJECTS = DATA_EN.PROJECTS;
export const EDUCATION = DATA_EN.EDUCATION;
export const CERTIFICATIONS = DATA_EN.CERTIFICATIONS;
export const CAREER_TRAJECTORY = DATA_EN.CAREER_TRAJECTORY;
export const STATS = DATA_EN.STATS;
export const SKILLS = DATA_EN.SKILLS;
