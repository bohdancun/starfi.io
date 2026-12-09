#!/bin/bash
# Installs, builds and starts starfi.fun at http://localhost:8080
cd "$(dirname "$0")"
command -v node >/dev/null || { echo "Node.js 20+ is needed: https://nodejs.org"; read -r; exit 1; }
npm install && npm run build || { echo "Install or build failed"; read -r; exit 1; }
(sleep 2; open http://localhost:8080) &
PORT=8080 node server.js
