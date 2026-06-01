# Moosie Teacher Copilot — 課後 30 秒家長溝通系統

> 技術 Review & MVP 落地規劃（2026-06-01）

## 一、核心設計原則

**所有家長訊息必經 Risk Check 流程，不應讓 AI 直接把初稿發給家長。**

### 強制流程

```
老師輸入
  → AI 生成家長訊息
  → Risk Check（privacyRisk / overPromising / tone / mentionsOtherStudent）
  → 若 privacyRisk=high 或 overPromising=true → 禁止發送
  → 產生 suggestedRewrite
  → 老師確認
  → 送出
```

### Risk Check 輸出欄位

| 欄位 | 說明 |
|------|------|
| `privacyRisk` | none / low / high |
| `overPromising` | boolean |
| `tone` | supportive / neutral / cold / blaming |
| `mentionsOtherStudent` | boolean |
| `issues` | 陣列，列出發現的問題 |
| `suggestedRewrite` | 修正後的安全版本 |

---

## 二、Task Router — 三種任務池

admin-task-router.md 應從課後紀錄萃取任務，標出 owner、due、priority。

| 任務池 | 範例 |
|--------|------|
| **Teacher Task** | 下次補 irregular verbs、準備 worksheet |
| **Admin Task** | 補發作業、安排補課、提醒繳費 |
| **Parent Action** | 每天 3 分鐘口說練習、簽回作業本 |

---

## 三、技術建議

### 1. 抽出 core package

現在 CLI 和 LINE demo 各自呼叫 OpenAI API。長期應抽成：

```
/src
  /core
    generateParentSummary()
    checkParentMessageRisk()
    extractAdminTasks()
    diagnoseStudentProgress()
  /adapters
    lineAdapter
    cliAdapter
    notionAdapter
    googleSheetAdapter
```

### 2. Structured outputs / schema validation

- LLM structured output → JSON schema validation → failed 則自動 retry → still failed 則回傳人工修正提示
- 把 schema 從文件層變成 runtime enforcement

### 3. PII scanner 雙層防線

- **開發階段**：pre-commit 掃描 repo，不讓真實個資進入 GitHub
- **使用階段**：runtime 掃描輸入與輸出，不讓敏感資料送進不合規流程

### 4. LINE quick-reply 應優先於複雜後台

老師最可能的場景是課後 30 秒內快速記錄。Quick replies：

- 產生家長摘要
- 檢查訊息風險
- 建立行政任務
- 產生補強練習
- 查看本週黃燈學生

---

## 四、Moosie MVP

**名稱：** Moosie Teacher Copilot｜課後 30 秒家長溝通系統

**目標：** 老師課後輸入一段話，系統自動產生：
1. 內部教學紀錄
2. 家長訊息草稿
3. 風險檢查結果
4. 下次補強任務
5. 行政待辦

### 最小流程範例

**老師 LINE 輸入：**
```
S-005 今天上 reading comprehension，能抓主旨，但細節題容易漏看。作業少一頁，下次補 WH questions。
```

**AI 回傳：**
```
【家長訊息草稿】
本週聚焦閱讀理解，孩子能掌握文章主旨，但細節題仍需要練習慢讀與圈關鍵字。這週在家可請孩子讀完一小段後，用中文先說出 who/what/where，再回到英文句子找答案。

【風險檢查】
privacyRisk: none
overPromising: false
tone: supportive

【老師任務】
下次補 WH questions 細節題練習

【行政任務】
提醒作業少一頁，追蹤下次是否補交
```

---

## 五、優先級結論

**最高優先級不是新增更多 prompt，而是把現有 prompt 串成穩定、可審核、可累積資料的工作流。**

執行順序：
1. 先完成「自然語言教師輸入 → lesson record JSON」
2. 接著強化「家長訊息 → risk check → suggested rewrite」
3. 再把「task router」連到 LINE quick reply 或 Google Sheet
4. 最後才做 dashboard、學生長期趨勢圖、家長週報自動化
