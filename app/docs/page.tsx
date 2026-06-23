import fs from 'node:fs'
import path from 'node:path'

function readDoc(fileName: string) {
  const filePath = path.join(process.cwd(), 'docs', fileName)
  return fs.readFileSync(filePath, 'utf8')
}

export default function DocsPage() {
  const scope = readDoc('COMMUNITY_SCOPE.md')
  const roadmap = readDoc('ROADMAP.md')

  return (
    <main className="page-shell docs-shell">
      <section className="hero docs-hero">
        <div className="eyebrow">Docs</div>
        <h1>Community Edition Scope</h1>
        <p className="lede">The first public cut is a self-hosted review product, not the full hosted Critique platform.</p>
      </section>

      <section className="band">
        <article className="doc-panel">
          <h2>Scope</h2>
          <pre>{scope}</pre>
        </article>
      </section>

      <section className="band band-alt">
        <article className="doc-panel">
          <h2>Roadmap</h2>
          <pre>{roadmap}</pre>
        </article>
      </section>
    </main>
  )
}
