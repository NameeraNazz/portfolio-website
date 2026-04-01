#!/usr/bin/env bash
# Dev server with live reload: HTML/CSS/image (and other watched file) changes trigger a browser refresh.
# Requires Node.js (npx). Use ./serve.sh if you have no Node — plain Python server, refresh manually.
# Usage: ./serve-live.sh
#        PORT=3000 BIND=0.0.0.0 ./serve-live.sh

set -euo pipefail

PORT="${PORT:-8000}"
BIND="${BIND:-127.0.0.1}"
ROOT="$(cd "$(dirname "$0")" && pwd)"

free_port() {
  if ! command -v lsof >/dev/null 2>&1; then
    echo "serve-live.sh: lsof not found; cannot free port $PORT." >&2
    return 0
  fi
  local pids
  pids="$(lsof -ti ":$PORT" 2>/dev/null || true)"
  if [ -z "$pids" ]; then
    return 0
  fi
  echo "Freeing port $PORT (stopping PID(s): $(echo "$pids" | tr '\n' ' '))"
  echo "$pids" | xargs kill -15 2>/dev/null || true
  sleep 0.4
  pids="$(lsof -ti ":$PORT" 2>/dev/null || true)"
  if [ -n "$pids" ]; then
    echo "$pids" | xargs kill -9 2>/dev/null || true
  fi
}

if ! command -v npx >/dev/null 2>&1; then
  echo "serve-live.sh: npx not found. Install Node.js from https://nodejs.org/ or use ./serve.sh (no auto-refresh)." >&2
  exit 1
fi

free_port

cd "$ROOT"
echo "Live reload — serving $ROOT"
echo "Bind: ${BIND} — Open: http://127.0.0.1:${PORT}/shell.html"
echo "Edits to HTML, CSS, images, etc. refresh the browser automatically. Ctrl+C to stop."
exec npx --yes live-server@1.2.2 \
  . \
  --port="$PORT" \
  --host="$BIND" \
  --open=/shell.html \
  --wait=350 \
  --ignore=.git \
  --ignore=node_modules
