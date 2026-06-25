# gcp-nexus

Shop service scaffolded from the **Golden Path** Next.js template.

## Local development

```bash
npm ci
npm run dev
```

Open http://localhost:3000 — health check at `/api/health`.

## Deploy

Prerequisites: platform bootstrap + `shop publish` (or wizard menu **7**).

- **dev:** push to `main` → GitHub Actions deploys automatically
- **prod:** Actions → **Deploy** workflow → `workflow_dispatch` → environment `prod`

## Infrastructure

Terraform in `infra/` uses shared modules from the [goldenpath](https://github.com/aanundgit/goldenpath) repo.

CI builds and pushes to **Artifact Registry only**, then sets `TF_VAR_image_tag` to the git SHA. Cloud Run pulls from `{region}-docker.pkg.dev/{project}/shop-services/{service}:{sha}`.

## Secrets

Secret Manager secret `gcp-nexus-<env>-app-config` is provisioned automatically. Add a secret version in GCP Console or gcloud before the app depends on it (optional for hello-world).