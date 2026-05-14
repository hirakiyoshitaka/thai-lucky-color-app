# TASK

## Current task

- Title: Build 自動化AI
- Owner: AI agents with user review
- Priority: High
- Due date: Today

## Context

- Problem statement:
  「自動化AI」という新しいAI開発プロジェクトを作る。
  最強ハーネスの構成を使い、Cursor、Claude Code、Codexで安全に開発する。

- Expected outcome:
  自動化AI の初期アプリ構成、README、起動方法、確認方法を整える。
  Claude Codeで実装し、Codexでレビューできる状態にする。

- Non-goals:
  - 最強ハーネス構成を壊さない
  - .env の中身やAPIキーを表示しない
  - 不要な大規模リファクタはしない
  - 課金・本番公開・外部API接続は明示指示があるまで行わない

## Acceptance criteria

- [ ] 自動化AI 用の基本構成ができている
- [ ] AGENTS.md / CLAUDE.md / docs / prompts / scripts が残っている
- [ ] READMEに起動方法が書かれている
- [ ] scripts/doctor.sh が動く
- [ ] scripts/test.sh が動く
- [ ] Gitに初回コミットできる
- [ ] Codexでレビューできる

## Verification plan

- Commands to run:
  - `git status`
  - `bash scripts/doctor.sh`
  - `bash scripts/test.sh`

- Manual checks:
  - Cursorでファイル構成を見る
  - TASK.md が 自動化AI 用になっているか確認する
  - Claude CodeがAGENTS.md / CLAUDE.md / TASK.mdを読めるか確認する

- Rollback plan:
  - 問題があれば `git restore` で戻す
  - コミット後なら `git revert` で戻す
