const CONFIG = {
  github: {
    username: 'lokeshamarthaluri',
  },

  base: '/portfolio/',

  projects: {
    github: {
      display: true,
      header: 'Featured Projects',
      mode: 'manual',
      automatic: {
        sortBy: 'stars',
        limit: 8,
        exclude: {
          forks: true,
          projects: [],
        },
      },
      manual: {
        projects: [
          'lokeshamarthaluri/Agent-ops',
          'lokeshamarthaluri/Notevista-ai',
        ],
      },
    },
    external: {
      header: 'Other Projects',
      projects: [],
    },
  },

  seo: {
    title: 'Lokesh Amarthaluri | AI & Software Developer',
    description:
      'B.Tech AI&DS student at Vishnu Institute of Technology, passionate about Artificial Intelligence, Machine Learning, Agentic AI and Full-Stack Development.',
    imageURL: '',
  },

  social: {
    linkedin: 'lokesh-amarthaluri-388419310',
    x: '',
    mastodon: '',
    researchGate: '',
    facebook: '',
    instagram: '',
    reddit: '',
    threads: '',
    youtube: '',
    udemy: '',
    dribbble: '',
    behance: '',
    medium: '',
    dev: '',
    stackoverflow: '',
    discord: '',
    telegram: '',
    website: '',
    phone: '',
    email: '',
  },

  resume: {
    fileUrl: '',
  },

  skills: [
    'Python',
    'Java',
    'JavaScript',
    'Machine Learning',
    'Scikit-learn',
    'LangChain',
    'LangGraph',
    'NumPy',
    'Pandas',
    'React',
    'FastAPI',
    'Flask',
    'PostgreSQL',
    'Git',
    'GitHub',
    'RAG',
    'FAISS',
    'n8n',
    'Groq',
  ],

  experiences: [
    {
      company: 'Nokia Solutions and Networks Pvt Ltd',
      position: 'Artificial Intelligence Intern',
      from: 'September 7, 2026',
      to: 'October 7, 2026',
      companyLink: 'https://www.nokia.com/',
    },
  ],

  certifications: [],

  educations: [
    {
      institution: 'Vishnu Institute of Technology, Bhimavaram',
      degree: 'B.Tech - CSE(ARTIFICIAL INTELLIGENCE AND DATA SCIENCE)',
      from: '2024',
      to: 'Present',
    },
  ],

  publications: [],

  blog: {
    source: 'dev',
    username: '',
    limit: 2,
  },

  googleAnalytics: {
    id: '',
  },

  hotjar: {
    id: '',
    snippetVersion: 6,
  },

  themeConfig: {
    defaultTheme: 'dark',
    disableSwitch: false,
    respectPrefersColorScheme: false,
    displayAvatarRing: true,

    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'dim',
      'nord',
      'sunset',
      'caramellatte',
      'abyss',
      'silk',
      'procyon',
    ],
  },

  footer: `Built with <a
    class="text-primary"
    href="https://github.com/arifszn/gitprofile"
    target="_blank"
    rel="noreferrer"
  >GitProfile</a> and ❤️`,

  enablePWA: true,
};

export default CONFIG;
