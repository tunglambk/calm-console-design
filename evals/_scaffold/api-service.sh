#!/usr/bin/env bash
# Seeds the eval workspace with a small backend-only service (no web UI) as a git repository.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
cp -R "$HERE/api-service/." .
git init -q && git add -A && git -c user.name=eval -c user.email=eval@example.com commit -qm "Initial commit"
