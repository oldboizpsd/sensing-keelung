# 感覺一座城市｜Sensing Keelung

進階介面期末作品｜李宸宇 11110601

全鏡頭互動的雨夜基隆。觀眾不碰滑鼠鍵盤，只用身體在螢幕前停下、經過、伸手、轉頭。照片是我在基隆家附近拍的雨夜街景。

網頁版：https://oldboizpsd.github.io/sensing-keelung/ （電腦版 Chrome，允許相機和麥克風，點一下畫面讓聲音出來）

GitHub Pages 在臺灣有時很慢，所以網頁版的照片、聲音和字體從 jsDelivr 讀另一個素材儲存庫 [sensing-keelung-media](https://github.com/oldboizpsd/sensing-keelung-media)（環境音剪成 4 分鐘、單聲道），辨識模型從 jsDelivr 和 Google 的 CDN 讀。網頁版沒有本機伺服器，天亮的卡片不會存檔、也沒有 QR code，完整體驗請用下面的本機版。

## 怎麼玩

沒有人站在螢幕前時，畫面會顯示操作說明。觀眾走近後，畫面下方會出現圖示和一句提示，告訴他現在可以做什麼；沒做到的話過一陣子會再提醒一次。網頁一打開就會先出現畫面和操作說明，鏡頭、辨識模型和其他照片在背後載入；模型還沒好時，說明最下面會寫「鏡頭準備中」。一輪大約 2–3 分鐘：

| 場景 | 長度 | 互動 |
| --- | --- | --- |
| 雨夜街頭 | 30 秒 | 走動時畫面被拉成雨痕，停下來才對焦、浮出一句小字；手掌伸出來停住可以接雨；揮手擦掉玻璃上的霧；握拳把眼前的畫面收進右邊的格子 |
| 廟口 | 30 秒 | 轉頭聽左右兩邊不同的聲音；食指指著停一下，出現冒熱氣的乾麵；對麥克風吹氣，熱氣散開，浮出氣味字詞和一句回憶 |
| 崁仔頂 | 20 秒 | 一邊是叫賣聲、一邊是海；最後鐵捲門拉下來，兩手一起往上抬把它拉開（8 秒沒抬會自己拉開） |
| 天亮 | — | 回答一個問題：點頭，身影會留在街上給下一位觀眾看到；搖頭，只帶走卡片。接著出現 9:16 卡片和 QR code，40 秒後回到雨夜 |

一直都在：安靜下來時城市的聲音會浮上來，有人講話時收小。沒有麥克風也能玩，乾麵的熱氣 20 秒後會自己散開。

## 給老師：打開這份作品

需要：一臺有鏡頭的電腦、Chrome、[Node.js](https://nodejs.org)（LTS 版）。麥克風可有可無。

1. 雙擊 `啟動.command`，會自動打開 Chrome。第一次問能不能用鏡頭和麥克風，按允許。
   - 繳交的資料夾裡已經附上辨識模型（`public/vendor/`），不需要網路，也不用另外安裝。
   - Mac 如果說「無法打開，因為它來自未識別的開發者」：在檔案上按右鍵 → 打開 → 再按一次打開。
   - 雙擊沒反應，或是用 Windows：打開終端機，進到這個資料夾，輸入 `node server.js`，再用 Chrome 打開 http://localhost:3000 。
2. 站到鏡頭前大約一隻手臂遠，照畫面上的操作說明和提示做。
3. 按 D 可以看鏡頭有沒有抓到人（綠框是主角）。

從 GitHub 下載的版本沒有附模型，第一次雙擊 `啟動.command` 時會自動下載（需要網路，約 45 MB）。

## 怎麼跑

需要 Node.js（LTS）、Chrome 和一顆鏡頭。

**最簡單**：雙擊 `啟動.command`。第一次會自動安裝並下載模型（要網路），之後就不用網路。展場用 `展場模式.command`（全螢幕、自動允許鏡頭和麥克風、聲音自動播）。

**用終端機**：

```bash
npm install
npm run setup   # 把 MediaPipe 和 3 個模型下載到 public/vendor/，只做一次
npm start       # 打開 http://localhost:3000
npm run kiosk   # 展場模式
```

## 技術

- **MediaPipe Tasks Vision**（`tracking.js`）：臉部特徵點鎖定離鏡頭最近的人，算出轉頭和點頭；手勢辨識讀出張手、握拳、食指；人形分割畫出身體輪廓。手勢和人形分割隔一格輪流跑，維持畫面順暢。
- **影格相減**（`motion.js`）：用低解析度畫面算身體動了多少，決定拖影和對焦。手附近的動作不算，擦玻璃時畫面才不會糊掉。
- **WebGL2 著色器**（`renderer.js`、`shaders.js`）：雨痕、對焦、霧玻璃、雨滴、人形裡的街景、天亮的光，都在 GPU 上即時算。
- **Web Audio**（`audio.js`、`mic.js`）：左右聲道跟著頭轉；麥克風用音量和低頻比例分辨吹氣和說話。
- **本機伺服器**（`server.js`）：純 Node.js，沒有套件。存卡片（最多 20 張）、提供手機下載頁；QR code 是自己寫的產生器（`qr.js`），展場不需要網路，手機和電腦在同一個 Wi-Fi 就能掃。

## 檔案

```text
server.js              本機伺服器：靜態檔案、存卡片、手機下載頁
scripts/setup.mjs      下載 MediaPipe 和模型（只做一次）
scripts/kiosk.mjs      展場模式
public/index.html
public/css/main.css
public/js/
  main.js              主程式：每一格讀鏡頭 → 算狀態 → 畫畫面、放聲音
  config.js            所有可以調的數字（靈敏度、秒數、音量）
  content.js           照片、聲音和全部文案
  camera.js            開鏡頭
  tracking.js          MediaPipe：找主角、轉頭、手勢、人形分割
  motion.js            影格相減，算動作量
  renderer.js          WebGL2
  shaders.js           著色器：拖影、對焦、霧、雨、人形
  fog.js               霧玻璃（哪裡被擦掉、多久長回來）
  overlay.js           2D 疊加層：接雨、乾麵熱氣、鐵捲門、氣味字詞
  fragments.js         握拳收集
  audio.js             聲音
  mic.js               麥克風：吹氣、講話、安靜
  ghosts.js            留在街上的路人身影（每天清空）
  ending.js            結尾：點頭／搖頭、合成卡片、上傳、QR code
  qr.js                QR code 產生器
  hints.js             什麼時候出現哪一句提示
  ui.js                畫面上的字：操作說明、提示、細節小字、手的位置
  icons.js             提示和操作說明用的圖示（Phosphor Icons）
  debug.js             除錯畫面
public/assets/photos/  我拍的照片
public/assets/temp/    暫用素材，出處見 TEMP_ASSETS.md
public/assets/fonts/   思源黑體（常用字子集）和授權
public/assets/icons/   圖示的授權
```

## 字體和圖示

- **字體**：全部用思源黑體（Noto Sans TC），重點用 Regular，次要的用 Light。授權是 SIL Open Font License，可以放進專案。只抽出作品裡用到的字，做成 `public/assets/fonts/` 裡的兩個 WOFF 檔（各約 340 KB），展場沒網路、電腦沒裝這套字也能正常顯示。改文案時如果用到新的字，那個字會改用電腦內建的黑體顯示。授權全文在 `public/assets/fonts/OFL.txt`。
- **圖示**：用 Phosphor Icons（regular），MIT 授權。用到的 13 個圖示直接寫在 `public/js/icons.js` 裡，不用連網。授權全文在 `public/assets/icons/LICENSE`。

## 除錯

- **D**：除錯畫面。看得到鏡頭、臉框（綠框是主角）、人形遮罩、動作量、麥克風音量。
- **M**：用滑鼠假裝成觀眾，沒有鏡頭也能測。滑鼠 = 手、按住滑鼠 = 握拳、按住 Shift = 身體在動、`[` `]` = 轉頭、按住 P = 食指、U = 兩手上抬、B = 吹氣、T = 講話、Y = 點頭、H = 搖頭。
- **N**：跳到下一個場景。
