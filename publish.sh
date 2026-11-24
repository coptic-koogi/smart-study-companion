#!/usr/bin/env bash
# Publish the Smart Study Companion landing page to your GitHub account.
#
# Usage:
#   ./publish.sh https://github.com/<your-user>/<your-repo>.git
#
# Before running: create an EMPTY repository on GitHub (no README, no license),
# e.g. named "smart-study-companion". Then run this script and follow the
# printed instructions to enable GitHub Pages (one click).
set -euo pipefail

REMOTE_URL="${1:?Usage: ./publish.sh https://github.com/<user>/<repo>.git}"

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
     https://<your-user>.github.io/<repo-name>/

DONE
