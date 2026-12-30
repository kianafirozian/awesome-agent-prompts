#!/bin/sh
set -eu
GITHUB_PAGES=true npm run build
touch out/.nojekyll
git fetch origin gh-pages
parent=$(git rev-parse FETCH_HEAD)
GIT_DIR=$(git rev-parse --absolute-git-dir)
cd out
export GIT_DIR GIT_WORK_TREE="$PWD" GIT_INDEX_FILE="$GIT_DIR/pages-index"
git read-tree --empty
git add -f .
tree=$(git write-tree)
if [ "$tree" != "$(git rev-parse "$parent^{tree}")" ]; then
  commit=$(git commit-tree "$tree" -p "$parent" -m "Publish prompt library from $(git rev-parse --short HEAD)")
  git push origin "${commit}:refs/heads/gh-pages"
fi
