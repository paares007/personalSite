import profilePhoto from '../assets/profile.jpg'

export const SITE = {
  name: 'Pablo Arango',
  title: 'ML & AI Engineer in Training',
  location: 'Austin, TX',
  school: 'The University of Texas at Austin',
  program: 'Turing Honors Computer Science',
  bio: 'Turing Honors Computer Science student at The University of Texas at Austin. Passionate about machine learning, artificial intelligence, and building intelligent systems that solve real-world problems.',
  longBio: [
    'I\'m a Turing Honors Computer Science student at UT Austin, drawn to the places where math, code, and real-world impact meet. Whether I\'m training a model, designing a full-stack app, or debugging a tricky algorithm, I love the process of turning abstract ideas into something people can actually use.',
    'My interests sit at the intersection of machine learning, software engineering, and product design. I enjoy building systems that feel intelligent — not just technically impressive, but genuinely useful. From neural networks to polished user interfaces, I care about both the science and the craft.',
    'Outside of coursework, I\'m constantly building. I ship projects on GitHub, experiment with new frameworks, and push myself to learn by doing. I believe the best way to understand AI is to build with it — and the best way to grow as an engineer is to ship.',
  ],
  highlights: [
    {
      title: 'Machine Learning & Deep Learning',
      description: 'Neural networks, model training, and applying ML to real datasets and problems.',
    },
    {
      title: 'Artificial Intelligence',
      description: 'Exploring intelligent systems — from classical AI to modern LLM-powered applications.',
    },
    {
      title: 'Software Engineering',
      description: 'Full-stack development with React, TypeScript, and clean, maintainable architecture.',
    },
    {
      title: 'Data-Driven Problem Solving',
      description: 'Turning raw data into insights and building tools that help people make better decisions.',
    },
  ],
  skills: {
    languages: ['Python', 'Java', 'C', 'C++', 'TypeScript', 'JavaScript', 'Go', 'SQL', 'Verilog', 'x86-64 Assembly'],
    ml: ['LangChain', 'RAG', 'MCP', 'Agno', 'AWS Bedrock', 'Pinecone', 'Chroma', 'YOLO', 'RoboFlow', 'OpenCV', 'PyTorch', 'NumPy', 'Pandas'],
    tools: ['AWS (Athena, S3)', 'Docker', 'Git', 'GitHub', 'Linux', 'PostgreSQL', 'MongoDB', 'VS Code', 'Cursor', 'Claude Code'],
    system_design: ['REST APIs', 'GraphQL', 'Microservices', 'Event-Driven Architecture', 'Database Design', 'Parallelism', 'Concurrency'],
  },
  journey: [
    {
      period: 'Aug 2024 - May 2028',
      category: 'Education',
      organization: 'The University of Texas at Austin',
      location: 'Austin, TX',
      title: 'B.S. Computer Science (Honors) & Mathematics',
      details: [
        'Turing Scholars Honors Program',
        'Coursework: Data Structures (Honors), Discrete Math (Honors), Computer Architecture (Honors), Computer Systems (Honors), Linear Algebra, Probability, Applied Statistics, Differential Equations, AI (Honors, audited), Software Engineering, Cloud Native Computing, Game Theory',
      ],
    },
    {
      period: 'May 2026 - Aug 2026',
      category: 'Experience',
      organization: 'Iluma Alliance',
      location: 'Durham, NC',
      title: 'Data Science & Software Development Intern',
      details: [
        'Built a custom Model Context Protocol (MCP) analytics tool that analyzes and tracks complex IoT farm sensor data and extracts actionable trends, using Python, LangChain, and Streamlit.',
        'Developed a real-time computer vision pipeline that identifies livestock and detects physical features from live camera feeds with over 95% accuracy, using YOLO, Roboflow, and OpenCV.',
      ],
    },
    {
      period: 'May 2025 - Jul 2025',
      category: 'Experience',
      organization: 'Asimetrix',
      location: 'Medellín, Colombia',
      title: 'Data Science & Software Development Intern',
      details: [
        'Built an MCP-based retrieval and analytics agent over hundreds of thousands of private enterprise records, enabling semantic search and automated trend detection.',
        'Designed RAG pipelines with AWS Bedrock, LangChain, Agno, Chroma, and Pinecone, with custom knowledge bases for high-accuracy query answering across high-volume enterprise data.',
      ],
    },
    {
      period: 'Nov 2023 - Feb 2024',
      category: 'Experience',
      organization: 'Somnium - University of Navarra / The Columbus School',
      location: 'Medellin, Colombia & Madrid, Spain',
      title: 'Research Intern',
      details: [
        'Developed an Arduino-based chemical release system with embedded control logic to deliver compounds at targeted physiological sleep phases.',
        'Optimized system timing, reliability, and repeatability for human sleep-cycle experimentation.',
      ],
    },
    {
      period: 'May 2023 - Jul 2023',
      category: 'Experience',
      organization: 'Landers CIA',
      location: 'Medellin, Colombia',
      title: 'Technology Intern',
      details: [
        'Conducted company-wide technology rotation across industrial and managerial departments.',
        'Diagnosed data-management and process inefficiencies and produced recommendations to improve operational workflows.',
      ],
    },
    {
      period: 'Nov 2022 - Feb 2023',
      category: 'Experience',
      organization: 'Bonnet Analytics',
      location: 'Medellin, Colombia',
      title: 'Software Development Intern',
      details: [
        'Built an automated customer communication system integrating WhatsApp Business API and Facebook Graph API.',
        'Implemented a JSON-based message routing engine to automate customer service and internal workflows.',
      ],
    },
    {
      period: '2019 - 2024',
      category: 'Leadership & Community Involvement',
      organization: 'Tikkun Olam Makers',
      location: 'Latin America',
      title: 'Regional Leader',
      details: [
        'Led a non-profit creating an inclusive society for people with disabilities.',
        'Directed development of tech solutions for 20+ individuals using industrial machines, design processes, and professional software, driving impactful accessibility innovations.',
      ],
    },
  ],
  spokenLanguages: 'English & Spanish (advanced), Portuguese & French (proficient)',
  // Coursework projects from the resume — mostly not public repos.
  resumeProjects: [
    {
      name: 'Kernel',
      stack: 'C, x86-64 Assembly',
      period: 'Aug - Oct 2025',
      description:
        'Engineered core OS features in C and Assembly, including virtual memory management (paging and segmentation), a multithreaded scheduler, efficient file systems, and interrupt handling. Runs a multilevel feedback queue on x86-64.',
    },
    {
      name: 'Compiler for "Fun"',
      stack: 'C',
      period: 'Jan - Feb 2025',
      description:
        'Built a high-performance compiler for a custom-designed language, covering lexical analysis, parsing, semantic analysis, and code generation.',
    },
    {
      name: 'Multithreaded Coroutines Library',
      stack: 'C / C++',
      period: 'Apr - May 2025',
      description:
        'Architected a multithreaded coroutine library for efficient cooperative multitasking and async operations in user space. Managed over 7.5M coroutines.',
    },
    {
      name: 'Parallel Distributed System',
      stack: 'Concurrency & IPC',
      period: 'Apr - May 2025',
      description:
        'Integrated a custom compression algorithm into a parallel distributed system, cutting data size by 70% and boosting throughput past initial goals.',
    },
    {
      name: 'Five-Stage Pipelined CPU',
      stack: 'Verilog',
      period: 'Apr 2025',
      description:
        'Implemented a multicycle five-stage pipelined CPU with data and control hazard handling via forwarding and stalling logic.',
    },
  ],
  // Lives in `public/`, so the URL is stable and the file ships with the build.
  resume: {
    url: '/Pablo-Arango-Resume.pdf',
    downloadName: 'Pablo-Arango-Resume.pdf',
    pages: 1,
  },
  github: 'https://github.com/paares007',
  githubUsername: 'paares007',
  linkedin: 'https://www.linkedin.com/in/pablo-arango-esc/',
  avatar: profilePhoto,
  contactEmail: 'pabloarango2006@utexas.edu',
} as const
