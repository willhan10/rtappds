#!/usr/bin/env sh
set -eu

export PATH="/Users/206826271@bwt3.com/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH"
export HOME="/Users/206826271@bwt3.com/Documents/Codex/2026-07-02/use/work"
export STORYBOOK_DISABLE_TELEMETRY=1

/Users/206826271@bwt3.com/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin/pnpm storybook
