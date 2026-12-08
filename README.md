# 文件

文件。

```bash
npm install
npm start
```

從 Shell 開啟 http://localhost:4200/docs

`main` 是穩定版，`develop` 是開發分支。

## API 與資料庫環境

本專案本機只啟動前端 remote 或 Shell，不啟動 `noah-core`，也不使用本機 PostgreSQL。`/api`、登入與資料透過 dev proxy 連到 `noah-core` develop 與 dev DB。本專案不需要 `.env.local`。
