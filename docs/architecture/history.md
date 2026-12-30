# 如何判讀 Zwaggen 的演進

[架構總覽](../../ARCHITECTURE.md) · [規格索引](spec-index.md)

以下按問題追蹤 2026 年 4 月的演變。歷史文件回答當時的動機，Git 內文補充實作途中改變的決定，程式和測試回答此版本的行為。三者不符時，不能自行認定最新行為就是創作者的新意圖。

## 從整份契約到多種交付方式

- **4/17 → 4/18**　[最初規格](../specs/done/2026-04-17-gen-spec-core.md) 第 68–71、96–98 行選自訂 JSON，方便 GUI、精細型別及無損重開。翌日[加入 OpenAPI 匯入](../specs/done/2026-04-18-openapi-import.md)降低既有團隊導入成本。外部格式可以是起點。原生文件仍保存完整契約。後來保留的 [x-*](../specs/done/2026-04-22-preserve-openapi-extensions.md) 有層級限制。
- **4/19 → 4/20**　[文件 PWA](../specs/done/2026-04-19-pwa-offline-docs.md) 因更新快取問題[撤回](../specs/done/2026-04-20-drop-docs-pwa.md)。兩份都在 done。這次變動影響文件部署，沒有推翻本機檔案工作流程。
- **4/19 → 4/24**　[CLI](../specs/done/2026-04-19-ci-cli.md) 讓 CI 能消費契約。[生成規格](../specs/done/2026-04-22-codegen.md) 和 [Desktop 總綱](../specs/active/2026-04-22-zwaggen-desktop.md) 都明確要求前後端共用一份來源。Desktop 總綱仍在 active，後續已有平台、打包與強化切片。初版生成限定 CLI，後來 257b6ff 移入 Core，fe04011 接上 Web 局部匯出。平台入口不是產品承諾的邊界。
- **4/24 → 4/28**　最初要求每次匯出附完整原檔，理由是避免失去重開能力。後來 [部分生成](../specs/done/2026-04-24-codegen-slice-api.md) 和 [單端點 Markdown](../specs/done/2026-04-28-per-endpoint-markdown.md) 支援小範圍分享。現行完整 ZIP 才會附原檔。不要因為勾選「依資料夾拆分」就假定 ZIP 只含該資料夾。
- **4/28**　[副檔名規格](../specs/done/2026-04-28-file-ext-standardize.md) 與提交 0b42972 的標題都說 .zwag.json。執行 `git show -s --format=%B 0b42972` 可看到同一提交後段改採 .zwag，優先讓桌面關聯和說明簡單，接受編輯器可能無法自動辨識 JSON。[Web 選檔](../../apps/web/src/storage/file.ts) 仍接受 .json、.zwag、.zwag.json、.zwaggen.json。選檔接受不代表內容有效。

## 型別和舊文件

[4/20 繼承規格](../specs/done/2026-04-20-type-extension.md)、d058aa0 和 [解析測試](../../packages/core/tests/schema/resolveObject.test.ts) 支持以下行為。依宣告順序深度優先走訪，菱形共享祖先只處理一次，後訪的同名欄位整筆取代先前定義，子型別最後覆寫。strict 是整條鏈的 OR。繼承環報錯，與合法的遞迴資料引用分開處理。不要假定 OpenAPI allOf 可以表達所有覆寫，例如父欄位要求 string 而子欄位換成 number 時，交集無法還原最後覆寫。

[版本鏈](../../packages/core/src/schema/migrations.ts) 的前五步以缺省值保留舊意義，只更新版本。v6 → v7 才實際改寫參數形狀。這解釋為何只驗證版號會漏掉重要風險。

| 版本 | 新能力 | 查核依據 |
|---|---|---|
| 1 → 2 | 資料夾，未指定歸根目錄 | a1a8dbb 建立遷移鏈 |
| 2 → 3 | 物件繼承 | fbb9c79 |
| 3 → 4 | Endpoint.extensions | df45be7 |
| 4 → 5 | bodyContentType 和 bodyForm，原預設 JSON | 1105de3 |
| 5 → 6 | multipart 檔案型別 | 5b0958b |
| 6 → 7 | 非空 queryParams、headers 陣列包成物件，空陣列省略，pathParams、bodyForm 保留原形狀 | 028e95d，另見 95dcdba |

[遷移測試](../../packages/core/tests/schema/migrations.test.ts) 覆蓋連續性、部分舊資料和未來版拒讀。建議另用歷史發布檔逐版做開啟、儲存、重開，再對照請求與型別行為。沒有跑過這套矩陣前不保證所有歷史檔案無損。

## 優先處理的落差

1. **分享可能包含機密值。** 38a5b65 上以 emptySpec() 加入一個 secret 為 true 的虛構環境變數。一般儲存路徑 toJSON(stripSecrets(spec)) 不含測試值。buildExportBundle(spec, {}) 解壓後的 spec.zwag 含測試值。建議先補一個讀回整份 ZIP 的回歸測試，驗證秘密被清空、名稱與一般變數保留、記憶體值不變。另查其他輸出。後續修正已在建立 ZIP 前呼叫 stripSecrets，舊 ZIP 不會自動更新。
2. **有效型別和生成結果可能不同。** Web 會檢查 minLength，具名 Zod 字串未輸出此限制。inline integer 在 Client 產生 z.number()。現行 CLI run 檢查請求錯誤與 assertions，不能用 PASS 證明 body 合規。優先用[共同資料](../specs/active/validation-cases.json)對照實際生成碼，再選引擎。
3. **文件相容不保證執行相容。** 修復 minLength 後，舊文件無須改版，重新生成的 Client 卻可能開始拒絕短字串。待決策的是這類修正要如何告知與發布，以及遇到無法忠實轉換的規則時，各輸出要拒絕還是允許明示的部分輸出。
