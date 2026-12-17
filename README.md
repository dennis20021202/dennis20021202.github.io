# 趙德穎 Dennis Chao — 個人網站

用 [Astro](https://astro.build) 寫的靜態網站：入口 → 大廳 → 關於我（紙偶劇場）／履歷／接案與估價／作品（git log）。

## 開發

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 輸出到 dist/
```

需要 Node 22.23 以上。

## 常改的地方

| 想改什麼 | 檔案 |
| --- | --- |
| 新增作品 | 在 `src/content/works/` 加一個 `.md`，照現有兩個的欄位填。`order` 決定順序，`status: open` 代表還在開發。 |
| 新增接案模板 | 在 `src/content/templates/` 加一個 `.md`，再到 `src/components/demos/` 做一個示範頁並登記在 `index.ts`（檔名要跟模板檔名一樣）。沒有示範頁的模板會顯示「預覽準備中」。 |
| 模板起價、週數 | 各模板 `.md` 的 `price`、`weeks` |
| 功能加價、頁數加價、Email | `src/data/pricing.ts` |
| 履歷內容 | `src/pages/resume.astro` |
| 紙偶劇場的台詞 | `src/pages/about.astro` 最上面的 `captions` |

## 部署

### GitHub Pages（目前設定）
`main` 有新的 push 時，`.github/workflows/deploy.yml` 會自動 build 並部署。
第一次要到 repo 的 **Settings → Pages → Build and deployment → Source** 選 **GitHub Actions**。

### Cloudflare Pages（替代方案）
在 Cloudflare Pages 連這個 repo，設定：
- Framework preset：Astro
- Build command：`npm run build`
- Output directory：`dist`
- 環境變數 `NODE_VERSION` = `22`

改用 Cloudflare 的話，把 `astro.config.mjs` 的 `site` 換成新網址，並可刪掉 `.github/workflows/deploy.yml`。
