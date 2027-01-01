/* 主板與元件資料。腳位代號就是板子上印的字 */
const G='GND',seq=(a,b)=>Array.from({length:Math.abs(b-a)+1},(_,i)=>String(a+(b>a?i:-i)));
export const BOARDS={
 uno:{n:'Arduino Uno',v:5,c:'#0b7285',w:150,chip:'ATmega328P',adc:1023,l:['IOREF','RESET','3.3V','5V',G,G,'VIN','A0','A1','A2','A3','A4','A5'],r:['SCL','SDA','AREF',G,...seq(13,8),...seq(7,0)],
  pwm:['3','5','6','9','10','11'],ana:['A0','A1','A2','A3','A4','A5'],i2c:{A4:'SDA',A5:'SCL',SDA:'SDA',SCL:'SCL'},spi:{10:'SS',11:'MOSI',12:'MISO',13:'SCK'},V:'5V',V5:'5V',V3:'3.3V',
  role:{pwm:'9',dig:'2',dig2:'4',ana:'A0',ana2:'A1',sda:'A4',scl:'A5',s1:'8',s2:'9',s3:'10',s4:'11',p1:'9',p2:'10',p3:'11'},note:{0:'上傳程式時會用到，盡量不要接東西。',1:'上傳程式時會用到，盡量不要接東西。',13:'板子上的 LED 也接在這裡。','3.3V':'最多供應 50 mA，不能推動馬達。','5V':'由 USB 或穩壓器供電。'},
  tip:'最適合入門。5V 邏輯，大多數教學模組都能直接接。沒有 Wi-Fi。'},
 nano:{n:'Arduino Nano',v:5,c:'#14508c',w:104,chip:'ATmega328P',adc:1023,l:['13','3.3V','AREF','A0','A1','A2','A3','A4','A5','A6','A7','5V','RST',G,'VIN'],r:['12','11','10','9','8','7','6','5','4','3','2',G,'RST','0','1'],
  pwm:['3','5','6','9','10','11'],ana:['A0','A1','A2','A3','A4','A5','A6','A7'],i2c:{A4:'SDA',A5:'SCL'},spi:{10:'SS',11:'MOSI',12:'MISO',13:'SCK'},inOnly:['A6','A7'],V:'5V',V5:'5V',V3:'3.3V',
  role:{pwm:'9',dig:'2',dig2:'4',ana:'A0',ana2:'A1',sda:'A4',scl:'A5',s1:'8',s2:'7',s3:'6',s4:'5',p1:'9',p2:'10',p3:'11'},note:{0:'RX。上傳程式時會用到。',1:'TX。上傳程式時會用到。',A6:'只能讀類比值，不能當數位腳。',A7:'只能讀類比值，不能當數位腳。'},
  tip:'功能和 Uno 幾乎相同，體積小，可以直接插麵包板。'},
 esp32:{n:'ESP32 DevKit V1',v:3.3,c:'#1b2436',w:118,chip:'ESP-WROOM-32',adc:4095,l:['EN','VP','VN','D34','D35','D32','D33','D25','D26','D27','D14','D12','D13',G,'VIN'],r:['D23','D22','TX0','RX0','D21','D19','D18','D5','TX2','RX2','D4','D2','D15',G,'3V3'],
  num:{VP:36,VN:39,TX0:1,RX0:3,TX2:17,RX2:16},pwm:'out',ana:['VP','VN','D34','D35','D32','D33','D25','D26','D27','D14','D12','D13','D4','D2','D15'],i2c:{D21:'SDA',D22:'SCL'},spi:{D23:'MOSI',D19:'MISO',D18:'SCK',D5:'SS'},inOnly:['VP','VN','D34','D35'],V:'3V3',V5:'VIN',V3:'3V3',
  role:{pwm:'D18',dig:'D4',dig2:'D19',ana:'D34',ana2:'D35',sda:'D21',scl:'D22',s1:'D19',s2:'D18',s3:'TX2',s4:'RX2',p1:'D19',p2:'D18',p3:'TX2'},note:{D12:'開機時要保持低電位，否則可能無法啟動。',D2:'開機腳位，也接著板子上的藍色 LED。',D15:'開機腳位，接元件前先想一下。',D5:'開機腳位。',TX0:'上傳程式時會用到。',RX0:'上傳程式時會用到。',VIN:'接 USB 時是 5V 輸出。',D34:'只能當輸入，沒有內建上拉電阻。',D35:'只能當輸入，沒有內建上拉電阻。',VP:'GPIO 36，只能當輸入。',VN:'GPIO 39，只能當輸入。',TX2:'GPIO 17。',RX2:'GPIO 16。'},
  wifi:['D25','D26','D27','D14','D12','D13','D4','D2','D15'],tip:'有 Wi-Fi 和藍牙，速度快。腳位是 3.3V，接到 5V 訊號可能會燒壞。'},
 esp8266:{n:'NodeMCU ESP8266',v:3.3,c:'#263238',w:118,chip:'ESP-12E',adc:1023,l:['A0','RSV','RSV','SD3','SD2','SD1','CMD','SD0','CLK',G,'3V3','EN','RST',G,'VIN'],r:['D0','D1','D2','D3','D4','3V3',G,'D5','D6','D7','D8','RX','TX',G,'3V3'],
  num:{D0:16,D1:5,D2:4,D3:0,D4:2,D5:14,D6:12,D7:13,D8:15,RX:3,TX:1},keep:1,pwm:['D1','D2','D3','D4','D5','D6','D7','D8'],ana:['A0'],i2c:{D2:'SDA',D1:'SCL'},spi:{D5:'SCK',D6:'MISO',D7:'MOSI',D8:'SS'},bad:['RSV','SD3','SD2','SD1','CMD','SD0','CLK'],V:'3V3',V5:'VIN',V3:'3V3',
  role:{pwm:'D5',dig:'D6',dig2:'D7',ana:'A0',ana2:null,sda:'D2',scl:'D1',s1:'D5',s2:'D6',s3:'D7',s4:'D1',p1:'D5',p2:'D6',p3:'D7'},note:{D3:'開機時不能被拉到低電位。',D4:'開機腳位，也接著板子上的 LED。',D8:'開機時必須是低電位。',D0:'沒有 PWM，也不能做中斷。',A0:'整塊板子唯一的類比輸入。',VIN:'接 USB 時約 5V，不同廠牌可能要用 VU 腳。'},
  tip:'便宜又有 Wi-Fi，但只有一個類比腳。印在板子上的 D5 其實是 GPIO 14。'},
 pico:{n:'Raspberry Pi Pico',v:3.3,c:'#2e7d4f',w:112,chip:'RP2040',adc:1023,l:['GP0','GP1',G,'GP2','GP3','GP4','GP5',G,'GP6','GP7','GP8','GP9',G,'GP10','GP11','GP12','GP13',G,'GP14','GP15'],r:['VBUS','VSYS',G,'3V3_EN','3V3','VREF','GP28',G,'GP27','GP26','RUN','GP22',G,'GP21','GP20','GP19','GP18',G,'GP17','GP16'],
  pwm:'out',ana:['GP26','GP27','GP28'],i2c:{GP4:'SDA',GP5:'SCL'},spi:{GP16:'MISO',GP17:'CS',GP18:'SCK',GP19:'MOSI'},V:'3V3',V5:'VBUS',V3:'3V3',
  role:{pwm:'GP16',dig:'GP17',dig2:'GP18',ana:'GP26',ana2:'GP27',sda:'GP4',scl:'GP5',s1:'GP18',s2:'GP19',s3:'GP20',s4:'GP21',p1:'GP16',p2:'GP17',p3:'GP18'},note:{VBUS:'接 USB 時是 5V 輸出。','3V3_EN':'接到 GND 會關掉電源，平常不要接。',RUN:'接到 GND 會重新啟動。'},
  tip:'腳位多，幾乎每一支都能輸出 PWM。用 Arduino IDE 寫程式要先安裝 Pico 開發板套件。'}
};
export const isV=(b,p)=>['5V','3.3V','3V3','VIN','VBUS','VSYS'].includes(p);
export const isIO=(b,p)=>/^(\d+|A\d|D\d+|GP\d+|VP|VN|[TR]X\d?|S(DA|CL))$/.test(p)&&!(BOARDS[b].bad||[]).includes(p);
export const canPwm=(b,p)=>{const B=BOARDS[b];return isIO(b,p)&&(B.pwm==='out'?!(B.inOnly||[]).includes(p):B.pwm.includes(p))};
export const num=(b,p)=>{const B=BOARDS[b];if(!p)return'?';if(B.keep)return p;if(B.num&&B.num[p]!=null)return String(B.num[p]);if(b==='uno'&&p==='SDA')return'A4';if(b==='uno'&&p==='SCL')return'A5';return p.replace(/^(D|GP)(?=\d)/,'')};

/* 腳位 k:V 邏輯電壓、V5 一定要 5V、G 接地、其餘是訊號角色；t 是訊號需要的能力 */
const sig=(n,role,t,o={})=>({n,role,t,...o}),V={n:'VCC',role:'V'},V5={n:'VCC',role:'V5'},GN={n:'GND',role:'G'};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),T='#0c1a33';
const box=(c,x=14,y=12,w=150,h=96,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,txt=(s,x,y,z=14,c='#fff',a='middle')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${a}" font-weight="700">${s}</text>`;
const screen=(L,bg,fg,x,y,w,h,z=15)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${bg}"/>`+L.map((s,i)=>`<text x="${x+8}" y="${y+z+5+i*(z+6)}" font-size="${z}" fill="${fg}" font-family="Consolas,monospace">${s}</text>`).join('');
const ctl=(k,n,min,max,v,u='',s=1)=>({k,n,min,max,v,u,s}),hold=(k,n)=>({k,n,hold:1,v:0}),tog=(k,n,v=0)=>({k,n,tog:1,v});
const head=(s='')=>s?s+'\n\n':'';
export const CATS=['輸出','開關與輸入','感測器','馬達'];
export const PARTS={
led:{n:'LED',cat:'輸出',d:'電流從長腳（正極）流向短腳（負極）才會發光。一定要串聯電阻，限制電流。',pins:[sig('長腳 +','pwm','pwm',{r:'220Ω'}),{n:'短腳 −',role:'G'}],tips:['長腳接訊號，短腳接 GND。接反不會壞，但不會亮。','不接電阻，LED 或腳位可能燒壞。','用 PWM 腳可以調整亮度。'],
 c:[ctl('b','亮度',0,255,160)],draw:s=>`${s.on?`<circle cx="90" cy="52" r="${34+s.b/9}" fill="#ff5a4d" opacity="${s.b/255*.35}"/>`:''}<path d="M62 78V52a28 28 0 0 1 56 0v26z" fill="${s.on?`rgb(${150+s.b*.41|0},${60+s.b*.2|0},60)`:'#9c3a34'}"/><rect x="56" y="76" width="68" height="9" rx="3" fill="#7c2a25"/><path d="M78 85v22M102 85v15" stroke="#8a94a6" stroke-width="5"/>`,ser:s=>'亮度 '+s.b,
 code:p=>`const int LED = ${p('pwm')};

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  // 慢慢變亮
  for (int b = 0; b <= 255; b += 5) {
    analogWrite(LED, b);
    delay(20);
  }
  // 慢慢變暗
  for (int b = 255; b >= 0; b -= 5) {
    analogWrite(LED, b);
    delay(20);
  }
}`},
rgb:{n:'RGB LED',cat:'輸出',d:'一顆裡面有紅、綠、藍三個 LED，調整比例就能混出各種顏色。這裡用的是共陰極。',pins:[sig('R','p1','pwm',{r:'220Ω'}),sig('G','p2','pwm',{r:'220Ω'}),sig('B','p3','pwm',{r:'220Ω'}),{n:'共陰 −',role:'G'}],tips:['最長的腳是共用腳。共陰極接 GND，共陽極接電源。','三個顏色各要一個電阻。'],
 c:[ctl('r','紅',0,255,40),ctl('g','綠',0,255,200),ctl('b','藍',0,255,220)],draw:s=>{const c=s.on?`rgb(${s.r},${s.g},${s.b})`:'#c9d1dd';return`${s.on?`<circle cx="90" cy="50" r="48" fill="${c}" opacity=".3"/>`:''}<path d="M62 78V50a28 28 0 0 1 56 0v28z" fill="${c}" stroke="#8a94a6" stroke-width="2"/><rect x="56" y="76" width="68" height="8" rx="3" fill="#b9c2d0"/><path d="M69 84v16M83 84v24M97 84v16M111 84v16" stroke="#8a94a6" stroke-width="4"/>`},ser:s=>`R ${s.r}  G ${s.g}  B ${s.b}`,
 code:p=>`const int R = ${p('p1')};
const int G = ${p('p2')};
const int B = ${p('p3')};

void color(int r, int g, int b) {
  analogWrite(R, r);
  analogWrite(G, g);
  analogWrite(B, b);
}

void setup() {
  pinMode(R, OUTPUT);
  pinMode(G, OUTPUT);
  pinMode(B, OUTPUT);
}

void loop() {
  color(255, 0, 0);    delay(700);  // 紅
  color(0, 255, 0);    delay(700);  // 綠
  color(0, 0, 255);    delay(700);  // 藍
  color(255, 160, 0);  delay(700);  // 橘黃
}`},
buzzer:{n:'無源蜂鳴器',cat:'輸出',d:'送出不同頻率的方波，就能發出不同音高。',pins:[sig('S','pwm','dig'),{n:'−',role:'G'}],tips:['無源蜂鳴器要用 tone() 才會響。有源蜂鳴器通電就響，但不能變音高。'],
 c:[ctl('f','頻率',131,1047,440,' Hz')],draw:s=>`<circle cx="90" cy="60" r="44" fill="#1b2436"/><circle cx="90" cy="60" r="9" fill="#0a0f18"/>${s.on?[56,66,76].map(r=>`<path d="M${90+r*.7} ${60-r*.7}A${r} ${r} 0 0 1 ${90+r*.7} ${60+r*.7}" fill="none" stroke="#1f62f2" stroke-width="3" opacity="${1.5-r/60}"/>`).join(''):''}`,ser:s=>s.f+' Hz',
 code:p=>`const int BUZZER = ${p('pwm')};
int song[] = {262, 294, 330, 349, 392, 440, 494, 523};  // Do Re Mi...

void setup() {
  pinMode(BUZZER, OUTPUT);
}

void loop() {
  for (int i = 0; i < 8; i++) {
    tone(BUZZER, song[i]);
    delay(300);
    noTone(BUZZER);
    delay(50);
  }
  delay(1000);
}`},
relay:{n:'繼電器模組',cat:'輸出',d:'用小電流控制大電流的開關。訊號端和負載端彼此隔離。',pins:[sig('IN','dig','dig'),GN,V5],tips:['教學時請只接電池或低電壓負載。不要讓學生接家用 110V 電源。','很多模組是低電位觸發，寫 LOW 才會吸合。這裡的程式就是這種。'],
 c:[tog('a','吸合',1)],draw:s=>{const a=s.on&&s.a;return box('#1456a0')+`<rect x="30" y="26" width="74" height="60" rx="4" fill="#4a90e2"/>${txt('繼電器',67,62,15)}<circle cx="128" cy="34" r="6" fill="${a?'#ff4d4d':'#3a5575'}"/><path d="M116 92L${a?136:128} ${a?92:74}" stroke="#ffd34d" stroke-width="5"/><circle cx="114" cy="92" r="5" fill="#fff"/><circle cx="142" cy="92" r="5" fill="#fff"/>`},ser:s=>s.a?'繼電器吸合，負載通電':'繼電器放開，負載斷電',
 code:p=>`const int RELAY = ${p('dig')};

void setup() {
  pinMode(RELAY, OUTPUT);
  digitalWrite(RELAY, HIGH);  // 低電位觸發，先關閉
}

void loop() {
  digitalWrite(RELAY, LOW);   // 吸合，負載通電
  delay(2000);
  digitalWrite(RELAY, HIGH);  // 放開，負載斷電
  delay(2000);
}`},
ws:{n:'WS2812 燈條',cat:'輸出',d:'每顆燈都能單獨控制顏色，只需要一條訊號線。',pins:[sig('DIN','dig','dig',{r:'330Ω'}),V5,GN],lib:'Adafruit NeoPixel',tips:['注意箭頭方向，訊號從 DIN 進去。','全白時每顆最多約 60 mA。超過 8 顆請用外接 5V 電源，並把 GND 接在一起。'],warn33:'WS2812 用 5V 供電時，3.3V 訊號可能不夠高，燈會亂閃。燈條第一顆靠近板子通常可用，不穩定時請加電位轉換器。',
 c:[ctl('h','色相',0,360,190),ctl('n','亮幾顆',0,8,8)],draw:s=>`<rect x="6" y="40" width="172" height="36" rx="5" fill="#f4f6fa" stroke="#b9c2d0"/>`+Array.from({length:8},(_,i)=>{const o=s.on&&i<s.n,c=`hsl(${(s.h+i*22)%360} 90% 55%)`;return`${o?`<circle cx="${18+i*21}" cy="58" r="15" fill="${c}" opacity=".3"/>`:''}<rect x="${10+i*21}" y="50" width="16" height="16" rx="3" fill="${o?c:'#d5dbe6'}"/>`}).join(''),ser:s=>s.n+' 顆亮',
 code:p=>`#include <Adafruit_NeoPixel.h>

const int PIN = ${p('dig')};
const int COUNT = 8;
Adafruit_NeoPixel strip(COUNT, PIN, NEO_GRB + NEO_KHZ800);

void setup() {
  strip.begin();
  strip.setBrightness(60);  // 不要太亮，省電也護眼
}

void loop() {
  for (long hue = 0; hue < 65536; hue += 512) {
    strip.rainbow(hue);     // 整條彩虹
    strip.show();
    delay(15);
  }
}`},
oled:{n:'OLED 螢幕 0.96 吋',cat:'輸出',d:'128 × 64 的小螢幕，用 I2C 只要兩條訊號線。',pins:[GN,V,sig('SCL','scl','scl'),sig('SDA','sda','sda')],lib:'Adafruit SSD1306、Adafruit GFX',tips:['位址通常是 0x3C。畫面全黑時，先檢查 SDA 和 SCL 有沒有接反。','不同廠牌的 VCC 和 GND 順序可能相反，接之前先看板子上的字。'],
 c:[ctl('t','顯示的數字',0,100,26)],draw:s=>box('#123a6b')+screen(s.on?['MR.K Lab','Value: '+s.t]:[],'#05080f','#7fd6ff',28,26,122,66,16),ser:s=>'螢幕顯示 '+s.t,
 code:p=>`#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

Adafruit_SSD1306 oled(128, 64, &Wire, -1);

void setup() {
${p.wire}  oled.begin(SSD1306_SWITCHCAPVCC, 0x3C);
  oled.setTextColor(SSD1306_WHITE);
}

void loop() {
  oled.clearDisplay();
  oled.setTextSize(2);
  oled.setCursor(0, 0);
  oled.println("MR.K Lab");
  oled.print("Sec: ");
  oled.println(millis() / 1000);
  oled.display();
  delay(200);
}`},
lcd:{n:'LCD1602 I2C',cat:'輸出',d:'可以顯示兩行，每行 16 個英文字或數字。',pins:[GN,V5,sig('SDA','sda','sda',{lv:1}),sig('SCL','scl','scl',{lv:1})],lib:'LiquidCrystal I2C',tips:['有背光但沒有字時，用螺絲起子轉背面的藍色旋鈕調對比。','位址通常是 0x27 或 0x3F。','不能直接顯示中文。'],warn33:'這個模組用 5V 供電時，I2C 訊號也會被拉到 5V。接 3.3V 主板請加電位轉換器，或改用 3.3V 供電的 OLED。',
 c:[ctl('t','溫度',0,50,25)],draw:s=>box('#2e7d4f')+screen(s.on?['Hello MR.K!','Temp: '+s.t+' C']:[],s.on?'#3f6fe0':'#42506b','#fff',24,32,130,54,15),ser:s=>'第二行 Temp: '+s.t+' C',
 code:p=>`#include <Wire.h>
#include <LiquidCrystal_I2C.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);

void setup() {
${p.wire}  lcd.init();
  lcd.backlight();
  lcd.print("Hello MR.K!");
}

void loop() {
  lcd.setCursor(0, 1);        // 第 2 行第 1 格
  lcd.print("Sec: ");
  lcd.print(millis() / 1000);
  delay(200);
}`},
button:{n:'按鈕',cat:'開關與輸入',d:'按下時接通，放開就斷開。用主板內建的上拉電阻，就不必另外接電阻。',pins:[sig('腳 1','dig','pull'),{n:'腳 2',role:'G'}],tips:['INPUT_PULLUP 會讓平常是 HIGH，按下變成 LOW，和直覺相反。','四腳按鈕的同側兩腳本來就相通，接對角線最保險。','按下瞬間訊號會抖動，程式用 delay(20) 簡單處理。'],
 c:[hold('p','按住按鈕')],draw:s=>`<rect x="48" y="18" width="84" height="84" rx="8" fill="#2a3446"/><circle cx="90" cy="60" r="${s.p?25:29}" fill="${s.p?'#1f62f2':'#e5484d'}"/><path d="M48 32H30M48 88H30M132 32h18M132 88h18" stroke="#b9c2d0" stroke-width="6"/>`,ser:s=>s.p?'LOW，按下':'HIGH，放開',
 code:p=>`const int BUTTON = ${p('dig')};

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);  // 使用內建上拉電阻
  Serial.begin(115200);
}

void loop() {
  if (digitalRead(BUTTON) == LOW) {  // 按下是 LOW
    Serial.println("按下");
  } else {
    Serial.println("放開");
  }
  delay(20);
}`},
slide:{n:'滑動開關',cat:'開關與輸入',d:'撥到哪一邊就停在哪一邊，適合當電源或模式切換。',pins:[sig('中間腳','dig','pull'),{n:'側邊腳',role:'G'}],tips:['中間是共用腳，會和其中一側接通。','也可以串在電池正極，直接當總開關。'],
 c:[tog('p','撥到 ON')],draw:s=>`<rect x="26" y="34" width="128" height="46" rx="6" fill="#c9d1dd"/><rect x="44" y="45" width="92" height="24" rx="4" fill="#1b2436"/><rect x="${s.p?92:46}" y="38" width="42" height="38" rx="5" fill="#f4f6fa" stroke="#8a94a6"/><path d="M52 80v20M90 80v20M128 80v20" stroke="#8a94a6" stroke-width="5"/>`,ser:s=>s.p?'ON':'OFF',
 code:p=>`const int SW = ${p('dig')};

void setup() {
  pinMode(SW, INPUT_PULLUP);
  Serial.begin(115200);
}

void loop() {
  bool on = digitalRead(SW) == LOW;
  Serial.println(on ? "ON" : "OFF");
  delay(200);
}`},
touch:{n:'觸控開關 TTP223',cat:'開關與輸入',d:'手指靠近時電容改變，不用按壓就能觸發。',pins:[GN,sig('I/O','dig','dig'),V],tips:['隔著薄木板或壓克力也能感應，可以藏在作品裡。'],
 c:[hold('p','用手指碰觸')],draw:s=>box('#a8322c')+`<circle cx="90" cy="60" r="30" fill="none" stroke="#fff" stroke-width="3"/><circle cx="90" cy="60" r="20" fill="${s.p?'#8ff0ea':'#c95750'}"/><circle cx="146" cy="28" r="5" fill="${s.on&&s.p?'#5dff6a':'#5a1a17'}"/>`,ser:s=>s.p?'HIGH，碰到了':'LOW',
 code:p=>`const int TOUCH = ${p('dig')};

void setup() {
  pinMode(TOUCH, INPUT);
  Serial.begin(115200);
}

void loop() {
  if (digitalRead(TOUCH) == HIGH) {
    Serial.println("碰到了");
  }
  delay(100);
}`},
pot:{n:'可變電阻（旋鈕）',cat:'開關與輸入',d:'轉動旋鈕會改變中間腳的電壓，讓主板讀到連續變化的數值。',pins:[{n:'一側',role:'V'},sig('中間','ana','ana'),{n:'另一側',role:'G'}],tips:['兩側接反只會讓方向相反，不會壞。','中間腳不要接到電源，否則轉到底可能短路。'],
 c:[ctl('p','旋鈕位置',0,100,50,' %')],draw:s=>{const a=(s.p/100*270-225)*Math.PI/180;return`<rect x="46" y="16" width="88" height="88" rx="10" fill="#1456a0"/><circle cx="90" cy="60" r="33" fill="#f4f6fa"/><path d="M90 60L${90+27*Math.cos(a)} ${60+27*Math.sin(a)}" stroke="#1f62f2" stroke-width="7" stroke-linecap="round"/>`},ser:(s,b)=>{const a=Math.round(s.p/100*b.adc);return`讀值 ${a}，約 ${(s.p/100*b.v).toFixed(2)} V`},
 code:(p,b)=>`const int POT = ${p('ana')};

void setup() {
  Serial.begin(115200);
}

void loop() {
  int value = analogRead(POT);            // 0 到 ${b.adc}
  float volt = value * ${b.v.toFixed(1)} / ${b.adc};
  Serial.print(value);
  Serial.print("  ");
  Serial.println(volt);
  delay(200);
}`},
joy:{n:'搖桿模組',cat:'開關與輸入',d:'兩個可變電阻加一個按鈕，可以讀出 X、Y 方向。',pins:[GN,{n:'+5V',role:'V'},sig('VRx','ana','ana'),sig('VRy','ana2','ana'),sig('SW','dig','pull')],tips:['放開時的數值大約在中間，不會剛好是一半，程式要留一點容許範圍。','3.3V 主板的「+5V」腳請接 3.3V，輸出才不會過高。'],
 c:[ctl('x','左右',0,100,50,' %'),ctl('y','上下',0,100,50,' %'),hold('p','按下搖桿')],draw:s=>box('#1b2436')+`<circle cx="90" cy="60" r="40" fill="#33414f"/><circle cx="${90+(s.x-50)*.4}" cy="${60+(s.y-50)*.4}" r="${s.p?20:23}" fill="#0a0f18" stroke="#5b6b80" stroke-width="3"/>`,ser:(s,b)=>`X ${Math.round(s.x/100*b.adc)}  Y ${Math.round(s.y/100*b.adc)}  ${s.p?'按下':''}`,
 code:(p,b)=>`const int VRX = ${p('ana')};
${p('ana2')!=='?'?`const int VRY = ${p('ana2')};\n`:'// 這塊主板只有一個類比腳，只能讀 X 方向\n'}const int SW = ${p('dig')};

void setup() {
  pinMode(SW, INPUT_PULLUP);
  Serial.begin(115200);
}

void loop() {
  int x = analogRead(VRX);
${p('ana2')!=='?'?'  int y = analogRead(VRY);\n':'  int y = 0;\n'}  bool pressed = digitalRead(SW) == LOW;
  Serial.print(x);
  Serial.print("  ");
  Serial.print(y);
  Serial.println(pressed ? "  按下" : "");
  delay(150);
}`},
ldr:{n:'光敏電阻',cat:'感測器',d:'光線越亮，電阻越小。要和固定電阻組成分壓電路，才能讀到電壓變化。',pins:[{n:'光敏 一端',role:'V'},sig('光敏 另一端','ana','ana'),{n:'和上面同一點',role:'G',r:'10kΩ'}],tips:['光敏電阻的另一端同時接訊號腳和 10kΩ 電阻，電阻再接到 GND。','這種接法越亮數值越大。兩個電阻對調就會相反。'],
 c:[ctl('l','環境亮度',0,100,60,' %')],draw:s=>`<circle cx="90" cy="60" r="44" fill="#ffd34d" opacity="${s.l/130}"/><circle cx="90" cy="60" r="32" fill="#f2d9a8" stroke="#b9814f" stroke-width="3"/><path d="M68 48h40q6 0 6 6t-6 6H74q-6 0-6 6t6 6h38" fill="none" stroke="#c0392b" stroke-width="5"/>`,ser:(s,b)=>{const r=2e5*Math.pow(10,-s.l/36)+300;return'讀值 '+Math.round(b.adc*1e4/(1e4+r))},
 code:(p,b)=>`const int LDR = ${p('ana')};

void setup() {
  Serial.begin(115200);
}

void loop() {
  int light = analogRead(LDR);   // 0 到 ${b.adc}，越亮越大
  Serial.print(light);
  if (light < ${Math.round(b.adc*.3)}) {
    Serial.println("  天黑了，該開燈");
  } else {
    Serial.println("  夠亮");
  }
  delay(300);
}`},
dht:{n:'溫濕度 DHT11',cat:'感測器',d:'同時量測溫度和濕度，用一條訊號線傳回數位資料。',pins:[sig('DATA','dig','dig'),V,GN],lib:'DHT sensor library（Adafruit）',tips:['至少隔 2 秒讀一次，讀太快會失敗。','三腳模組已經有上拉電阻。四腳裸件要在 DATA 和 VCC 之間加 10kΩ。','不同廠牌的腳位順序不同，請看板子上的字。'],
 c:[ctl('t','溫度',0,50,26,' °C'),ctl('h','濕度',20,90,65,' %')],draw:s=>box('#1b2436',34,8,112,104)+`<rect x="48" y="16" width="84" height="88" rx="5" fill="#4aa3e0"/>`+Array.from({length:20},(_,i)=>`<rect x="${56+i%4*18}" y="${24+(i/4|0)*16}" width="13" height="9" rx="2" fill="#2b7fb8"/>`).join(''),ser:s=>`溫度 ${s.t} °C，濕度 ${s.h} %`,
 code:p=>`#include <DHT.h>

DHT dht(${p('dig')}, DHT11);

void setup() {
  Serial.begin(115200);
  dht.begin();
}

void loop() {
  float t = dht.readTemperature();
  float h = dht.readHumidity();
  if (isnan(t) || isnan(h)) {
    Serial.println("讀取失敗，請檢查接線");
  } else {
    Serial.print(t);
    Serial.print(" C  ");
    Serial.print(h);
    Serial.println(" %");
  }
  delay(2000);   // 至少間隔 2 秒
}`},
sonar:{n:'超音波 HC-SR04',cat:'感測器',d:'發出聲波，計算回音的時間，就能換算距離。',pins:[V5,sig('Trig','s1','dig'),sig('Echo','s2','dig',{lv:1}),GN],tips:['可量約 2 到 400 公分。太近、太斜或柔軟的表面會量不準。','聲音每秒約走 343 公尺。回音時間要除以 2，因為聲音走了來回。'],warn33:'Echo 會輸出 5V，不能直接接 3.3V 主板。請用 1kΩ 和 2kΩ 分壓：Echo 接 1kΩ，再接訊號腳；訊號腳另外接 2kΩ 到 GND。',
 c:[ctl('d','物體距離',2,200,40,' cm')],draw:s=>box('#1456a0',8,30,164,62)+[50,130].map(x=>`<circle cx="${x}" cy="60" r="27" fill="#c9d1dd"/><circle cx="${x}" cy="60" r="19" fill="#4a5568"/>`).join('')+txt('T',50,66,15)+txt('R',130,66,15)+`<path d="M90 ${26-Math.min(18,s.d/11)}v-4" stroke="#1f62f2" stroke-width="4"/>`+txt(s.d+' cm',90,20,15,T),ser:s=>`回音 ${Math.round(s.d*58.3)} 微秒，距離 ${s.d} cm`,
 code:p=>`const int TRIG = ${p('s1')};
const int ECHO = ${p('s2')};

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  Serial.begin(115200);
}

void loop() {
  // 發出 10 微秒的觸發訊號
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);

  long us = pulseIn(ECHO, HIGH, 30000);  // 等回音，最多 30 毫秒
  float cm = us * 0.0343 / 2;            // 來回要除以 2
  Serial.print(cm);
  Serial.println(" cm");
  delay(200);
}`},
pir:{n:'人體紅外線 PIR',cat:'感測器',d:'偵測會移動的熱源，常用在自動感應燈。',pins:[V5,sig('OUT','dig','dig'),GN],tips:['通電後要等 30 到 60 秒暖機，這段時間會誤判。','兩個旋鈕分別調整靈敏度和維持時間。','訊號是 3.3V，可以直接接 ESP32。'],
 c:[hold('p','讓人走過')],draw:s=>box('#2e7d4f')+`<circle cx="90" cy="60" r="38" fill="#f4f6fa" stroke="#c9d1dd" stroke-width="3"/><path d="M58 60h64M64 42h52M64 78h52M90 24v72" stroke="#c9d1dd" stroke-width="2"/>${s.on&&s.p?'<circle cx="90" cy="60" r="38" fill="#ff5a4d" opacity=".35"/>':''}`,ser:s=>s.p?'HIGH，有人經過':'LOW，沒有動靜',
 code:p=>`const int PIR = ${p('dig')};

void setup() {
  pinMode(PIR, INPUT);
  Serial.begin(115200);
  Serial.println("暖機中，請等 30 秒");
  delay(30000);
}

void loop() {
  if (digitalRead(PIR) == HIGH) {
    Serial.println("有人經過");
  }
  delay(200);
}`},
soil:{n:'土壤濕度',cat:'感測器',d:'量測土壤的含水程度，可以做自動澆水。這裡用不容易生鏽的電容式。',pins:[GN,V,sig('AOUT','ana','ana')],tips:['電容式越濕數值越小，和直覺相反。','不同土壤差很多。先記下全乾和泡水的數值，再訂標準。','插入深度不要超過板子上的線，電路部分不能碰水。'],
 c:[ctl('w','土壤濕度',0,100,45,' %')],draw:s=>`<path d="M20 70h140v42H20z" fill="hsl(28 ${30+s.w*.25}% ${46-s.w*.2}%)"/><path d="M76 6h28v82l-14 16-14-16z" fill="#1b2436"/><path d="M78 46h24" stroke="#fff" stroke-width="2"/>`,ser:(s,b)=>{const r=Math.round(b.adc*(.66-.34*s.w/100));return`讀值 ${r}，${s.w<35?'太乾，該澆水':'水分足夠'}`},
 code:(p,b)=>`const int SOIL = ${p('ana')};
const int DRY = ${Math.round(b.adc*.66)};   // 放在空氣中的讀值，請自己量
const int WET = ${Math.round(b.adc*.32)};   // 泡在水裡的讀值，請自己量

void setup() {
  Serial.begin(115200);
}

void loop() {
  int raw = analogRead(SOIL);
  int percent = constrain(map(raw, DRY, WET, 0, 100), 0, 100);
  Serial.print(percent);
  Serial.println(percent < 35 ? " %  太乾，該澆水" : " %  水分足夠");
  delay(1000);
}`},
mic:{n:'聲音感測 KY-037',cat:'感測器',d:'用麥克風偵測音量，可以做拍手開燈。',pins:[sig('AO','ana','ana'),GN,V],tips:['轉動旋鈕可以調整靈敏度。','它只能判斷大小聲，不能錄音或辨識說話內容。'],
 c:[ctl('v','音量',0,100,20,' %')],draw:s=>box('#a8322c')+`<circle cx="66" cy="60" r="26" fill="#c9d1dd"/><circle cx="66" cy="60" r="18" fill="#4a5568"/>`+[0,1,2,3,4].map(i=>{const h=6+(s.on?s.v*.55:0)*(.5+.5*Math.abs(Math.sin(i*2.1+s.v)));return`<rect x="${104+i*10}" y="${60-h/2}" width="6" height="${h}" rx="3" fill="#fff"/>`}).join(''),ser:(s,b)=>`讀值變化 ${Math.round(s.v/100*b.adc*.5)}${s.v>60?'，聽到大聲響':''}`,
 code:(p,b)=>`const int MIC = ${p('ana')};

void setup() {
  Serial.begin(115200);
}

void loop() {
  int hi = 0, lo = ${b.adc};
  unsigned long start = millis();
  while (millis() - start < 50) {      // 觀察 50 毫秒內的變化
    int v = analogRead(MIC);
    if (v > hi) hi = v;
    if (v < lo) lo = v;
  }
  int loud = hi - lo;                  // 變化越大越大聲
  Serial.println(loud);
}`},
ir:{n:'紅外線避障',cat:'感測器',d:'發出紅外線，被物體反射回來就觸發。自走車和循跡車常用。',pins:[sig('OUT','dig','dig'),GN,V],tips:['偵測到物體時輸出 LOW。','黑色會吸收紅外線，所以也能用來分辨黑線和白底。','轉動旋鈕可以調整距離，大約 2 到 30 公分。'],
 c:[hold('p','放一個物體在前面')],draw:s=>box('#1456a0')+`<circle cx="52" cy="46" r="13" fill="#f4f6fa"/><circle cx="52" cy="78" r="13" fill="#0a0f18"/><circle cx="118" cy="30" r="5" fill="${s.on&&s.p?'#5dff6a':'#24527a'}"/><rect x="96" y="52" width="32" height="26" rx="3" fill="#4a90e2"/>${s.p?'<path d="M2 36v50" stroke="#ff7a45" stroke-width="7"/>':''}`,ser:s=>s.p?'LOW，前面有東西':'HIGH，前面沒東西',
 code:p=>`const int IR = ${p('dig')};

void setup() {
  pinMode(IR, INPUT);
  Serial.begin(115200);
}

void loop() {
  if (digitalRead(IR) == LOW) {   // 有物體時是 LOW
    Serial.println("前面有東西");
  } else {
    Serial.println("可以前進");
  }
  delay(100);
}`},
servo:{n:'伺服馬達 SG90',cat:'馬達',d:'可以轉到指定角度並停住，適合機械手臂和閘門。',pins:[{n:'棕 GND',role:'G'},{n:'紅 VCC',role:'V5'},sig('橘 訊號','pwm','pwm')],lib:b=>b==='esp32'?'ESP32Servo':b==='uno'||b==='nano'?'Servo（Arduino IDE 內建）':'Servo（開發板套件內建）',tips:['不要用手硬轉輸出軸，裡面的齒輪會壞。','一個可以接主板的 5V。兩個以上請外接電源，並把 GND 接在一起。','主板突然重開機，通常是馬達吃電太多。'],
 c:[ctl('a','角度',0,180,90,'°')],draw:s=>{const a=(180-s.a)*Math.PI/180;return`<rect x="38" y="52" width="104" height="52" rx="5" fill="#2f6fd6"/><rect x="26" y="66" width="128" height="10" rx="3" fill="#2f6fd6"/><circle cx="74" cy="52" r="17" fill="#2557a8"/><path d="M74 50L${74+44*Math.cos(a)} ${50-40*Math.sin(a)}" stroke="#f4f6fa" stroke-width="11" stroke-linecap="round"/><circle cx="74" cy="50" r="5" fill="#8a94a6"/>`},ser:s=>'轉到 '+s.a+' 度',
 code:(p,b,k)=>`#include <${k==='esp32'?'ESP32Servo':'Servo'}.h>

Servo arm;

void setup() {
  arm.attach(${p('pwm')}${k==='esp32'||k==='esp8266'?', 500, 2400':''});
}

void loop() {
  arm.write(0);      // 轉到 0 度
  delay(800);
  arm.write(90);
  delay(800);
  arm.write(180);
  delay(800);
}`},
dc:{n:'直流馬達＋L298N',cat:'馬達',d:'馬達需要的電流比腳位能給的大很多，必須用驅動板，並由電池供電。',pins:[sig('ENA','p1','pwm'),sig('IN1','p2','dig'),sig('IN2','p3','dig'),GN],tips:['馬達絕對不能直接接主板腳位，會燒壞。','電池的負極、驅動板 GND 和主板 GND 要接在一起。','L298N 本身會吃掉約 2V，6V 電池到馬達大約剩 4V。','要調速，先拔掉 ENA 上的跳帽。'],
 c:[ctl('v','速度',-255,255,150)],draw:s=>box('#a8322c',2,12,86,92)+`<rect x="18" y="26" width="46" height="36" rx="3" fill="#1b2436"/>${txt('L298N',42,84,13)}<path d="M88 40h22M88 56h22" stroke="#8a94a6" stroke-width="4"/><rect x="108" y="28" width="38" height="40" rx="6" fill="#ffc93c"/><g transform="translate(160 48) rotate(${s.on?s.r||0:0})"><circle r="21" fill="#1b2436"/><path d="M-21 0H21M0-21V21" stroke="#8a94a6" stroke-width="5"/></g><rect x="108" y="82" width="58" height="22" rx="4" fill="#2e7d4f"/>${txt('6V 電池',137,98,12)}<path d="M88 92h20" stroke="#e5484d" stroke-width="4"/>`,ser:s=>s.v===0?'停止':(s.v>0?'正轉':'反轉')+'，速度 '+Math.abs(s.v),
 code:p=>`const int ENA = ${p('p1')};   // 速度
const int IN1 = ${p('p2')};   // 方向
const int IN2 = ${p('p3')};

void motor(int speed) {        // -255 到 255
  digitalWrite(IN1, speed > 0);
  digitalWrite(IN2, speed < 0);
  analogWrite(ENA, abs(speed));
}

void setup() {
  pinMode(ENA, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
}

void loop() {
  motor(200);   delay(2000);   // 正轉
  motor(0);     delay(500);    // 停
  motor(-150);  delay(2000);   // 反轉，慢一點
  motor(0);     delay(500);
}`},
step:{n:'步進馬達 28BYJ-48',cat:'馬達',d:'一步一步轉動，可以精準控制轉幾圈，搭配 ULN2003 驅動板。',pins:[sig('IN1','s1','dig'),sig('IN2','s2','dig'),sig('IN3','s3','dig'),sig('IN4','s4','dig'),{n:'−',role:'G'},{n:'+ 5V',role:'V5'}],lib:'Stepper（Arduino IDE 內建）',tips:['轉一圈大約 2048 步。','程式裡的腳位順序是 IN1、IN3、IN2、IN4。順序錯了只會抖動，不會轉。','轉速不要超過每分鐘 15 圈。'],
 c:[ctl('n','轉到第幾步',0,2048,512)],draw:s=>box('#2e7d4f',2,16,80,88)+`<rect x="16" y="30" width="50" height="18" rx="2" fill="#1b2436"/>${[0,1,2,3].map(i=>`<circle cx="${20+i*14}" cy="66" r="5" fill="${s.on&&Math.floor(s.n/16)%4===i?'#ff4d4d':'#1f5637'}"/>`).join('')}${txt('ULN2003',42,92,12)}<circle cx="132" cy="60" r="38" fill="#c9d1dd"/><g transform="rotate(${s.n/2048*360} 132 60)"><circle cx="132" cy="60" r="13" fill="#8a94a6"/><path d="M132 60V30" stroke="#1f62f2" stroke-width="6" stroke-linecap="round"/></g>`,ser:s=>`第 ${s.n} 步，${Math.round(s.n/2048*360)} 度`,
 code:p=>`#include <Stepper.h>

const int STEPS = 2048;   // 轉一圈的步數
// 注意順序：IN1, IN3, IN2, IN4
Stepper motor(STEPS, ${p('s1')}, ${p('s3')}, ${p('s2')}, ${p('s4')});

void setup() {
  motor.setSpeed(10);     // 每分鐘 10 圈
}

void loop() {
  motor.step(STEPS);      // 順時針一圈
  delay(500);
  motor.step(-STEPS / 2); // 逆時針半圈
  delay(500);
}`}
};
export const QUIZ=[
['LED 為什麼要串聯電阻？',['限制電流，避免燒壞','讓電壓變高','讓 LED 變色','讓程式跑得更快'],'LED 導通後電阻很小，沒有限流電阻就會流過太大的電流。'],
['用 INPUT_PULLUP 接按鈕，按下時讀到什麼？',['LOW','HIGH','5V','沒有訊號'],'上拉電阻讓平常維持 HIGH，按下時接到 GND，所以變成 LOW。'],
['HC-SR04 的 Echo 為什麼不能直接接 ESP32？',['Echo 輸出 5V，超過 ESP32 能承受的電壓','Echo 是類比訊號','ESP32 沒有數位腳','聲波會干擾 Wi-Fi'],'ESP32 腳位是 3.3V，要用電阻分壓把 5V 降下來。'],
['要推動直流馬達，正確的做法是？',['用驅動板，並由外接電源供電','直接接在數位腳','接在 3.3V 腳','接在類比腳'],'腳位能提供的電流太小，馬達轉動時還會產生突波，直接接可能燒壞主板。'],
['外接電池供電給馬達時，哪一條線一定要和主板相接？',['GND','電池正極','馬達外殼','訊號線都不用接'],'共地之後，兩邊對 0V 的認定才一致，訊號才有意義。'],
['Arduino Uno 的類比輸入，讀值範圍是？',['0 到 1023','0 到 255','0 到 4095','只有 0 和 1'],'Uno 是 10 位元，所以有 1024 階。ESP32 是 12 位元，到 4095。'],
['Uno 上標有「~」的腳位代表什麼？',['可以輸出 PWM','只能當輸入','會輸出交流電','不能使用'],'PWM 用快速開關來模擬不同的亮度或速度。'],
['I2C 需要哪兩條訊號線？',['SDA 和 SCL','TX 和 RX','MOSI 和 MISO','Trig 和 Echo'],'SDA 傳資料，SCL 傳時脈。很多裝置可以共用這兩條線。'],
['5V 電源，LED 壓降 2V，希望電流 15 mA，電阻約要多少？',['200Ω','20Ω','2kΩ','20kΩ'],'（5 − 2）÷ 0.015 = 200Ω。沒有剛好的就選大一點，例如 220Ω。'],
['ESP32 的 D34 接按鈕時要注意什麼？',['沒有內建上拉電阻，要外接','會輸出 5V','只能接馬達','不能讀取訊號'],'D34、D35、VP、VN 只能當輸入，而且沒有內建上拉。'],
['DHT11 每 0.1 秒讀一次，最可能發生什麼？',['讀取失敗','數值更準','感測器變熱而加速','沒有影響'],'DHT11 反應慢，至少間隔 2 秒。'],
['兩個相同燈泡串聯後接同一個電池，和只接一個相比？',['比較暗','比較亮','一樣亮','一個亮一個暗'],'串聯後總電阻變大，電流變小，所以兩個都比較暗。']
];
