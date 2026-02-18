# 求人シェアリングプラットフォーム MVP

人材紹介会社向けの求人データベースシェアリングサービス。CIRCUS / Jobins / Zキャリアのような機能を持つプラットフォームの MVP (Minimum Viable Product) です。

## 🎯 主な機能

### 求人検索 (`/jobs`)
- **高度なフィルタリング**: 職種・勤務地・年収・雇用形態・リモートワーク・経験年数
- **フリーワード検索**: タイトル・説明文での全文検索
- **ソート機能**: 新着順・年収高い順・人気順
- **ページネーション**: 1ページ20件表示

### CSV/Excel一括アップロード
- **企業向け** (`/company/jobs/upload`): 自社の求人を一括登録
- **管理者向け** (`/admin/jobs/upload`): 任意の企業の求人を一括登録
- **ウィザード形式**: ファイル選択→自動バリデーション→プレビュー→インポート
- **エラー報告**: 行単位のエラー詳細表示で修正が簡単

### テンプレートダウンロード
- CSV / Excel形式で自由に選択
- BOM付きUTF-8で日本語対応
- サンプルデータ付きで使い方が分かりやすい

---

## 🚀 セットアップ & 実行

### 環境要件
- Node.js v22+ (インストール済み: `C:\Users\ideal\node-v22.14.0-win-x64`)
- npm (Node.jsに含まれる)

### インストール
```bash
cd C:\Users\ideal\projects\job-sharing-platform

# 依存関係はすでにインストール済み
npm install
```

### 開発サーバー起動

```bash
# PATHを設定
export PATH="/c/Users/ideal/node-v22.14.0-win-x64:$PATH"

# 開発サーバー起動（localhost:3000）
npm run dev

# 社内ネットワークからアクセスする場合
npm run dev -- --hostname 0.0.0.0
```

ブラウザで `http://localhost:3000` を開く

### プロダクションビルド
```bash
npm run build
npm run start
```

---

## 📊 ステータス

### 実装済み機能 ✅
- [x] ホームページ（LP）
- [x] 求人検索ページ（多軸フィルタ + フリーワード検索）
- [x] CSV/Excel一括アップロード（バリデーション + プレビュー）
- [x] テンプレートダウンロード
- [x] 都道府県47件、業種12種、職種12種のマスタデータ
- [x] テスト企業5社、テスト求人30件のシードデータ
- [x] 全API エンドポイント（検索、フィルタ、アップロード）

### 今後の実装予定（Phase 2-3）
- [ ] ユーザー認証（NextAuth.js）
- [ ] エージェント向けダッシュボード
- [ ] 企業向けダッシュボード
- [ ] 推薦管理（カンバンビュー）
- [ ] マッチング通知（メール）
- [ ] 管理者画面（KPIダッシュボード）

---

## 📁 プロジェクト構造

```
job-sharing-platform/
├── src/
│   ├── app/
│   │   ├── api/              # APIエンドポイント
│   │   │   ├── jobs/         # 求人検索API
│   │   │   └── jobs/upload   # CSVアップロードAPI
│   │   ├── jobs/             # 求人検索ページ
│   │   ├── company/jobs/upload/    # 企業向けアップロード
│   │   ├── admin/jobs/upload/      # 管理者向けアップロード
│   │   └── page.tsx          # トップページ
│   ├── components/
│   │   ├── ui/               # UIコンポーネント（Button, Card等）
│   │   ├── jobs/             # 求人関連コンポーネント
│   │   └── upload/           # アップロード関連コンポーネント
│   ├── lib/
│   │   ├── validators/       # Zodバリデーション
│   │   ├── parsers/          # CSV/Excel解析
│   │   └── prisma.ts         # Prisma ORM
│   └── types/                # TypeScript型定義
├── prisma/
│   ├── schema.prisma         # DBスキーマ
│   └── seed.ts               # テストデータ
├── package.json
└── README.md
```

---

## 🗄️ データベース

SQLite をローカル開発用に使用。`prisma/dev.db` に自動作成されます。

### テーブル
- `users`: ユーザー（admin/company/agent）
- `companies`: 企業
- `agents`: 人材紹介エージェント
- `job_postings`: 求人票
- `prefectures`: 都道府県
- `industries`: 業種マスタ
- `occupations`: 職種マスタ
- `csv_uploads`: アップロード履歴

### Prisma Studio（DB管理画面）
```bash
export PATH="/c/Users/ideal/node-v22.14.0-win-x64:$PATH"
npx prisma studio
```
ブラウザで `http://localhost:5555` を開く

---

## 🧪 API エンドポイント

### GET `/api/jobs`
求人一覧（検索・フィルタ対応）

**クエリパラメータ:**
- `search`: キーワード
- `prefecture`: 都道府県ID
- `industry`: 業種ID
- `occupation`: 職種ID
- `employmentType`: 雇用形態
- `remotePolicy`: リモートポリシー
- `salaryMin`: 最低年収
- `sort`: 並び替え (newest/salary_desc/salary_asc)
- `page`: ページ番号 (デフォルト: 1)
- `limit`: 1ページあたり件数 (デフォルト: 20)

**レスポンス:**
```json
{
  "jobs": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 29,
    "totalPages": 2
  }
}
```

### POST `/api/jobs/upload`
CSV/Excelデータの一括アップロード

**リクエスト:**
```json
{
  "rows": [
    {
      "title": "フロントエンドエンジニア",
      "description": "React/Next.jsでのWebアプリ開発",
      "employmentType": "FULL_TIME",
      "salaryMin": 5000000,
      "salaryMax": 8000000,
      "prefecture": "東京都",
      "city": "渋谷区",
      "remotePolicy": "HYBRID",
      "skills": "React,TypeScript,Next.js",
      ...
    }
  ],
  "companyId": "cmlrb2nm0...",
  "fileName": "upload.csv"
}
```

### GET `/api/jobs/upload/template?format=csv`
テンプレート CSV ダウンロード（BOM付きUTF-8）

### GET `/api/prefectures`
都道府県マスタ（地域グループ付き）

### GET `/api/jobs/filters`
業種・職種マスタ

---

## 🛠️ 技術スタック

| レイヤー | 技術 |
|---------|------|
| フレームワーク | Next.js 16 (App Router, Turbopack) |
| 言語 | TypeScript |
| スタイル | Tailwind CSS v4 |
| UI コンポーネント | 手作り + lucide-react |
| ORM | Prisma 6 |
| DB | SQLite (開発), PostgreSQL (本番推奨) |
| バリデーション | Zod v4 |
| CSV 解析 | Papa Parse |
| Excel 解析 | SheetJS |

---

## 📝 使用例

### 1. 求人を検索する
1. トップページから「求人を検索する」をクリック
2. キーワードや条件を入力
3. 求人が表示される

### 2. CSVで求人を一括登録する
1. トップページから「求人をアップロード」をクリック
2. 企業を選択
3. テンプレートをダウンロード
4. CSVファイルに求人を入力
5. ファイルをアップロード
6. プレビューでエラーを確認
7. インポートボタンで登録

### 3. データベースを見る
```bash
npx prisma studio
```

---

## 🔐 セキュリティに関するメモ

このMVPは**開発・デモンストレーション用**です。本番環境への導入前に以下を確認してください：

- [ ] 認証・認可の実装
- [ ] SQL インジェクション対策（Prisma使用で既に対策済み）
- [ ] XSS対策（Next.jsで既に対策済み）
- [ ] 環境変数の管理（`.env` は `.gitignore` に記載）
- [ ] HTTPS / TLS
- [ ] レート制限 / DDoS対策
- [ ] ログ・監査ログ

---

## 📧 質問・フィードバック

コードに関する質問やフィードバックは、 GitHub Issues で受け付けています。

---

## 📄 ライセンス

このプロジェクトはMVP版です。自由に改変・拡張してください。

---

**Last Updated**: 2026年2月18日
**Status**: MVP / 開発中
