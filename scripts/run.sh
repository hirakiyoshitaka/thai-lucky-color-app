#!/usr/bin/env bash
set -euo pipefail

echo "====================================="
echo "[run] Thai Lucky Color MVP"
echo "====================================="
echo ""

if [[ ! -f "app/index.html" ]]; then
  echo "[run] app/index.html not found"
  echo "[run] run this command from the project root"
  exit 1
fi

if ! command -v python3 >/dev/null 2>&1; then
  echo "[run] python3 is required to start the local web server"
  exit 1
fi

PORT="${PORT:-8000}"

echo "[run] starting local server"
echo "[run] URL: http://localhost:${PORT}"
echo "[run] iPhone on same Wi-Fi: use this Mac's local IP with port ${PORT}"
echo "[run] stop with Ctrl+C"
echo ""

python3 -m http.server "${PORT}" --directory app
