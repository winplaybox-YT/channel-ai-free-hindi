# Notes for AI agents

- This is a public repo. Never commit private engines, secrets, `node_modules/`, or `public/` from private packages.
- Never change what a published post renders or says. Keep parity for posts 1–60 with the pinned Remotion SHA.
- Workflows using secrets run only on schedule or workflow dispatch. This repo renders in dry mode only; do not upload to YouTube or social networks.
- Never push to `main`; open a PR. Do not merge until the style PR has merged and the style pin points to its merged commit.
- Checks: `npm ci && npm run private && npm run check && ./scripts/golden.sh`.
