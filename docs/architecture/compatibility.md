# 相容性與資料保護驗收

以使用者的工作流程決定測試範圍。版本鏈細節由[版本規則](../rules/spec-versioning.md)維護。基準與已知缺口見[歷史紀錄](history.md)。

| 變更 | 應能回答的問題 | 已有證據與缺口 |
|---|---|---|
| 文件與遷移 | 舊版內容能否在目前版本修改後再讀取？未來版本是否拒讀？ | [往返測試](../../packages/core/tests/schema/contract-roundtrip.test.ts)涵蓋 v1–v7 合成資料的查詢欄位、回應引用及 v3 起的繼承。[遷移測試](../../packages/core/tests/schema/migrations.test.ts)另查版本鏈。尚缺各版真實發布檔和跨平台開檔測試。 |
| 儲存與復原 | 取消、寫檔失敗、瀏覽器只能下載時，草稿是否留下？ | [Web 儲存測試](../../apps/web/tests/ui/AppHeader.save.test.tsx)。確認檔案成功寫入與發起下載是兩種不同結果。 |
| 分享 | Secret 標記與一般值能保留，而機密實值不會外流嗎？ | [清除函式測試](../../packages/core/tests/schema/secrets.test.ts)只測函式。[ZIP 測試](../../apps/web/tests/exporters/bundle.test.ts)會解壓並檢查機密值。不得拿真實憑證做測試。 |
| 生成與驗證 | 修正限制後哪些舊資料會開始被拒絕？ | [生成重現性](../../packages/cli/tests/generate/determinism.test.ts)與[實際編譯執行](../../packages/cli/tests/generate/integration.test.ts)只覆蓋部分情境。跨入口判定仍待驗收。 |
| 自動化 | 既有腳本能否繼續依退出碼判斷？ | [diff 測試](../../packages/cli/tests/diff.test.ts)。新增 body 驗證是否改變 run 預設尚未決定。 |

## 新格式的驗收步驟

1. 保存前一版的脫敏樣本與人工預期值，記錄來源版本。不要用現行序列化器重新產生歷史基準。
2. 驗證原始輸入未被遷移函式改寫。只改文件名稱，儲存並重開。檢查引用、有效欄位、請求內容及可分享設定。再次存檔應穩定。
3. 對照新舊行為，分開列出結構與語意差異。若舊版讀不回升級後的檔案，說明如何保留原檔並用舊版重開。拒讀未支援的未來文件，避免覆寫。
4. 若沒有改格式卻改變生成結果，提供舊輸入、新結果和下游更新方式。重新生成前保留舊版產物供比較及回退。

## 驗證語意的決策門檻

先以[共同樣本](../specs/active/validation-cases.json)逐筆對照人工預期，再比較 Web、具名 Zod、inline Client、引用 Client。CLI 有執行回應驗證時才列入。未檢查、網路失敗、契約無效和資料不符需分開計數。

若直接走訪 TypeDef 已能共用規則，新增 IR 需要證明它解決了哪個具體問題。選擇引擎前檢查覆寫、嚴格模式、遞迴、錯誤路徑、依賴大小及生成檔能否獨立使用。對無法表達的限制，仍要決定各出口何時拒絕、何時允許附警告匯出。
