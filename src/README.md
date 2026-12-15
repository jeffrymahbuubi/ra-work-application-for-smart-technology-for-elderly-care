# 居家照護入門環境 · Elderly Care starter

這是本機開發的起點。請以小組的 [README 流程圖](../README.md#ui-flow) 和下列四個設計檔為準。

Use the group's [README flow diagram](../README.md#ui-flow) and all four design files when building the app.

| 設計 / Design | 用途 / Purpose |
| --- | --- |
| [index.html](../index.html) | 新增個案與照護事件 / Enter cases and care incidents. |
| [Option 1 · Worklist](reference/option-1-worklist.html) | 清單顯示個案的檢視優先狀態 / Review case priorities in a worklist. |
| [Option 2 · Board](reference/option-2-board.html) | 依檢視優先狀態分組 / View the same cases grouped by review status. |
| [Option 3 · Client timeline](reference/option-3-client-timeline.html) | 從清單或看板開啟個案，檢視事件時間軸 / Open a case from the worklist or board to review its history. |

## 用 AI 代理啟動 · Start through your AI agent

在 Codex 或可操作本機專案的 AI 程式代理中開啟專案資料夾，並貼上其中一個提示。

> 請在這台 Windows 電腦上直接幫我啟動 Elderly Care。先檢查 nvm-windows 是否可用；如有需要，使用官方版本安裝。用它選用 Node.js 24 LTS，從 `src/` 依鎖定檔安裝套件並啟動本機伺服器。請由你執行設定及指令；若系統需要我核准，告訴我該在介面上核准甚麼。確認網頁可開啟，給我預覽連結，並告訴我如何從「個案檢視台」點「新增個案」看到表單。使用虛構資料，保留原始檔案，操作限於本機。

Open the project folder in Codex or an AI coding agent with local workspace access. Paste either prompt into the agent chat.

> Start Elderly Care for me on this Windows computer. Check whether nvm-windows is available and use the official release if it needs installing. Use it to select Node.js 24 LTS, install dependencies from the lockfile in `src/`, and start the local server. Run the setup and commands yourself. If the system needs my approval, tell me what to approve in the interface. Confirm the page loads, give me the preview link, and show me how to reach the Add case form from the review desk. Use fictional data, preserve the original files, and keep the work local.

要停止或重新啟動預覽，請在同一個對話中請代理處理。 To stop or restart the preview, ask the agent in the same chat.

伺服器啟動後，可開啟 [資料輸入預覽](http://localhost:3001/reference)、[清單預覽](http://localhost:3001/option-1-worklist.html)、[看板預覽](http://localhost:3001/option-2-board.html)及[個案時間軸預覽](http://localhost:3001/option-3-client-timeline.html)。

Once the server is running, open the [entry preview](http://localhost:3001/reference), [worklist preview](http://localhost:3001/option-1-worklist.html), [board preview](http://localhost:3001/option-2-board.html), or [client timeline preview](http://localhost:3001/option-3-client-timeline.html).

## 資料在哪裡 · Where data lives

開啟 [個案檢視台](http://localhost:3001/) 建立虛構個案及事件，再使用[清單](http://localhost:3001/worklist)或[看板](http://localhost:3001/board)選擇個案查看時間軸。紀錄（包括家系圖及照片）保存在 `server/elderly-care.sqlite`，重新啟動後仍可使用；原本瀏覽器中的紀錄不會自動匯入。事件 CSV 可從導覽列下載，不包含圖片。請只使用虛構資料。

Open the [review desk](http://localhost:3001/) to add fictional cases and incidents. Select a case from the [worklist](http://localhost:3001/worklist) or [board](http://localhost:3001/board) to view its timeline. Records, including genograms and photos, are stored in `server/elderly-care.sqlite` and remain after restart. Existing browser records are not automatically imported. Download the incident CSV from the navigation; it excludes images. Use fictional data only.

上方三個設計預覽顯示固定的虛構範例，不反映表單輸入。The three design previews above show fixed fictional examples and do not reflect form entries.

## 備份與還原 · Backups and restore

檢視台的「匯出完整備份（含照片）」會保存個案、事件、大頭貼、家系圖及照片。Excel 可編輯資料，但不包含圖片；匯入 Excel 更新現有紀錄時會保留原有圖片。要在空資料庫還原圖片，請使用完整 JSON 備份。匯入會依系統編號或病歷號合併，不會刪除其他紀錄；每次匯入的變更資料上限為 100 MB。儲存時若另一個頁面已修改資料，請重新整理再重試。既有備份的閾值欄位可保留，但不會影響燈號，也無法在介面調整。

The full JSON backup includes cases, events, avatars, genograms and photos. Excel is editable but excludes images; importing it preserves images already attached to matching records. Use the full JSON backup to restore images into an empty database. Imports merge by ID or medical number without deleting other records and accept up to 100 MB of changes per import. If another page changes the data, refresh before retrying. Legacy threshold fields can be retained in full backups but do not affect the indicator and cannot be edited in the interface.


## 第一個小步驟 · First small step

在 Codex 輸入並依小組決定調整：

> 請參考 `index.html` 的資料輸入設計、三個結果設計及 `README.md` 的 UI-Flow，先提出計畫並等我同意，再於 `src/` 做一個小改動：[描述我們想先完成的功能]。請由你啟動預覽，並告訴我如何用虛構資料測試。

In Codex, adapt this prompt to the group's decision:

> Use the `index.html` entry design, the three result designs, and the UI-Flow in `README.md`. Propose a plan and wait for approval, then make one small change in `src/` for [the feature we want to tackle first]. Start the preview and tell me how to test it with fictional data.

依序使用完整的 [雙語開發提示詞](../docs/development-prompts.md)。 Use the complete [bilingual development prompts](../docs/development-prompts.md) in order.

## 課堂線上試用 · Online classroom preview

這是公開連結，任何取得連結的人都能開啟；不需要電子郵件或密碼。**只輸入虛構資料，絕不輸入真實個案或病人資料。** 每次試用都是新的暫存資料庫，結束後資料會消失。網址固定，但只在工作流程執行期間可用。

在 Codex 開啟小組專案，貼上：

> 請從 GitHub 的 `main` 啟動 Classroom preview 工作流程。等到執行中的工作顯示 Preview ready，確認實際網址及預計結束時間後給我；請告訴我如何提早停止。只使用虛構資料。

也可以在 GitHub 小組儲存庫點 **Actions → Classroom preview → Run workflow**，選 `main` 並執行。打開該次執行，等待「Start and check preview」記錄顯示 **Preview ready**；執行仍應顯示進行中。開啟顯示的網址；若 ngrok 顯示中間提示頁，按 Visit Site。執行包含安裝時間，最長一小時，並會自動停止。要提早結束，在該次執行頁點 **Cancel workflow**。如有另一個試用正在執行，新執行會等待；較新的等待中執行可能取代較舊的等待中執行。

This link is public: anyone with it can open it without an email or password. **Use fictional data only; never enter real case or patient data.** Each run starts with a fresh temporary database, which disappears when the run ends. The URL is stable but works only while the workflow is running.

Open the group project in Codex and paste:

> Start the Classroom preview workflow from GitHub `main`. Wait until the running workflow says Preview ready, then give me the actual URL and approximate stop time. Tell me how to stop it early. Use fictional data only.

Alternatively, in the group's GitHub repository choose **Actions → Classroom preview → Run workflow**, select `main`, and run it. Open that run and wait for **Preview ready** in the “Start and check preview” log; the run should still be in progress. Open the displayed URL; if ngrok shows an interstitial, select Visit Site. It stops automatically within one hour, including setup time. To stop early, select **Cancel workflow** on the run page. A new run waits while another preview is active; a newer waiting run can replace an older waiting run.

### 助教一次設定 · One-time TA setup

1. 在 ngrok 保留此小組專用的網域，建立僅限該網域的 agent authtoken；每組使用不同網域和受限 token。參考 [ngrok agent authtokens](https://ngrok.com/docs/gateway/agent/authtokens)。
2. 在此 GitHub 儲存庫的 **Settings → Secrets and variables → Actions**，新增 variable `NGROK_PREVIEW_URL`，值為完整的 `https://` 保留網域（不含路徑或結尾斜線）；新增 secret `NGROK_AUTHTOKEN`，值為該受限 token。不要把 token 貼到聊天、程式碼或 variable。
3. 確保有權限啟動 Actions 且 GitHub Actions 與 ngrok 方案可用。工作流程在 `main` 上發布後，實際執行一次，確認網址、畫面和功能正常，並確認取消後連結停止。固定網址不是身分驗證；只供虛構課堂資料使用。

1. Reserve a dedicated ngrok domain for this group and create an agent authtoken restricted to that domain; use a different domain and scoped token for each group. See [ngrok agent authtokens](https://ngrok.com/docs/gateway/agent/authtokens).
2. In this repository's **Settings → Secrets and variables → Actions**, add variable `NGROK_PREVIEW_URL` as the full reserved `https://` hostname (no path or trailing slash), and secret `NGROK_AUTHTOKEN` as its scoped token. Do not paste the token into chat, code, or a variable.
3. Ensure students can run Actions and that the GitHub Actions and ngrok plans support this setup. Once the workflow is published on `main`, run it once, check the URL, page and app, then confirm cancellation stops the link. A stable URL does not provide authentication; use fictional classroom data only.
