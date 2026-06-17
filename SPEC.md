# World Photo Auto Poster 仕様書

## 1. 結論

このWebアプリは、世界一周旅行の写真フォルダを読み込み、国・地域別に写真を整理し、Instagram向けの投稿候補を自動生成するローカルファーストの投稿支援アプリとして作る。

初期版ではInstagramへの完全自動投稿までは行わず、以下の流れを完成させる。

1. 写真フォルダを指定する
2. 国・地域別に写真を一覧化する
3. 写真を自動スコアリングする
4. 投稿候補を自動作成する
5. Instagram向けの画像比率に調整する
6. キャプションとハッシュタグを生成する
7. ユーザーが確認して、投稿用データを書き出す

## 2. 理由

Instagram APIはアカウント種別や投稿形式に制約があるため、最初から完全自動投稿を前提にすると開発難度と運用リスクが高い。

そのためMVPでは、ユーザーの確認を挟む半自動投稿支援アプリにする。これにより、誤投稿、人物の写り込み、位置情報の公開、キャプションの不自然さを事前に確認できる。

## 3. アプリ名

仮称: World Photo Auto Poster

## 4. 想定ユーザー

- 世界一周旅行者
- 旅行写真を大量に保存している個人
- Instagramで旅アカウントを運用したいユーザー
- 国・地域別に写真を整理して投稿したいユーザー

## 5. MVPのゴール

MVPのゴールは、ローカルに保存された写真フォルダからInstagram投稿案を自動生成し、ユーザーが確認できるWebアプリを作ること。

MVPでできること:

- フォルダ構造から国・地域を推定する
- 写真一覧を国・地域別に表示する
- 写真ごとにInstagram映えスコアを付ける
- スコア上位の写真から投稿候補を作る
- 投稿候補ごとにキャプションとハッシュタグを生成する
- 投稿用画像を4:5、1:1、9:16の比率でプレビューする
- 投稿予定日を設定する
- 投稿用データをローカルに書き出す
- 過去投稿インサイトを取り込み、保存率や反応率を分析する
- 投稿済み写真を再投稿候補から除外する
- 投稿文とハッシュタグを英語に切り替える

MVPでやらないこと:

- Instagramへの直接投稿
- Google PhotosやiCloudとの連携
- 本格的な動画編集
- 投稿後の分析
- 複数ユーザー管理

## 6. 入力フォルダ仕様

ユーザーは写真が保存されているルートフォルダを指定する。

想定フォルダ構造:

```text
Photos/
  Asia/
    Japan/
      Tokyo/
      Kyoto/
    Thailand/
      Bangkok/
  Europe/
    France/
      Paris/
    Italy/
      Rome/
  South_America/
    Peru/
      Cusco/
```

国・地域の判定優先度:

1. フォルダ名
2. EXIFのGPS情報
3. ユーザーの手動編集

対応画像形式:

- `.jpg`
- `.jpeg`
- `.png`
- `.webp`
- `.heic`

## 7. 主要画面

### 7.1 ダッシュボード

目的: アプリ全体の状況を一目で確認する。

表示内容:

- 総写真数
- 解析済み写真数
- 投稿候補数
- 投稿予定数
- 国・地域別の写真数
- 次回投稿予定
- スコア上位写真

### 7.2 フォルダ取り込み画面

目的: 写真フォルダを登録し、写真をスキャンする。

機能:

- ルートフォルダの指定
- スキャン開始
- スキャン結果表示
- 国・地域マッピングの確認
- 未分類写真の手動分類

### 7.3 写真ライブラリ画面

目的: 取り込んだ写真を閲覧・確認する。

機能:

- サムネイルグリッド表示
- 国フィルター
- 地域フィルター
- 都市フィルター
- スコア順ソート
- 撮影日順ソート
- 採用・除外の手動切り替え
- 重複候補の表示

### 7.4 投稿候補画面

目的: AIが作成した投稿案を確認・編集する。

機能:

- 投稿候補一覧
- 単体投稿
- カルーセル投稿
- ストーリーズ候補
- リール候補
- 写真順序の変更
- キャプション編集
- ハッシュタグ編集
- 投稿予定日の設定

### 7.5 投稿プレビュー画面

目的: Instagramに近い見た目で投稿内容を確認する。

機能:

- 4:5フィードプレビュー
- 1:1正方形プレビュー
- 9:16ストーリーズプレビュー
- キャプション表示
- ハッシュタグ表示
- 画像のトリミング位置確認

### 7.6 投稿カレンダー画面

目的: 投稿予定をカレンダーで管理する。

機能:

- 月表示
- 週表示
- 投稿予定の移動
- 国・地域ごとの連続投稿管理
- 未予約投稿の表示

### 7.7 インサイト分析画面

目的: 過去投稿の成果を分析し、今後の投稿候補生成に反映する。

機能:

- アカウント別インサイト取得
- リーチ、保存数、シェア数、いいね数、コメント数の表示
- 保存率、反応率の算出
- 成果の良い投稿形式の判定
- 成果の良い投稿時刻の判定
- 成果の良い地域・テーマの判定
- 次回投稿への改善提案
- 投稿済み写真IDの再投稿防止リスト化

## 8. 写真解析仕様

写真ごとに以下の値を算出する。

```text
PhotoScore
- brightness_score
- color_score
- sharpness_score
- composition_score
- face_score
- uniqueness_score
- instagram_fit_score
- total_score
```

初期版のスコアリングはルールベースでよい。

評価項目:

- 明るすぎないか
- 暗すぎないか
- 色が鮮やかか
- ブレが少ないか
- 縦長投稿に向いているか
- 同じような写真が連続していないか
- 人物の顔が大きく写りすぎていないか
- ランドマークや風景の主題がわかりやすいか

AI画像認識は後続拡張として扱う。

## 9. 投稿候補生成仕様

投稿候補は国・地域単位で生成する。

投稿タイプ:

- `single`: 写真1枚
- `carousel`: 写真2から10枚
- `story`: ストーリーズ向け
- `reel`: 動画または縦長写真向け

カルーセル生成ルール:

- 同じ国または都市の写真をまとめる
- 撮影日が近い写真を優先する
- スコアが高い写真を先頭にする
- 似すぎた写真は除外する
- 最大10枚までにする

## 10. キャプション生成仕様

キャプションは投稿候補ごとに生成する。

入力:

- 国名
- 地域名
- 都市名
- 撮影日時
- 写真枚数
- 写真スコア
- 写真の推定テーマ

出力:

- 本文
- ハッシュタグ
- 代替案

文体:

- 旅行記風
- カジュアル
- 詩的
- 英語
- 日本語
- 日英併記

初期版では、AI APIが使えない場合でもテンプレートで生成できるようにする。

投稿文とハッシュタグは日本語と英語を切り替えられるようにする。

英語化時の方針:

- 英語本文を生成する
- 日本語タグを外す
- `#TravelPhotography`、`#WorldTravel`、`#TravelGram` など海外向けタグを付ける
- アカウントごとの文体を維持する

例:

```text
イタリア・ローマで出会った、夕暮れの街並み。
石畳の道を歩いているだけで、旅をしている実感が湧いてくる場所でした。

#Italy #Rome #世界一周 #旅写真 #海外旅行 #TravelPhotography
```

## 11. 画像加工仕様

元画像は変更しない。

投稿用画像はアプリ管理フォルダにコピーして加工する。

対応比率:

- フィード縦長: 4:5
- 正方形: 1:1
- ストーリーズ: 9:16

加工内容:

- 中央基準トリミング
- 明るさ補正
- コントラスト補正
- 彩度補正
- サムネイル生成

## 12. データモデル

### 12.1 Photo

```text
id
file_path
thumbnail_path
country
region
city
taken_at
width
height
format
status
brightness_score
color_score
sharpness_score
composition_score
uniqueness_score
instagram_fit_score
total_score
created_at
updated_at
```

### 12.2 PostDraft

```text
id
title
country
region
city
post_type
caption
hashtags
scheduled_at
status
created_at
updated_at
```

### 12.3 PostDraftPhoto

```text
id
post_draft_id
photo_id
sort_order
crop_ratio
edited_file_path
```

## 13. ステータス定義

Photo status:

```text
imported
analyzed
selected
excluded
posted
```

投稿済み写真は投稿候補生成、単体投稿化、採用切り替えの対象外にする。

### 13.1 Insight

```text
id
account_id
photo_ids
country
city_list
post_type
posted_at
caption_language
caption_style
hashtags
impressions
reach
likes
comments
saves
shares
profile_visits
```

PostDraft status:

```text
draft
reviewing
approved
scheduled
exported
posted
rejected
```

## 14. 技術構成

推奨構成:

```text
Frontend:
- Next.js
- React
- TypeScript
- Tailwind CSS

Backend:
- Next.js API Routes または FastAPI

Database:
- SQLite

Image Processing:
- Sharp
- ExifReader

AI Caption:
- OpenAI API
- fallback template generator

Local Storage:
- app_data/
- thumbnails/
- exports/
```

このワークスペースで自動生成する場合は、Next.js単体構成を第一候補にする。

理由:

- フロントとAPIを1つのプロジェクトで管理できる
- ローカル実行しやすい
- 画面実装が速い
- 将来API分離も可能

## 15. 推奨ディレクトリ構成

```text
photo-posting-app/
  package.json
  next.config.js
  tsconfig.json
  src/
    app/
      page.tsx
      layout.tsx
      dashboard/
      library/
      drafts/
      calendar/
      settings/
      api/
        scan/
        photos/
        drafts/
        export/
    components/
      AppShell.tsx
      PhotoGrid.tsx
      PhotoCard.tsx
      DraftCard.tsx
      PostPreview.tsx
      ScoreBadge.tsx
    lib/
      db.ts
      image.ts
      scoring.ts
      captions.ts
      filesystem.ts
      instagram.ts
    types/
      photo.ts
      post.ts
    styles/
      globals.css
  data/
    app.sqlite
    thumbnails/
    exports/
```

## 16. API仕様

### 16.1 POST /api/scan

写真フォルダをスキャンする。

Request:

```json
{
  "rootPath": "/Users/user/Pictures/WorldTrip"
}
```

Response:

```json
{
  "total": 1200,
  "imported": 1180,
  "skipped": 20
}
```

### 16.2 GET /api/photos

写真一覧を取得する。

Query:

```text
country
region
city
status
sort
```

### 16.3 POST /api/photos/analyze

未解析写真を解析する。

Response:

```json
{
  "analyzed": 120
}
```

### 16.4 POST /api/drafts/generate

投稿候補を生成する。

Request:

```json
{
  "country": "Italy",
  "postType": "carousel",
  "maxPhotos": 10
}
```

### 16.5 PATCH /api/drafts/:id

投稿候補を編集する。

### 16.6 POST /api/export/:id

投稿用画像とキャプションを出力する。

## 17. UIデザイン方針

全体は旅行写真を扱うが、管理ツールとして使いやすいUIにする。

方針:

- 写真を主役にする
- ダッシュボードは情報密度を高める
- カードを使いすぎない
- 操作ボタンにはアイコンを使う
- 投稿作成画面はInstagramプレビューを中心にする
- 国・地域フィルターを常に使いやすくする
- スマホでも写真確認がしやすいレイアウトにする

カラートーン:

- 背景は白または薄いグレー
- アクセントは青緑またはコーラル
- 写真の色を邪魔しない

## 18. セキュリティ・プライバシー仕様

- 元画像は勝手に変更しない
- EXIFのGPS情報を投稿用画像から削除する
- 顔が大きく写る写真は警告を出す
- ホテル、自宅、空港ラウンジなどの位置情報は注意表示する
- 投稿前に必ずレビュー画面を通す
- APIキーは `.env.local` に保存する
- `.env.local` はGit管理しない

## 19. 自動生成時の実装優先順位

### Phase 1

- Next.jsプロジェクト作成
- ダッシュボードUI
- 写真ライブラリUI
- モックデータ表示
- 投稿候補UI
- 投稿プレビューUI

### Phase 2

- ローカル画像スキャン
- サムネイル生成
- SQLite保存
- 写真スコアリング

### Phase 3

- 投稿候補自動生成
- キャプション生成
- ハッシュタグ生成
- 投稿用画像書き出し

### Phase 4

- OpenAI API連携
- Instagram Graph API連携準備
- 投稿カレンダー
- 設定画面

## 20. 完了条件

初期実装の完了条件:

- `npm run dev` でWebアプリが起動する
- ダッシュボードが表示される
- 写真ライブラリ画面が表示される
- 投稿候補画面が表示される
- モック写真データで投稿プレビューが確認できる
- フォルダスキャンAPIの土台がある
- 写真スコアリング関数の土台がある
- キャプション生成関数の土台がある

## 21. Codexへの実装指示

この仕様書をもとに、このワークスペース内にWebアプリを自動生成する。

実装時の優先事項:

1. まず動くNext.jsアプリを作る
2. UIはモックデータで完成形を確認できるようにする
3. 画像解析やAI連携は差し替え可能な関数として分離する
4. ローカルファイル操作はAPI層に閉じ込める
5. 元画像を変更しない
6. 投稿前レビューを必須にする
7. Instagram API連携は初期実装ではスタブにする

最初に作る画面:

1. ダッシュボード
2. 写真ライブラリ
3. 投稿候補
4. 投稿プレビュー
5. 設定

最初に作るロジック:

1. モック写真データ
2. 写真スコア計算
3. 投稿候補生成
4. キャプション生成
5. ハッシュタグ生成
