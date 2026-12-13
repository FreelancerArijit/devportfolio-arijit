export const profileData = {
  name: 'Arijit Chattopadhyay',
  brand: 'Developer Arijit',
  role: 'React.js Developer | Frontend Developer',
  email: 'arijitchattopadhyay2004@gmail.com',
  phone: '+91-7865095895',
  location: 'Kamarpukur, West Bengal, India',
  availability: 'Open to relocation | Remote',
  portfolioUrl: 'https://devarijit.netlify.app/',
  linkedinUrl: 'https://www.linkedin.com/in/arijit-chattopadhyay-52088b27b/?skipRedirect=true',
  linkedinDisplay: 'linkedin.com/in/arijit-chattopadhyay',
  githubUrl: 'https://github.com/FreelancerArijit',
  githubUsername: 'FreelancerArijit',
  summary:
    'React.js Developer with 1+ years of frontend development experience building responsive web applications and enterprise ERP modules. Proficient in React.js, JavaScript, TypeScript, Next.js and REST API integration. Delivered CRUD and task management modules, integrated 200+ APIs, and collaborated closely with backend developers to ship reliable, user-friendly features.',
};

export const heroMetrics = [
  { value: 1, suffix: '+', label: 'Years Experience' },
  { value: 200, suffix: '+', label: 'APIs Integrated' },
  { value: 50, suffix: '+', label: 'ERP Endpoints' },
  { value: 20, suffix: '+', label: 'Trust Portal APIs' },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Languages & Frameworks',
    accent: 'indigo',
    skills: ['JavaScript', 'TypeScript', 'React.js', 'Next.js', 'HTML5', 'CSS3', 'SCSS'],
  },
  {
    id: 'styling',
    title: 'Styling & UI Engineering',
    accent: 'lime',
    skills: [
      'Tailwind CSS',
      'Material UI',
      'Responsive Web Design',
      'Figma-to-HTML',
      'PSD-to-HTML',
      'Cross-Browser Compatibility',
    ],
  },
  {
    id: 'state',
    title: 'State & Data Integration',
    accent: 'indigo',
    skills: ['Zustand', 'Redux Toolkit', 'Axios', 'RESTful API Integration'],
  },
  {
    id: 'auth',
    title: 'Auth, CRUD & Tooling',
    accent: 'lime',
    skills: ['JWT Authentication', 'CRUD Operations', 'Git', 'GitHub', 'Figma'],
  },
];

export const coreCapabilities = [
  {
    id: 'frontend',
    iconName: 'Terminal',
    title: 'Enterprise React & ERP Systems',
    description:
      'Architecting modular React.js and TypeScript interfaces for enterprise ERP workflows—Customer, Product SKU, Design, Sales, Purchase, and cross-department task management.',
    tags: ['React.js', 'TypeScript', 'Next.js'],
    accent: 'indigo',
  },
  {
    id: 'api',
    iconName: 'Network',
    title: 'API Integration & State Sync',
    description:
      'Integrated 200+ RESTful APIs across production applications using Axios, Zustand, and Redux Toolkit with JWT authentication, clean error boundaries, and reliable state flow.',
    tags: ['200+ APIs', 'Zustand', 'Redux Toolkit'],
    accent: 'lime',
  },
  {
    id: 'ui',
    iconName: 'Layers',
    title: 'Pixel-Accurate UI Conversion',
    description:
      'Translating Figma and PSD blueprints into responsive, cross-browser HTML5, SCSS, Tailwind CSS, and Material UI experiences backed by kinetic motion.',
    tags: ['Figma-to-HTML', 'Tailwind CSS', 'Material UI'],
    accent: 'neutral',
  },
];

export const workExperience = [
  {
    period: 'December 2025 – Present',
    role: 'React Developer',
    company: 'Dishashree Softtech Pvt Ltd',
    type: 'Full-Time',
    highlights: [
      'Built and maintained core modules of an internal ERP system in React.js, including full CRUD functionality for Customer Management, Product SKU Management, and Design Management.',
      'Developed a Task Assignment & Management module enabling teams to create, assign, and track tasks across departments.',
      'Integrated 50+ RESTful APIs by collaborating closely with backend developers, ensuring reliable data flow between frontend modules and backend services.',
      'Contributed to additional ERP modules including Sales and Purchase, extending the platform’s core business functionality.',
    ],
    stack: ['React.js', 'JavaScript', 'TypeScript', 'Redux Toolkit', 'Zustand', 'REST API'],
  },
  {
    period: 'April 2025 – July 2025',
    role: 'Frontend Developer Intern',
    company: 'Euphoria GenX',
    type: 'Internship',
    highlights: [
      'Converted Figma and PSD designs into pixel-accurate, responsive HTML/CSS pages for a matrimonial website, independently owning the full UI/UX build.',
      'Ensured cross-browser compatibility and mobile responsiveness across all developed pages.',
      'Collaborated with a PHP developer to integrate front-end markup with backend functionality for a live production website.',
    ],
    stack: ['HTML5', 'CSS3', 'Responsive Design', 'Figma-to-HTML', 'PSD-to-HTML', 'PHP Integration'],
  },
];

export const educationList = [
  {
    degree: "Bachelor's Degree (BCA)",
    institution: 'University of Burdwan',
    period: '2022 – 2025',
  },
  {
    degree: 'Higher Secondary',
    institution: 'Bengai High School',
    period: '2022',
  },
  {
    degree: 'Secondary',
    institution: 'Anur High School',
    period: '2020',
  },
];

export const certifications = [
  {
    title: 'Front-end Web Development Certificate',
    issuer: 'Verified Credential',
  },
];

export const projectsData = [
  {
    id: 1,
    featured: true,
    title: 'ERSWT Trust Web Application',
    subtitle: 'Freelance Production Platform • erswt.in',
    description:
      'Complete production UI and functional web application for Education Research and Student Welfare Trust, integrating 20+ RESTful APIs, JWT authentication, CMS gallery, notice downloads, scholarship application, and student result search.',
    tech: ['React.js', 'JavaScript', 'SCSS', 'Zustand', 'Axios', 'REST API', 'JWT'],
    type: 'api',
    github: '#',
    demo: 'https://erswt.in/',
    screenshot: '/erswt.png',
    problem:
      'The trust needed a centralized, secure platform to publish notices, run CMS-driven galleries, authenticate users via JWT, accept scholarship applications, and allow students to look up exam results directly.',
    solution:
      'Built the full React.js frontend with SCSS modules, Zustand global state, and Axios interceptors across 20+ RESTful endpoints—shipping JWT sign-up/sign-in, downloadable notices, CMS gallery, scholarship form, and instant result lookup.',
    insightTech: [
      '20+ RESTful APIs via Axios',
      'JWT Sign-Up & Sign-In Flows',
      'Zustand State Management',
      'CMS Gallery & Notice Downloads',
      'Scholarship Form & Result Search',
    ],
    mockupType: 'erswt',
  },
  {
    id: 2,
    featured: true,
    title: 'Enterprise Internal ERP System',
    subtitle: 'Dishashree Softtech Pvt Ltd • Auspera ERP',
    description:
      'Core internal Enterprise Resource Planning modules in React.js featuring full CRUD for Customer, Product SKU, and Design Management, cross-department Task Assignment & Management, plus Sales and Purchase workflows.',
    tech: ['React.js', 'TypeScript', 'JWT', 'Zustand', 'REST API'],
    type: 'api',
    github: '#',
    demo: '#',
    problem:
      'Internal operations required unified, high-reliability React modules to handle customer records, product SKUs, design pipelines, departmental task tracking, and sales/purchase workflows without friction.',
    solution:
      'Delivered end-to-end CRUD modules, built the cross-department Task Assignment & Management module, integrated 50+ RESTful APIs with backend engineers, and contributed to Sales & Purchase extensions.',
    insightTech: [
      '50+ RESTful APIs Integrated',
      'Customer, SKU & Design CRUD',
      'Task Assignment & Management',
      'Sales & Purchase ERP Modules',
      'Role-Based Access Control (RBAC)',
    ],
    mockupType: 'dashboard',
    isErpHighlight: true,
  },
  {
    id: 3,
    featured: true,
    title: 'Silvera — Precious Metals Platform',
    subtitle: 'Auspera India Pvt Ltd • silvera.co.in',
    description:
      'Production gold and silver e-commerce platform for Silvera (Auspera India Pvt Ltd) featuring live Silver & Gold rate tickers, Digital Silver, Pre Booking, Deals, Sell To Us, Customization, and Wallet & Order tracking.',
    tech: ['Next.js', 'REST API', 'Zustland', 'JWT', 'Responsive UI', 'E-Commerce'],
    type: 'api',
    github: '#',
    demo: 'https://silvera.co.in/',
    screenshot: '/silvera.jpg',
    problem:
      'Bullion buyers needed a responsive, real-time storefront to track live Silver and Gold rates, manage Digital Silver holdings and wallet balances, and browse certified bars, coins, and customized pieces.',
    solution:
      'Built responsive storefront views featuring live rate tickers, category navigation (Gold, Silver, Pre Booking, Deals, Digital Silver, Sell To Us, Customization), and REST API integrations.',
    insightTech: [
      'Live Gold & Silver Rate Tickers',
      'Digital Silver & Wallet Balance UI',
      'Pre Booking, Deals & Customization Flows',
      'REST API Catalog & Order Integration',
    ],
    mockupType: 'silvera',
  },
  {
    id: 4,
    featured: false,
    title: 'Matrimonial Production Web UI',
    subtitle: 'Euphoria GenX • Figma & PSD to Live PHP',
    description:
      'Pixel-accurate responsive HTML5 and CSS3 pages converted from Figma and PSD designs for a live matrimonial platform, integrated seamlessly with a PHP backend.',
    tech: ['HTML5', 'CSS3', 'Responsive UI', 'Figma-to-HTML', 'PSD-to-HTML'],
    type: 'frontend',
    github: '#',
    demo: '#',
    problem:
      'The production matrimonial platform needed faithful translation of multi-screen Figma and PSD mockups into responsive, cross-browser markup ready for PHP integration.',
    solution:
      'Independently owned the full UI/UX markup build, verified cross-browser and mobile responsiveness across breakpoints, and paired with the PHP developer for production launch.',
    insightTech: [
      'Pixel-Accurate Figma & PSD Conversion',
      'Cross-Browser Responsive Grid',
      'PHP Template Integration',
      'Production Accessibility Polish',
    ],
    mockupType: 'matrimonial',
  },
  {
    id: 5,
    featured: false,
    title: 'Result Viewing Portal (Legacy)',
    subtitle: 'High-Concurrency Student Lookup',
    description:
      'Instant student result lookup engine allowing candidates to search, filter, and view exam scores across study centers.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'REST API'],
    type: 'api',
    github: '#',
    demo: 'https://weberds.netlify.app',
    screenshot: '/result_portal.png',
    problem:
      'Static result lists caused delays and bottlenecks when large cohorts searched exam scores simultaneously.',
    solution:
      'Delivered a lightweight, responsive search interface backed by indexed query endpoints for rapid score retrieval.',
    insightTech: [
      'Fast Indexed Result Lookup',
      'Responsive Score Tables',
      'Study Center Filtering',
      'Lightweight Client Bundle',
    ],
    mockupType: 'weather',
  },
];
