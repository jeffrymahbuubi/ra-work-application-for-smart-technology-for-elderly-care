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

## 第一個小步驟 · First small step

在 Codex 輸入並依小組決定調整：

> 請參考 `index.html` 的資料輸入設計、三個結果設計及 `README.md` 的 UI-Flow，先提出計畫並等我同意，再於 `src/` 做一個小改動：[描述我們想先完成的功能]。請由你啟動預覽，並告訴我如何用虛構資料測試。

In Codex, adapt this prompt to the group's decision:

> Use the `index.html` entry design, the three result designs, and the UI-Flow in `README.md`. Propose a plan and wait for approval, then make one small change in `src/` for [the feature we want to tackle first]. Start the preview and tell me how to test it with fictional data.

依序使用完整的 [雙語開發提示詞](../docs/development-prompts.md)。 Use the complete [bilingual development prompts](../docs/development-prompts.md) in order.
