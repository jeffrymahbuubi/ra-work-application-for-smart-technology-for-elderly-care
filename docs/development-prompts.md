# 開發提示詞 · Development prompts

依序一次使用一個提示詞，先依小組決定填寫或調整內容。每次先依 `AGENTS.md` 請 Codex 規劃，審閱並同意計畫後才實作與驗證。沿用專題指定的技術和相關技能，參考現有 `index.html` 的版面、樣式和按鈕，以及 `README.md` 的 UI-Flow；保留原始原型，所有應用程式程式碼與資源放在 `src/`。只使用虛構資料。每次完成後親自操作，描述實際發生的情況，再決定下一步。

Use one prompt at a time, in order, and adapt it to your group's decisions. Follow `AGENTS.md` and approve the plan before implementation and verification. Use the existing `index.html` layout, style, and buttons and the `README.md` UI-Flow. Preserve the original prototype and put all application code and assets in `src/`. Use fictional data only. Try each result yourself and describe what happened before deciding on the next step.

依 [index.html](../index.html) 建立個案與事件輸入畫面。結果依 [Option 1 清單](../src/reference/option-1-worklist.html)、[Option 2 看板](../src/reference/option-2-board.html) 和 [Option 3 個案時間軸](../src/reference/option-3-client-timeline.html) 呈現。三種畫面使用同一批虛構紀錄，從清單或看板選取個案應開啟該個案的時間軸。

Use [index.html](../index.html) for case and incident entry. Use [Option 1 Worklist](../src/reference/option-1-worklist.html), [Option 2 Board](../src/reference/option-2-board.html), and [Option 3 Client timeline](../src/reference/option-3-client-timeline.html) for results. All three views should read the same fictional records. Selecting a case from either overview should open that case's timeline.

課程指定技術為原生 HTML、CSS、JavaScript、Express、Node.js 24 LTS（透過 nvm-windows 安裝），以及 Node 內建的 `node:sqlite`。CSS 使用 JWC 技能，需要簡單動畫時參考 `jwc-animation`。

Use plain HTML, CSS, JavaScript, Express, Node.js 24 LTS installed through nvm-windows, and Node's built-in `node:sqlite`. Use the JWC CSS skills and refer to `jwc-animation` for simple motion as needed.

請讓代理執行設定、安裝、啟動、重啟及測試指令，並提供預覽連結。你在對話中核准計畫，再用瀏覽器試用。

Have the agent run setup, installation, startup, restarts, and test commands and give you a preview link. Approve plans in chat and try the result in your browser.

## 階段一：先看見 · Stage 1: See it working

### 1. 確認起點 · Verify the starter

**繁體中文**
> 請依 `src/README.md` 內的 Windows 啟動提示，直接執行所需指令、啟動本機預覽並提供連結。確認我能從 `index.html` 的預覽點「新增個案」開啟表單，並指出清單、看板和個案時間軸三個結果設計在哪裡，讓我先看固定的範例資料。保留原始檔案，操作限於本機。

**English**
> Follow the Windows startup prompt in `src/README.md`. Run the commands and give me the local preview link. Check that Add case opens the form from the `index.html` preview, and show me where to open the Worklist, Board, and Client timeline design files to see their sample results. Preserve the original files and keep the work local.

### 2. 版面與導覽 · Layout and navigation

**繁體中文**
> 請依 AGENTS.md 先規劃並等我同意。遵循 README.md 的 UI-Flow，在 `src/` 依 `index.html` 的設計建立新增個案與事件畫面，依 Option 1、2、3 建立結果版面及導覽。使用固定的虛構資料，讓我能在清單與看板之間切換，並開啟個案時間軸。保留原始檔案，操作限於本機。

**English**
> Follow AGENTS.md and wait for plan approval. In `src/`, use the `index.html` design for case and incident entry and Options 1–3 for the result layouts, following the README.md UI-Flow. Use fictional sample data so I can switch between the Worklist and Board and open the Client timeline. Preserve the originals and keep the work local.

## 階段二：資料基礎 · Stage 2: Data foundation

### 3. 個案與事件資料 · Cases and incidents

**繁體中文**
> 請依 AGENTS.md 先規劃並等我同意，再用指定技術與相關技能在 src 建立本機 SQLite 個案及相關事件資料表，加入少量可重複建立的虛構範例。參考現有 index.html 和 README.md 流程，保留原始檔。請示範重新啟動後能查到個案與其事件，且不會重複產生範例；不要推送遠端。

**English**
> Follow AGENTS.md: plan and wait for approval. Using the required stack and relevant skills, create local SQLite tables for cases and their related incidents in src, with a small repeatable fictional seed. Follow the existing index.html and README.md flow and preserve the original. Show that a case and its incident remain after restart and that rerunning the seed creates no duplicates. Do not push remotely.

## 階段三：主要流程 · Stage 3: Main flow

### 4. 儲存個案 · Save a case

**繁體中文**
> 請依 AGENTS.md 先規劃並等我同意。將新增個案表單接到 SQLite，在 `src/` 的清單及看板讀取同一筆個案資料。用一筆虛構個案測試儲存及重新整理，再從清單或看板選取該個案，確認開啟它自己的時間軸。保留原始檔案，操作限於本機。

**English**
> Follow AGENTS.md and wait for plan approval. Connect the Add case form to SQLite. In `src/`, make the Worklist and Board read the same saved case. Add a fictional case, reload, and select it from each view to check that both open its own Client timeline. Preserve the originals and keep the work local.

### 5. 事件與歷史 · Incidents and history

**繁體中文**
> 請依 AGENTS.md 先規劃並等我同意。依 `index.html` 的新增事件表單，為已儲存的個案新增事件，並在該個案的時間軸依發生時間顯示近期紀錄。新增兩筆不同時間的虛構事件，重新整理後確認最新事件排在前面，並且屬於正確個案。只在 `src/` 實作，操作限於本機。

**English**
> Follow AGENTS.md and wait for plan approval. Use the `index.html` incident form as the design reference. In `src/`, save incidents against the selected case and show its recent history by occurrence time in the Client timeline. Add two fictional incidents at different times, reload, and check that the newest event appears first under the correct case. Keep the work local.

### 6. 檢視結果 · Review outcomes

**繁體中文**
> 請依 AGENTS.md 先規劃並等我同意。按 README.md 的規則及優先順序，在 `src/` 讓清單、看板與時間軸顯示一致的檢視結果及文字原因。用虛構事件檢查綠、黃、紅及資料不完整。另檢查近期變化空白但要求優先檢視仍為紅燈，且看板能清楚辨識資料不完整的個案。操作限於本機。

**English**
> Follow AGENTS.md and wait for plan approval. In `src/`, show the same review label and explanation on the Worklist, Board, and Client timeline using the README.md rules and precedence. Check fictional green, yellow, red, and incomplete cases. Make incomplete cases clear on the Board, and check that a prompt review request with a blank recent-change field is still red. Keep the work local.

## 階段四：補齊與檢查 · Stage 4: Complete and check

### 7. 家系圖 · Genogram

**繁體中文**
> 請依 AGENTS.md 先規劃、等我同意，再使用指定技術及相關技能，在 src 依現有 index.html 的家系圖操作和 README.md UI-Flow 保留並儲存家系圖；保留原始原型。請用虛構資料畫圖、儲存、重新整理並查看個案，確認圖仍可見；不要推送遠端。

**English**
> Follow AGENTS.md: plan and wait for approval. Using the required stack and relevant skills, preserve and save the genogram in src using the existing index.html controls and README.md UI-Flow; preserve the original prototype. Draw with fictional data, save, reload and open the case to check the drawing remains. Do not push remotely.

### 8. 事件照片 · Incident photo

**繁體中文**
> 請依 AGENTS.md 先規劃並等我同意，再用指定技術及相關技能，在 src 依現有 index.html 的照片操作和 README.md UI-Flow，讓事件可選擇性附加照片；保留原始原型。請用虛構圖片新增事件，重新整理後確認照片可見，也確認不附照片仍可儲存；不要推送遠端。

**English**
> Follow AGENTS.md: plan and wait for approval. Using the required stack and relevant skills, support optional incident photos in src following existing index.html controls and README.md UI-Flow; preserve the original. Add an incident with a fictional image, reload and check the photo appears, then check an incident can also save without one. Do not push remotely.

### 9. 輸入與操作檢查 · Input and accessibility

**繁體中文**
> 請依 AGENTS.md 先規劃、等我同意，再用指定技術及相關技能，在 src 檢查現有設計與 README.md UI-Flow 的必要欄位提示、鍵盤操作和可讀的文字標籤，保留原始原型。請嘗試漏填後修正並重試，再重新整理確認成功儲存；用虛構資料，不要推送遠端。

**English**
> Follow AGENTS.md: plan and wait for approval. Using the required stack and relevant skills, check required-field messages, keyboard operation and readable text labels in src against the existing design and README.md UI-Flow; preserve the original. Omit a required field, correct it and retry, then reload to check the save succeeded. Use fictional data and do not push remotely.

## 階段五：完整重測 · Stage 5: End-to-end check

### 10. 從頭驗證 · Clean-run regression

**繁體中文**
> 請依 AGENTS.md 先規劃並等我同意。用乾淨的本機測試資料建立虛構個案與事件，從清單和看板開啟同一個案的時間軸。重新啟動後確認各畫面的個案、結果與原因仍一致。另測沒有事件的狀態，以及近期變化空白但要求優先檢視仍為紅燈的規則。回報每項結果，操作限於本機。

**English**
> Follow AGENTS.md and wait for plan approval. Start with clean local test data. Enter a fictional case and incident, then open the same case timeline from both the Worklist and Board. Restart and confirm the case, review result, and explanation still agree across views. Check the no-incident state and the rule that a blank recent-change field with a prompt review request still gives red. Report each result and keep the work local.

### 選做：下載 CSV · Optional: Download CSV

**繁體中文**
> 請依 AGENTS.md 先規劃並等我同意。從已儲存的個案資料提供 CSV 下載，每筆事件一列，保留個案識別碼、發生時間和相關欄位，排除照片與家系圖。請由你重啟預覽，再用兩筆虛構事件比對個案時間軸與下載內容。

**English**
> Follow AGENTS.md and wait for plan approval. Add a CSV download from the saved case records, with one row per incident, a case identifier, the occurrence time, and relevant fields. Omit photos and genograms. Restart the preview and compare two fictional incidents in the Client timeline with the downloaded rows.
