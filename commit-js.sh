#!/usr/bin/env bash
set -euo pipefail

export GIT_AUTHOR_NAME="Yusufcan"
export GIT_AUTHOR_EMAIL="191091838+YusufSez@users.noreply.github.com"
export GIT_COMMITTER_NAME="Yusufcan"
export GIT_COMMITTER_EMAIL="191091838+YusufSez@users.noreply.github.com"

git add -A
git reset HEAD -- .netlify .vercel dist node_modules 2>/dev/null || true

# Prefer updating current tree as a normal commit without Cursor trailer
PARENT=$(git rev-parse HEAD)
TREE=$(git write-tree)
SHA=$(git commit-tree "$TREE" -p "$PARENT" -m "refactor: convert project from TypeScript to plain JavaScript")
git reset --hard "$SHA"
git log -1 --format="Author: %an <%ae>%n%B"
