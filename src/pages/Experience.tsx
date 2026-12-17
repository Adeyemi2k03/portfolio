interface Job {
  role: string
  company: string
  period: string
  type: string
  summary?: string
  bullets: string[]
}

const workExperience: Job[] = [
  {
    role: 'Senior Full-Stack Engineer',
    company: 'Harishtech LTD',
    period: '2025 – Present',
    type: 'Onsite · Lagos, Nigeria',
    bullets: [
      'Improved UI data accuracy by integrating backend REST API endpoints into the front-end warehouse application, resulting in live, real-time data rendering across key warehouse user interfaces',
      'Increased codebase maintainability by refactoring large, monolithic components into smaller, reusable modules, resulting in cleaner architecture and faster onboarding for the team',
      'Ensured seamless data flow between the API layer and the client by collaborating closely with the backend team, resulting in fewer integration bugs and faster delivery of warehouse features',
    ],
  },
  {
    role: 'Senior Full-Stack Engineer',
    company: 'ETLog SAS',
    period: 'Oct 2024 – Jul 2025',
    type: 'Remote · Fiorenzuola, Italy',
    summary:
      'A software company that builds and operates MOVE, a live, commercially deployed Warehouse Management System used by warehouse and logistics operations across Italy.',
    bullets: [
      'Engineered and maintained MOVE within a professional multi-disciplinary engineering team following strict industry best practices',
      'Adopted Test-Driven Development, writing tests before implementation to ensure reliability, predictability, and maintainability at scale',
      'Configured and maintained CI/CD pipelines with GitHub Actions, automating build, test, and deployment across all environments',
      'Authored Docker and Docker Compose configurations for consistent, reproducible development and deployment environments',
      'Delivered WCAG-compliant accessible React and TypeScript UI components for diverse user groups across warehouse operational environments',
      'Implemented event-driven communication with industrial PLCs using OPC UA subscriptions, SignalR, and RabbitMQ for real-time machine state synchronisation across automated warehouse equipment',
      'Enforced API input integrity with FluentValidation 12 validation pipelines for all inbound request models',
      'Adopted a CQRS approach with Clean Architecture for robot telemetry workloads, isolating read-side queries from write-side commands to improve scalability and testability',
      'Tuned data access performance by selectively combining raw SQL/ADO.NET with EF Core, applying execution plan analysis and targeted indexing to reduce contention on high-traffic database paths',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Tech Analytics Digital & Services Limited',
    period: 'May 2025 – Aug 2025',
    type: 'Contract · Remote',
    bullets: [
      'Improved UI data accuracy by integrating backend REST API endpoints into the front-end application, resulting in live, real-time data rendering across key user interfaces',
      'Increased codebase maintainability by refactoring large, monolithic components into smaller, reusable modules, resulting in cleaner architecture and faster onboarding for the team',
      'Ensured seamless data flow between the API layer and the client by collaborating closely with the backend team, resulting in fewer integration bugs and faster feature delivery',
    ],
  },
  {
    role: 'FullStack Software Engineer',
    company: 'BuySimply Limited',
    period: 'Aug 2025 – Oct 2025',
    type: 'Contract · Remote',
    summary:
      'Operates a funded, commercially deployed enterprise resource planning (ERP) platform. Engaged on a contract basis to design and deliver multiple high-impact features in a single, time-bounded engagement.',
    bullets: [
      'Designed and delivered end-to-end platform features including AI-powered invoice fraud detection, an intelligent supplier routing portal built in React, and Stripe and Sage accounting integrations, all shipped on a live ERP platform',
      'Architected and developed an enterprise management REST API with Node.js, NestJS, TypeScript, TypeORM, and PostgreSQL, supporting payment processing and financial analytics with optimised schemas and queries',
      'Deployed and operated services on AWS using Lambda, ECS, and API Gateway, with automated CI/CD pipelines for reliable releases',
      'Implemented error handling, structured logging, and monitoring to keep every delivered service reliable and observable in production',
    ],
  },
  {
    role: 'Full Stack Software Developer',
    company: 'JOA Designs',
    period: 'Dec 2024 – Sep 2025',
    type: 'Remote · United Kingdom',
    summary:
      'A UK-based digital agency delivering high-performance web applications, digital marketing automation, and bespoke business management systems.',
    bullets: [
      'Designed and developed a bespoke End-to-End AHU Tendering & Materials Management System for a UK government establishment, covering the full procurement and documentation lifecycle for Air Handling Unit works from tender initiation to post-completion sign-off',
      'Architected a hybrid ERP and tendering platform spanning active procurement during DriveWorks and SolidWorks design stages, post-completion material recording, cost management, and tender documentation',
      'Built a structured materials database holding dimensions, specifications, unit costs, labour units, and service costs per component, with an automated gross margin calculation engine for a granular, auditable cost record',
      'Implemented a parallel asynchronous PDF generation and merging pipeline in C#/.NET with iTextSharp, producing submission-ready tender documents from generated sections and DriveWorks technical drawings',
      'Developed an ADO.NET data access layer using stored procedures against SQL Server, covering component pricing, suffix management, margin calculations, and procurement records across live and test environments',
      'Integrated Mautic and NopCommerce marketing automation pipelines with the proprietary codebase to streamline marketing operations and customer engagement',
    ],
  },
  {
    role: 'Head of Software Development',
    company: 'Hidden Brains Limited',
    period: 'Sep 2022 – Apr 2025',
    type: 'Remote',
    summary:
      'A software company delivering custom enterprise software solutions to clients across industries globally. Led the engineering department, overseeing development, client engagements, and team operations.',
    bullets: [
      'Held in-depth client discussions to understand complex business requirements and devised scalable software solutions tailored to each client',
      'Analysed requirements and translated them into formal technical specifications, documented for team-wide alignment across development lifecycles',
      'Spearheaded enterprise software and SaaS platforms built with React, Node.js, NestJS, and PostgreSQL on AWS, delivering projects on time and to specification',
      'Led and mentored the engineering team with architectural guidance, code reviews, and consultative support across software development projects',
      'Enforced rigorous testing practices so delivered software was secure, scalable, and aligned with specifications',
    ],
  },
  {
    role: 'Java Developer',
    company: 'Metal Mate Limited',
    period: 'Dec 2020 – Mar 2021',
    type: 'Onsite · Nigeria',
    bullets: [
      'Engineered a Spring Boot system using Eclipse Milo for real-time OPC UA event-driven PLC data ingestion, optimising MySQL storage via Hibernate to monitor worker productivity and machine KPIs across factory operations',
      'Designed and developed data pipelines and an Internet of Things (IoT) system aggregating data from factory workers, machines, and admin staff, giving management actionable operational analytics',
      'Spearheaded a full productivity management system, digitising and automating previously manual operational processes across the company',
    ],
  },
]

const skillGroups = [
  { name: 'Frontend', items: ['React.js & Next.js', 'Vue.js & Angular', 'TypeScript & JavaScript', 'HTML, CSS & Tailwind', 'React Native'] },
  { name: 'Backend', items: ['Node.js', 'Nest.js', 'Python & Django', 'C# & .NET / .NET Core', 'ASP.NET Web API & MVC', 'Java & SpringBoot', 'PHP & Laravel', 'Blazor & SignalR', 'RESTful APIs', 'MERN Stack'] },
  { name: 'Data', items: ['PostgreSQL & MongoDB', 'MS SQL & PL/SQL', 'ElasticSearch & Redis', 'EF / EF Core, NHibernate & ADO.NET'] },
  { name: 'Cloud & DevOps', items: ['AWS (Lambda, ECS, EKS, API Gateway, S3, RDS)', 'Azure (App Service, AKS)', 'Docker & Kubernetes', 'GitHub Actions & Azure DevOps', 'CI/CD, Git & IaC (Bicep / Terraform)'] },
  { name: 'Practices & Testing', items: ['Agile / Scrum & TDD', 'SOLID & CQRS', 'Unit, Integration & E2E Tests (Playwright)', 'Algorithm Dev & System Analysis', 'IoT Systems'] },
  { name: 'Desktop', items: ['WPF (MVVM) & WinForms'] },
]

const aiSkills = [{ name: 'Cursor & Claude Code', level: 'AI-assisted development for building, refactoring, and reviewing code faster' }]

const principles = [
  { title: 'Own it end to end', body: 'I take features from design through production deployment, in both monolithic and microservices architectures.' },
  { title: 'Quality by default', body: 'Test-driven development, CI/CD, and DevOps practices are part of how I ship, so releases stay reliable and maintainable.' },
  { title: 'Accessible, maintainable UI', body: 'I care about code quality, accessible UI, and smooth user experiences built on well-structured solutions.' },
  { title: 'Lead and adapt', body: 'I have led and mentored engineering teams, and I adapt quickly to new technologies, teams, and codebases.' },
]

export default function Experience() {
  return (
    <div className="flex flex-col gap-12 py-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>What I work with</p>
        <h1 className="text-4xl md:text-5xl font-bold" style={{ color: 'var(--text)', letterSpacing: '-0.03em' }}>Experience & Skills</h1>
        <p className="mt-3 text-base max-w-xl" style={{ color: 'var(--muted)' }}>I'm a full-stack software engineer who designs and builds modern, scalable, and secure applications with React, Node.js, NestJS, TypeScript, PostgreSQL, and AWS.</p>
      </div>

      {/* ── Work Experience ── */}
      <div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text)' }}>Work Experience</h2>
        <div className="flex flex-col gap-4">
          {workExperience.map(job => (
            <div key={job.company + job.period} className="rounded-xl p-5" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-semibold text-base" style={{ color: 'var(--text)' }}>{job.role}</h3>
                  <p className="text-sm" style={{ color: 'var(--accent)' }}>{job.company}</p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{job.type}</p>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full shrink-0 font-medium" style={{ background: 'rgba(0,188,212,0.08)', color: 'var(--accent)', border: '1px solid var(--accent)' }}>
                  {job.period}
                </span>
              </div>
              {job.summary && <p className="text-sm leading-relaxed mb-3 italic" style={{ color: 'var(--muted)' }}>{job.summary}</p>}
              <ul className="flex flex-col gap-2">
                {job.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--muted)' }}>
                    <span className="shrink-0" style={{ color: 'var(--accent)' }}>—</span>{b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Skills ── */}
      <div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text)' }}>Skills</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {skillGroups.map(g => (
            <div key={g.name} className="rounded-xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <p className="text-sm font-semibold mb-3" style={{ color: 'var(--accent)' }}>{g.name}</p>
              <div className="flex flex-wrap gap-2">
                {g.items.map(item => (
                  <span key={item} className="text-xs px-2.5 py-1 rounded-full" style={{ background: 'var(--bg)', color: 'var(--muted)', border: '1px solid var(--border)' }}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── AI-assisted workflow ── */}
      <div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text)' }}>AI-Assisted Workflow</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {aiSkills.map(s => (
            <div key={s.name} className="rounded-xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <p className="text-sm font-semibold mb-1" style={{ color: 'var(--accent)' }}>{s.name}</p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>{s.level}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── How I work ── */}
      <div>
        <h2 className="text-xl font-semibold mb-5" style={{ color: 'var(--text)' }}>How I Work</h2>
        <div className="flex flex-col gap-6">
          {principles.map(p => (
            <div key={p.title} className="flex gap-4">
              <div className="w-1 rounded-full shrink-0" style={{ background: 'var(--accent)' }} />
              <div>
                <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--text)' }}>{p.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
