import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail } from 'lucide-react'
const skills = ['React', 'TypeScript', 'Python', 'Django', 'NestJS', 'MongoDB', 'PostgreSQL', 'CI/CD']
const sections = [
  { title: 'Who I Am', body: "I'm Olowo Adeyemi Ajibola, a software engineer who builds across the full stack - from clean, responsive front-end interfaces to scalable back-end systems. I'm still early in my journey, but I ship real products and I'm always leveling up." },
  { title: 'What I Do', body: 'I build full-stack applications using React and TypeScript on the front end, and Django, NestJS, and PostgreSQL on the back end. I care about system design, clean architecture, and making sure what I build actually works in production.' },
  { title: 'How I Build', body: 'AI tools like Claude and Gemini are part of my everyday workflow — for thinking through architecture, catching blind spots, and moving faster without cutting corners. I use them the way a developer uses a senior teammate, not as a shortcut.' },
  { title: 'Where I Am Now', body: "I'm currently working as a Software Engineer at Tech Analytics Digital & Services Limited, where I integrate backend APIs into front-end applications and refactor codebases for better structure and maintainability. I've also built two live full-stack projects from scratch - NovaPlex and CodeXplain." },
  { title: 'What I Want', body: "I'm looking to grow within a strong engineering team - working on real problems, learning from experienced engineers, and building software that scales and makes a difference." },
]
export default function About() {
  return (
    <div className="flex flex-col gap-12 py-4">
      <div>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold shrink-0" style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>A.A</div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}>Olowo Adeyemi Ajibola</h1>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>Software Engineer · AI-Assisted Builder</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">{skills.map(s => <span key={s} className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: 'var(--surface)', color: 'var(--accent)', border: '1px solid var(--accent)' }}>{s}</span>)}</div>
        <p className="text-xs uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
          SOFTWARE ENGINEER · FULL-STACK · AI TOOLS · ALWAYS LEARNING
        </p>
      </div>
      <div className="flex flex-col gap-7">
        {sections.map(s => (
          <div key={s.title}>
            <div className="flex items-center gap-3 mb-2"><div className="w-1 h-4 rounded-full" style={{ background: 'var(--accent)' }} /><h2 className="text-lg font-semibold" style={{ color: 'var(--text)' }}>{s.title}</h2></div>
            <p className="text-sm leading-relaxed pl-4" style={{ color: 'var(--muted)' }}>{s.body}</p>
          </div>
        ))}
      </div>
      <div className="flex gap-3 flex-wrap">
        <Link to="/contact" className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-opacity hover:opacity-80" style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>Get in Touch <ArrowUpRight size={14} /></Link>
        <a href="https://mail.google.com/mail/?view=cm&amp;to=olowo.adejibola@gmail.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border" style={{ borderColor: 'var(--border)', color: 'var(--text)' }}>
          <Mail size={14} style={{ color: 'var(--accent)' }} /> olowo.adejibola@gmail.com
        </a>
      </div>
    </div>
  )
}
