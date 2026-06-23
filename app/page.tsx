const included = [
  'GitHub App install and repository activation',
  'Webhook-driven pull request review',
  'Review runs, findings, reruns, and exports',
  'Postgres-backed review state',
  'OpenRouter BYOK review execution',
]

const excluded = [
  'Inference API',
  'Coding Agent API',
  'Builder',
  'Hosted crt_ platform APIs',
  'Growth, newsletter, and campaign systems',
]

const milestones = [
  {
    label: 'Phase 1',
    title: 'Public boundary',
    body: 'Separate public repository, self-host landing page, community-edition scope, and carve-out inventory.',
  },
  {
    label: 'Phase 2',
    title: 'Review core migration',
    body: 'Move the GitHub App review workflow, retained dashboard pages, review queue, and review-run experience into this repository.',
  },
  {
    label: 'Phase 3',
    title: 'Self-host hardening',
    body: 'Reduce configuration to what operators actually need, write install docs, and verify the self-host review path end to end.',
  },
]

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero">
        <div className="eyebrow">Open source in progress</div>
        <h1>Critique Community Edition</h1>
        <p className="lede">
          A self-hosted Critique focused on the main GitHub pull request review workflow. The hosted platform stays
          separate. This repo becomes the public home for the review product teams can run themselves.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="/docs">
            Read the scope
          </a>
          <a className="button button-secondary" href="https://github.com/repath500/critique-community">
            Public repo
          </a>
        </div>
      </section>

      <section className="band">
        <div className="section-header">
          <span>Included in v1</span>
          <h2>Self-hosted PR review first</h2>
        </div>
        <div className="grid two">
          <div className="panel">
            <h3>Included</h3>
            <ul>
              {included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <h3>Not in the first public cut</h3>
            <ul>
              {excluded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="band band-alt">
        <div className="section-header">
          <span>Roadmap</span>
          <h2>How this gets there</h2>
        </div>
        <div className="grid three">
          {milestones.map((milestone) => (
            <article className="panel milestone" key={milestone.title}>
              <div className="milestone-label">{milestone.label}</div>
              <h3>{milestone.title}</h3>
              <p>{milestone.body}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
