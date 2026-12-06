#!/usr/bin/env bash
# Runs each case in evals/cases/*.json from a clean tree and reports the pass rate.
set -uo pipefail

min="${EVAL_MIN_PASS_RATE:-0.8}"
pass=0; total=0; failed=()

for case in evals/cases/*.json; do
  [ -e "$case" ] || { echo "No cases in evals/cases yet."; exit 0; }
  name=$(node -e "console.log(require('./$case').name)")
  prompt=$(node -e "console.log(require('./$case').prompt)")
  tools=$(node -e "console.log(require('./$case').allowedTools || 'Read,Edit,Write')")
  turns=$(node -e "console.log(require('./$case').maxTurns || 25)")
  check=$(node -e "console.log(require('./$case').check)")
  total=$((total + 1))

  git checkout -q -- . && git clean -qfd -e evals/
  echo "::group::$name"
  claude -p "$prompt" --allowedTools "$tools" --max-turns "$turns" --output-format json > "/tmp/eval-$name.json" || true
  if bash -c "$check"; then pass=$((pass + 1)); echo "PASS $name"; else failed+=("$name"); echo "FAIL $name"; fi
  echo "::endgroup::"
done

git checkout -q -- . && git clean -qfd -e evals/
rate=$(node -e "console.log(($pass/$total).toFixed(2))")
echo "Pass rate: $pass/$total ($rate). Failed: ${failed[*]:-none}"
node -e "process.exit($rate >= $min ? 0 : 1)"
