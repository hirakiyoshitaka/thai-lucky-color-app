# Task History: Birth Input and Percent Bars

## Date

2026-05-15

## Summary

- 生年月日入力を西暦・月・日に分け、スマホの数字キーボードで入力しやすい形に変更した。
- カレンダー入力は補助として残し、直接入力と同期するようにした。
- 運勢バランスを 0-100% の横棒グラフとして表示し、数値も `%` 付きにした。
- 今回のUI変更を確認するテスト項目を `scripts/test.sh` に追加した。

## Verification

- `bash scripts/test.sh`：OK
- `bash scripts/doctor.sh`：OK

## Notes

- git commit は未実行。
