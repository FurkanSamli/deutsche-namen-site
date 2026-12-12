#!/bin/sh
# Sets one cache-busting version (?v=...) on the stylesheets, the main script and every relative ES module import.
# Usage: sh tools/bump_version.sh [version]   (default: UTC time, e.g. 202612121830). Run before each push.
# Every import of a module must carry the same ?v, or the browser loads it twice as two separate modules;
# this script rewrites all of them together. vendor/ is left as synced: imports inside the model files stay unversioned.
set -eu
cd "$(dirname "$0")/.."
V="${1:-$(date -u +%Y%m%d%H%M)}"
case "$V" in *[!A-Za-z0-9._-]*|"") echo "bad version: $V" >&2; exit 1;; esac

perl -pi -e 's{((?:href|src)="(?:css|js)/[^"?]+\.(?:css|js))(?:\?v=[^"]*)?"}{$1?v='"$V"'"}g' index.html
find js tools -type f \( -name '*.js' -o -name '*.html' \) -print | while read -r f; do
  perl -pi -e 's{((?:from|import) "\.{1,2}/[^"?]+\.js)(?:\?v=[^"]*)?"}{$1?v='"$V"'"}g' "$f"
done

# every relative import must now carry this version
left=$(grep -rnE '(from|import) "\.{1,2}/[^"]+\.js"' js tools --include='*.js' --include='*.html' || true)
[ -z "$left" ] || { echo "unversioned imports:"; echo "$left"; exit 1; }
echo "version $V"
