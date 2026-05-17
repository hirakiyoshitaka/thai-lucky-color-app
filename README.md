# Thai Lucky Color｜タイラッキーカラー占い

iPhoneで見やすい、日本人向けのパステル占いSNSアプリを目指すローカルMVPです。
生年月日から生まれた曜日を計算し、タイの曜日カラー文化に基づくラッキーカラー、今日の運勢、各運勢スコア、ラッキーフード、ラッキーアイテム、開運アクションを表示します。

このリポジトリは **最強ハーネス (AI Development Harness)** の構成を維持しています。Cursor、Codex、Claude Code で安全に開発・レビューできるよう、`AGENTS.md`、`TASK.md`、`docs/`、`prompts/`、`scripts/`、`.cursor/rules/` を残しています。

## MVP

- 西暦・月・日を分けたスマホ向け生年月日入力
- 生まれた曜日の自動計算
- タイラッキーカラー表示
- 今日の総合運
- 恋愛運、仕事運、金運、健康運、総合運のパーセント棒チャート
- ラッキーフード、ラッキーアイテム、開運アクション
- 占星占い風の詳細運勢
- 開いた日から7日分の運勢カレンダー
- 絵文字リアクション
- カラーコミュニティ風カード
- 世界とつながるカラー占い / 翻訳プレビュー風UI
- SNS共有風ボタン
- 詳細運勢、7日間運勢カレンダー、プレミアム導線風UI
- 外部APIなし、ログインなし、DBなし、課金処理なし

## Design

- 画面内のユーザー向け文言は日本語中心
- パステルピンク、ミントグリーン、ラベンダー、クリームイエロー、スカイブルーを基調
- iPhone幅で見やすいスマホファーストUI
- SNSで保存・共有したくなるカード型レイアウト
- PCではスマホアプリ画面のように中央表示

## Structure

- `app/`: Thai Lucky Color の静的Webアプリ
- `.cursor/rules/`: persistent Cursor rules
- `docs/`: requirements, architecture, specs, workflow, logs
- `prompts/`: reusable prompts for implementation/debug/review/commit
- `scripts/`: repeatable project commands
- `.ai/`: generated plans, reports, reviews, and task history

## Quick start

```bash
bash scripts/doctor.sh
bash scripts/test.sh
bash scripts/run.sh
```

ブラウザで開きます。

```txt
http://localhost:8000
```

別ポートで起動したい場合:

```bash
PORT=8080 bash scripts/run.sh
```

## iPhoneで確認する方法

1. MacとiPhoneを同じWi-Fiに接続します。
2. MacでローカルIPを確認します。

```bash
ipconfig getifaddr en0
```

3. サーバーを起動します。

```bash
bash scripts/run.sh
```

4. iPhoneのSafariで以下を開きます。

```txt
http://<MacのローカルIP>:8000
```

例:

```txt
http://192.168.1.10:8000
```

## PWA化の方向性

現在は `manifest.webmanifest` を含むPWA風の静的Web MVPです。次の段階で、アイコン、Service Worker、ホーム画面追加時の表示調整を追加できます。

## Future monetization

無料版:

- 生年月日からの曜日診断
- 今日のタイラッキーカラー
- 今日の総合運
- 各運勢スコア
- ラッキーフード、ラッキーアイテム、開運アクション
- もっと詳しい運勢を見る
- 開いた日から7日分の占星占いカレンダー
- 絵文字リアクション
- ダミーSNSシェアカード
- ダミー翻訳プレビュー

有料版想定:

- 恋愛運、仕事運、金運、健康運のさらに詳しい個別解説
- 相性診断
- プレミアム開運アドバイス
- 無制限翻訳チャット
- 同じカラーの人とつながる
- 限定カードデザイン
- 広告なし

将来的には Web Share API、iOS共有機能、AI翻訳API、ログイン、通報、ブロック、App Store向け課金導線へ拡張できます。

## AI workflow

1. `TASK.md` を更新します。
2. Codexで実装計画を確認します。
3. 小さく実装します。
4. `bash scripts/doctor.sh` と `bash scripts/test.sh` を実行します。
5. `git status` と `git diff --stat` を確認します。
6. Cursorで差分を確認します。
7. ユーザー確認後にコミットします。

## Safety

- `.env` の中身やAPIキーは表示しません。
- 本番公開、課金、ログイン、外部API接続は明示指示があるまで行いません。
- 最強ハーネス構成を壊しません。
- `scripts/`、`docs/`、`prompts/`、`.cursor/rules/` を削除しません。
