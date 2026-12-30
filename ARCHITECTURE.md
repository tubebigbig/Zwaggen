# Zwaggen 的架構與產品意圖

**供審閱的整理稿** · 依據 v0.2.2（38a5b65）、歷史規格與創作者補充。下文區分產品方向、已觀察的行為及建議。未經決議的方案不構成相容性承諾。

**讓團隊只維護一份可長期使用的 API 契約。** 開發者能在 GUI 組合型別和測試實際服務，也能把同一份文件交給 CLI、CI 與 AI。前端從契約產生型別和 Client，後端可取用 OpenAPI。改動共用型別時，團隊不需要手動同步所有副本。

[歷史決策與落差](docs/architecture/history.md) · [逐份規格導讀](docs/architecture/spec-index.md) · [工程規則](docs/rules/index.md) · [工作清單](docs/TODO.md)

## 依問題閱讀

- 為什麼自訂文件格式？參考 [ADR-001](docs/architecture/decisions/ADR-001.md)。
- 父型別的限制如何影響子型別？參考 [ADR-002](docs/architecture/decisions/ADR-002.md)。
- 怎麼知道更新會不會破壞既有使用者的工作？參考[相容性與資料保護驗收](docs/architecture/compatibility.md)。
- 下一輪先做什麼？參考[產品規劃](docs/roadmap/README.md)和 [Agent 入口](AGENTS.md)。

## 創作者要保留什麼

| 產品方向 | 理由與設計判準 |
|---|---|
| P1 一份來源、P2 契約優先 | 可編輯的 Spec 和存檔後的 .zwag 表達同一份契約。尚未儲存時以當前編輯內容為準。匯入要轉成原生模型，生成檔可重建。若新功能要求手動同步第二份契約，先重新評估。 |
| P3 自主型別、P4 重用與精簡 | 讓人能用 GUI 定義一次、引用多次、只寫差異。保留具名引用、繼承與覆寫。避免把繼承欄位展平寫回每個子型別。檔案更小是設計目標，尚無跨格式基準數字。 |
| P5 多種操作入口 | 人和 AI 都能使用檔案及 CLI。優先讓共同能力可被腳本使用，保留 GUI 的互動體驗。MCP 沒有成為使用產品的前提。不同入口可以有各自的傳輸、儲存及操作功能。 |
| P7 舊使用者能升級 | 先以舊文件開啟、修改、儲存及再開啟的完整旅程驗收。副檔名、文件結構版本、套件版本各自演進。舊格式能解析只是第一步。 |

## 從歷史與討論整理的工程準則

- **P6 保留語意。** 同一有效 JSON 契約和輸入應有一致的驗證結果。生成限制無法精確表示時，建議診斷或拒絕，不能宣稱無損。TypeScript 本身無法驗證執行期字串長度。哪些出口應阻擋仍待決議。
- **P8 保護原始資料、P9 明確版號。** 在記憶體遷移，保留原檔直到使用者儲存。遇未來版號拒讀。升級文件格式和改變既有驗證結果分開評估，即使版號相同也可能破壞下游。
- **契約可以分享，私人狀態有邊界。** 初版明定標記為 secret 的值不隨契約分享。歷史和復原草稿屬本機工作狀態。測試時要實際拆開最終產物來看。**已知缺口**：此版本匯出 ZIP 會把標記為 secret 的值寫進內含的 spec.zwag，分享前請移除機密並檢查內容。
- **生成可以重現。** 在相同版本、選項及輸入下，生成的程式碼應穩定，讓 Git 差異能反映真實修改。穩定排序不能改變有語意的父型別順序。

## 從一個變更走過系統

假設 User 的 name 加上 minLength 5，Admin 繼承 User。編輯器只改 User。若 Admin 未覆寫，讀取有效欄位時才看到新限制。若已有覆寫，須按覆寫後的定義檢查。驗收時把短字串送到 Web、生成的具名 schema 和 inline Client，並另外檢查舊使用者重新生成後會不會開始收到例外。只看型別能否編譯不足以回答這些問題。

| 追查問題 | 程式入口 |
|---|---|
| 文件怎麼開啟、升級、保存？ | [serialize](packages/core/src/schema/serialize.ts) → [migrations](packages/core/src/schema/migrations.ts) → [Spec 與 TypeDef](packages/core/src/schema/types.ts) |
| 共用欄位如何生效？ | [resolveObject](packages/core/src/schema/resolveObject.ts)、[參數解析](packages/core/src/runner/resolveParamFields.ts)、[引用閉包](packages/core/src/codegen/closure.ts) |
| 哪些入口會實際檢查回應？ | [Web 驗證](apps/web/src/validator/validate.ts)、[CLI run](packages/cli/src/commands/run.ts)、[Zod](packages/core/src/codegen/zod.ts)、[Client](packages/core/src/codegen/client.ts) 各有不同責任，差異見演進紀錄。 |
| 哪些資訊會離開裝置？ | [儲存](apps/web/src/ui/AppHeader.tsx)、[匯出選單](apps/web/src/ui/ExportMenu.tsx)、[ZIP](apps/web/src/exporters/bundle.ts)、[請求](packages/core/src/runner/send.ts) |

## 接手與修改

先找本次變更涉及的使用者承諾，再查相關歷史與目前測試。TODO 勾選狀態只用於排程。日期、done 目錄、提交標題都無法單獨證明現況。對不一致之處分別描述原意和實際結果，保留尚無證據的問題。

建議只在改變契約、相容性、分享邊界或跨入口行為時留下簡短決策紀錄。記下當時要解決的問題、選項和代價、最後採用的做法、取代哪項舊決策，以及能反證它的測試。小型介面修正沿用原流程。避免每次迭代都重寫歷史規格。

**尚未選定**驗證引擎、額外 IR、CLI 預設檢查與生成失敗策略。[驗證一致性草案](docs/specs/active/validation-parity.md)描述其中一個候選方案。先證明哪些行為會改變，再決定需要多少新抽象。
