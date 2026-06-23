# Critique Community Edition

Self-hosted pull request review for GitHub.

This repository is the public home for the community edition of Critique. The goal is straightforward: let teams run the main Critique review workflow on their own infrastructure without depending on the hosted Critique platform.

## Current state

This repository is the bootstrap for the public community edition.

It currently includes:

- the public landing page and docs shell;
- the self-host scope and migration roadmap;
- the release boundary for what moves in from the private product repo;
- a clean public git history for the community edition effort.

The next waves will migrate in the review product itself:

- GitHub App install and repository activation
- webhook-driven PR review
- review runs, findings, reruns, and exports
- self-host review settings and optional Remedy

## Intended Community Edition v1

Included:

- self-hosted PR review
- GitHub App workflow
- Postgres-backed review state
- OpenRouter BYOK review execution
- optional QStash and optional E2B, depending on the runtime cut

Not included:

- Inference API
- Coding Agent API
- Builder
- hosted multi-tenant platform APIs
- growth, newsletter, and campaign systems

## Docs

- [`docs/COMMUNITY_SCOPE.md`](./docs/COMMUNITY_SCOPE.md)
- [`docs/ROADMAP.md`](./docs/ROADMAP.md)

## Local development

```bash
pnpm install
pnpm dev
```

## License

MIT
