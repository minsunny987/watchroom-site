#!/usr/bin/env bash
# 랜딩 페이지를 공개 저장소 minsunny987/watchroom-site 의 main 브랜치로 올린다(GitHub Pages가 거기서 배포).
# 본 저장소(watchroom)는 비공개라 Pages를 못 쓰므로, 사이트 파일만 따로 공개 저장소에 둔다.
#
#   bash apps/landing/scripts/deploy-pages.sh "커밋 메시지"
#
# 매번 사이트 저장소를 새로 클론해서 파일을 덮어쓰고 커밋·푸시한다(이력은 사이트 저장소에 쌓인다).
set -euo pipefail

SITE_REPO="https://github.com/minsunny987/watchroom-site.git"
MSG="${1:-Update landing page}"
HERE="$(cd "$(dirname "$0")/.." && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

git clone --depth 1 "$SITE_REPO" "$WORK/site" 2>/dev/null || { mkdir -p "$WORK/site"; git -C "$WORK/site" init -b main; git -C "$WORK/site" remote add origin "$SITE_REPO"; }

# 사이트에 필요한 파일만 복사한다(scripts/ 는 올리지 않음).
find "$WORK/site" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp "$HERE/index.html" "$HERE/style.css" "$HERE/app.js" "$WORK/site/"
cp -r "$HERE/assets" "$HERE/fonts" "$WORK/site/"
touch "$WORK/site/.nojekyll"

cd "$WORK/site"
git add -A
if git diff --cached --quiet; then
  echo "바뀐 내용이 없어요."
  exit 0
fi
git commit -m "$MSG"
git push -u origin main
echo "배포 요청 완료: https://minsunny987.github.io/watchroom-site/ (반영까지 1~2분)"
