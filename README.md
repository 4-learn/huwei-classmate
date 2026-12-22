# 虎科同學

> 國立虎尾科技大學 通識｜拍照 → AI 認出虎尾地標 → 說在地故事 → 交給遊客用 LINE 問
> 3 週 × 2 小時｜不用寫程式｜2026 秋季開課（11/23、12/7、12/21）

![課程地圖](assets/img/00-course-map.png)

## 三週內容

| 週 | 主題 | 簡報 | 學生會做的事 |
|---|---|---|---|
| 1 | 看懂 AI 怎麼認東西：特徵 → 注意力 → VLM；相簿就是知識 | [第 1 週](https://docs.google.com/presentation/d/1a9Y9jnsfYv_AigdwbRITWmY_2pSX3adXvirQOR1NxPQ) · [講義](week1/README.md) | 找照片、補相簿、看分數上升 |
| 2 | SKILL：用中文教 AI 做事；Harness（目標、計畫、迴圈、分支） | [第 2 週](https://docs.google.com/presentation/d/1JZrmDa-4dezE31Eg4uye9Ey4BkkxXfYd2IGJsAdbtNc) · [SKILL 範例](week2/skills/) | 叫 AI 上網查、改藍圖、寫故事表、建自己的 skill |
| 3 | 接上 LINE：遊客先自我介紹、後台密語、程式守門 | [第 3 週](https://docs.google.com/presentation/d/1TzuVFhQcXRXY9MM3NWO-9FkLPr0VFa_XrXj1ynWeX4s) | 寫導覽員補充、當遊客、上架口吻、騙倒 BOT |

## 東西放在哪

| 東西 | 位置 |
|---|---|
| 程式（huwei skill、LINE BOT、老師腳本、Apps Script） | [4-learn/huwei-skill](https://github.com/4-learn/huwei-skill) |
| 教材素材（圖卡原始檔、示範照片、講義） | 這個 repo：`assets/`、`week1/`、`week2/` |
| 簡報、故事表、v1 筆記本、v2 相簿 | Google Drive `4-Learn / 虎尾科技大學 / 2026 / 下學期 / 虎科同學` |
| 故事表（地標故事、訪談、修改紀錄） | [虎科同學 v3 故事表](https://docs.google.com/spreadsheets/d/119pAS6GOfOuG-8-Z0whtJMir1UR41_VsgllDkP5N-W8/edit)（任何人可檢視，只有老師能直接編輯） |
| LINE BOT 操作手冊 | [huwei-skill/line/OPS.md](https://github.com/4-learn/huwei-skill/blob/main/line/OPS.md) |
| 學生作品封存 | [archive/2026-fall/](archive/2026-fall/) |
| 舊版（v1：Gemini + Google Sheet） | [4-learn/rag-kit](https://github.com/4-learn/rag-kit)（已封存） |

## 系統架構（2026 秋）

```
學生／老師 ──► 4-learn.4impact.cc（Swarm 站台）──► huwei skill（huwei.mjs）
遊客的 LINE ──► nfu-webhook.4impact.cc/line ──► huwei-line（LINE 程式）──┘
                                                       │
                     相簿（以圖搜圖 CLIP + AI 確認）、故事表、天氣、上網查
```

- 站台和 LINE 用**同一份** huwei：相簿、故事表、學生的 skill、「對不同遊客怎麼講」（`audiences.md`）
- 遊客模式：流程寫死在程式；**後台**（說「進入後台：密語」）才能改故事表、加照片、建 skill、上架口吻
- 密語只存在 LINE 程式那台機器，換密語後站台和 LINE 的通行證同時失效

## 下學期重新部署

照 [huwei-skill 的 README](https://github.com/4-learn/huwei-skill#readme) 和 [OPS.md](https://github.com/4-learn/huwei-skill/blob/main/line/OPS.md)：

1. 開 Swarm 站台，裝 huwei：`git clone https://github.com/4-learn/huwei-skill /tmp/huwei-skill && bash /tmp/huwei-skill/install.sh`
2. 放金鑰：OpenAI、中央氣象署（`data/.cwa_key`）；故事表寫入網址放 LINE 程式那台
3. 開課程模式：`bash /tmp/huwei-skill/course-mode/install.sh`
4. LINE 程式：`sudo bash /srv/huwei-line/run.sh`，`sudo huwei-line passwd` 設密語，`sudo huwei-line on` 切 webhook
5. 要沿用學生作品：把 `archive/2026-fall/` 的 skill 和照片放回去（見該資料夾 README）

## 2026 秋季遇到的事（給下一屆）

- 中文名字的 skill 站台不會載入，一律用英文小寫（`skill-new` 會把關）
- 站台的 Swarm 辦公室說明會把學生帶去開公司，要開「課程模式」
- BOT 會把「與談人」和「訪談內容」看成一段，改故事表後一定要回原文核對
- 借用老師的 LINE 帳號時，用 owner 分流，老師的訊息才不會被學生的 BOT 接走
- LINE 官方帳號不能踢人、webhook 只能一個，課後用「關閉模式」只回固定訊息

---

<sub>圖卡原始檔在 `assets/src/`，用 `node tools/render.mjs`／`render-sq.mjs` 重新產圖。照片來源見 [assets/photos/CREDITS.md](assets/photos/CREDITS.md)、[assets/demo/CREDITS.md](assets/demo/CREDITS.md)。</sub>
