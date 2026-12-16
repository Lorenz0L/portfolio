export const profile = {
  name: "Lorenzo Lemus",
  email: "lemuslorenzo56@gmail.com",
  phone: "(805) 759-9990",
  location: "La Jolla, CA",
  school: "UC San Diego",
  degree: "B.S. Computer Science",
  grad: "Expected Dec. 2027",
  links: {
    github: "https://github.com/Lorenz0L",
    linkedin: "https://linkedin.com/in/lorenzo-lemus",
    resume: "/Lorenzo_Lemus_Resume.pdf",
  },
  intro:
    "CS student at UC San Diego. I like building things end to end, from the idea to something people can actually use.",
  about: [
    "I'm studying Computer Science at UC San Diego. I care about clean code, clear thinking, and shipping work that holds up.",
    "I've worked across full-stack apps, research projects, and internships. Curious about a lot of areas, and I learn fast when I get to work with something new.",
  ],
  now: [
    "Data Analytics Intern · NREIP",
    "Coursework at UC San Diego",
    "Open to internships and new-grad roles",
  ],
  skills: [
    "Python",
    "TypeScript",
    "Java",
    "C/C++",
    "SQL",
    "PyTorch",
    "Scikit-learn",
    "Pandas",
    "RAG",
    "LangChain",
    "ChromaDB",
    "React",
    "FastAPI",
    "Spring Boot",
    "PostgreSQL",
    "AWS",
    "Docker",
    "QKeras",
  ],
};

export const projects = [
  {
    title: "Anime Recommender",
    year: "2025",
    blurb:
      "RAG over 3,000+ synopses: ChromaDB embeddings, Groq Llama 3 re-ranking, FastAPI + React.",
    stack: ["Python", "FastAPI", "React", "ChromaDB", "Groq"],
    href: "https://github.com/Lorenz0L",
  },
  {
    title: "NBA Predictor",
    year: "2025",
    blurb:
      "Live-feature Scikit-learn model. Precision 51% to 67% with rolling metrics and honest time splits.",
    stack: ["Python", "Pandas", "Scikit-learn", "FastAPI"],
    href: "https://github.com/Lorenz0L",
  },
  {
    title: "Sports SQL Lab",
    year: "2025",
    blurb:
      "Multi-season warehouse with windows and CTEs, plotted for people who don't write SQL.",
    stack: ["PostgreSQL", "Python", "Plotly"],
    href: "https://github.com/Lorenz0L",
  },
  {
    title: "Image API",
    year: "2025",
    blurb:
      "Spring Boot + S3/MinIO + Flyway + Docker Compose. Local and cloud stay in sync.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "AWS", "Docker"],
    href: "https://github.com/Lorenz0L",
  },
];

export const experience = [
  {
    org: "NREIP",
    role: "Data Analytics Intern",
    when: "Oct 2026 - Present",
    points: [
      "Spectral wave analysis for seismic geophysics inspections with a Navy research team.",
      "SE/IR testing: filtering, Fourier transforms, sampling, SNR.",
    ],
  },
  {
    org: "UC San Diego",
    role: "FPGA Neural Net Research",
    when: "Sept 2025 - June 2026",
    points: [
      "2-8 bit quantized ensembles with QKeras; hls4ml to Vivado for FPGA deploy.",
      "Validated on MNIST, CIFAR-10, and jet substructure data.",
    ],
  },
  {
    org: "House of Pancakes Academy",
    role: "Software Engineer Intern",
    when: "Sept 2025 - Dec 2025",
    points: [
      "Supabase pipeline on 5M+ rows; caching cut multi-filter reload latency ~70%.",
      "Bayesian NFL eval on 31K+ plays; React/TS WebSocket dashboard for coaches.",
    ],
  },
];
