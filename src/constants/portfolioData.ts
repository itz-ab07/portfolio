import type { PortfolioData } from '@/types/portfolio'

/**
 * Central source of truth for portfolio content.
 * Contains only verified information provided by Ansh Bhutani.
 */
export const portfolioData: PortfolioData = {
  name: 'Ansh Bhutani',
  headline: 'Software & Quantitative Engineer',
  valueProp:
    'Interested in building software systems and exploring quantitative research.',
  statusBadge: {
    label: "B.Tech ECE '28 · IIIT Surat",
    active: true,
  },
  socials: {
    email: 'bhutaniansh07@gmail.com',
    github: 'https://github.com/itz-ab07',
    linkedin: 'https://www.linkedin.com/in/ansh-bhutani-245580333',
    resume: '/resume.pdf',
  },

  experiences: [
    {
      organization: 'WorldQuant',
      role: 'Quant Research Consultant',
      duration: 'June 2026 – July 2026',
      summary:
        'Researched, backtested, and validated quantitative trading signals (alphas) using financial data and systematic investment methodologies.',
      highlights: [
        'Researched and designed quantitative trading signals (alphas) using financial data and systematic investment methodologies.',
        'Performed backtesting and validation of alpha strategies across multiple market universes and regions.',
        'Applied statistical analysis and optimization techniques to improve signal uniqueness and predictive strength.',
      ],
      tech: [
        'Quantitative Research',
        'Alpha Modeling',
        'Backtesting',
        'Statistical Analysis',
      ],
    },
  ],

  education: [
    {
      institution: 'Indian Institute of Information Technology, Surat',
      degree: 'B.Tech in Electronics & Communication Engineering',
      duration: '2024 – 2028',
      location: 'Surat, Gujarat',
      cgpa: '8.46',
      expectedGraduation: '2028',
      coursework: [
        'Data Structures and Algorithms',
        'Operating System',
        'Prob & Stat',
        'Linear Algebra with Computational Applications',
      ],
    },
  ],

  projects: [
    {
      title: 'Trading Strategy Arena',
      slug: 'trading-strategy-arena',
      category: 'Quantitative Systems',
      summary:
        'A trading strategy backtesting and evaluation platform with risk/return metrics and equity-curve comparison.',
      description:
        'A trading strategy backtesting and evaluation platform supporting multiple strategies, including momentum, mean reversion, RSI and custom strategies. Includes performance evaluation using metrics such as Sharpe ratio, maximum drawdown, alpha and beta, along with equity-curve visualization and strategy comparisons.',
      tech: ['Python', 'yfinance', 'Pandas', 'NumPy', 'Tkinter'],
      highlights: [
        'Supports momentum, mean reversion, RSI, and custom trading strategies.',
        'Evaluates strategies using Sharpe ratio, maximum drawdown, alpha, and beta.',
        'Provides equity-curve visualization and side-by-side strategy comparisons.',
      ],
      links: {
        github: 'https://github.com/itz-ab07/Trading-Strategy-Arena',
      },
      gallery: [
        {
          src: '/images/projects/trading-strategy-arena/single-backtest.webp',
          alt: 'Equity curve plot showing portfolio value over time from a single backtest run in Trading Strategy Arena',
          caption: 'Single-strategy backtest equity curve plotting portfolio value over time.',
          width: 702,
          height: 367,
        },
        {
          src: '/images/projects/trading-strategy-arena/strategy-tournament.webp',
          alt: 'Strategy Tournament equity curves comparing MomentumAgent, MeanReversionAgent, and RSIAgent from 2023-01 to 2024-01',
          caption: 'Strategy tournament comparing Momentum, Mean Reversion, and RSI equity curves.',
          width: 1400,
          height: 666,
        },
      ],
      overview:
        'Trading Strategy Arena is a desktop backtesting and evaluation platform built in Python to test and compare algorithmic trading strategies against historical market data.',
      problemStatement:
        'Evaluating multiple trading strategies consistently requires standardized historical data loading, repeatable simulation logic, and uniform risk-adjusted metrics rather than ad-hoc scripts.',
      solution:
        'Built a unified evaluation workflow supporting momentum, mean reversion, RSI, and custom strategies with Sharpe ratio, maximum drawdown, alpha, beta, equity-curve visualization, and strategy comparison inside a Tkinter interface backed by Pandas, NumPy, and yfinance.',
    },
    {
      title: 'NexusForge',
      slug: 'nexusforge',
      category: 'Real-Time Systems',
      summary:
        'A collaborative coding platform featuring room-based collaboration, cursor tracking, chat, code execution, problem discovery, and AI-assisted suggestions.',
      description:
        'A collaborative coding platform focused on real-time collaboration, room-based coding, cursor tracking, chat, code execution, problem discovery and AI-assisted suggestions.',
      tech: [
        'React',
        'TypeScript',
        'Node.js',
        'Socket.IO',
        'WebRTC',
        'C++',
        'Python',
      ],
      highlights: [
        'Real-time room-based coding with cursor tracking and integrated chat.',
        'C++ and Python code execution alongside problem discovery.',
        'WebRTC communication support and AI-assisted coding suggestions.',
      ],
      links: {
        github: 'https://github.com/itz-ab07/NexusForge',
      },
      gallery: [
        {
          src: '/images/projects/nexusforge/main.webp',
          alt: 'NexusForge landing page featuring the collaborative competitive programming hero section and editor preview',
          caption: 'Landing page showcasing the collaborative coding platform and editor preview.',
          width: 1400,
          height: 804,
        },
        {
          src: '/images/projects/nexusforge/dashboard.webp',
          alt: 'NexusForge Command Center dashboard with platform connections, active rooms, and AI suggestions panels',
          caption: 'Command Center dashboard for platform connections, active rooms, and suggestions.',
          width: 1400,
          height: 697,
        },
        {
          src: '/images/projects/nexusforge/room.webp',
          alt: 'NexusForge collaborative room interface with squad panel, problem view, C++ code editor, AI Copilot, video call, and team chat',
          caption: 'Collaborative coding room with shared problem view, editor, AI Copilot, video call, and chat.',
          width: 1400,
          height: 762,
        },
      ],
      overview:
        'NexusForge is a collaborative coding workspace designed for practicing and discussing algorithmic problems together in shared rooms.',
      problemStatement:
        'Remote pair-programming and contest practice typically fragment across separate editors, chat tools, communication apps, and problem portals.',
      solution:
        'Combines room-based real-time collaboration, cursor tracking, chat, WebRTC, C++ and Python code execution, problem discovery, and AI-assisted suggestions into a single web workspace built with React, TypeScript, Node.js, and Socket.IO.',
    },
  ],

  competitiveProfiles: [
    {
      platform: 'LeetCode',
      metricLabel: 'Max Rating',
      metricValue: '2251',
      url: 'https://leetcode.com/u/itz_ab07/',
    },
    {
      platform: 'Codeforces',
      metricLabel: 'Max Rating',
      metricValue: '1613',
      detail: 'Expert',
      url: 'https://codeforces.com/profile/itz_ab07',
    },
    {
      platform: 'AtCoder',
      metricLabel: 'Max Rating',
      metricValue: '1166',
      detail: '5 kyu',
      url: 'https://atcoder.jp/users/itz_ab_07',
    },
    {
      platform: 'GeeksforGeeks',
      metricLabel: 'Problems Solved',
      metricValue: '300+',
      detail: 'College Rank 35',
      url: 'https://www.geeksforgeeks.org/user/bhutanii1n9/',
    },
  ],

  achievements: [
    {
      title: 'WorldQuant Challenge',
      description: 'Gold Level',
      year: '2026',
      category: 'Quantitative',
    },
    {
      title: 'LeetCode Weekly Contest 504',
      description: 'Global Rank 481',
      year: '2026',
      category: 'Competitive Programming',
    },
    {
      title: 'National Probability Challenge, Techfest IIT Bombay',
      description: 'Top 10',
      year: '2025',
      category: 'Quantitative',
    },
    {
      title: 'CodeRush Weekly Contest',
      description: '3rd Rank among 1000+ participants',
      year: '2025',
      category: 'Competitive Programming',
    },
    {
      title: 'JEE Mains',
      description: 'Rank 44,718 among approximately 1.5 million candidates',
      year: '2024',
      category: 'Academic',
    },
    {
      title: 'HBSE Class 10',
      description: '97.80%, State Merit',
      year: '2022',
      category: 'Academic',
    },
  ],

  toolbox: [
    {
      category: 'Languages',
      items: ['C++', 'Python', 'TypeScript'],
    },
    {
      category: 'Web & Real-Time',
      items: ['React', 'Node.js', 'Express', 'Socket.IO', 'WebRTC'],
    },
    {
      category: 'Quant & Data',
      items: [
        'Pandas',
        'NumPy',
        'Scikit-learn',
        'TensorFlow',
        'PyTorch',
        'Matplotlib',
        'yfinance',
      ],
    },
  ],
}

export default portfolioData
