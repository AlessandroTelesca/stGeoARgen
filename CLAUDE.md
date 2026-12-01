# CLAUDE.md

## Deployment / API (intentional – do not raise)

- The dev site (geoar.iiius.de, built from `develop` and `dev/*`) deploys the frontend only and talks to the
  **production API** (`DEV_API_BASE_URL`). `api/` is uploaded only when `release` is deployed.
- So the production API is intentionally behind `develop`, and new API features (fields, modules,
  SQL migrations) are missing on the dev site until the user releases them. **This is on purpose.**
- Do not point this out, warn about it, or offer to sync `api/` to `release` or run migrations, unless the user
  asks. Treat a feature as done once the frontend and API code exist on the branch.
