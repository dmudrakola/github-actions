#!/usr/bin/env bash

set -euo pipefail

echo "Starting smoke tests..."

VERSION=$(node -p "require('./package.json').version")
PACKAGE="$PWD/textkit-${VERSION}.tgz"

TEMP_DIR=$(mktemp -d)
trap 'rm -rf "$TEMP_DIR"' EXIT

cd "$TEMP_DIR"

echo '{}' > package.json

echo "Installing package..."
npm install --ignore-scripts --no-audit "$PACKAGE"

CLI="./node_modules/.bin/textkit"

echo "Testing slugify..."
[[ "$("$CLI" slugify "Hello, World!")" == "hello-world" ]]

echo "Testing word count..."
[[ "$("$CLI" words "one two three")" == "3" ]]

echo "Testing truncate..."
[[ "$("$CLI" truncate "hello there" 8)" == "hello t…" ]]

echo "Testing invalid command..."
STATUS=0
"$CLI" invalid 2>error.log || STATUS=$?
[[ "$STATUS" == 1 ]]
grep -F "Unknown command: invalid" error.log

echo "All smoke tests passed!"
