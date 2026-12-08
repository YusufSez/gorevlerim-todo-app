#!/usr/bin/env bash
set -euo pipefail

export GIT_AUTHOR_NAME="Yusufcan"
export GIT_AUTHOR_EMAIL="191091838+YusufSez@users.noreply.github.com"
export GIT_COMMITTER_NAME="Yusufcan"
export GIT_COMMITTER_EMAIL="191091838+YusufSez@users.noreply.github.com"

git checkout --orphan clean-main
git add -A
# Keep only project files; ignore local deploy caches if staged
git reset HEAD -- .netlify .vercel dist node_modules 2>/dev/null || true
rm -rf .git/index.lock 2>/dev/null || true

TREE=$(git write-tree)
SHA=$(git commit-tree "$TREE" -m "feat: React todo app with CRUD and LocalStorage")
git reset --hard "$SHA"
git branch -D main
git branch -m main

echo "Created commit:"
git log -1 --format="Author: %an <%ae>%nCommitter: %cn <%ce>%n%B"
