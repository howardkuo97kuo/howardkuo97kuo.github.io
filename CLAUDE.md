# 我們的旅行：給 Claude 的工作說明

Howard 所有旅行網站放在這一個 repo，GitHub Pages 發佈 `main` 到 https://howardkuo97kuo.github.io/ ，推上去約一分鐘後上線。
2026/12/22 從三個 repo（Thailand-2026、seoul-trip-2026、Taiwan-trips）合併而來，歷史都保留。

| 資料夾 | 網站 | 說明 |
|---|---|---|
| `/`（`index.html`） | 總首頁：每趟旅行一張卡片，依「旅行中／接下來／隨時／去過的」排列 | 新增旅行就在 `TRIPS` 加一筆 |
| `chiangmai/` | 清邁員旅 2026/10/15–10/20（Charlie、Howard、Lindsay） | `chiangmai/CLAUDE.md` |
| `seoul/` | 首爾 2026/11/19–11/23（跟同學） | 單頁 PWA，資料都在 `seoul/index.html` |
| `hcmc/` | 胡志明 2027/1/15–1/18（阿胖和寶寶） | `hcmc/CLAUDE.md` |
| `taiwan/` | 胖寶寶台灣行，全台地點庫（阿胖和寶寶） | `taiwan/CLAUDE.md`、`taiwan/docs/SPEC.md` |

## 跟 Howard 合作（全部旅行共用）
- 用**繁體中文**回覆，結論先行，細節放表格；要他選的一律用**可點選的選擇題卡片**並標示推薦。
- **先建議，他同意後再執行**；只在被要求時 commit 與 push。「發佈」＝推上 `main`、等線上換新、打開線上網站檢查、回報。
- 其他討論串也會推 `main`，推送前先 `git pull --rebase`。台灣站的修改照 `taiwan/CLAUDE.md` 走分支與 PR。
- 電話號碼、訂位代號、個人資訊不放公開網站；密鑰不貼聊天，由 Howard 自己放進 GitHub Secrets。

## 共用網域要注意
- 四個網站同一個來源（origin），localStorage 與快取是共用的：localStorage 鍵與快取名一律加前綴
  （清邁 `cnx`、胡志明 `hcm-`／`hcmc-`、台灣 `tw`、首爾的快取 `seoul-`），每個 service worker **只清自己前綴的快取**。
  例外：首爾站的 localStorage 鍵沒有前綴（`pin`、`day`、`checks`、`rate`、`a2hsDone`），旅程已結束所以沒改，新網站不要用這些名字。
- **根目錄不放 service worker**：它的範圍會蓋住所有旅行。
- 每個網站頂端有「‹ 所有旅行」連到 `../`，另有一排直接連到其他三站的連結（清邁在頂端，其他三站在頁尾）。
  新增旅行時，除了 `TRIPS`，也要在每一站的那排連結加上新站。

## 搬到 Cloudflare（進行中，Howard 2027/1/1 決定）
- 目標：只有 Howard 和寶寶能看。第一段（1/15 出發前）網站改由 Cloudflare Worker `trips` 發佈（`wrangler.jsonc`），用 Cloudflare Access 登入；
  兩支手機都測過登入、離線、主畫面捷徑，才把 repo 轉私人（GitHub Pages 會同時下架）。第二段（回國後）才鎖兩個 Firebase。
- 不該發佈的檔案列在 `.assetsignore`；新增內部文件或工具時要一起加。不為其他分支產生網址，因為 `tw-snapshot`、`snapshot` 有資料庫備份。
- Cloudflare 會把 `/x/index.html` 轉址到 `/x/`：service worker 只快取 `./`，不要快取 `index.html`（轉址過的回應離線時打不開）。
- 沒登入時所有請求都會轉到登入頁：service worker 只存 `res.ok` 的回應；manifest 連結要有 `crossorigin="use-credentials"`。

## Workflow 與密鑰（repo 根目錄 `.github/workflows/`）
| 檔案 | 屬於 | 密鑰 | 寫到的分支 |
|---|---|---|---|
| `read-firebase.yml`、`write-plan.yml`（檔名不要改） | 清邁（Firebase `thailand-2026-7304d`） | `FIREBASE_SECRET` | `snapshot` |
| `tw-*.yml`（`working-directory: taiwan`） | 台灣（Firebase `taiwan-trips`；胡志明的同步資料也在這個資料庫的 `/trips/hcmc`，規則在 `taiwan/firebase-rules.json`） | `TW_FIREBASE_SECRET`、`GOOGLE_PLACES_KEY` | `tw-snapshot` |

## 本機預覽
在 repo 根目錄執行 `python -m http.server 8765`，打開 http://localhost:8765/ 。
