#!/usr/bin/env bash
# Run every test; fails if any test reports a problem. Usage: bash tests/run.sh
cd "$(dirname "$0")/.." || exit 1
status=0
for f in tests/data.test.js tests/lines-cells.test.js tests/journey-planner.test.js tests/express-all-pairs.test.js tests/express-acceptance.test.js tests/features.test.js tests/seo.test.js; do
  out=$(node "$f" 2>&1); code=$?
  # older suites print "problems N" / "ERR [...]" instead of an exit code
  if [ $code -ne 0 ] || echo "$out" | grep -qE 'problems:? [1-9]|FAIL [1-9]|ERR \[ *[^] ]'; then echo "FAIL $f"; echo "$out" | tail -15; status=1; else echo "ok   $f"; fi
done
# dist must be rebuilt from the current source
python3 -I tools/stamp.py >/dev/null && python3 -I tools/bundle.py >/dev/null
if ! git diff --quiet -- dist/*.html index.html ja/index.html en/index.html; then echo "FAIL dist/ or version stamps are out of date — commit the rebuilt files"; status=1; else echo "ok   dist matches source"; fi
exit $status
