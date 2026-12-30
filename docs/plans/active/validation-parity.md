# 驗證一致性實作計畫

依 [設計提案](../../specs/active/validation-parity.md) 分批交付。每批保留可獨立回退的變更。

1. **重現與第一個修復**。用 validation-cases.json 的 length 和 integer 建立參數化測試。每例建立具名 Case 及兩個 GET 200 endpoint，一個 ref、一個 inline。先確認舊碼在短字串與 inline 小數失敗。引入最小 plan、共享 emitter 和 runtime adapter，兩例轉綠才合併。未遷移類別維持舊入口並清楚列出範圍。
2. **擴大覆蓋**。加入其餘四組及每種限制的邊界、交集、pattern 轉義、optional/null、繼承覆寫、前向引用、遞迴與非法 Spec。驗證 SpecIssue 不會被當成資料錯誤。對照舊 Web 的巢狀路徑與錯誤文案。比較同一份 fixture 的 Web bundle 大小與批次耗時，記錄差異後切換 Web。移除重複 switch。
3. **接入 CLI**。加入選用旗標並以本機 HTTP server 測試預設行為、型別不符、未驗證、契約錯誤及額外 assertion 失敗。更新使用文件與相容性說明。
4. **設為持續檢查**。在 .github/workflows/test.yml 納入獨立一致性檢查與屬性分類檢查。試著移除 minLength 和新增未分類欄位，分別確認行為測試和型別檢查會失敗，再還原試驗。全部路徑覆蓋後才宣告一致。

## 測試執行方式

沿用 packages/cli/tests/generate/integration.test.ts 的暫存編譯及本機 HTTP 測試模式。每次執行共用一次鎖版依賴安裝，所有案例共用一批生成檔，先跑 tsc 再匯入。限制輸入為版本庫內的受控 fixture。Web 在自己的 Vitest 專案讀同一份資料，測 adapter 與單次、批次接線，避免 CLI 依賴 Web。

每個值對照 accept/reject，逐一檢查 Web、CaseSchema.safeParse、Client ref、Client inline 與啟用旗標的 CLI。Client 拒絕必須是 Zod 驗證錯誤，網路或匯入失敗直接讓測試失敗。報表包含案例 ID、路徑、預期、實際，禁止記錄真實 API 憑證。首批六組共 18 個值，每條適用路徑逐一計數。另測寬鬆物件解析後的輸出，避免只看成功與否漏掉資料變更。
