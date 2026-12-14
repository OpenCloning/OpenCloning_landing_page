#!/usr/bin/env bash
# Run inside the container: check-isolation.sh
# The checks are single-quoted on purpose: check() evals them
# shellcheck disable=SC2016
set -u
pass=0; fail=0
check() {
  if eval "$2" >/dev/null 2>&1; then echo "PASS  $1"; pass=$((pass+1))
  else echo "FAIL  $1"; fail=$((fail+1)); fi
}

check "running as non-root"                 '[ "$(id -u)" -ne 0 ]'
check "no SSH agent forwarded"              '[ -z "${SSH_AUTH_SOCK:-}" ]'
check "no host credentials in home"         '[ ! -e ~/.ssh ] && [ ! -e ~/.aws ] && [ ! -e ~/.config/doctl ] && [ ! -e ~/.gitconfig ]'
check "git has no credential helper"        '[ -z "$(git config --get-all credential.helper)" ]'
check "git credential fill returns nothing" '! (printf "protocol=https\nhost=github.com\n\n" | GIT_TERMINAL_PROMPT=0 timeout 5 git credential fill | grep -q "^password=")'
# Only passes with the firewall on (see README.md)
# check "example.com blocked"                 '! curl -sS -m 5 -o /dev/null https://example.com'
check "Claude API reachable"                'curl -sS -m 10 -o /dev/null https://api.anthropic.com'
check "Claude Code installed"               'claude --version'
check "python available"                    'python --version'
check "hugo extended installed"             'hugo version | grep -q "+extended"'
# HUGO_VERSION in netlify.toml is what Netlify builds with; the image reads it at build time, so a
# mismatch means netlify.toml changed and the container needs a rebuild
check "hugo version matches netlify.toml"   'hugo version | grep -q "v$(sed -n "s/^HUGO_VERSION *= *\"\([^\"]*\)\".*/\1/p" /workspace/netlify.toml)-"'
check "theme submodule checked out"         '[ -n "$(ls -A /workspace/themes/bigspring-light 2>/dev/null)" ]'
check ".git is read-only"                   '! touch /workspace/.git/write-test'

echo; echo "$pass passed, $fail failed"
[ "$fail" -eq 0 ]
