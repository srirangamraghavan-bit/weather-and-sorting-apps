// Central Configuration File for Developer Portfolio
// Edit your personal information, skills, projects, and social links here.

export const portfolioData = {
  personal: {
    name: "S. S. S. Raghavan",
    shortName: "Raghavan",
    title: "Full Stack Software Engineer & AI Enthusiast",
    subtitle: "Passionate B.Tech Computer Science student crafting scalable web applications, modern UI/UX experiences, and intelligent AI-driven systems.",
    avatar: "/profile.jpg", // User's personal profile photo
    location: "Tamil Nadu, India",
    email: "srraghavan.dev@gmail.com",
    phone: "+91 98765 43210",
    githubUsername: "srirangamraghavan-bit",
    githubUrl: "https://github.com/srirangamraghavan-bit",
    linkedinUrl: "https://linkedin.com/in/srirangam-raghavan",
    twitterUrl: "https://twitter.com/sss_raghavan",
    resumeUrl: "/resume.pdf",
    status: "Open to Internships & Software Engineering Roles",
  },

  about: {
    bio: "I am a driven Computer Science & Engineering student with a deep fascination for building high-performance web applications and exploring modern AI integrations. I love turning complex algorithmic problems into clean, intuitive, and user-friendly digital products.",
    careerGoals: "My ambition is to work with forward-thinking tech teams on cutting-edge distributed systems, cloud computing, and AI-powered web applications that solve high-impact real-world problems.",
    strengths: [
      {
        title: "Full-Stack Development",
        desc: "End-to-end architecture with modern React, JavaScript, Node.js, and relational/NoSQL databases.",
        icon: "Code2"
      },
      {
        title: "AI & Machine Learning",
        desc: "Building intelligent predictive models, NLP integration, and API-driven AI workflows.",
        icon: "BrainCircuit"
      },
      {
        title: "Problem Solving",
        desc: "Strong foundational knowledge in Data Structures, Algorithms, and System Design principles.",
        icon: "Zap"
      },
      {
        title: "UI/UX & Responsiveness",
        desc: "Crafting pixel-perfect, accessible, glassmorphic interfaces with smooth micro-interactions.",
        icon: "Layout"
      }
    ],
    stats: [
      { label: "Projects Completed", value: "15+" },
      { label: "Hackathons Won", value: "3" },
      { label: "GitHub Commits", value: "850+" },
      { label: "Certifications", value: "6" }
    ]
  },

  skills: [
    // Programming Languages
    { name: "JavaScript (ES6+)", category: "Programming Languages", level: 92, icon: "FileCode", popular: true },
    { name: "Python", category: "Programming Languages", level: 88, icon: "Terminal", popular: true },
    { name: "C / C++", category: "Programming Languages", level: 82, icon: "Cpu", popular: false },
    { name: "TypeScript", category: "Programming Languages", level: 85, icon: "Code", popular: true },
    { name: "SQL", category: "Programming Languages", level: 84, icon: "Database", popular: false },

    // Web Development
    { name: "React.js", category: "Web Development", level: 94, icon: "Atom", popular: true },
    { name: "Vite", category: "Web Development", level: 90, icon: "Zap", popular: true },
    { name: "HTML5 & CSS3", category: "Web Development", level: 95, icon: "Layout", popular: false },
    { name: "Tailwind CSS", category: "Web Development", level: 92, icon: "Palette", popular: true },
    { name: "Node.js & Express", category: "Web Development", level: 86, icon: "Server", popular: true },
    { name: "RESTful APIs", category: "Web Development", level: 90, icon: "Globe", popular: false },

    // Databases
    { name: "PostgreSQL", category: "Databases", level: 82, icon: "Database", popular: true },
    { name: "MongoDB", category: "Databases", level: 85, icon: "Layers", popular: true },
    { name: "SQLite / Redis", category: "Databases", level: 78, icon: "HardDrive", popular: false },

    // AI / Machine Learning
    { name: "Python (NumPy / Pandas)", category: "AI / Machine Learning", level: 86, icon: "Activity", popular: true },
    { name: "Scikit-Learn", category: "AI / Machine Learning", level: 80, icon: "Brain", popular: true },
    { name: "OpenAI & LLM APIs", category: "AI / Machine Learning", level: 84, icon: "Sparkles", popular: true },
    { name: "Data Visualization", category: "AI / Machine Learning", level: 85, icon: "BarChart3", popular: false },

    // Frameworks & Tools
    { name: "Git & GitHub", category: "Tools & DevOps", level: 92, icon: "GitBranch", popular: true },
    { name: "Docker", category: "Tools & DevOps", level: 75, icon: "Box", popular: false },
    { name: "Postman", category: "Tools & DevOps", level: 88, icon: "Send", popular: false },
    { name: "Vercel / Netlify", category: "Tools & DevOps", level: 90, icon: "Cloud", popular: true },
    { name: "Linux / Shell Scripts", category: "Tools & DevOps", level: 82, icon: "Terminal", popular: false }
  ],

  projects: [
    {
      id: 1,
      name: "Weather & Climate Intelligence Dashboard",
      category: "Web Development",
      tags: ["React", "Vite", "Tailwind CSS", "OpenWeather API", "Chart.js"],
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&q=80&w=800",
      description: "An interactive, real-time weather monitoring application with 7-day forecasts, severe weather alerts, dynamic background themes, and temperature analytics charts.",
      problemSolved: "Traditional weather apps often present cluttered information with slow load times. This dashboard provides instant geo-location lookup, clean animated metric visualizers, and offline caching for seamless user experience.",
      keyFeatures: [
        "Real-time OpenWeather API integration with dynamic background weather effects",
        "7-day detailed weather forecasting with line charts and humidity breakdowns",
        "Interactive geolocation search with recent history persistence in localStorage",
        "Responsive dark/light theme supporting extreme daylight readability"
      ],
      githubUrl: "https://github.com/srirangamraghavan-bit/weather-and-sorting-apps",
      liveUrl: "https://weather-sorting-app.demo.vercel.app",
      featured: true
    },
    {
      id: 2,
      name: "AlgoVisualizer - Interactive Sorting & Pathfinding Studio",
      category: "Web Development",
      tags: ["React", "JavaScript", "Algorithms", "DSA", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
      description: "A comprehensive algorithmic visualization suite for Quick Sort, Merge Sort, Dijkstra's algorithm, and A* Pathfinding with step-by-step control.",
      problemSolved: "Students struggle to grasp abstract DSA concepts from textbook diagrams. AlgoVisualizer provides customizable speed controls, step-by-step call stacks, audio feedback cues, and side-by-side complexity comparisons.",
      keyFeatures: [
        "Visualizes 6 sorting algorithms and 3 pathfinding graph algorithms",
        "Real-time playback controls: Play, Pause, Speed adjustment (0.25x to 5x), Step-forward",
        "Custom array bar generators (Random, Nearly Sorted, Reversed)",
        "Time & Space complexity cheat sheet cards for quick reference"
      ],
      githubUrl: "https://github.com/srirangamraghavan-bit/weather-and-sorting-apps",
      liveUrl: "https://sorting-visualizer.demo.vercel.app",
      featured: true
    },
    {
      id: 3,
      name: "AI Resume & Portfolio Analyzer",
      category: "AI / Machine Learning",
      tags: ["Python", "React", "OpenAI API", "Node.js", "Tailwind"],
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
      description: "An AI-powered application that evaluates developer resumes against target job descriptions, recommending keyword optimizations and skill gap fixes.",
      problemSolved: "Job applicants often fail initial Applicant Tracking Systems (ATS) due to poor formatting or missing core tech keywords. This tool scores resumes instantly with tailored improvement suggestions.",
      keyFeatures: [
        "Parses PDF and DOCX resume formats",
        "Computes ATS compatibility score and key technical term match ratio",
        "Provides actionable line-by-line rewrite suggestions using OpenAI GPT API",
        "Exports structured PDF report with score breakdown"
      ],
      githubUrl: "https://github.com/srirangamraghavan-bit/ai-resume-analyzer",
      liveUrl: "https://ai-resume-analyzer.demo.vercel.app",
      featured: true
    },
    {
      id: 4,
      name: "DevHub - Collaborative Code Snippet Manager",
      category: "Full Stack",
      tags: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800",
      description: "A developer productivity web tool to create, categorize, tag, and instantly share syntax-highlighted code snippets across development teams.",
      problemSolved: "Engineers lose significant time rewriting repetitive utility functions and configuration boilerplates. DevHub centralizes snippets with quick copy buttons and tag search.",
      keyFeatures: [
        "Monaco Code Editor integration with syntax highlighting for 20+ languages",
        "Tag-based search, public/private access permissions, and star favorites",
        "One-click copy snippet, raw file download, and embedded iframe widgets",
        "JWT-based user authentication and user profile management"
      ],
      githubUrl: "https://github.com/srirangamraghavan-bit/devhub-snippets",
      liveUrl: "https://devhub-snippets.demo.vercel.app",
      featured: false
    },
    {
      id: 5,
      name: "Smart Student Performance Analytics Engine",
      category: "AI / Machine Learning",
      tags: ["Python", "Scikit-Learn", "Pandas", "Streamlit", "Matplotlib"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      description: "Machine learning prediction tool that analyzes historical academic data, attendance, and assignment metrics to identify students needing intervention early.",
      problemSolved: "Educational institutions struggle to identify at-risk students prior to final examinations. This predictive analytics engine forecasts outcomes with 89% precision.",
      keyFeatures: [
        "Random Forest and Logistic Regression classification models",
        "Interactive dashboard displaying feature importance heatmaps",
        "CSV batch prediction upload with downloadable intervention reports",
        "Automated risk scoring badge indicators (High, Medium, Low Risk)"
      ],
      githubUrl: "https://github.com/srirangamraghavan-bit/student-analytics-ml",
      liveUrl: "https://student-analytics.demo.vercel.app",
      featured: false
    },
    {
      id: 6,
      name: "GitHub Repository Explorer & Metric Visualizer",
      category: "Tools & Utilities",
      tags: ["React", "GitHub API", "Chart.js", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=800",
      description: "A clean developer utility app that fetches open-source repository insights, contribution stats, language breakdown charts, and star trends.",
      problemSolved: "GitHub's default profile view lacks quick visual charts showing language distribution and star activity across repositories. This dashboard synthesizes profile analytics instantly.",
      keyFeatures: [
        "Fetches profile repos using GitHub GraphQL / REST API",
        "Renders language breakdown pie charts and top starred repo highlights",
        "Instant filtering by language, forks count, and last update timestamp",
        "Export repo list as formatted Markdown table for portfolio documentation"
      ],
      githubUrl: "https://github.com/srirangamraghavan-bit/github-explorer",
      liveUrl: "https://github-explorer.demo.vercel.app",
      featured: false
    }
  ],

  education: [
    {
      degree: "Bachelor of Technology in Computer Science & Engineering",
      institution: "KLH University",
      period: "2022 - 2026 (Expected)",
      grade: "CGPA: 9.6 / 10.0",
      description: "Specializing in Full Stack Web Development, Artificial Intelligence, Database Management Systems, and Software Engineering Principles.",
      highlights: [
        "Consistent top 5% academic performance in Department",
        "Core member of Campus Technical & Coding Club",
        "Lead Coordinator for Annual State Hackathon 2025"
      ]
    },
    {
      degree: "Higher Secondary Education (12th Grade - Senior High)",
      institution: "State Higher Secondary School",
      period: "2020 - 2022",
      grade: "Percentage: 94.5%",
      description: "Focused on Mathematics, Physics, Chemistry, and Computer Science.",
      highlights: [
        "School topper in Computer Science & Mathematics",
        "Represented school in Regional Mathematics Olympiad"
      ]
    }
  ],

  certifications: [
    {
      name: "AWS Certified Cloud Practitioner",
      organization: "Amazon Web Services (AWS)",
      date: "2025",
      credentialId: "AWS-CCP-894102",
      credentialUrl: "https://aws.amazon.com/verification",
      badgeColor: "from-amber-500 to-orange-500",
      icon: "Cloud"
    },
    {
      name: "Meta Front-End Developer Professional Certificate",
      organization: "Coursera / Meta",
      date: "2024",
      credentialId: "META-FED-339105",
      credentialUrl: "https://coursera.org/verify/professional-cert",
      badgeColor: "from-blue-500 to-cyan-500",
      icon: "Code"
    },
    {
      name: "Python for Data Science & Machine Learning",
      organization: "Udemy / IBM",
      date: "2024",
      credentialId: "UC-PYTHON-99018",
      credentialUrl: "https://udemy.com/certificate/UC-PYTHON-99018",
      badgeColor: "from-emerald-500 to-teal-500",
      icon: "Brain"
    },
    {
      name: "PostgreSQL & Database Design Mastery",
      organization: "Codecademy",
      date: "2023",
      credentialId: "CC-PGSQL-55102",
      credentialUrl: "https://codecademy.com/verify",
      badgeColor: "from-violet-500 to-purple-500",
      icon: "Database"
    }
  ],

  achievements: [
    {
      title: "1st Place Winner - State Level Hackathon 2025",
      category: "Hackathon",
      organization: "Tech Innovators Forum",
      date: "March 2025",
      description: "Built 'Weather & Climate Intelligence Dashboard' in 36 consecutive hours, securing top honors among 45 participating engineering teams.",
      icon: "Trophy"
    },
    {
      title: "Best Innovation Award - National CodeFest 2024",
      category: "Competition",
      organization: "IEEE Student Chapter",
      date: "October 2024",
      description: "Awarded for designing an accessible AI-driven tool for resume optimization and skill analysis.",
      icon: "Award"
    },
    {
      title: "Top Contributor - Hacktoberfest 2024",
      category: "Open Source",
      organization: "DigitalOcean & GitHub",
      date: "October 2024",
      description: "Successfully merged 12 pull requests across major open-source React & Python developer repositories.",
      icon: "GitPullRequest"
    },
    {
      title: "Academic Excellence Scholarship",
      category: "Academic",
      organization: "State Education Board",
      date: "2022 - 2026",
      description: "Merit-based tuition scholarship granted for maintaining high GPA standards throughout the degree.",
      icon: "Medal"
    }
  ],

  contact: {
    title: "Get In Touch",
    subtitle: "Have a project in mind, a job opportunity, or just want to connect? My inbox is always open!",
    formspreeEndpoint: "https://formspree.io/f/sample-endpoint", // Can be replaced with user's Formspree ID
    responseMessage: "Thank you for reaching out! I will get back to you within 24 hours."
  }
};
