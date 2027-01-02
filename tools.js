/* ============================================================
   MR.K的數位倉庫:上架清單
   之後要上架、下架、改名，只需要改這個檔案。

   上架方法:把下面「範例」整段 { ... }, 複製到 window.TOOLS = [ 的下一行，
   改掉文字，並刪掉每行前面的 //。

   // {
   //   name: "工具名稱",
   //   zone: "網頁工具",        要跟下面 ZONES 的 name 一樣
   //   desc: "一句話說明",
   //   url: "https://script.google.com/macros/s/…/exec",   GAS 部署後的網址
   //   login: false             需要登入 Google 就改成 true
   // },

   注意:這個檔案所有人都看得到，不要放密碼、學生資料或試算表編輯連結。
   ============================================================ */
window.ZONES = [
  { name: "網頁工具", desc: "打開瀏覽器就能用的小工具。" },
  { name: "教學", desc: "操作機器之前，先看這裡。" },
  { name: "收繳件", desc: "線上繳交檔案與資料。" }
];

window.TOOLS = [
  {
    name: "課堂傳檔",
    zone: "網頁工具",
    desc: "上課時把檔案傳到大家的電腦，同一個網路會自動出現。",
    url: "https://kasamikai.github.io/go.html",
    login: false
  },
  {
    name: "協作牆",
    zone: "網頁工具",
    desc: "大家一起貼文字、圖片和連結，還能按讚、留言。",
    url: "https://kasamikai.github.io/board.html",
    login: false
  },
  {
    name: "3D 積木建模",
    zone: "網頁工具",
    desc: "用積木拼出立體作品，可以挖洞、加文字，匯出給 3D 印表機。",
    url: "https://kasamikai.github.io/modeler.html",
    login: false
  },
  {
    name: "3D 展示間",
    zone: "網頁工具",
    desc: "老師開房間，大家一起展出 3D 模型，還能選展示動作。",
    url: "https://kasamikai.github.io/viewer.html",
    login: false
  },
  {
    name: "圖片轉向量",
    zone: "網頁工具",
    desc: "編輯圖片、去背，轉成 SVG 或 DXF，可以拿去雷切。",
    url: "https://kasamikai.github.io/vector.html",
    login: false
  },
  {
    name: "雷切盒產生器",
    zone: "網頁工具",
    desc: "選款式、填尺寸，直接下載木盒的雷切檔。",
    url: "https://kasamikai.github.io/box.html",
    login: false
  },
  {
    name: "向量繪圖",
    zone: "網頁工具",
    desc: "鋼筆、圖形、文字都能畫，存成 SVG 或 DXF，直接拿去切割。",
    url: "https://kasamikai.github.io/draw.html",
    login: false
  },
  {
    name: "影片剪輯",
    zone: "網頁工具",
    desc: "剪接影片和照片，加字幕、配樂、旁白，輸出 MP4。",
    url: "https://kasamikai.github.io/video.html",
    login: false
  },
  {
    name: "電路實驗室",
    zone: "網頁工具",
    desc: "Arduino、ESP32 接線圖、模擬、範例程式和小測驗。",
    url: "https://kasamikai.github.io/circuit.html",
    login: false
  },
  {
    name: "機具教學",
    zone: "教學",
    desc: "雷雕、3D 列印、CNC、裁紙機、貼紙機的操作說明和安全測驗。",
    url: "https://kasamikai.github.io/guide.html",
    login: false
  },
  {
    name: "作品繳交",
    zone: "收繳件",
    desc: "填寫班級、座號、姓名，把作品檔案交給老師。",
    url: "https://kasamikai.github.io/submit.html",
    login: false
  }
];

/* 學生作品區的後台網址:GAS 部署後，把 /exec 結尾的網址貼在引號裡。
   留空白時，作品區只會顯示示範作品，也不能上傳。 */
window.STUDENT_API = "https://script.google.com/macros/s/AKfycbzZVFLXpjMqF6Ohzv4naWzYBhQGeTLUFJwe9y0be5mSYOt7Tph6WmWVbBZ34kgW5C10Xw/exec";
