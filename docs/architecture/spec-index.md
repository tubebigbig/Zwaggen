# 規格導讀與來源

基準為 38a5b65 加上工作區的驗證草案。66 份 done、2 份 active。按檔名日期分組，同日排序不表示先後。提交欄為 Git 沿檔案歷史可追到的最早紀錄，僅供定位，不代表上線日期。每列是閱讀線索，並未逐條驗收實作。

回到[架構總覽](../../ARCHITECTURE.md)或查[演進紀錄](history.md)。

## 2026-04-17

| 規格 | 最早紀錄 | 閱讀重點 |
|---|---|---|
| [gen-spec-core](../specs/done/2026-04-17-gen-spec-core.md) | a7fecc2 | 源頭。自訂 JSON 可重開，衍生格式各有損失。後來加入 OpenAPI 匯入與局部匯出 |
| [type-delete-guard-design](../specs/done/2026-04-17-type-delete-guard-design.md) | 6b8bb77 | 型別刪除須考慮引用者。後續 extends 和資料夾操作也要檢查引用 |

## 2026-04-18

| 規格 | 最早紀錄 | 閱讀重點 |
|---|---|---|
| [batch-run-all](../specs/done/2026-04-18-batch-run-all.md) | 45a8969 | 批次執行取用歷史輸入，不能推論 CLI 會用一樣的輸入 |
| [copy-as-curl](../specs/done/2026-04-18-copy-as-curl.md) | 0970f13 | 分享已解析的請求時遮蔽 secret。檢查其他分享出口 |
| [endpoint-tags](../specs/done/2026-04-18-endpoint-tags.md) | addd257 | 用 tags 分組，與後來的實體資料夾維度分開 |
| [fix-web-build](../specs/done/2026-04-18-fix-web-build.md) | aaaf3b9 | 保留 strict TypeScript 檢查，修復建置的歷史背景 |
| [openapi-import](../specs/done/2026-04-18-openapi-import.md) | 65bea1e | 外部文件可轉成原生契約。匯入需揭露轉換限制 |
| [polish-sweep](../specs/done/2026-04-18-polish-sweep.md) | 83200e7 | 多項 UI 修整。局部操作慣例 |
| [request-assertions](../specs/done/2026-04-18-request-assertions.md) | 0a8574b | 狀態碼、延遲及 header 斷言與 body 型別驗證分開 |
| [response-chaining](../specs/done/2026-04-18-response-chaining.md) | 1442203 | 擷取結果會影響後續請求，注意目標變數的 secret 標記 |
| [run-history](../specs/done/2026-04-18-run-history.md) | 5ffee16 | 本機歷史不隨契約提交 |
| [spec-diff](../specs/done/2026-04-18-spec-diff.md) | 1e82e3f | 從消費者角度看變更。比較方式後來再修正 |
| [spec-info-base-url](../specs/done/2026-04-18-spec-info-base-url.md) | a2c08a4 | 共用 baseUrl 屬於契約，和當次輸入分開 |
| [tutorial-docs-site](../specs/done/2026-04-18-tutorial-docs-site.md) | e0bd9d7 | 教學站入口。後續部署方式有改動 |
| [type-examples](../specs/done/2026-04-18-type-examples.md) | 4395611 | example 服務文件和輸入，不能取代驗證限制 |

## 2026-04-19

| 規格 | 最早紀錄 | 閱讀重點 |
|---|---|---|
| [appheader-backdrop-blur](../specs/done/2026-04-19-appheader-backdrop-blur.md) | 904a56f | 浮層與視覺效果的修正，屬 UI 細節 |
| [canonical-stringify-diff](../specs/done/2026-04-19-canonical-stringify-diff.md) | 904a56f | 修正物件鍵排序造成的假差異。勿任意排序有意義的陣列 |
| [ci-cli](../specs/done/2026-04-19-ci-cli.md) | ff0d88a | CI 需要可執行的契約。檢查 run 與 diff 的實際能力 |
| [docs-polish-favicon-seo](../specs/done/2026-04-19-docs-polish-favicon-seo.md) | 7ae2c3e | 文件識別與搜尋呈現 |
| [lang-toggle-button](../specs/done/2026-04-19-lang-toggle-button.md) | c8369ac | 雙語切換的按鈕尺寸 |
| [pwa-offline-docs](../specs/done/2026-04-19-pwa-offline-docs.md) | e2b0fd0 | 離線文件方案，翌日撤回 |
| [release-deploy-flow](../specs/done/2026-04-19-release-deploy-flow.md) | a7c9d08 | 發布與部署流程，現況以 workflows 為準 |
| [typepanel-add-type-race](../specs/done/2026-04-19-typepanel-add-type-race.md) | 904a56f | 改名與新增的事件時序會影響編輯結果 |

## 2026-04-20

| 規格 | 最早紀錄 | 閱讀重點 |
|---|---|---|
| [docs-npm-deploy](../specs/done/2026-04-20-docs-npm-deploy.md) | 2659ba7 | 終端使用者安裝路徑與貢獻流程分離 |
| [drop-docs-pwa](../specs/done/2026-04-20-drop-docs-pwa.md) | 2c6877f | 撤回文件 PWA，原因是舊快取影響更新。與本機契約無衝突 |
| [folders-types-endpoints](../specs/done/2026-04-20-folders-types-endpoints.md) | fb868b6 | 資料夾進入型別識別與引用，對外名稱需考慮碰撞 |
| [responsive-layout](../specs/done/2026-04-20-responsive-layout.md) | 347adac | 小螢幕上的編輯操作 |
| [spec-migration-framework](../specs/done/2026-04-20-spec-migration-framework.md) | 77716bc | 版本鏈與舊型別快照。版本判定不等於完整結構驗證 |
| [type-extension](../specs/done/2026-04-20-type-extension.md) | d566aa6 | 繼承、覆寫、菱形與 strict 的直接依據 |

## 2026-04-21

| 規格 | 最早紀錄 | 閱讀重點 |
|---|---|---|
| [act-warnings](../specs/done/2026-04-21-act-warnings.md) | cf6570c | 消除測試警告，方便辨識真正的失敗 |
| [load-error-modal](../specs/done/2026-04-21-load-error-modal.md) | 692b700 | 解析失敗需能告知使用者 |
| [open-spec-io-errors](../specs/done/2026-04-21-open-spec-io-errors.md) | 04d3151 | 讀檔 I/O 失敗與格式錯誤分開 |

## 2026-04-22

| 規格 | 最早紀錄 | 閱讀重點 |
|---|---|---|
| [codegen](../specs/done/2026-04-22-codegen.md) | d2333b1 | 同一份契約供前後端使用。CLI 限定只適用第一階段 |
| [core-transport-abstraction](../specs/done/2026-04-22-core-transport-abstraction.md) | a644907 | 注入 HTTP transport，隔離執行平台 |
| [dnd-folders-and-extends](../specs/done/2026-04-22-dnd-folders-and-extends.md) | c57a5df | 拖放更改引用與父型別順序，可能改變語意 |
| [load-error-modal-focus](../specs/done/2026-04-22-load-error-modal-focus.md) | 15b7977 | 錯誤視窗的鍵盤焦點 |
| [preserve-openapi-extensions](../specs/done/2026-04-22-preserve-openapi-extensions.md) | a6ebd2b | 保留 operation 層級的 x-*，避免誤稱所有層級無損 |
| [uploadfile-onchange-error](../specs/done/2026-04-22-uploadfile-onchange-error.md) | 1f385ae | 上傳讀取失敗需要傳回呼叫端 |
| [web-open-by-path](../specs/done/2026-04-22-web-open-by-path.md) | 6a2567d | 開啟路徑與啟動錯誤處理 |
| [web-storage-abstraction](../specs/done/2026-04-22-web-storage-abstraction.md) | 02dabf2 | 抽離檔案操作，不代表所有狀態都移入 Core |
| [zwaggen-desktop](../specs/active/2026-04-22-zwaggen-desktop.md)（active） | ed69fd5 | 桌面總綱。保留本機優先及單一契約動機，交付情況見後續切片 |

## 2026-04-23

| 規格 | 最早紀錄 | 閱讀重點 |
|---|---|---|
| [body-ux-files](../specs/done/2026-04-23-body-ux-files.md) | b912da9 | multipart 檔案位置限制，分清型別與實際檔案 |
| [body-ux-overhaul](../specs/done/2026-04-23-body-ux-overhaul.md) | 250b9ae | 多種 body 編碼，舊資料預設 JSON |
| [cache-and-object-query](../specs/done/2026-04-23-cache-and-object-query.md) | 3000298 | 部署快取與 object query 編碼兩項獨立議題 |
| [codegen-v1.1](../specs/done/2026-04-23-codegen-v1.1.md) | b646a8a | 第一輪修正 inline 輸入型別，仍需追蹤回應端 |
| [desktop-electron-scaffold](../specs/done/2026-04-23-desktop-electron-scaffold.md) | 318ca5b | Desktop 的平台接線與原生 HTTP |
| [desktop-hardening](../specs/done/2026-04-23-desktop-hardening.md) | d70a198 | 主程序與 renderer 間的信任邊界 |
| [desktop-packaging](../specs/done/2026-04-23-desktop-packaging.md) | 91538af | 套件交付，不能由此推論已完成簽章 |
| [desktop-recents-and-fileassoc](../specs/done/2026-04-23-desktop-recents-and-fileassoc.md) | 0f220c6 | 近期檔案與關聯，後續副檔名改定 |
| [dnd-polish-and-codegen-v1.2](../specs/done/2026-04-23-dnd-polish-and-codegen-v1.2.md) | 01f481b | inline 物件回應逐步支援，未證明所有限制一致 |
| [docs-and-demo-positioning](../specs/done/2026-04-23-docs-and-demo-positioning.md) | d6104a9 | 區分展示站、安裝版與 Desktop 的使用情境 |
| [params-as-object](../specs/done/2026-04-23-params-as-object.md) | 46a9673 | query 與 headers 以物件或引用重用，是 v7 的資料轉換 |

## 2026-04-24

| 規格 | 最早紀錄 | 閱讀重點 |
|---|---|---|
| [auto-proxy-retry](../specs/done/2026-04-24-auto-proxy-retry.md) | 90d3acc | 使用者決定是否透過代理重試 |
| [codegen-export-popover](../specs/done/2026-04-24-codegen-export-popover.md) | fe04011 | 單項匯出打破所有分享都要附完整契約的假設 |
| [codegen-slice-api](../specs/done/2026-04-24-codegen-slice-api.md) | 257b6ff | 生成移到 Core，部分輸出要帶齊引用閉包 |
| [web-bundled-proxy](../specs/done/2026-04-24-web-bundled-proxy.md) | f969cf3 | 本機 Web 整合代理，早期分開啟動說明需辨別版本 |

## 2026-04-27

| 規格 | 最早紀錄 | 閱讀重點 |
|---|---|---|
| [codegen-live-preview](../specs/done/2026-04-27-codegen-live-preview.md) | 03b1e03 | 全份預覽與局部匯出共用生成路徑 |
| [slice-2a-followups](../specs/done/2026-04-27-slice-2a-followups.md) | 338ad26 | 刪除、複製與 OpenAPI 型別補強 |

## 2026-04-28

| 規格 | 最早紀錄 | 閱讀重點 |
|---|---|---|
| [bundle-folder-split](../specs/done/2026-04-28-bundle-folder-split.md) | 42ebb9a | 切分的是輸出。完整 ZIP 仍含整份契約 |
| [docs-feature-sweep](../specs/done/2026-04-28-docs-feature-sweep.md) | 20ab934 | 教學追上近期功能，留意後續變化 |
| [docs-followup-sweep](../specs/done/2026-04-28-docs-followup-sweep.md) | df10805 | 再補文件，記錄 Markdown、拆分與子資料夾 |
| [file-ext-standardize](../specs/done/2026-04-28-file-ext-standardize.md) | 0b42972 | 原提案與最終提交不同。讀 0b42972 內文最後一段 |
| [folder-row-add-button](../specs/done/2026-04-28-folder-row-add-button.md) | eed9eb4 | 在目標資料夾建立項目 |
| [folder-row-add-subfolder](../specs/done/2026-04-28-folder-row-add-subfolder.md) | 8d17136 | 支援建立巢狀資料夾 |
| [per-endpoint-markdown](../specs/done/2026-04-28-per-endpoint-markdown.md) | 40ae674 | 單端點說明可獨立分享 |
| [save-data-loss-fix](../specs/done/2026-04-28-save-data-loss-fix.md) | 2698650 | 取消、失敗及下載 fallback 的草稿保護 |
| [save-ux-polish](../specs/done/2026-04-28-save-ux-polish.md) | 2698650 | 存檔提示與 Save As，沿用先前資料保護要求 |

## 未定稿

| 規格 | 最早紀錄 | 閱讀重點 |
|---|---|---|
| [validation-parity](../specs/active/validation-parity.md)（active） | 工作區 | 本次對話的驗證提案，IR、Zod、CLI 旗標均未定案 |
