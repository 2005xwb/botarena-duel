#!/bin/bash
set -x
K=/tmp/kit/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b-kit
node $K/cli/makefun.mjs submit --competition u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b --repo-url https://github.com/2005xwb/botarena-duel --commit $(git rev-parse HEAD) --keypair ~/.makefun/keypairs/https_make.fun.json --transcript transcript.jsonl --harness Muse --harness-version 1.0 --provider anthropic --model claude-sonnet --effort medium --mcp none --context transcript.md --gap 'system-prompt=harness system prompt is not exportable' --no-bundle-check
echo EXIT:$?
