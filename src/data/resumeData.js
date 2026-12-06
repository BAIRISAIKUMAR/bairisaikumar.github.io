export const resumeData = {
  personalInfo: {
    name: "Bairi Saikumar",
    firstName: "Saikumar",
    brandMark: "Saikumar.",
    role: "Full Stack Developer",
    headlineSub: "I build web apps and backend APIs with Java, Spring Boot, and the MERN stack.",
    title: "FULL STACK DEVELOPER | AI-POWERED SOFTWARE DEVELOPMENT | JAVA & MERN STACK",
    phone: "8978493826",
    email: "bairisaikumar143@gmail.com",
    location: "Kukatpally, Hyderabad",
    city: "Hyderabad",
    linkedin: "https://www.linkedin.com/in/bairisaikumar",
    github: "https://github.com/BAIRISAIKUMAR",
    stackline: [
      "Java & Spring Boot",
      "React & Node.js",
      "PostgreSQL & SQL Server",
      "AI-Assisted Engineering"
    ]
  },
  metrics: [
    { value: "2", label: "Real-world internships (MERN & Java)" },
    { value: "8", label: "ERP modules in the SaaS platform" },
    { value: "82%", label: "MCA score at Andhra University" },
    { value: "2+", label: "Years building web & backend apps" }
  ],
  summary:
    "I'm an MCA graduate based in Hyderabad who enjoys turning everyday business problems into clean, fast software. Across two internships—one in Java & Spring Boot and one ongoing in the MERN stack—I've worked on everything from database tables and REST APIs to responsive React screens. I also use modern AI coding tools to debug faster, keep code tidy, and ship reliable features.",
  aboutPillars: [
    {
      id: "frontend",
      title: "Clear, Responsive Screens",
      tagline: "React JS · Tailwind CSS · Modern CSS",
      plain: "I design interfaces that stay fast and easy to read on both laptops and phones—no cluttered menus or broken layouts.",
      proof: "Built Sales, Purchase, and Banking dashboards at Reatchall and employee views for the HR portal at IT Logix."
    },
    {
      id: "backend",
      title: "Reliable APIs & Databases",
      tagline: "Java · Spring Boot · Node.js · PostgreSQL · SQL Server",
      plain: "I structure data cleanly so every form, table, and report stays accurate and fast as the app grows.",
      proof: "Designed Prisma + PostgreSQL schemas for bank reconciliation and built Spring Boot REST services backed by SQL Server."
    },
    {
      id: "ai",
      title: "Faster Delivery with AI Tools",
      tagline: "Google Antigravity · Claude · Copilot · Cursor",
      plain: "I pair strong Java & JS fundamentals with AI assistants to spot bugs early, write clearer tests, and move from idea to working code quickly.",
      proof: "Used daily across API integration, SQL query checks, and clear technical documentation."
    }
  ],
  skills: [
    {
      group: "Programming",
      note: "Core languages I write application logic, queries, and UI structure in every day.",
      items: ["Java", "JavaScript", "SQL", "HTML", "CSS"]
    },
    {
      group: "Frameworks & UI",
      note: "Frameworks for building responsive interfaces and structured REST APIs.",
      items: ["Spring Boot", "React JS", "Node.js", "Express.js", "Tailwind CSS"]
    },
    {
      group: "Databases & ORM",
      note: "Relational storage, schema modeling, and safe query layers.",
      items: ["PostgreSQL", "SQL Server", "Supabase", "Prisma ORM"]
    },
    {
      group: "Tools & Security",
      note: "Version control, API testing, and token-based authentication.",
      items: ["Git", "GitHub", "JWT Authentication", "Postman", "VS Code", "Eclipse"]
    },
    {
      group: "AI-Assisted Dev",
      note: "Workflow tools I use to speed up debugging, refactoring, and docs.",
      items: ["Google Antigravity", "Claude", "ChatGPT", "GitHub Copilot", "Cursor", "Google Gemini"]
    }
  ],
  experience: [
    {
      id: 1,
      role: "MERN Stack Developer Intern (Paid)",
      company: "Reatchall",
      duration: "MAY 2026 — PRESENT",
      project: "Accounting Software · 8-Module SaaS ERP",
      summary:
        "Helping build the Sales, Purchases, and Bank Reconciliation parts of a cloud accounting platform so teams can track invoices and match bank statements without manual spreadsheets.",
      description: [
        "Built clean React.js and Tailwind CSS dashboards for Sales, Purchases, and Banking.",
        "Created Node.js and Express.js REST APIs to save, filter, and reconcile transactions.",
        "Structured PostgreSQL tables in Supabase using Prisma ORM for reliable accounting records.",
        "Added automated bank statement import with duplicate transaction detection so the same entry is never counted twice."
      ],
      pipeline: [
        {
          label: "Sales, Purchase & Banking UI",
          tone: "in",
          detail: "Responsive React + Tailwind dashboards where finance users upload statements and review entries."
        },
        {
          label: "Node.js + Express REST APIs",
          tone: "warm",
          detail: "Clean endpoints validating payloads and routing sales, purchase, and banking workflows."
        },
        {
          label: "Statement Import & Duplicate Check",
          tone: "mint",
          detail: "Automated parsing that flags matching or repeated bank transactions before saving."
        },
        {
          label: "PostgreSQL · Supabase · Prisma ORM",
          tone: "cool",
          detail: "Strongly typed relational schemas keeping invoices and reconciled rows in sync."
        },
        {
          label: "Live SaaS ERP Modules",
          tone: "out",
          detail: "Seamless accounting workflows integrated into the 8-module platform."
        }
      ],
      technologies: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "Supabase", "Prisma ORM"]
    },
    {
      id: 2,
      role: "Java Full Stack Developer Intern",
      company: "IT Logix India Pvt Ltd",
      duration: "NOV 2025 — APR 2026",
      project: "HR Application · Java & React",
      summary:
        "Built an internal HR portal where staff records and daily HR tasks are managed in one place—pairing a simple React interface with a Java Spring Boot backend.",
      description: [
        "Built responsive React JS, HTML, and CSS screens for viewing and updating employee profiles.",
        "Created Spring Boot RESTful APIs to handle employee workflows and business rules.",
        "Connected Microsoft SQL Server to store HR records securely and reliably.",
        "Linked frontend views with backend endpoints so HR actions update smoothly without page reloads."
      ],
      pipeline: [
        {
          label: "HR & Employee Portal (React JS)",
          tone: "in",
          detail: "User-friendly forms and tables for managing employee records and daily operations."
        },
        {
          label: "Spring Boot REST APIs",
          tone: "warm",
          detail: "Java controllers and service layers enforcing clean HR validation and business logic."
        },
        {
          label: "Frontend–Backend Integration",
          tone: "mint",
          detail: "Smooth JSON data flow connecting React UI actions to backend services."
        },
        {
          label: "Microsoft SQL Server",
          tone: "cool",
          detail: "Structured relational database keeping employee data safe and fast to query."
        },
        {
          label: "Unified HR System",
          tone: "out",
          detail: "One dependable portal replacing scattered HR tracking."
        }
      ],
      technologies: ["Java", "Spring Boot", "React JS", "SQL Server", "HTML", "CSS"]
    }
  ],
  projects: [
    {
      id: 1,
      tag: "Live Website · React",
      title: "Interiors Application",
      description:
        "A live, mobile-friendly website built for an interior design studio to showcase residential & commercial services, room galleries, and contact details.",
      technologies: ["React JS", "JavaScript", "HTML", "CSS", "Netlify"],
      github: "https://github.com/saikumarbairi305-cmyk/interiors-application",
      live: "https://parnikainteriorshyd.netlify.app",
      visualType: "browser"
    },
    {
      id: 2,
      tag: "Core Java · JDBC & SQL",
      title: "Shopping Application",
      description:
        "A console shopping system with separate Admin and Customer flows for managing products, registering users, adding to cart, and tracking orders over JDBC.",
      technologies: ["Java", "JDBC", "SQL", "OOP"],
      github: "https://github.com/BAIRISAIKUMAR/ShoppingApplication/tree/master/Shopping_Application_By_Using_Jdbc",
      live: null,
      visualType: "terminal"
    }
  ],
  education: [
    {
      id: 1,
      year: "2025",
      badge: "Postgraduate · 82%",
      degree: "Master of Computer Applications (MCA)",
      university: "Andhra University",
      college: "Dr. Lankapalli Bulayya College, Visakhapatnam",
      duration: "2023 — 2025",
      percentage: "82%",
      takeaway: "Focused on core software engineering, Java, databases, and full-stack web architecture."
    },
    {
      id: 2,
      year: "2023",
      badge: "Undergraduate · 76%",
      degree: "B.Sc. Computer Science",
      university: "Dr. B.R. Ambedkar University",
      college: "Sun Degree College, Srikakulam",
      duration: "2020 — 2023",
      percentage: "76%",
      takeaway: "Built a strong foundation in programming fundamentals, data structures, and SQL."
    },
    {
      id: 3,
      year: "12th",
      badge: "Intermediate · 88%",
      degree: "Intermediate",
      university: "Board of Intermediate Education",
      college: "Govt Junior College, Hiramandalam",
      duration: "Completed",
      percentage: "88%",
      takeaway: "Strong analytical and mathematical groundwork prior to computer science."
    },
    {
      id: 4,
      year: "10th",
      badge: "SSC · 97%",
      degree: "Secondary School Certificate (SSC)",
      university: "Board of Secondary Education",
      college: "Govt High School, Hiramandalam",
      duration: "Completed",
      percentage: "97%",
      takeaway: "Graduated with 97% distinction."
    }
  ],
  certifications: [
    {
      id: 1,
      title: "Java Full Stack Development",
      provider: "JSpiders — JNTU, Hyderabad",
      description:
        "Certified in Java Full Stack Development covering Core Java, SQL, and Web Technologies (HTML, CSS, JavaScript)."
    }
  ],
  languages: ["English", "Telugu"]
};
