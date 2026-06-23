# Community Edition Scope

Goal: ship a self-hosted Critique focused on the main GitHub pull request review workflow.

Included in the first public cut:

- GitHub App install and repository activation
- webhook-driven pull request review
- review runs, findings, reruns, and exports
- repo-scoped review settings
- Postgres-backed review state
- OpenRouter BYOK review execution

Excluded from the first public cut:

- Inference API
- Coding Agent API
- Builder
- hosted `crt_` platform APIs
- growth, newsletter, referral, and campaign systems

Runtime bias for v1:

- keep Postgres
- keep GitHub App auth model
- keep OpenRouter BYOK
- keep QStash if that materially speeds up release
- keep E2B only if the retained review or Remedy path requires it
