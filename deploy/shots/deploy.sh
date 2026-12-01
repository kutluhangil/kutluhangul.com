#!/usr/bin/env bash
# Builds and (re)starts the screenshot service on macmini-server. Run on the Mac, from anywhere.
#   deploy/shots/deploy.sh          build + up
#   deploy/shots/deploy.sh --now    + shoot every site right away instead of waiting for the night
set -euo pipefail
cd "$(dirname "$0")"

[[ -f tunnel.env ]] || { echo "tunnel.env missing (cloudflared tunnel token shots)"; exit 1; }
docker --context macmini compose up -d --build
if [[ "${1:-}" == "--now" ]]; then
  docker --context macmini compose exec -d shooter node_modules/.bin/tsx deploy/shots/job.ts --once
fi
docker --context macmini compose ps
