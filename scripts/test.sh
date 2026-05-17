#!/usr/bin/env bash
set -euo pipefail

echo "====================================="
echo "[test] Thai Lucky Color MVP Tests"
echo "====================================="
echo ""

echo "[test] running doctor check"

if [[ -x "./scripts/doctor.sh" ]]; then
  ./scripts/doctor.sh
else
  bash ./scripts/doctor.sh
fi

echo ""
echo "[test] checking markdown files exist"

required_docs=(
  "README.md"
  "TASK.md"
  "AGENTS.md"
  "CLAUDE.md"
  "docs/REQUIREMENTS.md"
  "docs/ARCHITECTURE.md"
  "docs/SPEC.md"
  "docs/WORKFLOW.md"
  "docs/ERROR_LOG.md"
  "docs/DECISIONS.md"
)

for f in "${required_docs[@]}"; do
  if [[ -s "$f" ]]; then
    echo "[ok] $f"
  else
    echo "[fail] missing or empty: $f"
    exit 1
  fi
done

echo ""
echo "[test] checking app files"

app_files=(
  "app/index.html"
  "app/styles.css"
  "app/app.js"
  "app/manifest.webmanifest"
)

for f in "${app_files[@]}"; do
  if [[ -s "$f" ]]; then
    echo "[ok] $f"
  else
    echo "[fail] missing or empty: $f"
    exit 1
  fi
done

echo ""
echo "[test] checking MVP strings"

checks=(
  "Thai Lucky Color:app/index.html"
  "生年月日:app/index.html"
  "西暦:app/index.html"
  "月:app/index.html"
  "日:app/index.html"
  "inputmode=\"numeric\":app/index.html"
  "pattern=\"[0-9]*\":app/index.html"
  "カレンダーで選ぶ:app/index.html"
  "直接入力でも占えます:app/index.html"
  "世界とつながるカラー占い:app/index.html"
  "プレミアム機能:app/index.html"
  "もっと詳しい運勢を見る:app/index.html"
  "7日間運勢カレンダー:app/index.html"
  "占星占い:app/index.html"
  "今日の運勢をシェア:app/index.html"
  "weekdayProfiles:app/app.js"
  "zodiacSigns:app/app.js"
  "openedDate:app/app.js"
  "renderDetailedFortune:app/app.js"
  "renderFortune:app/app.js"
  "生年月日を正しく入力してください:app/app.js"
  'bar-value">${score}%:app/app.js'
  'width: ${score}%:app/app.js'
  "translations:app/app.js"
  "app-shell:app/styles.css"
  "birth-parts:app/styles.css"
  "premium-insights:app/styles.css"
  "calendar-day:app/styles.css"
  "min-width: 8px:app/styles.css"
  "lavender:app/styles.css"
)

for check in "${checks[@]}"; do
  needle="${check%%:*}"
  file="${check##*:}"
  if grep -Fq "$needle" "$file"; then
    echo "[ok] $file contains $needle"
  else
    echo "[fail] $file missing $needle"
    exit 1
  fi
done

if grep -R "https://" app >/dev/null 2>&1 || grep -R "http://" app >/dev/null 2>&1; then
  echo "[fail] app contains external URL references"
  exit 1
else
  echo "[ok] no external URL references in app/"
fi

echo ""
echo "[test] result: OK"
echo "[test] done"
