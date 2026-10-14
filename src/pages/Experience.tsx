const workExperience = [
  {
    role: 'Software Engineer',
    company: 'Tech Analytics Digital & Services Limited',
    period: 'Aug 2026 – Present',
    type: 'Full-time',
    bullets: [
      'Improved UI data accuracy by integrating backend REST API endpoints into the front-end application, resulting in live, real-time data rendering across key user interfaces',
      'Increased codebase maintainability by refactoring large, monolithic components into smaller, reusable modules, resulting in cleaner architecture and faster onboarding for the team',
      'Ensured seamless data flow between the API layer and the client by collaborating closely with the backend team, resulting in fewer integration bugs and faster feature delivery',
    ],
  },
]
const coreSkills = [
  { name: 'React & TypeScript', level: 'Building component-driven, type-safe front-end applications' },
  { name: 'Python & Django', level: 'REST APIs, background tasks with Celery, Redis, and Docker' },
  { name: 'NestJS', level: 'Scalable Node.js back-end services with TypeScript' },
  { name: 'PostgreSQL & MongoDB', level: 'Relational and document databases, query optimisation' },
]
const aiSkills = [
  { name: 'Claude', level: 'Architecture decisions, debugging, code review' },
  { name: 'Gemini', level: 'Research, prototyping, and idea validation' },
]
const otherSkills = [
  'System Design & Architecture',
  'Data Structures & Algorithms',
  'Docker & Containerisation',
  'Redis & Celery',
  'REST API Design',
  'Git & Version Control',
  'UI/UX Design Thinking',
  'Prompt Engineering',
]
const principles = [
  { title: 'Learning in public', body: "I'm early in my journey, and I treat every project as a chance to get better - shipping, breaking things, and fixing them is how I learn fastest." },
  { title: 'AI as a craft partner', body: 'I use tools like Claude and Gemini the way a developer uses a senior teammate - to think through architecture, catch blind spots, and move faster without skipping understanding.' },
  { title: 'Design-minded development', body: 'I care about how things look and feel, not just whether they work. Clean structure and clean UI go hand in hand for me.' },
]
export default function Experience() {
  return (
    <div className="flex flex-col gap-12 py-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>What I work with</p>
        <h1 className="text-4xl md:text-5xl font-bold" style={{ color: 'var(--text)', letterSpacing: '-0.03em' }}>Skills & Tools</h1>
        <p className="mt-3 text-base max-w-xl" style={{ color: 'var(--muted)' }}>I'm a software engineer who builds across the full stack - React and TypeScript on the frontend, Django, NestJS, and PostgreSQL on the backend - with a focus on clean architecture, system design, and shipping real products.</p>
      </div>

      {/* ── Work Experience ── */}
      <div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text)' }}>Work Experience</h2>
        {workExperience.map(exp => (
          <div key={exp.company} className="rounded-xl p-5" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <h3 className="font-semibold text-base" style={{ color: 'var(--text)' }}>{exp.role}</h3>
                <p className="text-sm" style={{ color: 'var(--accent)' }}>{exp.company}</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{exp.type}</p>
              </div>
              <span className="text-xs px-2 py-0.5 rounded-full shrink-0 font-medium" style={{ background: 'rgba(0,188,212,0.08)', color: 'var(--accent)', border: '1px solid var(--accent)' }}>
                {exp.period}
              </span>
            </div>
            <ul className="flex flex-col gap-2">
              {exp.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--muted)' }}>
                  <span className="shrink-0" style={{ color: 'var(--accent)' }}>—</span>{b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* ── Core Stack ── */}
      <div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text)' }}>Core Stack</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {coreSkills.map(s => <div key={s.name} className="rounded-xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}><p className="text-sm font-semibold mb-1" style={{ color: 'var(--accent)' }}>{s.name}</p><p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>{s.level}</p></div>)}
        </div>
      </div>

      {/* ── AI Workflow ── */}
      <div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text)' }}>AI-Assisted Workflow</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {aiSkills.map(s => <div key={s.name} className="rounded-xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}><p className="text-sm font-semibold mb-1" style={{ color: 'var(--accent)' }}>{s.name}</p><p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>{s.level}</p></div>)}
        </div>
      </div>

      {/* ── Other Skills ── */}
      <div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text)' }}>Also Comfortable With</h2>
        <div className="flex flex-wrap gap-2">{otherSkills.map(s => <span key={s} className="text-xs px-3 py-1.5 rounded-full font-medium" style={{ background: 'var(--surface)', color: 'var(--muted)', border: '1px solid var(--border)' }}>{s}</span>)}</div>
      </div>

      {/* ── How I Work ── */}
      <div>
        <h2 className="text-xl font-semibold mb-5" style={{ color: 'var(--text)' }}>How I Work</h2>
        <div className="flex flex-col gap-6">
          {principles.map(p => (
            <div key={p.title} className="flex gap-4">
              <div className="w-1 rounded-full shrink-0" style={{ background: 'var(--accent)' }} />
              <div><h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--text)' }}>{p.title}</h3><p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{p.body}</p></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}