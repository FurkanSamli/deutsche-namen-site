#!/bin/sh
# Copies model code and weights from ../deutsche-namen at a tag into vendor/model/ (MODEL_REPO, TAG to override).
# Reads from the tag, not the working tree, so unreleased model changes never reach the site.
set -eu

MODEL_REPO="${MODEL_REPO:-../deutsche-namen}"
TAG="${TAG:-v1.1}"

cd "$(dirname "$0")/.."
dest=vendor/model

commit=$(git -C "$MODEL_REPO" rev-list -n 1 "$TAG")

rm -rf "$dest"
mkdir -p "$dest/models"

# Same layout as web/: api.js imports ./model.js and load() expects all JSONs in one folder.
files="model.js api.js models/first_names.json models/surnames.json models/villages.json models/meta.json"
for f in $files; do
  git -C "$MODEL_REPO" show "$TAG:web/$f" > "$dest/$f"
done

for f in $files; do
  git -C "$MODEL_REPO" show "$TAG:web/$f" | cmp -s - "$dest/$f" || { echo "mismatch: $f" >&2; exit 1; }
done

cat > "$dest/VERSION" <<EOF
deutsche-namen $TAG ($commit)
Copied from web/ by tools/sync_model.sh. Do not edit these files; run the script again instead.
EOF

echo "synced $TAG ($commit) into $dest:"
ls -l "$dest" "$dest/models"
