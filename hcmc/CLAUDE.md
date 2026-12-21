# 胡志明行程頁：給 Claude 的工作說明

Howard 和女朋友的胡志明四天三夜，旅程 **2027/1/15（五）–1/18（一）**。
網站：https://howardkuo97kuo.github.io/hcmc/ ，在所有旅行共用的 repo `howardkuo97kuo/howardkuo97kuo.github.io` 的 `hcmc/` 資料夾，GitHub Pages 發佈 `main`。
跟 Howard 合作的方式照根目錄 `CLAUDE.md`（細節在 `chiangmai/CLAUDE.md` 的「跟 Howard 合作」）（繁體中文、選擇題卡片、推送前 `git pull --rebase`、電話與訂位代號不放公開網站）。

## 做法
- 仿首爾站（`seoul/`）的單頁 PWA：沒有建置步驟、沒有金鑰。
  預設資料是 `index.html` 最後一個 `<script>` 裡的常數；行程、待辦勾選、愛心會同步到 Firebase（見下節）。
- 分頁：行程 · 吃喝景點 · 航班住宿 · 待辦 · 匯率須知（`VIEWS`，網址用 `#trip` 這類 hash）。
- 常數：`DAYS`（每天的 `stops`，`hm` 是當地時間，`tz` 只有台北的站寫 `+08:00`，其餘是 +07:00；`opt:true` 顯示「可選」；`lock:true` 是航班相關，不能編輯）、
  `DEADLINES`（「重要時刻」看板）、`FLIGHTS`、`PLACES`（`k` spot/food；`s` in 已排／bk 備案／cut 建議刪；`mine` 是我們自己寫的附註）、`CHECKS`（待辦，`PRESET_DONE` 是已完成）。
- 頂端看板自動顯示下一站；`?now=2027-01-16T13:50` 可預覽旅程中的某個時刻（沒寫時區就當 +07:00）。
- localStorage 鍵都以 `hcm-` 開頭（`hcm-me` 我是誰、`hcm-live` 上次同步的資料、勾選、選的日期、匯率、固定的下一站）。

## 共用資料（Firebase）
- 跟**台灣站**同一個 Realtime Database（`taiwan-trips`，Howard 2026/12/22 決定），全部放在 `/trips/hcmc` 底下，網頁一條 `EventSource` 串流讀整個 `/trips/hcmc`。
  規則寫在 `taiwan/firebase-rules.json`（`trips.hcmc`），改了要請 Howard 把整份貼到台灣專案的主控台。台灣站每天的 `tw-snapshot` 備份也會包含這些資料。
  - `/trips/hcmc/plan/{2027-01-15..18}` = `{stops:[{id,hm,tz?,i,n,vn,go,body,q,opt?,lock?}],by,ts}`；有這筆就取代 `DAYS` 裡那天的預設行程，刪掉就回到預設。
  - `/trips/hcmc/checks/{id}` = true/false（待辦勾選；沒有的項目用各自手機的勾選或 `PRESET_DONE`）。
  - `/trips/hcmc/hearts/{apong|baobao}/{placeKey}` = true（`placeKey` 是地點名稱 `n` 的雜湊，**改地點名稱會讓愛心不見**）。
- `PEOPLE` 的鍵 `apong`（阿胖）、`baobao`（寶寶）跟台灣站相同，是 Firebase 路徑，不要改。沒選過的手機會沿用台灣站選的身分（localStorage `twWho`）。
- 存行程前會重讀那天：對方在你編輯時存過，就顯示「看對方的版本／用我的覆蓋」，不會直接蓋掉。每次存檔與「改回預設」都有 8 秒內可按的「復原」。
- 規則沒開時網頁顯示「同步還沒開通」，勾選只存在手機，行程與愛心存不了。
- 測試時不要寫真資料：先換掉 `window.fetch` 與 `window.EventSource`，再用 `document.open()/write()` 重新載入頁面（2026/12/22 這樣測過編輯、衝突、復原、愛心、勾選）。

## 離線
- `hcmc/sw.js` 的範圍只有 `hcmc/`，快取名 `hcmc-trip-v1`。改了 `CORE` 清單或快取規則就把版本加一。
- 同一個網域上的每個 worker 只清自己前綴的快取（`cnx-`、`seoul-`、`hcmc-`、`tw-`）。根目錄不放 worker。

## 修改後檢查
- 取出最後一個 `<script>` 存成暫存 `.mjs`，用 `node --check` 檢查。
- 在 repo 根目錄開本機伺服器（`python -m http.server 8765`），打開 `/hcmc/` 看手機（375px）和桌機寬度。

## 開放項目（2026/12/21）
- 已訂：VN571 去（1/15 07:45 桃園 T2 → 10:25 新山一 T2）、VJ842 回（1/18 13:35 新山一 T2 → 18:00 桃園 **T1**）、Three Oaks 4 三晚。
- 待訂：1/16 古芝地道 + 湄公河一日團、1/17 19:00 Anan Saigon。越捷託運行李待確認。
- 待決定：大餐用 Anan 還是 Quince／CieL；La Siesta Premium Saigon 存起來的用途；Quang Trung Night Market 的位置；要不要排按摩；飲食禁忌。
- Firebase：`trips.hcmc` 規則已寫進 `taiwan/firebase-rules.json`（2026/12/22），要等 Howard 貼到台灣專案主控台發布後同步才會動。
- 未知：飯店地址（只知道在第一郡西側、Cách Mạng Tháng Tám 路一帶）、一日團接送時間。
