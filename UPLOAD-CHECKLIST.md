# Manual upload checklist

1. Download and extract `pixel-office-source.zip`.
2. Open the extracted `pixel-office-delivery` directory.
3. Upload the **contents** of that directory to the root of `feratastic-cpu/Feratastic`.
4. Preserve all folders, especially `.github`, `apps`, `packages`, `database`, `docs`, and `e2e`.
5. Do not upload `.env` files containing secrets. Upload only `.env.example` templates.
6. Commit to a new branch such as `feat/pixel-office-mvp`; do not overwrite unrelated files without reviewing the diff.
7. In a Node 22 environment with network access, run `corepack enable`, `pnpm install`, `pnpm db:migrate`, `pnpm typecheck`, `pnpm test`, and `pnpm build`. Commit the generated `pnpm-lock.yaml`.
8. Configure Supabase Auth, PostgreSQL and LiveKit secrets in the deployment environment. Never commit credentials.
9. Run the manual integration and mobile QA cases in `docs/TEST-PLAN.md` before publishing.
