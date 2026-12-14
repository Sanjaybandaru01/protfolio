export const profile = {
  name: 'BANDARU SANJAY',
  firstName: 'Bandaru',
  lastName: 'Sanjay',
  displayName: 'Bandaru Sanjay',
  handle: 'SANJAY',
  role: 'AI Engineer · Data Engineer · Full-Stack Developer',
  tagline:
    'Third-year Computer Science (AI & ML) undergraduate interested in AI Engineering, Data Engineering, and Full-Stack Development — building intelligent systems, data workflows, and web applications.',
  email: 'bandarusanjaysunny@gmail.com',
  phone: '+91 90635 65705',
  location: 'Hyderabad, India',
  timezone: 'Asia/Kolkata',
  available: true,
  availabilityText: 'Open to AI, Data & Full-Stack Roles',
  portrait: '/portrait.jpg',
  resume: {
    path: '/resume.pdf',
    downloadName: 'Bandaru_Sanjay_Resume.pdf',
  },
  socials: {
    github: 'https://github.com/Sanjaybandaru01',
    linkedin: 'https://www.linkedin.com/in/sanjay-bandaru-84040033b/',
  },
  quickStats: [
    { label: 'B.Tech CGPA', value: '9.50 / 10' },
    { label: 'AI Internship', value: 'Infosys Springboard' },
    { label: 'Expo Award', value: 'Best Project Idea' },
  ],
};

export const about = {
  intro:
    'I am a third-year B.Tech undergraduate specializing in Artificial Intelligence & Machine Learning at Malla Reddy College of Engineering & Technology (9.50 CGPA), interested in AI Engineering, Data Engineering, and Full-Stack Development.',
  background:
    'With strong foundations in Python, Java, C, C++, JavaScript, and SQL/NoSQL databases, I work across intelligent systems, data-driven workflows, and end-to-end web platforms — backed by an AI internship at Infosys Springboard and award-winning academic projects.',
  interests: [
    'AI Engineer',
    'Data Engineer',
    'Full-Stack Developer',
    'Machine Learning & Algorithms',
    'Data Systems & APIs',
  ],
  careerGoals:
    'Seeking opportunities as an AI Engineer, Data Engineer, or Full-Stack Developer where I can contribute to production codebases, build scalable data and ML workflows, and ship reliable software products.',
  passion:
    'I enjoy combining core computer science fundamentals—DSA, OOP, Databases, and Operating Systems—with AI & ML algorithms and modern web stacks to solve practical engineering problems.',
  degree: 'B.Tech in CSE (AI & Machine Learning)',
  college: 'Malla Reddy College of Engineering & Technology',
};

export const skills = [
  {
    category: 'Programming Languages',
    icon: 'Code2',
    summary: 'Core languages for problem-solving, backend logic, and AI workflows.',
    items: [
      { name: 'Python', tag: 'AI / Scripting' },
      { name: 'Java', tag: 'OOP / Backend' },
      { name: 'JavaScript', tag: 'Full-Stack Web' },
      { name: 'C / C++', tag: 'Systems & DSA' },
    ],
  },
  {
    category: 'Frontend & Web UI',
    icon: 'Layout',
    summary: 'Clean, responsive interfaces built with semantic markup and modern styling.',
    items: [
      { name: 'HTML5', tag: 'Semantic Markup' },
      { name: 'CSS3', tag: 'Responsive Layout' },
      { name: 'Interactive DOM', tag: 'Client Sessions' },
    ],
  },
  {
    category: 'Backend & APIs',
    icon: 'Server',
    summary: 'Server-side routing, API orchestration, and application workflows.',
    items: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express.js', tag: 'REST Routing' },
      { name: 'Third-Party APIs', tag: 'TMDB Integration' },
    ],
  },
  {
    category: 'Databases',
    icon: 'Database',
    summary: 'Relational and document data modeling for web applications.',
    items: [
      { name: 'MySQL', tag: 'Relational SQL' },
      { name: 'MongoDB', tag: 'NoSQL Documents' },
    ],
  },
  {
    category: 'AI & Machine Learning',
    icon: 'BrainCircuit',
    summary: 'Core artificial intelligence concepts, machine learning algorithms, and data modeling.',
    items: [
      { name: 'AI & ML Concepts', tag: 'Core Foundations' },
      { name: 'Machine Learning Algorithms', tag: 'Supervised & Unsupervised' },
      { name: 'Model Evaluation & Tuning', tag: 'Applied ML' },
    ],
  },
  {
    category: 'CS Fundamentals',
    icon: 'Cpu',
    summary: 'Strong academic grounding backed by a 9.50/10 B.Tech CGPA.',
    items: [
      { name: 'Data Structures & Algorithms', tag: 'Problem Solving' },
      { name: 'Object-Oriented Programming', tag: 'Design Patterns' },
      { name: 'Operating Systems', tag: 'Core Systems' },
    ],
  },
];

export const projects = [
  {
    id: 'agentic-debate-coach',
    badge: 'Infosys Springboard · AI Internship',
    title: 'Agentic AI Debate Coach',
    desc: 'An agentic AI-powered Debate Coach built during a 2-month Infosys Springboard internship to simulate structured debate practice, argue opposing positions, critique responses, and deliver constructive real-time feedback.',
    highlights: [
      'Applied agent-based design patterns to orchestrate multi-turn debate flows.',
      'Designed prompt logic enabling real-time argument generation and response critique.',
      'Validated end-to-end agent behavior through iterative testing and use-case refinement.',
    ],
    tech: ['Agentic AI', 'Prompt Engineering', 'Python', 'Conversational Flows'],
    image: '/projects/debate-coach.svg',
    live: null,
    github: 'https://github.com/Sanjaybandaru01',
  },
  {
    id: 'object-rental-system',
    badge: 'Best Project Idea Award · College Expo',
    title: 'Object Rental System',
    desc: 'A dual-role web-based rental platform allowing users to both list their own items for short-term rent and book items from others within a single unified marketplace.',
    highlights: [
      'Built registration, login, and session management workflows using browser storage.',
      'Architected a dual-role experience so every user can act as owner and renter.',
      'Awarded Best Project Idea at the college project expo for practical utility.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    image: '/projects/object-rental.svg',
    live: null,
    github: 'https://github.com/Sanjaybandaru01',
  },
  {
    id: 'movie-hub',
    badge: 'Personal Project · Full-Stack API',
    title: 'Movie Hub — Recommendation System',
    desc: 'A responsive movie discovery and recommendation web application backed by Node.js and Express.js, integrating the TMDB API for live posters, ratings, search, and curated category browsing.',
    highlights: [
      'Integrated the TMDB API for real-time movie metadata, ratings, and posters.',
      'Implemented a Node.js and Express.js backend to proxy and manage frontend-API data flow.',
      'Structured category shelves, search functionality, and tailored recommendation lists.',
    ],
    tech: ['HTML', 'CSS', 'Node.js', 'Express.js', 'TMDB API'],
    image: '/projects/movie-hub.svg',
    live: null,
    github: 'https://github.com/Sanjaybandaru01',
  },
];

export const timeline = [
  {
    kind: 'Experience',
    role: 'AI Intern — Agentic AI Debate Coach',
    org: 'Infosys Springboard',
    date: 'Jun 2026 – Aug 2026 · Remote',
    text: 'Completed a 2-month structured AI internship building an agentic AI Debate Coach. Designed conversational flows and prompt logic for real-time argumentation and critique, applying agent-based design patterns and iterative testing.',
    points: [
      'Built an agentic AI Debate Coach simulating structured debate practice and feedback.',
      'Engineered prompt logic for position arguing, response critique, and constructive coaching.',
      'Applied agentic AI workflows, use-case design, and end-to-end testing.',
    ],
  },
  {
    kind: 'Education',
    role: 'B.Tech — Artificial Intelligence & Machine Learning',
    org: 'Malla Reddy College of Engineering & Technology · Hyderabad, India',
    date: '2024 – 2028 · CGPA: 9.50 / 10',
    text: 'Third-year Computer Science (AI & Machine Learning) undergraduate focusing on software engineering, Data Structures & Algorithms, OOP, Operating Systems, databases, and applied AI.',
  },
  {
    kind: 'Education',
    role: 'Intermediate Education (MPC)',
    org: 'MJPTBCWR Junior College · Nalgonda, India',
    date: '2022 – 2024 · Score: 98.7%',
    text: 'Completed higher secondary education with top academic distinction, scoring 98.7% and building strong analytical and mathematical foundations.',
  },
  {
    kind: 'Education',
    role: 'Secondary School Education (SSC)',
    org: 'TS Model School, Dugyala · Nalgonda, India',
    date: '2022 · CGPA: 9.7 / 10',
    text: 'Graduated secondary schooling with a 9.7 / 10 CGPA.',
  },
];

export const achievements = [
  {
    kind: 'Achievement',
    title: 'Best Project Idea Award',
    issuer: 'College Project Expo — Object Rental System',
    date: 'Academic Expo',
    desc: 'Recognized for designing and building a dual-role peer-to-peer rental platform enabling seamless item listing, borrowing, and user session workflows.',
  },
  {
    kind: 'Internship',
    title: 'Agentic AI Debate Coach Delivery',
    issuer: 'Infosys Springboard — 2-Month AI Internship',
    date: 'Jun – Aug 2026',
    desc: 'Successfully completed the Infosys Springboard AI internship by delivering a functional agentic AI Debate Coach with real-time critique and structured feedback.',
  },
  {
    kind: 'Academic',
    title: '9.50 / 10 CGPA in B.Tech (AI & ML)',
    issuer: 'Malla Reddy College of Engineering & Technology',
    date: '2024 – Present',
    desc: 'Maintained consistent academic excellence across core Computer Science, Data Structures, OOP, Operating Systems, and Artificial Intelligence coursework.',
  },
  {
    kind: 'Academic',
    title: '98.7% Intermediate & 9.7/10 SSC',
    issuer: 'MJPTBCWR Junior College & TS Model School',
    date: '2022 – 2024',
    desc: 'Achieved 98.7% in Intermediate Education and a 9.7/10 CGPA in Secondary School Education in Nalgonda, India.',
  },
];
