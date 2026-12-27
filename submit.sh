#!/bin/bash
set -x
K=/tmp/kit/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b-kit
cd $K
node cli/makefun.mjs bundle --repo /workspaces/botarena-duel --session /workspaces/botarena-duel/transcript.jsonl --system-prompt /tmp/system-prompt.txt --harness opencode --harness-version 1.0 --provider anthropic --model claude-sonnet --effort medium --mcp none --context /workspaces/botarena-duel/transcript.md --out /tmp/transcripts.tar.gz
cd /workspaces/botarena-duel
node $K/cli/makefun.mjs submit --competition u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b --repo-url https://github.com/2005xwb/botarena-duel --commit $(git rev-parse HEAD) --keypair ~/.makefun/keypairs/https_make.fun.json --transcript /tmp/transcripts.tar.gz
echo EXIT:$?
