#!/usr/bin/env bash
# Start a local static file server. Frees the chosen port first, then serves the project root.
# For auto-refresh on file saves (HTML/CSS/images), use ./serve-live.sh (requires Node.js + npx).
# Usage: ./serve.sh
#        PORT=3000 ./serve.sh
#        BIND=0.0.0.0 ./serve.sh   # listen on all interfaces (LAN), default is loopback only

set -euo pipefail

PORT="${PORT:-8000}"
BIND="${BIND:-127.0.0.1}"
ROOT="$(cd "$(dirname "$0")" && pwd)"

free_port() {
  if ! command -v lsof >/dev/null 2>&1; then
    echo "serve.sh: lsof not found; cannot free port $PORT. Install it or stop the process manually." >&2
    return 0
  fi
  local pids
  pids="$(lsof -ti ":$PORT" 2>/dev/null || true)"
  if [ -z "$pids" ]; then
    return 0
  fi
  echo "Freeing port $PORT (stopping PID(s): $(echo "$pids" | tr '\n' ' '))"
  # SIGTERM first
  echo "$pids" | xargs kill -15 2>/dev/null || true
  sleep 0.4
  pids="$(lsof -ti ":$PORT" 2>/dev/null || true)"
  if [ -n "$pids" ]; then
    echo "$pids" | xargs kill -9 2>/dev/null || true
  fi
}

free_port

cd "$ROOT"
echo "Serving $ROOT"
echo "Bind: ${BIND} — Open: http://127.0.0.1:${PORT}/"
echo "Press Ctrl+C to stop."
exec python3 -m http.server "$PORT" --bind "$BIND"
