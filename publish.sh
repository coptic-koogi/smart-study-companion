#!/usr/bin/env bash
# Publish the Smart Study Companion landing page to GitHub Pages.
#
# Usage:
#   ./publish.sh                       # uses the canonical repository below
#   ./publish.sh <git-remote-url>      # or point at another repository
#
# The repository must already exist on GitHub (empty, no README). The build
# and deployment are handled by .github/workflows/deploy.yml after the push.
set -euo pipefail

DEFAULT_URL="https://github.com/coptic-koogi/smart-study-companion.git"
REMOTE_URL="${1:-$DEFAULT_URL}"

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REMOTE_URL"
else
  git remote add origin "$REMOTE_URL"
fi

git push -u origin main

cat <<'DONE'

Pushed successfully.

Enable the live site (one time only):
  1. Open the repository on GitHub
  2. Settings -> Pages -> Build and deployment
  3. Source: "GitHub Actions"
  4. Wait ~1 minute — your site will be live at:
     https://coptic-koogi.github.io/smart-study-companion/

DONE
