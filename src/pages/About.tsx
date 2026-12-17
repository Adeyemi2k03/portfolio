import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail } from 'lucide-react'
const skills = ['React', 'Next.js', 'Node.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'AWS', 'CI/CD']

const sections = [
  { title: 'Who I Am', body: "I'm Olowo Adeyemi Ajibola, a full-stack software engineer who designs and builds modern, scalable, and secure applications, from React interfaces to NestJS and Node.js APIs backed by PostgreSQL on AWS." },
  { title: 'What I Do', body: 'I own features end to end, from design through production deployment, across both monolithic and microservices architectures. I work across a wide range of languages and frameworks and adapt quickly to new technologies, teams, and codebases.' },
  { title: 'How I Build', body: 'I care about code quality, accessible UI, and smooth user experiences built on well-structured, maintainable solutions. Test-driven development, CI/CD, and Docker-based environments are part of how I ship, and I use Cursor and Claude Code to move faster.' },
  { title: 'Where I Am Now', body: "I'm a Senior Full-Stack Engineer at Harishtech LTD in Lagos, where I integrate backend APIs into the front-end warehouse application and refactor large components into smaller, reusable modules." },
  { title: 'Leadership', body: 'As Head of Software Development at Hidden Brains Limited, I led the engineering department, turned client requirements into formal technical specifications, and mentored the team through architectural guidance and code reviews.' },
  { title: 'Education', body: 'BSc in Computer Science, University of Lagos (2011 – 2016).' },
]
export default function About() {
  return (
    <div className="flex flex-col gap-12 py-4">
      <div>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold shrink-0" style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>A.A</div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}>Olowo Adeyemi Ajibola</h1>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>Full-Stack Software Engineer</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">{skills.map(s => <span key={s} className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: 'var(--surface)', color: 'var(--accent)', border: '1px solid var(--accent)' }}>{s}</span>)}</div>
        <p className="text-xs uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
          FULL-STACK ENGINEER · REACT · NESTJS · AWS · CI/CD · AWS · PYTHON · JAVA · C#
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
