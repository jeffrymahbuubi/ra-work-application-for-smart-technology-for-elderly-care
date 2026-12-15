# AI 高齡者風險紅黃綠燈分級系統

[English](#ai-based-traffic-light-risk-classification-system-for-older-adults)

第一組選擇長照提案中的**技術二**。本專題探討臺灣的居家服務督導如何參考個案近期變化、事件通報與服務紀錄，判斷哪些個案需要優先檢視。

## 啟動 ngrok 線上預覽

在 Codex 或 Claude Code 開啟小組的 Git 專案，並使用有小組 GitHub 儲存庫寫入權限的帳號。在對話框貼上這段提示詞。

> 請從 GitHub 的 `main` 分支啟動本儲存庫的 **Classroom preview** GitHub Actions 工作流程。等到執行記錄出現 **Preview ready**，確認 ngrok 連結能開啟，再把網址和預計結束時間給我。

[開啟長照個案檢視台預覽](https://elderly-care-demo.ngrok.app)。連結只在工作流程執行期間有效，包含啟動時間最多 60 分鐘。任何取得連結的人都可開啟，請只使用虛構資料。

**停止預覽時，在同一個對話框貼上這段提示詞。**

> 請取消本儲存庫中正在執行的 **Classroom preview** GitHub Actions 工作流程，停止本組的 ngrok 預覽。確認執行已結束，而且公開網址已無法開啟應用程式。如果有其他預覽正在排隊，請告訴我。如果目前沒有預覽在執行，請告訴我已停止。

## UI-Flow

開啟 [個案檢視台](index.html)，先新增虛構個案，再選擇個案新增事件。點選個案姓名可查看建檔資料、服務項目與近期事件。

```mermaid
flowchart TD
    Ward["個案檢視台"] --> Case["新增虛構個案"]
    Case --> Ward
    Ward --> Event["選擇個案並新增事件"]
    Event --> Detail["查看個案資料、服務與近期紀錄"]
    Ward --> Detail
    Detail --> Event
```

## 督導會看到什麼

| 指標 | 意義 |
| --- | --- |
| 綠燈（例行檢視） | 最新事件未通報近期變化，也未請督導優先檢視。 |
| 黃燈（持續觀察） | 最新事件已通報近期變化。 |
| 紅燈（優先檢視） | 最新事件已請督導優先檢視。 |
| 資料不完整（待補資料） | 最新事件缺少判斷資料，或尚無事件。 |

燈號依發生時間最新的事件判斷。先處理督導優先檢視請求，即使近期變化欄留白也顯示紅燈。其餘情況下，若任一判斷欄位空白則顯示資料不完整。急迫性另外記錄，不影響課堂燈號規則。

## 試用三個介面

1. 用瀏覽器開啟 [index.html](index.html)。選擇「新增個案」，填寫虛構資料、勾選疾病及服務項目，並可繪製家系圖，按「儲存個案」。
2. 選擇「新增事件」，從清單選取個案，輸入事件、生命徵象、紀錄人員與職類。可拍照或選取照片，按「儲存事件」。
3. 在個案檢視台選擇姓名，檢查服務項目、近期紀錄、記錄者、生命徵象、照片與燈號。重新整理頁面後確認資料仍在。

用下列虛構資料檢查燈號和原因。

| 是否通報近期變化 | 是否請督導優先檢視 | 預期結果與原因 |
| --- | --- | --- |
| 否 | 否 | 綠燈（未通報近期變化，也未請督導優先檢視。） |
| 是 | 否 | 黃燈（已通報近期變化。） |
| 否 | 是 | 紅燈（已請督導優先檢視。） |
| 空白 | 否 | 資料不完整（未填寫「是否通報近期變化」。） |
| 空白 | 是 | 紅燈（優先處理督導檢視的請求。） |

此課堂原型將資料、家系圖及照片儲存在使用的瀏覽器中。清除瀏覽器資料會移除紀錄，儲存空間也有限，請使用虛構個案。臨床決策須由專業人員判斷，緊急狀況依既有通報與應變流程處理。

## 檢查或發布修改

1. 在 Codex 開啟本機的小組 Git 專案資料夾，確認目前分支有 [PR 技能檔案](.agents/skills/elderly-care-pr/SKILL.md)。用瀏覽器開啟 `index.html`，重新測試受這次修改影響的範例。
2. 如果只想先看哪些修改會發布，或確認有沒有推送限制，在 Codex 對話框輸入 `$elderly-care-pr check`。
3. 準備好發布時，確認目前分支是 `main`，並在 Codex 對話框輸入 `$elderly-care-pr`。你需要有小組 GitHub 儲存庫的寫入權限。Codex 會視需要建立提交，直接推送到 GitHub 的 `main`，並回報結果。

## 課堂使用的介面設計提示詞

> @elderly-care/ 我們小組決定繼續做 README.md 裡的應用二（技術二）。我們想先設計使用者介面，請用 [@Website Design](plugin://website-design@openai-curated-remote) 提出三種設計方案。
>
> 另外，請把我這次使用的提示詞以英文和繁體中文放進 README.md。

## AI-Based Traffic-Light Risk Classification System for Older Adults

[繁體中文](#ai-高齡者風險紅黃綠燈分級系統)

The first group chose **Technology 2** from its older adult care proposal. The project explores how home care supervisors in Taiwan could use recent changes in a case, reported incidents, and service records to decide which cases to review first.

### Start the live ngrok preview

Open the group repository in Codex or Claude Code and use a GitHub account with write access to the repository. Paste this prompt into the agent chat.

> Start this repository’s **Classroom preview** GitHub Actions workflow from `main`. Wait until the run reports **Preview ready**, verify that the public ngrok link opens, and give me the link and when it will close.

[Open the Elderly Care preview](https://elderly-care-demo.ngrok.app). The link works while the workflow is running, for up to 60 minutes including setup. Anyone with the link can open it. Use fictional data only.

**To stop the preview, paste this prompt into the same agent chat.**

> Stop this group’s ngrok preview by cancelling the active **Classroom preview** GitHub Actions run in this repository. Verify that the run has ended and the public preview URL no longer serves the app. If another preview run is queued, let me know. If no preview is running, tell me it’s already stopped.

### UI-Flow (English)

Open [Review Desk](index.html), add a fictional case, then select that case when recording an incident. Select the person's name in the virtual ward to see their services, records, authors and vital signs.

The latest incident by occurrence time determines the indicator. A prompt review request shows red even when the recent change field is blank. Otherwise, missing classification information shows incomplete, a reported change shows yellow, and neither condition shows green. Urgency is recorded separately.

### Try the classroom prototype

1. Open [index.html](index.html) and choose 新增個案 (Add case). Enter fictional case details, select diagnoses and services, and optionally draw a genogram.
2. Choose 新增事件 (Add incident), select the case, and enter the event, vital signs and recorder. A photo can be captured or selected.
3. Select the case on the review desk to check its services, records, recorder, vital signs, photo and indicator. Reload to confirm the data remains.

The fictional information, genogram and photos are stored in the current browser. Clearing browser data removes them and storage space is limited. The indicators are classroom examples for supervisor review.

| Recent change reported | Prompt supervisor review requested | Expected result |
| --- | --- | --- |
| No | No | Green · Routine review |
| Yes | No | Yellow · Monitor |
| No | Yes | Red · Review promptly |
| Blank | No | Incomplete · Needs information |
| Blank | Yes | Red · Review promptly |

### Check or publish your changes

1. In Codex, open your local copy of the group's Git repository. Check that your branch has the [PR skill file](.agents/skills/elderly-care-pr/SKILL.md). Open `index.html` in a browser and repeat the sample cases affected by your change.
2. To preview what would be published or check for publishing restrictions, type `$elderly-care-pr check` in Codex chat.
3. When ready to publish, make sure your local branch is `main` and type `$elderly-care-pr` in Codex chat. You need write access to the group's GitHub repository. Codex will commit the intended changes if needed, push them directly to GitHub's `main`, and report the result.

### UI design prompt used in class

> @elderly-care/ The group decide to move on with applicaiton 2 as stated in readme.md we want to createa a UI first, use [@Website Design](plugin://website-design@openai-curated-remote) to propose 3 design.
>
> Additionally put on README.md this prompt I used both in english and chinese
