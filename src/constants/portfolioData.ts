import type { PortfolioData } from '@/types/portfolio'

/**
 * CENTRAL PORTFOLIO DATA CONFIGURATION (GENERIC PLACEHOLDERS)
 * 
 * Replace all placeholder values below with your authentic credentials,
 * real projects, and actual professional experience.
 * 
 * This file is the single source of truth for the entire application.
 */
export const portfolioData: PortfolioData = {
  name: '[YOUR NAME]', // PLACEHOLDER
  headline: '[YOUR HEADLINE]', // PLACEHOLDER: e.g. "Software Engineer focused on Distributed Systems"
  valueProp: '[Describe your engineering focus, what you enjoy building, and your core technical philosophy in 1-2 lines.]', // PLACEHOLDER
  statusBadge: {
    label: '[YOUR CURRENT STATUS]', // PLACEHOLDER: e.g. "Open to roles" or "Building toolchain v2"
    active: true
  },
  socials: {
    email: 'placeholder@domain.com', // PLACEHOLDER
    github: 'https://github.com/placeholder', // PLACEHOLDER
    linkedin: 'https://linkedin.com/in/placeholder', // PLACEHOLDER
    resume: '#placeholder-resume' // PLACEHOLDER
  },
  
  // PLACEHOLDER EXPERIENCES
  experiences: [
    {
      organization: '[COMPANY NAME PLACEHOLDER 1]',
      role: '[ROLE TITLE PLACEHOLDER]',
      employmentType: 'Full-time',
      duration: '[Duration, e.g. May 2026 – Present]',
      location: '[Location, e.g. Remote / San Francisco, CA]',
      summary: '[Brief 2-3 line summary of your core responsibilities and the scale of systems worked on.]',
      highlights: [
        '[Key outcome bullet: Describe a specific system built, optimized, or scaled with measurable metrics if possible.]',
        '[Key infrastructure bullet: Detail your technical contributions, caching patterns, or database compaction improvements.]',
        '[Key developer productivity bullet: Explain CI/CD enhancements, build toolchain migrations, or mentoring contributions.]'
      ],
      tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]'],
      link: '#' // PLACEHOLDER
    },
    {
      organization: '[COMPANY NAME PLACEHOLDER 2]',
      role: '[ROLE TITLE PLACEHOLDER]',
      employmentType: 'Full-time',
      duration: '[Duration, e.g. Jan 2025 – Apr 2026]',
      location: '[Location, e.g. Seattle, WA]',
      summary: '[Brief 2-3 line summary of your core responsibilities and the systems worked on.]',
      highlights: [
        '[Key outcome bullet: Detail a major feature or infrastructure component designed with outcome-based statistics.]',
        '[Key coordination bullet: Describe how you worked with API teams, client libraries, or partition latency resolutions.]'
      ],
      tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]'],
      link: '#' // PLACEHOLDER
    }
  ],
  
  // PLACEHOLDER PROJECTS (Phase 4A/B)
  projects: [
    {
      title: '[PROJECT TITLE PLACEHOLDER 1]',
      slug: 'project-placeholder-1',
      category: '[CATEGORY PLACEHOLDER]', // e.g. "Systems Engineering", "Developer Tooling"
      summary: '[One-sentence summary of the core engineering problem solved by this project.]',
      description: '[A detailed 2-3 line placeholder description of the project, including its architecture, layout constraints, and specific goals. Replace this with your actual project outline.]',
      tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]'],
      highlights: [
        '[Key architectural choice: Explain why this consensus model or network configuration was selected]',
        '[Core engineering solution: Describe how caching latency or compiler parsing graph issues were resolved]',
        '[Key performance metric: Detail your database compaction, throughput scaling, or build time savings]'
      ],
      links: {
        github: 'https://github.com/placeholder', // PLACEHOLDER
        demo: 'https://demo.com/placeholder' // PLACEHOLDER: Omit if not available
      },
      status: '[Completed]',
      meta: {
        role: '[Lead Engineer]',
        duration: '[3 Months]',
        teamSize: '[1 (Solo)]'
      },
      overview: '[Detailed project overview placeholder text. This section explains the high-level purpose of the project, who it was built for, and the motivation behind creating it. You should replace this text with your actual project overview.]',
      problemStatement: '[Detailed problem statement placeholder text. Explain the core engineering challenge or inefficiency that inspired this project. Why was this problem difficult or interesting to solve? For example, highlight concurrency bottlenecks, scale issues, or build compilation latency.]',
      solution: '[Detailed solution placeholder text. Describe how your system solves the problem statement. Highlight architectural patterns, core algorithms, and choices of data formats or replication methods.]',
      process: [
        '[Process Phase 1: Research & Requirements Gathering - Analyzed requirements and defined system constraints.]',
        '[Process Phase 2: Design & Prototyping - Modeled system structures, API schemas, and replication logs.]',
        '[Process Phase 3: Implementation & Benchmarking - Coded modules, ran stress tests, and measured latency improvements.]'
      ],
      challenges: [
        {
          title: '[Challenge 1: Latency / Concurrency Bottleneck]',
          description: '[Describe the engineering trade-off or challenge here. For instance, explaining the choice between mutex locks and channel-based coordination in Go, or async scheduling overhead in Rust. Detail the solution and why it was chosen.]'
        },
        {
          title: '[Challenge 2: Network / Data Partition Recovery]',
          description: '[Explain the second engineering challenge, such as handling backpressure during high event volumes, raft consensus edge cases, or memory-allocation leaks in long-running services. Outline the trade-offs involved.]'
        }
      ],
      learnings: [
        '[Core lesson 1: Insights gained on distributed system architectures or profiling compiler bottlenecks.]',
        '[Core lesson 2: Learned the trade-offs of using certain caching strategies and memory alignment optimization.]'
      ],
      futureImprovements: [
        '[Future Improvement 1: Plans to support automated horizontal clustering or multi-threading optimizations.]',
        '[Future Improvement 2: Add compile-time macros or dynamic buffer allocations to decrease heap requirements.]'
      ]
    },
    {
      title: '[PROJECT TITLE PLACEHOLDER 2]',
      slug: 'project-placeholder-2',
      category: '[CATEGORY PLACEHOLDER]',
      summary: '[One-sentence summary of the core engineering problem solved by this project.]',
      description: '[A detailed 2-3 line placeholder description of the project, including its architecture, layout constraints, and specific goals. Replace this with your actual project outline.]',
      tech: ['[Tech 1]', '[Tech 2]'],
      highlights: [
        '[Key architectural choice: Detail the database schema or protocol selected]',
        '[Core engineering solution: Explain how real-time communication delays or dependency cycles were solved]'
      ],
      links: {
        github: 'https://github.com/placeholder' // PLACEHOLDER
      },
      status: '[Active Development]',
      meta: {
        role: '[Contributor]',
        duration: '[6 Months]',
        teamSize: '[3 Engineers]'
      },
      overview: '[Detailed project overview placeholder text for Project 2.]',
      problemStatement: '[Detailed problem statement placeholder text for Project 2.]',
      solution: '[Detailed solution placeholder text for Project 2.]',
      process: [
        '[Design & Modeling Phase]',
        '[Deployment & CI Pipelines Integration]'
      ],
      challenges: [
        {
          title: '[Challenge: Dependency Resolution Graph Cycles]',
          description: '[Detail the challenge of mapping cyclic nodes in dependency streams and resolving them in the AST parser compiler.]'
        }
      ],
      learnings: [
        '[Gained deep understanding of static compilation pipelines and AST node traversals.]'
      ],
      futureImprovements: [
        '[Optimize parsing tree memory footprints.]'
      ]
    },
    {
      title: '[PROJECT TITLE PLACEHOLDER 3]',
      slug: 'project-placeholder-3',
      category: '[CATEGORY PLACEHOLDER]',
      summary: '[One-sentence summary of the core engineering problem solved by this project.]',
      description: '[A detailed 2-3 line placeholder description of the project, including its architecture, layout constraints, and specific goals. Replace this with your actual project outline.]',
      tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]'],
      highlights: [
        '[Key architectural choice: Describe the message broker or state replication protocol selected]',
        '[Core engineering solution: Explain cache invalidation or rate limiting rules implemented]'
      ],
      links: {
        github: 'https://github.com/placeholder' // PLACEHOLDER
      },
      status: '[Completed]',
      meta: {
        role: '[Infrastructure Developer]',
        duration: '[2 Months]',
        teamSize: '[Solo]'
      },
      overview: '[Detailed project overview placeholder text for Project 3.]',
      problemStatement: '[Detailed problem statement placeholder text for Project 3.]',
      solution: '[Detailed solution placeholder text for Project 3.]',
      process: [
        '[Analysis & Requirements Gathering]',
        '[Writing benchmark routines and profiling memory allocations]'
      ],
      challenges: [
        {
          title: '[Challenge: Thread-Safety in Non-blocking Queue]',
          description: '[Explain trade-offs between lock-free atomic pointer swaps and coarse-grained mutex locking under high thread contention.]'
        }
      ],
      learnings: [
        '[Understand memory ordering primitives and CPU cache-line alignment patterns.]'
      ],
      futureImprovements: [
        '[Support custom memory allocator interfaces to bypass OS malloc latency overhead.]'
      ]
    }
  ],
  achievements: [],
  toolbox: []
}

export default portfolioData
