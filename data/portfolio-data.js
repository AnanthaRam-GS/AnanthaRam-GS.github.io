window.portfolioData = {
    profile: {
        name: "Anantha Ram G S",
        location: "Coimbatore, India",
        email: "anantharam0504@gmail.com",
        phone: "+91 9487100588",
        resume: "AnanthaRamGS_Resume.pdf",
        github: "https://github.com/AnanthaRam-GS",
        linkedin: "https://linkedin.com/in/anantharam-g-s"
    },
    roles: ["AI/ML Engineer", "Data Analyst / Data Scientist", "Backend Engineer", "Intelligent Product Developer"],
    projectFilters: ["All", "AI/ML", "Data", "Backend", "Full Stack", "Research"],
    focus: [
        {
            title: "AI/ML Engineering",
            summary: "Builds applied ML systems using model experimentation, embeddings, AI agents, computer vision, and LLM integrations.",
            status: "Primary track"
        },
        {
            title: "Data Analytics & Data Science",
            summary: "Works with structured data, feature engineering, model evaluation, and analytics workflows for decision support.",
            status: "Primary track"
        },
        {
            title: "Backend Engineering",
            summary: "Develops API-first systems, authentication flows, database-backed services, and product infrastructure.",
            status: "Primary track"
        },
        {
            title: "Intelligent Product Development",
            summary: "Connects backend systems, data products, and AI workflows into practical tools for users.",
            status: "Primary track"
        }
    ],
    skills: [
        {
            group: "Programming",
            items: ["Python", "SQL", "JavaScript", "TypeScript"]
        },
        {
            group: "Data & Machine Learning",
            items: ["Pandas", "NumPy", "Scikit-Learn", "XGBoost", "LightGBM", "CatBoost", "Feature Engineering", "Optuna"]
        },
        {
            group: "AI & Deep Learning",
            items: ["PyTorch", "OpenCV", "FaceNet", "MTCNN", "LLM Integration", "Embeddings", "AI Agents", "LangGraph"]
        },
        {
            group: "Backend & Databases",
            items: ["FastAPI", "Fastify", "Express.js", "RESTful APIs", "PostgreSQL", "MySQL", "MongoDB", "SQLite"]
        },
        {
            group: "Tools & Platforms",
            items: ["Git", "GitHub", "Docker", "AWS S3", "Jupyter Notebook", "Postman"]
        }
    ],
    experience: [
        {
            role: "Backend & AI Engineer Intern",
            organization: "KVT Exports - AI-Assisted E-Commerce Platform",
            period: "Dec 2025 - Jun 2026",
            summary: "Developed backend services and contributed to AI-powered product features for an e-commerce platform.",
            details: [
                "Built Node.js, Express.js, PostgreSQL, and Prisma ORM services for authentication, product, cart, order, checkout, and payment workflows.",
                "Contributed backend development and integration work for a machine-learning-based recommendation system."
            ],
            link: ""
        }
    ],
    projects: [
        {
            title: "OpportunIQ",
            subtitle: "Agentic AI Career Intelligence and Opportunity Discovery Platform",
            category: "AI/ML",
            problem: "Students and early-career candidates need a structured way to discover relevant opportunities, track deadlines, and understand career gaps.",
            contribution: "Developed a Python-based multi-agent platform for profile analysis, opportunity discovery, ranking, deadline tracking, notifications, and career-gap analysis.",
            architecture: "FastAPI backend with LangGraph agent orchestration, sentence-transformer embeddings, Groq, Tavily, JobSpy, Gmail OAuth, APScheduler, SQLite, and WebSockets.",
            period: "Resume-listed",
            stack: ["Python", "FastAPI", "LangGraph", "Sentence Transformers", "Groq", "JobSpy", "Tavily", "Gmail OAuth", "APScheduler", "SQLite", "WebSockets"],
            outcome: "Resume-verified project with a linked GitHub repository; no quantitative outcome provided in the source.",
            highlights: [
                "Implemented opportunity discovery and ranking workflows.",
                "Integrated automated tracking, notifications, and profile-gap analysis.",
                "Connected agentic AI components with backend and scheduling infrastructure."
            ],
            status: "Completed / resume-listed",
            featured: true,
            repo: "https://github.com/AnanthaRam-GS/OpportunIQ",
            demo: "",
            details: "Project details are summarized from the latest resume; public demo and quantitative results were not provided in the source."
        },
        {
            title: "Mule Account Detection",
            subtitle: "AML Fraud Prevention and Financial Risk Analytics",
            category: "Data",
            problem: "Financial institutions need to identify suspicious mule accounts from transactional and behavioral signals.",
            contribution: "Developed a financial analytics pipeline to identify suspicious accounts using transactional and behavioral intelligence.",
            architecture: "Feature-engineering workflow covering temporal, network, and transaction features with ensemble modeling, hyperparameter optimization, and model calibration.",
            period: "Resume-listed",
            stack: ["Python", "Pandas", "NumPy", "Scikit-Learn", "XGBoost", "LightGBM", "CatBoost", "Optuna"],
            outcome: "Resume-verified project with a linked GitHub repository; no performance metric provided in the résumé source.",
            highlights: [
                "Engineered temporal, network, and transaction features.",
                "Built ensemble workflows using XGBoost, LightGBM, and CatBoost.",
                "Used Optuna and model calibration as part of the modeling workflow."
            ],
            status: "Completed / resume-listed",
            featured: true,
            repo: "https://github.com/AnanthaRam-GS/nfpc_phase2_modelling",
            demo: "",
            details: "Project details are summarized from the latest resume; dataset context and evaluation metrics were not provided in the source."
        },
        {
            title: "ResumeAI",
            subtitle: "AI-Powered Resume and Cover Letter Generation Platform",
            category: "Backend",
            problem: "Job applicants need AI-assisted resume generation, ATS analysis, parsing, cover-letter creation, and career-guidance workflows in one backend-first system.",
            contribution: "Developed a backend-first AI platform supporting resume generation, ATS analysis, document parsing, cover-letter creation, and career-guidance workflows.",
            architecture: "TypeScript and Fastify service architecture with PostgreSQL, Docker, AWS S3, Groq, and Google Gemini integrations.",
            period: "Resume-listed",
            stack: ["TypeScript", "Fastify", "PostgreSQL", "Docker", "AWS S3", "Groq", "Google Gemini"],
            outcome: "Resume-verified project with a linked backend repository; no live deployment link provided in the source.",
            highlights: [
                "Designed scalable backend services for document-driven AI assistance.",
                "Integrated Groq and Google Gemini for profile analysis and generated assistance.",
                "Used PostgreSQL and AWS S3 for structured data and document storage workflows."
            ],
            status: "Completed / resume-listed",
            featured: true,
            repo: "https://github.com/AnanthaRam-GS/resumeAI-backend",
            demo: "",
            details: "Project details are summarized from the latest resume; live deployment and API documentation links were not provided in the source."
        },
        {
            title: "MediBot Orchestrator",
            subtitle: "Facial Recognition System in AI Healthcare Automation",
            category: "AI/ML",
            problem: "Healthcare assistant systems need reliable patient-recognition workflows that can run within a robotic automation context.",
            contribution: "Developed the facial-recognition module for an AI-powered healthcare assistant.",
            architecture: "Computer-vision module using Python, FaceNet, MTCNN, OpenCV, PyTorch, centralized patient-database workflows, and Raspberry Pi module communication.",
            period: "Resume-listed",
            stack: ["Python", "FaceNet", "MTCNN", "OpenCV", "PyTorch", "Raspberry Pi"],
            outcome: "Implemented real-time recognition, automated check-in support, and module communication according to the résumé source.",
            highlights: [
                "Built facial-recognition flow using FaceNet and MTCNN.",
                "Integrated real-time recognition with patient check-in workflows.",
                "Connected module communication in a Raspberry Pi-based setup."
            ],
            status: "Completed / resume-listed",
            featured: true,
            repo: "https://github.com/AnanthaRam-GS/MediBot-Orchestrator",
            demo: "",
            details: "Project details are summarized from the latest resume; team size, privacy safeguards, and demo evidence were not provided in the source."
        }
    ],
    research: [
        {
            title: "Comparative Analysis of Carbon Footprint Predictions of Electronic Product Categories Using Random Forest, Federated Learning, and Contrastive Learning Models",
            venue: "Springer / SoCTA 2025",
            year: "2025",
            summary: "Conducted a comparative study of centralized, distributed, and representation-learning approaches for carbon-footprint prediction.",
            contribution: "Investigated Random Forest, Federated Learning, and Contrastive Learning through preprocessing, experimentation, evaluation, and technical documentation.",
            status: "Published online via Springer link provided in résumé",
            link: "https://link.springer.com/chapter/10.1007/978-3-032-26373-5_11",
            notes: "Author order and presentation status are not shown in the extracted resume text."
        }
    ],
    achievements: [
        {
            title: "Finalist",
            context: "NITT x TATA Centre AI/ML Hackathon",
            year: "Year not listed",
            notes: "Finalist placement listed in latest résumé."
        },
        {
            title: "Finalist",
            context: "IITB x Softlink Global LogiTHON '25",
            year: "2025",
            notes: "Finalist placement listed in latest résumé."
        },
        {
            title: "State-Level Finalist",
            context: "Viksit Bharat 2025",
            year: "2025",
            notes: "State-level finalist placement listed in latest résumé."
        }
    ],
    certifications: [
        {
            title: "Full Stack Development",
            issuer: "Udemy",
            date: "Issue date not listed",
            credentialUrl: ""
        },
        {
            title: "IBM Data Professional Certificate",
            issuer: "Coursera",
            date: "Ongoing",
            credentialUrl: ""
        }
    ],
    education: [
        {
            degree: "B.Tech in Computer Science and Engineering",
            institution: "Amrita Vishwa Vidyapeetham",
            location: "Coimbatore, India",
            period: "Aug 2023 - Jun 2027",
            details: ["Latest CGPA: 7.41", "Expected graduation: June 2027"]
        },
        {
            degree: "Higher Secondary",
            institution: "Adarsh Vidya Kendra",
            location: "Nagercoil, India",
            period: "Jun 2022 - Apr 2023",
            details: []
        }
    ]
};
