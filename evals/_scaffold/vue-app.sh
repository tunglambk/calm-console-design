#!/usr/bin/env bash
# Seeds the eval workspace with the Vue + CSS modules starter as a git repository.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cp -R "$ROOT/bench/starters/vue-cssmodules/." .
git init -q && git add -A && git -c user.name=eval -c user.email=eval@example.com commit -qm "Initial commit"
