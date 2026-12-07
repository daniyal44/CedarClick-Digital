#!/usr/bin/env bash
# Cedar Click — safe GitHub publish (Git Bash / macOS / Linux)
set -u

cd "$(dirname "$0")" || exit 1

REMOTE_URL="https://github.com/daniyal44/CedarClick-Digital.git"
DEFAULT_MESSAGE="Update Cedar Click website"

echo "=========================================="
echo " Cedar Click — GitHub publish"
echo "=========================================="
echo "Target repo: $REMOTE_URL"
echo

if ! command -v git >/dev/null 2>&1; then
  echo "ERROR: Git is not installed or not in PATH."
  exit 1
fi

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "ERROR: This folder is not a Git repository."
  exit 1
fi

branch="$(git symbolic-ref --short HEAD 2>/dev/null || true)"
if [ -z "$branch" ]; then
  echo "ERROR: Detached HEAD. Check out a branch first."
  exit 1
fi

if ! git remote get-url origin >/dev/null 2>&1; then
  git remote add origin "$REMOTE_URL" || exit 1
else
  current="$(git remote get-url origin)"
  if [ "$current" != "$REMOTE_URL" ]; then
    git remote set-url origin "$REMOTE_URL" || exit 1
  fi
fi

echo "Repository: $(pwd)"
echo "Branch    : $branch"
echo "Remote    : $(git remote get-url origin)"
echo
echo "Pending changes:"
git status --short
echo

behind=0
ahead=0
if git fetch origin "$branch" >/dev/null 2>&1; then
  behind="$(git rev-list --count "HEAD..origin/$branch" 2>/dev/null || echo 0)"
  ahead="$(git rev-list --count "origin/$branch..HEAD" 2>/dev/null || echo 0)"
fi

if [ -z "$(git status --porcelain)" ]; then
  if [ "$ahead" = "0" ] && [ "$behind" = "0" ]; then
    echo "No changes to publish."
    exit 0
  fi
else
  git add -A || exit 1
  git rm -r --cached .next >/dev/null 2>&1 || true
  git rm -r --cached dist >/dev/null 2>&1 || true

  if git diff --cached --quiet; then
    echo "No staged changes to commit."
    exit 0
  fi

  sensitive="$(git diff --cached --name-only | grep -E '(^|/)\.env$|(^|/)\.env\.(local|production|development)$|(^|/)\.pem$|(^|/)\.key$|credentials|id_rsa|secret' || true)"
  if [ -n "$sensitive" ]; then
    echo "ERROR: Sensitive files staged:"
    echo "$sensitive"
    git restore --staged . || true
    exit 1
  fi

  printf "Commit message (press Enter for default): "
  read -r custom
  message="${custom:-$DEFAULT_MESSAGE}"
  git commit -m "$message" || exit 1
fi

if [ "$behind" != "0" ]; then
  echo "Remote has newer commits. Reconciling with local files as current version..."
  git merge "origin/$branch" --allow-unrelated-histories -s ours -m "Merge remote repository history into Cedar Click rebuild" || exit 1
fi

git push -u origin "$branch" || {
  echo "Push failed. Nothing was force-pushed."
  exit 1
}

echo
echo "SUCCESS: Pushed to $REMOTE_URL ($branch)."
