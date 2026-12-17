interface Tool {
  name: string
  category: string
  url: string
  emoji: string
}

const tools: Tool[] = [
  { name: 'React', category: 'Frameworks & Libraries', url: 'https://react.dev', emoji: '⚛️' },
  { name: 'Next.js', category: 'Frameworks & Libraries', url: 'https://nextjs.org', emoji: '▲' },
  { name: 'NestJS', category: 'Frameworks & Libraries', url: 'https://nestjs.com', emoji: '🏗️' },
  { name: 'Node.js', category: 'Frameworks & Libraries', url: 'https://nodejs.org', emoji: '🟢' },
  { name: '.NET', category: 'Frameworks & Libraries', url: 'https://dotnet.microsoft.com', emoji: '🔷' },
  { name: 'Django', category: 'Frameworks & Libraries', url: 'https://www.djangoproject.com', emoji: '🐍' },
  { name: 'Spring Boot', category: 'Frameworks & Libraries', url: 'https://spring.io/projects/spring-boot', emoji: '🍃' },
  { name: 'Tailwind CSS', category: 'Frameworks & Libraries', url: 'https://tailwindcss.com', emoji: '🎨' },
  { name: 'PostgreSQL', category: 'Databases', url: 'https://www.postgresql.org', emoji: '🐘' },
  { name: 'MongoDB', category: 'Databases', url: 'https://www.mongodb.com', emoji: '🍃' },
  { name: 'Redis', category: 'Databases', url: 'https://redis.io', emoji: '⚡' },
  { name: 'ElasticSearch', category: 'Databases', url: 'https://www.elastic.co/elasticsearch', emoji: '🔎' },
  { name: 'AWS', category: 'Cloud & DevOps', url: 'https://aws.amazon.com', emoji: '☁️' },
  { name: 'Azure', category: 'Cloud & DevOps', url: 'https://azure.microsoft.com', emoji: '🌐' },
  { name: 'Docker', category: 'Cloud & DevOps', url: 'https://www.docker.com', emoji: '🐳' },
  { name: 'Kubernetes', category: 'Cloud & DevOps', url: 'https://kubernetes.io', emoji: '☸️' },
  { name: 'GitHub Actions', category: 'Cloud & DevOps', url: 'https://github.com/features/actions', emoji: '🔁' },
  { name: 'Terraform', category: 'Cloud & DevOps', url: 'https://www.terraform.io', emoji: '🧱' },
  { name: 'Playwright', category: 'Testing', url: 'https://playwright.dev', emoji: '🎭' },
  { name: 'Cursor', category: 'AI Tools', url: 'https://cursor.com', emoji: '⌨️' },
  { name: 'Claude Code', category: 'AI Tools', url: 'https://www.anthropic.com/claude-code', emoji: '🧠' },
  { name: 'GitHub', category: 'Productivity', url: 'https://github.com', emoji: '🐙' },
]

const categories = Array.from(new Set(tools.map(t => t.category)))

export default function Tools() {
  return (
    <div className="flex flex-col gap-10 py-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>My Stack</p>
        <h1 className="text-4xl md:text-5xl font-bold" style={{ color: 'var(--text)', letterSpacing: '-0.03em' }}>Shovels</h1>
        <p className="mt-2 text-base" style={{ color: 'var(--muted)' }}>Tools I use to design, build, test, and ship</p>
      </div>

      {categories.map(cat => (
        <div key={cat}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>{cat}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {tools.filter(t => t.category === cat).map(tool => (
              <a
                key={tool.name}
                href={tool.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)', textDecoration: 'none' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = 'var(--border)')}
              >
                <span className="text-xl">{tool.emoji}</span>
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>{tool.name}</p>
                  <p className="text-xs" style={{ color: 'var(--muted)' }}>{tool.category}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
