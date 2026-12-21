# 胡志明行程頁：給 Claude 的工作說明

Howard 和女朋友的胡志明四天三夜，旅程 **2027/1/15（五）–1/18（一）**。
網站：https://howardkuo97kuo.github.io/Thailand-2026/hcmc/ ，跟清邁站放在同一個 repo 的 `hcmc/` 資料夾，GitHub Pages 發佈 `main`。
跟 Howard 合作的方式照根目錄 `CLAUDE.md` 的「跟 Howard 合作」一節（繁體中文、選擇題卡片、推送前 `git pull --rebase`、電話與訂位代號不放公開網站）。

## 做法
- 仿首爾站（`howardkuo97kuo/seoul-trip-2026`）的單頁 PWA：沒有建置步驟、沒有 Firebase、沒有金鑰。
  所有資料都是 `index.html` 最後一個 `<script>` 裡的常數；改行程就是改常數再推上去。
- 分頁：行程 · 吃喝景點 · 航班住宿 · 待辦 · 匯率須知（`VIEWS`，網址用 `#trip` 這類 hash）。
- 常數：`DAYS`（每天的 `stops`，`t` 是帶時區的 ISO 時間，台北 +08:00、胡志明 +07:00；`opt:true` 顯示「可選」）、
  `DEADLINES`（「重要時刻」看板）、`FLIGHTS`、`PLACES`（`k` spot/food；`s` in 已排／bk 備案／cut 建議刪；`mine` 是我們自己寫的附註）、`CHECKS`（待辦，`PRESET_DONE` 是已完成）。
- 頂端看板自動顯示下一站；`?now=2027-01-16T13:50` 可預覽旅程中的某個時刻（沒寫時區就當 +07:00）。
- localStorage 鍵都以 `hcm-` 開頭（勾選、選的日期、匯率、固定的下一站），只存在各自的手機。

## 離線
- `hcmc/sw.js` 的範圍只有 `hcmc/`，快取名 `hcmc-trip-v1`。改了 `CORE` 清單或快取規則就把版本加一。
- 根目錄清邁站的 `sw.js` 已改成不刪 `hcmc-` 開頭的快取；兩個 worker 不要互相清快取。

## 修改後檢查
- 取出最後一個 `<script>` 存成暫存 `.mjs`，用 `node --check` 檢查。
- 在 `th/` 目錄開本機伺服器（`python -m http.server`），打開 `/hcmc/` 看手機（375px）和桌機寬度。

## 開放項目（2026/12/21）
- 已訂：VN571 去（1/15 07:45 桃園 T2 → 10:25 新山一 T2）、VJ842 回（1/18 13:35 新山一 T2 → 18:00 桃園 **T1**）、Three Oaks 4 三晚。
- 待訂：1/16 古芝地道 + 湄公河一日團、1/17 19:00 Anan Saigon。越捷託運行李待確認。
- 待決定：大餐用 Anan 還是 Quince／CieL；La Siesta Premium Saigon 存起來的用途；Quang Trung Night Market 的位置；要不要排按摩；飲食禁忌。
- 未知：飯店地址（只知道在第一郡西側、Cách Mạng Tháng Tám 路一帶）、一日團接送時間。
