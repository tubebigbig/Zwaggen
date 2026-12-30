# 同一份 API 契約，四條路徑的驗證結果一致

狀態為設計提案。範圍限於已選定 response 型別、成功解析的 JSON 值。首批案例見 [驗收資料](validation-cases.json)，交付順序見 [實作計畫](../../plans/active/validation-parity.md)。

## 使用者可以相信什麼

對同一個有效 Spec 與 JSON 值，Web 單次及批次執行、生成的具名 Zod schema、生成的 Client（含 inline response）、啟用型別檢查的 CLI 都必須給出相同的接受或拒絕判定。不存在對應 response 時顯示「未驗證」。HTTP 錯誤、額外斷言、Spec 不合法與資料不符分開報告。錯誤文案、順序與 TS 靜態型別不屬於判定。禁止隱式轉型。

## 現況與失敗案例

- Web 的 apps/web/src/validator/validate.ts 檢查長度及整數。packages/core/src/codegen/zod.ts 對有 minLength 的字串仍輸出 z.string()。
- packages/core/src/codegen/client.ts 的 zodTypeExpr 另寫一套規則，inline integer 產生 z.number()，部分分支回退到 z.unknown()。只修具名輸出仍會漏掉 inline。
- packages/cli/src/commands/run.ts 使用 evaluateAssertions。舊版 PASS 不能當作已驗證 body 的證據。

## 決策

**共用 Zod 執行語意，保留現有 TypeDef 作為唯一可編輯模型。** 在 core 新增小型、唯讀、僅存於記憶體的驗證 IR。直接用 TypeDef 做兩次遞迴容易再次漏掉規則。完整複製 Spec 則需要同步維護第二套格式。這個 IR 只描述建構 schema 的操作，不儲存 UI、文件或傳輸資訊。磁碟格式不變。

1. compileValidation(spec, root) 只讀取可達型別，回傳 plan 或 SpecIssue。plan 含 root 與具名節點表。以 resolveObject 合併繼承，後面的父型別覆蓋前面，子欄位最後覆蓋。沿用現有 strict 解析結果。ref 保留原始 key，生成變數時才轉義及檢查碰撞。
2. 以共用的 build(plan, backend) 走訪一次規則定義。例子為 integer + min 0 對應 number → int → min(0)，不能以 truthiness 省略 0。操作包含原子值、限制、陣列、物件、optional、union、lazy ref。每個 backend 必須完整實作同一份操作介面。只有 compiler 能讀取 TypeDef 的驗證屬性。
3. runtime backend 在 Web 和 CLI 用 Zod 3 建構 schema 並 safeParse。封裝成獨立入口，避免讓只做 codegen 的人載入執行引擎。保留 Web validate 函式外觀，內部以路徑片段、穩定錯誤代碼與參數回報，交由 adapter 格式化。先量測 bundle 和診斷相容性。禁止在瀏覽器 eval 生成碼。
4. source backend 產生可獨立使用的 Zod 3 程式碼。schemas.ts 和 client.ts 呼叫同一個 emitter，具名引用沿用匯入，inline 也走相同規則。產物只依賴 Zod。所有使用者字串以安全字串常值輸出，regex 用 new RegExp 傳入轉義後的字串。保留部分生成的引用閉包。未知操作直接失敗，禁止 fallback 到 unknown。
5. zwag run 初期以提議的 --validate-response 啟用。保持既有預設與 assertions。啟用後無對應型別視為未驗證且非零退出，資料不符退出 1，契約錯誤退出 2。變更預設另行評估。

## 判定細節

| 情況 | 提議規則 |
|---|---|
| string | JS UTF-16 長度，含上下界，pattern 使用無 flags 的 JS RegExp，enum 與其他限制取交集 |
| number / integer | 有限數值，integer 再要求 Number.isInteger，min/max 含端點，enum 不做轉型 |
| array | minItems/maxItems 含端點，逐項驗證，錯誤保留 index |
| object | 必填檢查自身屬性，optional 允許缺席，null 需明示。strict 拒絕額外欄位，寬鬆模式接受。首版維持 Client 既有 Zod 預設剔除額外欄位的行為，Web 保留原始 body |
| union / literal | 任一分支成功即接受，literal 用精確值。空 union、空 enum、矛盾上下界及無效 regex 為 Spec 錯誤 |
| ref | 遵守 docs/rules/validator-cycles.md，runtime 延遲查詢 spec.types，依值下降。允許 Tree.children[]，拒絕缺失引用、繼承環及不消耗值的 ref/union 環。生成端遞迴使用 z.lazy 及明確型別註記，必須通過 tsc |
| file | 沿用既有 multipart 限制，不能用在 JSON response |

初期每次依當前 Spec 建構，避免快取舊規則。未受信任的 pattern 可能造成長時間阻塞，啟用外部 Spec 前需評估隔離與逾時。Spec diff、OpenAPI 往返、TS 無法表示的動態限制與 HTTP status 選擇策略另案處理。

## 如何阻止下一次偏離

- 對每個 TypeDef kind 建立由 TypeScript mapped type 檢查的屬性分類表，涵蓋每個 key（含 optional），分類為驗證、結構或 metadata。增加 kind、欄位或 IR 操作時，遺漏處理必須讓 typecheck 失敗。metadata 分類須由 reviewer 確認。
- 每個驗證屬性綁定至少一組成功與失敗案例 ID。CI 檢查 ID 存在、實際有執行且無 skip。人工指定預期結果，避免兩端一起出錯仍被判相同。快照只用來檢查輸出格式。
- PR 必須說明舊 Spec、生成碼與 CLI 退出碼的影響。限制變嚴可能使既有 Client 開始拋錯，發版說明需提供重新生成與回退方式。CI 工作流需在分支保護設為必過才會阻擋合併。
