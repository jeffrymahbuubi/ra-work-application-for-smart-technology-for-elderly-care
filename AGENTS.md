# First group project instructions

[繁體中文](#第一組專題操作指引)

This repository is for the Tuesday vibe-coding class. Students are building **Technology 2: AI-Based Traffic-Light Risk Classification System for Older Adults**, a classroom prototype that helps a home care supervisor decide which fictional cases to review first.

## Plan first and delegate · 先規劃，再分工

- Start in **Plan mode** for every new feature or code change, including small fixes. Have the planning subagent inspect the current code and draft the goal, affected files, and how students can test the result. Review the plan with the student and wait for approval before changing code.
- After approval, leave Plan mode and delegate the code changes and verification to the implementation subagent. Delegate Git tasks such as status checks, commits, and pushes to the Git subagent. Plan approval covers implementation. A commit or push needs authorization from the user or the invoked publishing skill.
- 每次新增功能或修改程式碼（包括小修正），都先進入 **Plan 模式**。請規劃代理查看現有程式碼，列出目標、受影響的檔案，以及學生可以怎麼驗證結果。和學生一起確認計畫，獲得同意後再修改程式碼。
- 計畫獲得同意後，離開 Plan 模式，交由實作代理修改並驗證。Git 狀態檢查、提交與推送交由 Git 代理處理。確認計畫即同意實作。提交或推送須由使用者或已呼叫的發布技能授權。

| Work · 工作 | Codex subagent model | Claude Code subagent and model |
| --- | --- | --- |
| Planning · 規劃 | `gpt-6.2-astra` | `class-planner` · Claude Opus 5.5 |
| Implementation · 實作 | `gpt-6.1-terra` | `class-implementer` · Claude Sonnet 5.5 |
| Git · 版本控制 | `gpt-6-luna` | `class-git` · Claude Haiku 5.5 |

In Codex, select the listed model when spawning the subagent. In Claude Code, use the named project subagent so its configuration selects the exact model. If the required mode, subagent, or model is unavailable, explain what is missing and ask before using a different workflow or model.

在 Codex 啟動子代理時，請選用表中的模型。在 Claude Code，請使用表中的專案子代理，由設定檔指定模型。若無法使用指定的模式、代理或模型，請說明原因，並先詢問是否可以改用其他流程或模型。

## App development

- Keep all app development code, images, and other app assets inside this repository's `src/` directory.
- Open the group's existing [index.html](index.html) and use its layout, styling, and controls when building the app under `src/`. Follow the screen order, actions, and branches in the group's [UI-Flow diagram](README.md#ui-flow). Walk through that diagram in the browser to verify the implementation.
- Only the teaching assistant may decide or change the technology stack or update `AGENTS.md`. Students and coding agents should direct proposed changes to the teaching assistant.
- Build the app with plain HTML, CSS, and browser JavaScript. Use Express on Node.js 24 LTS to serve the pages and handle requests from the browser. Use Node's built-in `node:sqlite` to store records in one local SQLite file. Keep the database code under `src/server/`, keep the generated database out of Git, and use fictional records. This setup requires no Docker or database account.
- On Windows, install [nvm-windows](https://docs.nvm-windows.com/install/installers/). Open a new PowerShell window and run `nvm install 24`, `nvm use 24`, and `node -v`. The last command should print `v24.x.x`.
- Read the relevant skill in [`.agents/skills/`](.agents/skills/) before working. Use `jwc-css-layout` and `jwc-css-styling` for CSS, and `jwc-animation` when a simple animation is needed. `jwc-course-notes` contains supporting references.
- Use `fem-javascript` for browser code, `fem-node-api-design` for Express routes and input validation, and `fem-databases` and `kcd-data-modeling-prisma` for planning tables and their relationships. Adapt the examples to this stack. The class uses SQLite directly through `node:sqlite`.

## Development philosophy

- Prefer simple solutions over clever ones.
- Write code that is clear and self-explanatory.
- Build with the long term in mind.

## Build in small steps

- Read [README.md](README.md) for the current scope, sample cases, and expected results. Make the smallest change the student can open and try.
- Keep the review rules easy to find and explain.
- Show each result with a text label and a plain-language reason. Use color as a second cue. Use the README’s rule order so an explicit request for prompt review takes priority and missing information never defaults to green.
- Use fictional cases throughout. Keep the original Word submission intact and local. Keep project files, drafts, and generated assets within this group folder.
- Treat results as review priorities for a human supervisor. Keep the classroom rules clearly labeled as examples. Leave rule changes and decisions about introducing AI to the group.

## Check the result with students

- Open the page as a student would. Try every sample case in the README and check both the label and the explanation. After a change, repeat the affected cases.
- Tell students what to open, click, and expect. If they report a problem, ask for the exact message or the actions that caused it when those details are missing. Explain the likely cause in plain language and make one focused change.

## Student Git workflow

- After testing, open the group's local Git checkout in Codex on `main`. When ready to publish, type `$elderly-care-pr` in chat. The [skill](.agents/skills/elderly-care-pr/SKILL.md) checks the intended changes, commits them as needed, and pushes directly to GitHub's `main`.
- To preview the changes and check for publishing restrictions, type `$elderly-care-pr check`.
- Use the group's GitHub repository as `origin` and a GitHub account with write access for pushing. Keep real case data and the original submission local.

## 第一組專題操作指引

[English](#first-group-project-instructions)

這是週二 vibe-coding 課程的專題儲存庫。學生要製作**技術二：AI 高齡者風險紅黃綠燈分級系統**的課堂原型，讓居家服務督導在虛構個案中練習判斷檢視的優先順序。

### 應用程式開發

- 所有應用程式的開發程式碼、圖片及其他資源都必須放在此儲存庫的 `src/` 資料夾內。
- 先開啟小組現有的 [index.html](index.html)，依照其中的版面、樣式及操作元件，在 `src/` 內開發應用程式。畫面順序、操作及分支須遵循小組的 [UI-Flow 流程圖](README.md#ui-flow)。完成後，在瀏覽器依流程圖實際操作，確認結果符合設計。
- 只有課程助教可以決定或變更技術選型，以及更新 `AGENTS.md`。學生和程式代理若有變更建議，請交由助教決定。
- 使用原生 HTML、CSS 和瀏覽器 JavaScript 開發介面，以 Node.js 24 LTS 上的 Express 提供網頁並處理瀏覽器請求。用 Node 內建的 `node:sqlite` 把紀錄存到本機的一個 SQLite 檔案。資料庫程式碼放在 `src/server/`，產生的資料庫檔案留在本機，不加入 Git。請使用虛構紀錄。這套環境無須安裝 Docker 或申請資料庫帳號。
- Windows 請安裝 [nvm-windows](https://docs.nvm-windows.com/install/installers/)。開啟新的 PowerShell 視窗，依序執行 `nvm install 24`、`nvm use 24` 和 `node -v`。最後應顯示 `v24.x.x`。
- 開始前先讀 [`.agents/skills/`](.agents/skills/) 裡對應的技能。CSS 使用 `jwc-css-layout` 和 `jwc-css-styling`，需要簡單動畫時使用 `jwc-animation`。`jwc-course-notes` 提供補充資料。
- 瀏覽器程式碼參考 `fem-javascript`，Express 路由及輸入驗證參考 `fem-node-api-design`，資料表與關聯參考 `fem-databases` 和 `kcd-data-modeling-prisma`。依照本專題的技術選型調整範例，透過 `node:sqlite` 直接使用 SQLite。

### 開發理念

- 優先採用簡單的解法，避免過度設計。
- 撰寫清楚、容易理解的程式碼。
- 開發時考量長期維護。

### 每次完成一小步

- 先閱讀 [README.md](README.md#ai-高齡者風險紅黃綠燈分級系統)，了解目前範圍、範例個案與預期結果。每次只做一項學生能開啟並試用的改動。
- 讓檢視規則容易找到與解釋。
- 每項結果都要有文字標籤和易懂的原因，並用顏色輔助辨識。依照 README 的規則順序，有明確的優先檢視請求就先處理，資料缺漏時不可預設為綠燈。
- 全程使用虛構個案。保留原始 Word 作業，並將它留在本機。專題檔案、草稿和產生的素材都放在第一組資料夾內。
- 將結果用於協助督導判斷檢視的優先順序。清楚標示課堂規則是示範用，是否修改規則或導入 AI 由小組決定。

### 和學生一起確認結果

- 像學生一樣開啟網頁。用 README 裡的每筆範例確認標籤和原因。修改後，再測試受影響的範例。
- 告訴學生要開啟什麼、點哪裡，以及預期會看到什麼。如果學生遇到問題且資訊不足，請他們提供完整的錯誤訊息或重現問題的操作步驟。用簡單的話解釋可能的原因，再做一項有針對性的修改。

### 學生的 Git 操作流程

- 測試後，在 Codex 開啟本機的小組 Git 專案資料夾，確認目前分支是 `main`。準備好發布時，在對話框輸入 `$elderly-care-pr`。[技能](.agents/skills/elderly-care-pr/SKILL.md) 會檢查這次要發布的修改、視需要建立提交，再推送到 GitHub 的 `main`。
- 如果只想預覽將發布的內容及確認是否有推送限制，請輸入 `$elderly-care-pr check`。
- 確認 `origin` 指向小組的 GitHub 儲存庫，推送時使用有寫入權限的 GitHub 帳號。真實個案資料及原始作業請留在本機。
