# 胡志明行程頁：給 Claude 的工作說明

Howard 和女朋友的胡志明四天三夜，旅程 **2027/1/15（五）–1/18（一）**。
網站：https://howardkuo97kuo.github.io/hcmc/ ，在所有旅行共用的 repo `howardkuo97kuo/howardkuo97kuo.github.io` 的 `hcmc/` 資料夾，GitHub Pages 發佈 `main`。
跟 Howard 合作的方式照根目錄 `CLAUDE.md`（細節在 `chiangmai/CLAUDE.md` 的「跟 Howard 合作」）（繁體中文、選擇題卡片、推送前 `git pull --rebase`、電話與訂位代號不放公開網站）。

## 做法
- 單頁 PWA：沒有建置步驟、沒有金鑰。外觀是 2026/12/24 Howard 選的「電影感」：黑底、滿版照片、大標題，參考 Apple 產品頁的排版（不放蘋果的標誌、圖片或文案）。
  預設資料是 `index.html` 最後一個 `<script>` 裡的常數；行程、待辦勾選、愛心會同步到 Firebase（見下節）。
- 分頁：行程 · 吃喝景點 · 航班住宿 · 待辦 · 匯率須知（`VIEWS`，網址用 `#trip` 這類 hash）。
- 常數：`DAYS`（每天的 `stops`，`hm` 是當地時間，`tz` 只有台北的站寫 `+08:00`，其餘是 +07:00；`opt:true` 顯示「可選」；`lock:true` 是航班相關，不能編輯）、
  `DEADLINES`（「重要時刻」看板）、`FLIGHTS`、`PLACES`（`k` spot/food；`s` in 已排／bk 備案／cut 建議刪；`mine` 是我們自己寫的附註）、`CHECKS`（待辦，`PRESET_DONE` 是已完成）。
- 行程分頁一次列出四天：每天一張滿版照片（`DAYPIC`）加時間軸。`renderDays()` 只重畫內容有變的那天，點開的站會保持打開，正在編輯的那天不動。
- 上方的列（`#band`）會黏在頂端，自動顯示下一站，並可跳到某一天；`?now=2027-01-16T13:50` 可預覽旅程中的某個時刻（沒寫時區就當 +07:00）。
- 外觀：只有一個主色，燈籠紅（填色 `--red`，黑底上的文字用較亮的 `--red-t`）；字型用系統字（iPhone 是 SF Pro／PingFang TC），不載入網路字型。
- 照片在 `photos/{key}-640|1080|1920.webp`，資料在 `PHOTOS`（`pos` 是對焦位置，`food` 會標「示意照」），`PIC` 用名稱把照片配到站點和地點卡片，每個分頁的開頭照片寫在 HTML 的 `data-head`。
  都來自 Wikimedia Commons，**頁尾「照片來源」的作者與授權不能拿掉**。加照片要三種尺寸都做，並把 key 加進 `sw.js` 的清單。
- localStorage 鍵都以 `hcm-` 開頭（`hcm-me` 我是誰、`hcm-live` 上次同步的資料、勾選、匯率、固定的下一站）。

## 共用資料（Firebase）
- 跟**台灣站**同一個 Realtime Database（`taiwan-trips`，Howard 2026/12/22 決定），全部放在 `/trips/hcmc` 底下，網頁一條 `EventSource` 串流讀整個 `/trips/hcmc`。
  規則寫在 `taiwan/firebase-rules.json`（`trips.hcmc`），改了要請 Howard 把整份貼到台灣專案的主控台。台灣站每天的 `tw-snapshot` 備份也會包含這些資料。
  - `/trips/hcmc/plan/{2027-01-15..18}` = `{stops:[{id,hm,tz?,i,n,vn,go,body,q,opt?,lock?}],by,ts}`；有這筆就取代 `DAYS` 裡那天的預設行程，刪掉就回到預設。
  - `/trips/hcmc/checks/{id}` = true/false（待辦勾選；沒有的項目用各自手機的勾選或 `PRESET_DONE`）。
  - `/trips/hcmc/hearts/{apong|baobao}/{placeKey}` = true（`placeKey` 是地點名稱 `n` 的雜湊，**改地點名稱會讓愛心不見**）。
- `PEOPLE` 的鍵 `apong`（阿胖）、`baobao`（寶寶）跟台灣站相同，是 Firebase 路徑，不要改。沒選過的手機會沿用台灣站選的身分（localStorage `twWho`）。
- 存行程前會重讀那天：對方在你編輯時存過，就顯示「看對方的版本／用我的覆蓋」，不會直接蓋掉。每次存檔與「改回預設」都有 8 秒內可按的「復原」。
- 規則沒開時網頁顯示「同步還沒開通」，勾選只存在手機，行程與愛心存不了。
- 測試時不要寫真資料：先換掉 `window.fetch` 與 `window.EventSource`，再用 `document.open()/write()` 重新載入頁面（2026/12/22、12/24 這樣測過編輯、衝突、復原、愛心、勾選）。網址不能帶 `?nosync`；瀏覽器窗格隱藏時 `requestAnimationFrame` 不會跑，要一起換成 `setTimeout`。

## 離線
- `hcmc/sw.js` 的範圍只有 `hcmc/`，快取名 `hcmc-trip-v3`。小張照片（640）安裝時就存，大張看過才存；離線沒有大張時改用小張。改了 `CORE` 清單或快取規則就把版本加一。
- 同一個網域上的每個 worker 只清自己前綴的快取（`cnx-`、`seoul-`、`hcmc-`、`tw-`）。根目錄不放 worker。

## 修改後檢查
- 取出最後一個 `<script>` 存成暫存 `.mjs`，用 `node --check` 檢查。
- 在 repo 根目錄開本機伺服器（`python -m http.server 8765`），打開 `/hcmc/` 看手機（375px）和桌機寬度。

## 開放項目（2026/12/21）
- 已訂：VN571 去（1/15 07:45 桃園 T2 → 10:25 新山一 T2）、VJ842 回（1/18 13:35 新山一 T2 → 18:00 桃園 **T1**）、Three Oaks 4 三晚、1/16 古芝 Bến Đình 半日團（Klook，07:00 在 212 Lê Lai 集合，約 15:30 回市區）、1/16 20:00 Bếp Mẹ Ỉn Nguyễn Thái Bình 分店。
- 待訂：1/17 晚上 Klook 機車美食夜遊（取代 Anan Saigon，Howard 2026/12/24）。越捷託運行李待確認。
- 待決定：1/16 17:30 按摩的店家（Howard 2027/1/2 決定要排）；要不要另外吃大餐（Quince／CieL）；La Siesta Premium Saigon 存起來的用途；Quang Trung Night Market 的位置；飲食禁忌。
- Firebase：`trips.hcmc` 規則已由 Howard 發布，2026/12/23 在線上測過讀寫、存行程與復原，同步正常。
- 未知：飯店地址（只知道在第一郡西側、Cách Mạng Tháng Tám 路一帶）。湄公河改成備案（2027/1/2）。
