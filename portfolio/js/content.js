/*
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit this file to change text, links, projects or skills.
 *  You never need to touch index.html or main.js for content.
 * ─────────────────────────────────────────────────────────────
 */
window.SITE = {
  name: { first: "Yashraj", last: "Rathod" },
  // Shown under your photo in the "Web Presence" section. TODO: replace when you pick your handle.
  handle: "@Rathodyashraj",
  email: "yashrajrathod491@gmail.com",

  loader: {
    subtitle: "Personal Portfolio",
    steps: ["Learn.", "Build.", "Break.", "Ship."],
  },

  hero: {
    intro: "Hey there! You've just found the portfolio of a",
    // Typed one after another, then deleted, in a loop.
    words: ["DEVELOPER", "ENGINEER", "BUILDER", "RESEARCHER"],
    tagline: "Yashraj Rathod | CSE @ IIT Jodhpur",
  },

  links: {
    linkedin: "https://www.linkedin.com/in/yashraj-r/",
    github: "https://github.com/Rathodyashraj",
    leetcode: "https://leetcode.com/u/Yash4911111/",
  },

  // Put your resume at this path (replace the placeholder file).
  resume: "assets/Yashraj_Rathod_Resume.pdf",
  // Image of the resume, shown on phones (they can't display PDFs in a popup) or if the PDF can't load.
  // After replacing the PDF, regenerate it: pdftoppm -png -r 170 -singlefile assets/Yashraj_Rathod_Resume.pdf preview
  resumeImage: "assets/resume-preview.jpg",
  // Put your photo at e.g. "assets/photo.jpg". Empty string shows your initials instead.
  photo: "",

  about: [
    "I'm a final-year Computer Science undergraduate at IIT Jodhpur who builds systems that keep working when things go wrong: a workflow engine that finishes every job exactly once through crashes, end-to-end encrypted peer-to-peer file sharing, and a fully local multi-agent assistant.",
    "As a Research Intern at MedISA Lab, I worked on federated machine unlearning for CT super-resolution models. I'm looking for full-time software engineering roles building reliable backend and distributed systems.",
  ],
  aboutButton: { label: "Explore My GitHub", href: "https://github.com/Rathodyashraj" },

  experience: [
    {
      org: "MedISA Lab, IIT Jodhpur",
      monogram: "M",
      role: "Research Intern",
      dates: "AUG 2026 – OCT 2026",
      points: [
        "Designed a client-level unlearning method that removes a withdrawn hospital's influence from a federated VQ-VAE-2 CT super-resolution model trained on 4 hospital datasets, without needing that hospital's data.",
        "Developed a model-agnostic, latent-space unlearning method for diffusion and GAN super-resolution models that needs only the initial weights and works with secure aggregation.",
        "Derived the method's closed-form model edit and its guarantees: containment of the forgotten data's influence, bounded quality loss for remaining clients, and its relation to retraining from scratch.",
      ],
    },
    {
      org: "IIT Jodhpur",
      monogram: "IIT",
      role: "B.Tech, Computer Science and Engineering",
      dates: "2023 – PRESENT",
      points: [
        "Final-year undergraduate, CPI 7.87/10.",
        "Coursework: Data Structures & Algorithms, Operating Systems, Database Systems, Computer Networks, Computer Architecture, Machine Learning, Computer Vision, Cryptography & Cyber Security.",
        "Solved 250+ problems on LeetCode; Codeforces maximum rating 890.",
      ],
    },
  ],

  projects: [
    {
      name: "DurableFlow",
      tag: "Distributed Systems",
      date: "NOV 2026",
      repo: "https://github.com/Rathodyashraj/durable-flow",
      url: "github.com/Rathodyashraj/durable-flow",
      description:
        "A Temporal-style durable workflow engine in Go and PostgreSQL. Workflows written as plain Go functions finish exactly once through worker crashes, server restarts and network faults, verified by 30-minute chaos runs that pass six correctness invariants.",
      tech: ["Go", "PostgreSQL", "gRPC / Connect", "Docker", "OpenTelemetry"],
      terminal: [
        ["cmd", "make up"],
        ["out", "postgres · dfserver · fakepay · worker · ui"],
        ["cmd", "go run ./examples/payment_saga/starter"],
        ["out", "reserve → charge → wait 5s → invoice"],
        ["cmd", "make chaos"],
        ["ok", "SIGKILL worker mid-charge → still exactly one charge"],
      ],
    },
    {
      name: "PeerShare",
      tag: "Security · P2P",
      date: "MAY 2026",
      repo: "https://github.com/Rathodyashraj/peer-2-peer-decentralised-file-system",
      url: "github.com/Rathodyashraj/peer-2-peer-decentralised-file-system",
      description:
        "Browser-to-browser file sharing over WebRTC with end-to-end encryption. Devices authenticate each other with an ECDSA challenge-response handshake, sessions are forward-secret through ephemeral ECDH, and every file gets its own AES-256-GCM key via HKDF. The server only handles login, presence and signalling.",
      tech: ["React", "Node.js", "Express.js", "Socket.IO", "WebRTC", "MongoDB", "Web Crypto"],
      terminal: [
        ["dim", "# handshake"],
        ["out", "device A ⇄ ECDSA challenge ⇄ device B"],
        ["out", "ECDH P-256 → HKDF → session root key"],
        ["dim", "# transfer"],
        ["out", "HKDF → per-file AES-256-GCM key → chunks"],
        ["ok", "server relays signaling, never file data"],
      ],
    },
    {
      name: "Campus Helpdesk Agent",
      tag: "AI · Multi-Agent RAG",
      date: "NOV 2026",
      repo: "https://github.com/Rathodyashraj/helpdesk-agent",
      url: "github.com/Rathodyashraj/helpdesk-agent",
      description:
        "A fully local multi-agent assistant for students built with Google ADK and Ollama. An orchestrator routes each question to a policy (RAG over ChromaDB), schedule or email agent and refuses out-of-scope ones: 91.1% accuracy and 100% correct refusals on a 30-question evaluation with Qwen3-8B.",
      tech: ["Python", "Google ADK", "Ollama", "ChromaDB", "RAG"],
      terminal: [
        ["cmd", "adk run agents/multi_agent"],
        ["q", "What if my attendance drops below 75%?"],
        ["out", "orchestrator → policy_agent"],
        ["out", "search_policy_documents → ChromaDB"],
        ["ok", "grounded answer with source citation"],
      ],
    },
    {
      name: "StyleSense",
      tag: "Computer Vision",
      date: "APR 2026",
      repo: "https://github.com/Rathodyashraj/Style-sense",
      url: "github.com/Rathodyashraj/Style-sense",
      description:
        "Predicts whether two clothing items go together. It combines GrabCut segmentation, handcrafted colour, texture and shape features and CLIP embeddings into a 1256-dim pair representation for an MLP, fused 85/15 with a colour-harmony rule score: 66.9% accuracy and 0.721 ROC-AUC on 3,944 Polyvore pairs.",
      tech: ["Python", "PyTorch", "OpenCV", "CLIP", "scikit-learn"],
      terminal: [
        ["cmd", "python scripts/infer.py --item1 shirt.jpg --item2 pants.jpg"],
        ["out", "GrabCut → CIE Lab colour · Gabor · HOG"],
        ["out", "CLIP → 1256-dim pair vector → MLP"],
        ["ok", "harmony = 0.85 × ML_score + 0.15 × colour_rule_score"],
      ],
    },
    {
      name: "Skribix",
      tag: "Team Project · ML",
      date: "APR 2025",
      repo: "https://github.com/Sahil-1918912/Skribix",
      url: "github.com/Sahil-1918912/Skribix",
      description:
        "A web app that recognises hand-drawn sketches, built by a team of six that compared KNN, SVM, decision trees, Naive Bayes, ANN and CNN classifiers. I built the CNN: four convolution blocks on 256×256 grayscale sketches with augmentation, reaching 80.4% test accuracy on 15 classes.",
      tech: ["Python", "TensorFlow / Keras", "OpenCV", "scikit-learn", "React", "Flask"],
      terminal: [
        ["dim", "# my part: skribix_CNN_final.ipynb"],
        ["out", "Conv2D 32 → 64 → 128 → 256 → Dense 512"],
        ["out", "augment: rotation · zoom · 256×256 grayscale"],
        ["ok", "val 92.5% · test 80.4% (15 classes)"],
      ],
    },
  ],

  // category must be one of the keys in skillCategories (except "all").
  // icon = file name in assets/icons (without .svg). "light: true" brightens dark logos.
  skillCategories: {
    all: "All",
    lang: "Languages",
    web: "Frontend",
    back: "Backend",
    db: "Databases",
    ml: "AI / ML",
    tools: "Tools",
  },
  skills: [
    { name: "C++", icon: "cplusplus", cat: "lang" },
    { name: "C", icon: "c", cat: "lang" },
    { name: "Python", icon: "python", cat: "lang" },
    { name: "Go", icon: "go", cat: "lang" },
    { name: "JavaScript", icon: "javascript", cat: "lang" },
    { name: "TypeScript", icon: "typescript", cat: "lang" },
    { name: "Bash", icon: "bash", cat: "lang", light: true },
    { name: "HTML", icon: "html5", cat: "web" },
    { name: "CSS", icon: "css3", cat: "web" },
    { name: "React", icon: "react", cat: "web" },
    { name: "Tailwind CSS", icon: "tailwindcss", cat: "web" },
    { name: "Vite", icon: "vite", cat: "web" },
    { name: "Node.js", icon: "nodejs", cat: "back" },
    { name: "Express.js", icon: "express", cat: "back", light: true },
    { name: "Socket.IO", icon: "socketio", cat: "back", light: true },
    { name: "gRPC", icon: "grpc", cat: "back" },
    { name: "PostgreSQL", icon: "postgresql", cat: "db" },
    { name: "MongoDB", icon: "mongodb", cat: "db" },
    { name: "ChromaDB", icon: "", cat: "db", glyph: "◆" },
    { name: "PyTorch", icon: "pytorch", cat: "ml" },
    { name: "OpenCV", icon: "opencv", cat: "ml" },
    { name: "scikit-learn", icon: "scikitlearn", cat: "ml" },
    { name: "NumPy", icon: "numpy", cat: "ml" },
    { name: "Pandas", icon: "pandas", cat: "ml", light: true },
    { name: "Ollama", icon: "ollama", cat: "ml", light: true },
    { name: "Git", icon: "git", cat: "tools" },
    { name: "GitHub", icon: "github", cat: "tools", light: true },
    { name: "Docker", icon: "docker", cat: "tools" },
    { name: "Linux", icon: "linux", cat: "tools" },
  ],

  // Empty list = the Certifications section and its nav link are hidden.
  // Example entry:
  // { title: "AWS Cloud Practitioner", text: "One line about it.", image: "assets/certs/aws.jpg", link: "https://..." },
  certifications: [],

  profiles: [
    { name: "LinkedIn", action: "Connect", href: "https://www.linkedin.com/in/yashraj-r/", icon: "linkedin" },
    { name: "GitHub", action: "Commit", href: "https://github.com/Rathodyashraj", icon: "github" },
    { name: "LeetCode", action: "Compete", href: "https://leetcode.com/u/Yash4911111/", icon: "leetcode" },
    { name: "Email", action: "Write", href: "mailto:yashrajrathod491@gmail.com", icon: "mail" },
  ],

  contactPurposes: [
    "Full-time Opportunity",
    "Internship Opportunity",
    "Project Collaboration",
    "Networking / Discussion",
    "Other Inquiries",
  ],
};
