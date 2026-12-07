#!/usr/bin/env bash
# Cedar Click - local development
set -u

cd "$(dirname "$0")" || exit 1

echo "=========================================="
echo " Cedar Click - local development"
echo "=========================================="
echo

if ! command -v node >/dev/null 2>&1; then
  echo "ERROR: Node.js is not installed or not in PATH."
  echo "Install Node.js 20.9 or newer from https://nodejs.org/"
  exit 1
fi

if ! command -v npm >/dev/null 2>&1; then
  echo "ERROR: npm is not installed or is not in PATH."
  exit 1
fi

if [ ! -f package.json ]; then
  echo "ERROR: package.json was not found."
  echo "Run this script from the Cedar Click project root."
  exit 1
fi

if [ ! -d node_modules/next ]; then
  echo "Installing dependencies..."
  npm install || { echo "ERROR: npm install failed."; exit 1; }
  echo
fi

echo "Starting the Next.js development server..."
echo "Open http://localhost:3000 after it starts."
echo "Press Ctrl+C to stop the server."
echo
exec npm run dev
