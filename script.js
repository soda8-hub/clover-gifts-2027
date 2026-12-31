/* =========================================================================
   【頂部設定區】正式傳給朋友前，記得把 DEMO_MODE 改回 false（隱藏「直接試開」按鈕）
   ========================================================================= */
const DEMO_MODE = true;
const MY_BIRTHDAY = 20050812;

/* =========================================================================
   【音量控制中心】想調整《暖暖》、海浪聲、海風聲或互動音效的大小，改這裡即可！
   ========================================================================= */
const AUDIO_VOLUME = {
  bgm: 0.40,       // 梁靜茹《暖暖》背景音樂音量（範圍 0.0 ~ 1.0，建議 0.35 ~ 0.55）
  waveMin: 0.45,   // 海浪退潮時的最小音量（建議 0.15 ~ 0.60）
  waveMax: 0.75,   // 海浪拍岸時的最大音量（建議 0.40 ~ 1.00）
  windMin: 0.30,   // 海風輕拂時的最小音量（建議 0.10 ~ 0.50）
  windMax: 0.70,   // 海風吹起時的最大音量（建議 0.30 ~ 0.90）
  sfxMaster: 1.5,  // 倒數、煙火、拆禮物、搖籤等互動音效總音量
};

/* =========================================================================
   六位專屬朋友資料（上方海邊願望樹叢：5 位女孩；下方海面：黃文澔）
   ========================================================================= */
const FRIENDS_DATA = [
  {
    id: "jieru",
    name: "白婕如",
    salutation: "親愛的白婕如：",
    birthday: 20040930,
    location: "tree",
    row: "top",
    color: "#E06384",
    lightBg: "#FCE7F3",
    waxPalette: ["#F08CA8", "#B83558", "#6B122C"],
    frontIcon: "mdi:butterfly",
    backIcon: "mdi:heart",
    silhouetteImage: "",
    // ===== 可在此確認或微調信件文字 =====
    letter: `2027的第一天是我們認識的第1982天呢🫶🏻
已經五年半左右了啊～
總覺得每一個文字能組成的句子都應該對妳說一遍，也許是因為我們什麼話都能再落落長的延伸一大串。
高二能遇見妳對我來說是這21年以來最好的禮物💝
是我第一次覺得兩個人的關係好像真的是沒有期限的，我們的感情好像從未到期一樣，永遠都是新鮮的，明明一樣的事情做了好多遍，可每一個下次見面都能是當下，就是此刻，就是我和妳。
這些話是不是應該在生日的時候告訴妳的呢～
不過，也許妳知道，只不過我們很多事情都只是感受，從來沒有說出來過。
我想和妳簽下無期合約，我想和妳擁有很多個下次見，我想和妳做很多我們一口一嘴說著以後長大要做的事。
如果對象是白婕如的話，去哪裡、做什麼、天氣好不好，好像都不是重要的，因為是和妳一起去的，所以這份回憶就足夠美好了。
親愛的白婕如～ 2027新年快樂🫶🏻
再和我簽下這一年的好朋友約定叭❣️
今年是我們都要長大的一年，希望長大之後，仍然是在空閒時問一句：要不要見面？
就會找出兩個人都有空的時間一起出門的關係。
☘️2027一切順利，被幸福和好運包圍吧🍀
身體健健康康的💪🏻  我愛妳🦭💌`,
    fortuneKeyword: "無期相伴",
    fortuneText: "2027 羊年願妳如蝴蝶般輕盈自由，所有約定與「下次見」都化為最閃亮的美好回憶，被幸福與好運緊緊包圍。",
    luckyItem: "蝴蝶飾品",
    luckyColor: "溫柔櫻粉"
  },
  {
    id: "xinling",
    name: "吳欣凌",
    salutation: "親愛的吳欣凌：",
    birthday: 20050714,
    location: "tree",
    row: "top",
    color: "#4A89C4",
    lightBg: "#E0F2FE",
    waxPalette: ["#7CB3E8", "#356BA3", "#1A3B61"],
    frontIcon: "mdi:snowflake",
    backIcon: "mdi:diamond-stone",
    silhouetteImage: "",
    // ===== 可在此確認或微調信件文字 =====
    letter: `2027的第一天是我們認識的1953天哦！
吳欣凌小朋友，明明是比我多體驗世界接近一個月的人，我好像還是喜歡在妳名字後面稱呼妳為小朋友。
高中的妳很勤勞、很刻苦、很不愛吃飯、很容易泡在書裡不出來；現在的妳變成了泡在工作裡。
不過，雖然還是過著繁忙的日子，但現在的妳好像終於願意多多和自己的身體說說話了。
其實我很多時候都不敢告訴妳，在我心裡的妳真的是一位外顯特質會讓人仰望的存在。
我不敢對妳說我羨慕妳，在很多地方，也許妳覺得沒什麼好羨慕的。
可我依然覺得妳是我需要學習的對象，對事情、對生活，甚至是感情。
謝謝妳願意讓自己踏進愛裡，謝謝妳願意承受未知的結果還是走了進去，謝謝妳沒有改變太多妳本來的樣子。謝謝妳延續了這樣的幸福。
吳欣凌小朋友，其實妳懂得東西比我還多呢～
以後真的遇到事情還是可以找我的。只不過我大概不能多說什麼。我知道我們也有挺多不一樣的，我知道很多話其實妳自己知道。所以我會給妳擁抱，我會帶妳去我覺得妳會開心的地方，我會盡量的讓妳只陷在當下和我一起的快樂裡。
因為妳都知道的，只是需要時間，只是需要說服自己。
不知道大學後的妳，有了新一群重要的人，我是不是還像以前那樣瞭解妳。說錯了的話，我們再重新認識一下吧？不錯吧 嘻嘻✌🏻
2027新年快樂 我愛妳🫶🏻
☘️一切順利❣️ 身體健康，幸福不會離開，好運也時常伴隨妳，還有很多很多的勇氣🍀`,
    fortuneKeyword: "欣欣向榮",
    fortuneText: "2027 年願妳在忙碌中依然好好照顧自己，延續這份珍貴的幸福與純粹，擁有滿滿的勇氣與好運。",
    luckyItem: "暖手熱飲",
    luckyColor: "晴空冰藍"
  },
  {
    id: "citing",
    name: "林慈庭",
    salutation: "親愛的林慈庭：",
    birthday: 20040930,
    location: "tree",
    row: "mid",
    color: "#4B9470",
    lightBg: "#DCFCE7",
    waxPalette: ["#77C49D", "#2E7351", "#14402A"],
    frontIcon: "mdi:pine-tree",
    backIcon: "mdi:leaf",
    silhouetteImage: "",
    // ===== 可在此確認或微調信件文字 =====
    letter: `2027的第一天，是我們認識的1949天。
是比較喜歡口頭聊天的林慈庭，是擁有自己標準和界線的林慈庭。
明明是在線上聊天的次數很少的人，卻沒有讓我覺得我們感情不再一致了。
如果還記得的話，我曾經當著妳的面和妳說過我覺得妳是很勇敢的人。
歌頌勇氣不知道是不是一件太過老生常談又或是只傳遞不實作的事。可我從來都覺得妳勇敢。
在那些所有人都固定行駛的路，選擇再一次來過的妳，比所有人都清楚自己。
明明會收到很多疑問，明明可能會被多嘴碎念，可妳依然這樣做了。所以我敬佩妳。也不只這一件事，是所有。
看似溫溫柔柔卻是很有自己原則的人，林慈庭，這樣的妳會讓人仰望。
好多事情也許都需要見面才知道妳發生了什麼，所以希望我們快點見面！想知道妳過得好不好，想知道妳有沒有受過委屈，想知道妳難過的時候是自己一個人還是有人陪著妳。
想讓妳知道，儘管我們很多不同，但我依然願意聽妳的故事，依然想抱抱妳，就算什麼事都沒有。
親愛的林慈庭2027新年快樂 我愛妳🫶🏻
☘️一切順利，驅散小人，希望妳所認為的幸福能一直在妳身邊。希望好運能時不時灑一點降落在妳身旁。🍀`,
    fortuneKeyword: "溫柔堅定",
    fortuneText: "2027 丁未羊年，願妳的勇敢與原則替妳開出最踏實的路，小人退散，幸福與好運時常降落在妳身旁。",
    luckyItem: "植栽小物",
    luckyColor: "溫潤森綠"
  },
  {
    id: "zhongting",
    name: "鄭仲庭",
    salutation: "親愛的鄭仲庭：",
    birthday: 20050803,
    location: "tree",
    row: "bottom",
    color: "#D88532",
    lightBg: "#FEF3C7",
    waxPalette: ["#F0A84B", "#A86210", "#5C3304"],
    frontIcon: "mdi:weather-night",
    backIcon: "mdi:star-four-points",
    silhouetteImage: "",
    // ===== 可在此確認或微調信件文字 =====
    letter: `身為我的高中生活裡認識最早的人呢～
完全不知道確切的日期是什麼時候，以高一的校慶來說，2027的第一天是認識2241天喲！
我們好像曾經有過一段很尷尬的時候呢><
還有一段覺得對方不理解自己的日子。
妳覺得我都講一樣的話，每次問到提升自信心的時候我都只會給妳一樣的回答。那一陣子的我們好像距離變遠了一些。
甚至還有一段因為友情而吃醋的日子。
我們好像從高二開始就沒有聊很多很深入的東西了，可我們依然是對方在需要時會出現的角色，真好🫶🏻
突然對妳說這些會不會覺得我很奇怪呢？不知道。
現在的妳還會覺得自己不勇敢嗎？好像偶爾還是會沒有自信的樣子。每一次的機會，妳總會希望展現100分，甚至是大於所有人想像的樣子。
也許妳覺得自己沒有做到，但其實妳都做到了。
明明是會因為動跳沒跳好而一直留下來練習的人，明明是家裡很遠也會跟著我們這些囉嗦的教學一起待著的人。是說了要有笑容，是唯一只有妳做得最好。
陽光又燦爛的，其實是妳在我心裡的樣子。
會覺得自己不是這樣的嗎？那就現在接受吧～
我們有很多地方很像，又有很多地方不一樣。
那些徬徨的、思考、未來、能不能，很多東西我們都想過。也許又會被妳碎念說，我又說一樣的話。可我還是想對妳說：我覺得妳想要做的事情，沒有一件妳做不到的。
話劇、攝影、模特，這些在高中時候的鄭仲庭，會想過大學時的自己是這樣的存在嗎？
也許想過，是以夢想、以仰望的方式去想。可大學的妳，是真的做到了，還不只一次。也許未來的徬徨無措一樣存在，但把我的話埋在心裡吧。在需要的時候，我會自己破出塵土，輕輕地灑落一些在妳的心上。
鄭仲庭～ 2027新年快樂 我愛妳🫶🏻
☘️一切順利❣️現在收穫的幸福不要溜走，好運氣、擁有不懼前行的勇氣，都伴隨在妳身邊叭🍀`,
    fortuneKeyword: "燦爛綻放",
    fortuneText: "2027 年請相信陽光又燦爛的自己，妳想要做的事沒有一件做不到，勇敢前行，幸福與掌聲都在前方等妳。",
    luckyItem: "星月吊飾",
    luckyColor: "暖陽琥珀"
  },
  {
    id: "ruitong",
    name: "郭芮彤",
    salutation: "親愛的郭芮彤：",
    birthday: 20040928,
    location: "tree",
    row: "bottom",
    color: "#9569AE",
    lightBg: "#F3E8FF",
    waxPalette: ["#B98ED4", "#70438C", "#3F1E54"],
    frontIcon: "mdi:flower-tulip",
    backIcon: "mdi:star-four-points",
    silhouetteImage: "",
    // ===== 可在此確認或微調信件文字 =====
    letter: `完全不知道我們到底認識幾天了呢><
不過高二到現在，肯定也五年多了。
從來沒想過這樣在高中時淡淡卻小心的關係能夠一直維持到現在。
比想像中還要敏感的人，比想像中還更有勇氣的人，又比想像中柔軟的人。
從前的郭芮彤到現在的郭芮彤，真的是變了很多呢～
以前是那樣小心翼翼的人，現在也逐漸鼓起勇氣脫離自己不滿意的人。也擁有勇氣去見那本來遙遠卻依然能靠近的人。
郭芮彤彤，妳很棒，我很喜歡這樣的妳❣️
也許這中間還有很多的差異性，但妳願意做到以前不敢的事，就足夠具有勇氣和能收到愛意💝
因為就是給妳的，因為妳做到了，所以一定要給妳的💌
現在的郭芮彤彤已經比前年的自己，甚至是再前年的自己還要自得。很開心妳長大成為這樣的人了。但也許在我們見面的時候，依然嶄露出妳最原始的樣子也沒關係🫂
郭芮彤，2027新年快樂 我愛妳🫶🏻
☘️一切順利❣️好運和幸福伴隨在你身邊，在妳需要時勇氣也會悄悄露面，身邊希望留下的人都留下。還有愛的人，能在妳的願望裡繼續前行；還有，你們可以多多見面🍀`,
    fortuneKeyword: "自在花開",
    fortuneText: "2027 羊年願妳越來越自在耀眼，希望留下的人都好好留在身邊，和愛的人多多見面，收穫滿滿溫柔與愛意。",
    luckyItem: "鬱金香香氛",
    luckyColor: "柔美紫粉"
  },
  {
    id: "wenhao",
    name: "黃文澔",
    salutation: "給 黃文澔：",
    birthday: 19990529,
    location: "ocean",
    row: "single",
    color: "#2B6CB0",
    lightBg: "#E0F2FE",
    waxPalette: ["#5BAEE0", "#1E5F91", "#0C3152"],
    frontIcon: "mdi:waves",
    backIcon: "mdi:sail-boat",
    silhouetteImage: "",
    // ===== 可在此確認或微調信件文字 =====
    letter: `不知道你看見這東西是什麼時候呢🫣
感覺應該還在和朋友跨年叭 ☆ﾐ(o*･ω･)ﾉ
2027的第一天是我們連續聊天的第17天哦！
總感覺這樣的方式很唐突，可還是想給你準備一份新年禮物。順便說一些，也許應該告訴你的話？
雖然已經說了很多個未來要一起做的事，但未來究竟是到哪一天也不確定呢><
儘管我希望這個未來不要有期限一樣。
認識你本身就是一件很神奇的事情，你看到這些，也許又會覺得我是很奇特的人。
我說我在和你聊天之後就不去找那個之前很想找到的人，最一開始的你肯定覺得我很奇怪吧。
太快陷進愛裡的人，很有可能也很快抽離愛。
17天算很長嗎？應該是很短的日子。
這一段時間裡，在我們聊得越來越多，還見了兩次面，我真的把那些外在的人都推掉了。
我沒有想要找的人，沒有想要再一次陷入的愛，現在在這一年裡頭的第一天，居然是想見你，也不只是這一天。
我知道，如果其他人知道了我們的故事，肯定會覺得莫名其妙，可我就是這樣了。一切出自我，也幸好你不介意的這樣配合我的愛、我的想要、我需要的溫暖。
其實我說，我害怕你在相處越久之後就不喜歡我了。這一點，在打這段文字的瞬間，眼眶居然還是會熱起來。
我害怕你看透我所有在愛情裡的渴望，害怕你看透我的不安，害怕你看透我的一切。可我又心甘情願的想說給你聽。
如果一個人捧著熱騰騰的心臟端在你面前，也許你也會想逃開的。
我不知道，我不知道我們如果真的成為了那樣美好的關係，我會不會又緊抓著你不放。雖然你說，要抓緊一點。
可我不知道，當身份真的轉變之後，你還能不能接受那樣的我。我不知道在上一次感情結束後到現在，我有沒有願意多照顧自己一些。所以我總說著想要和你把關係改變，實際上我也害怕。
萬一我沒有改變的話，萬一遇見你只是又為了讓我把這件事學習好，我不知道那時候的自己會怎麼面對這段關係的結束。
你的很多話，都能帶給人很大的安心感，雖然也許換成是其他人，你也是這樣。可現在的我會灌輸自己，自己是目前在你這裡的特殊性。
那兩次見面，我真的都很開心，謝謝你讓我擁抱，讓我牽手，讓我再次覺得如果能被這樣愛的話，會是一件很幸福的事情。太有力量了，在你身邊。
我不知道我們的緣分會在哪裡結束，但是遇見你這件事，依然是我的2026年裡很幸福很奇妙的經歷，我很慶幸遇見你。我很高興認識你。希望能久一點就好了，至少現在是真的，這樣希望。
2027新年快樂啦～😻
☘️祝你一切順利❣️工作上，各種事情上都是。希望身邊伴隨好運小精靈，健康、幸福，好事發生🍀`,
    fortuneKeyword: "乘風暖航",
    fortuneText: "2027 丁未羊年願好運小精靈常伴左右，工作與生活皆順風順水，這段奇妙又溫暖的緣分也能平安走得好久好久。",
    luckyItem: "海浪鑰匙圈",
    luckyColor: "深邃海藍"
  }
];

// 10 支不重複洗牌小驚喜籤池
const BONUS_LOTS = [
  { kw: "羊羊得意", txt: "2027 丁未羊年，你許下的小願望會在意想不到的時刻悄悄實現！", item: "金色幸運幣", color: "晨曦暖金" },
  { kw: "吉星高照", txt: "今天起好運值自動加滿，出門遇見好天氣，做事遇見好隊友！", item: "四葉草書籤", color: "翡翠嫩綠" },
  { kw: "暖暖相伴", txt: "不管忙碌或悠閒，身邊總有真心懂你的人陪你大笑。", item: "溫暖圍巾", color: "奶油杏色" },
  { kw: "平安喜樂", txt: "吃得香、睡得好、煩惱全消，就是 2027 年最棒的超級大吉！", item: "小羊抱枕", color: "珊瑚暖橘" },
  { kw: "三陽開泰", txt: "所有卡關的煩惱都在新年第一天迎刃而解，接下來一路開朗順心！", item: "向日葵吊飾", color: "陽光鵝黃" },
  { kw: "財源滾滾", txt: "2027 年荷包滿滿不漏財，意外的小確幸和好機會主動找上門！", item: "招財御守", color: "焦糖琥珀" },
  { kw: "綿綿福氣", txt: "好運像軟綿綿的小羊雲朵一樣圍繞著你，走到哪裡都被溫柔對待。", item: "雲朵馬克杯", color: "奶霜米白" },
  { kw: "吉羊護體", txt: "小人與衰運自動退散，今年怎麼選都剛好踩在最順利的那條路上！", item: "水晶手鍊", color: "薄荷湖水綠" },
  { kw: "心想事成", txt: "心裡偷偷期待的那件事，今年會悄悄發芽，給你一個超棒的驚喜！", item: "許願流星燈", color: "柔霧粉橘" },
  { kw: "好運連連", txt: "搶票順利、排隊超快、想吃的剛好都有位子，2027 幸運值拉滿！", item: "三葉草徽章", color: "晴朗天藍" }
];

// 沙灘小羊隨機祝福池（點擊必換句，左右永不重複）
const SHEEP_LINES = [
  "咩～2027 羊年平安！",
  "羊羊得意，好運滿滿",
  "願你每天都睡得香甜",
  "2027 一切順利，財運旺！",
  "海風吹來滿滿的祝福",
  "三陽開泰，煩惱退散！",
  "新的一年吉羊護體～",
  "今天也要開開心心喔！",
  "綿綿福氣全送給你",
  "2027 心想事成，好運連連"
];

/* =========================================================================
   手寫信智慧排版器：保護表情與顏文字同行
   ========================================================================= */
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatLetterHTML(rawText) {
  const lines = rawText.split("\n");
  const emojiUnit = "(?:[\\p{Extended_Pictographic}\\u{1F3FB}-\\u{1F3FF}\\uFE0F\\u200D]+)";
  const leadingEmojiRe = new RegExp(`^(${emojiUnit}\\s?(?:\\d+|[^\\s<]{1,2}))`, "u");
  const trailingEmojiRe = new RegExp(`([^\\s<>]{1,2}\\s?${emojiUnit})`, "gu");

  return lines.map((line) => {
    let safe = escapeHtml(line);
    safe = safe.replace(leadingEmojiRe, '<span class="keep-together">$1</span>');
    safe = safe.replace(trailingEmojiRe, (match, p1, offset, full) => {
      const before = full.slice(Math.max(0, offset - 28), offset);
      if (before.endsWith('<span class="keep-together">')) return match;
      return `<span class="keep-together">${p1}</span>`;
    });
    safe = safe.replace(
      /([^\s<>]{1,2}\s?(?:☆ﾐ\(o\*･ω･\)ﾉ|&gt;&lt;))/g,
      '<span class="keep-together">$1</span>'
    );
    return `<p class="letter-para">${safe}</p>`;
  }).join("");
}

/* =========================================================================
   右側三葉草 & 左側四葉草 1.2s 自動檢測 SVG 備援
   ========================================================================= */
function ensureCloverIconsRendered() {
  const leftBtn = document.getElementById("leftCloverBtn");
  const leftIcon = document.getElementById("leftCloverIcon");
  if (leftIcon) {
    const rect = leftIcon.getBoundingClientRect();
    const hasSvg = leftIcon.shadowRoot && leftIcon.shadowRoot.querySelector("svg");
    if (!hasSvg || rect.width < 10) {
      leftBtn.innerHTML = `
        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 10.5C12 7.5 14.5 5 17 5c1.8 0 3 1.4 3 3.2 0 2.5-2.5 3.8-5.5 3.8 3 0 5.5 1.3 5.5 3.8 0 1.8-1.2 3.2-3 3.2-2.5 0-5-2.5-5-5.5 0 3-2.5 5.5-5 5.5-1.8 0-3-1.4-3-3.2 0-2.5 2.5-3.8 5.5-3.8C6.5 12 4 10.7 4 8.2 4 6.4 5.2 5 7 5c2.5 0 5 2.5 5 5.5z"/>
          <path d="M12 13.5c0 3.2-.6 6-2 8.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>
        </svg>`;
    }
  }

  const rightBtn = document.getElementById("rightShamrockBtn");
  const rightIcon = document.getElementById("rightShamrockIcon");
  if (rightIcon) {
    const rect = rightIcon.getBoundingClientRect();
    const hasSvg = rightIcon.shadowRoot && rightIcon.shadowRoot.querySelector("svg");
    if (!hasSvg || rect.width < 10) {
      rightBtn.innerHTML = `
        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 4c-1.7 0-3.2 1.4-3.2 3.2 0 2 1.7 3.6 3.2 4.5 1.5-.9 3.2-2.5 3.2-4.5C15.2 5.4 13.7 4 12 4z"/>
          <path d="M11.6 11.8c-1.4-.8-3.4-1.6-5.2-.8-1.6.7-2.4 2.5-1.6 4.1.7 1.6 2.7 2.2 4.6 1.2 1.3-.7 2.2-2.1 2.2-4.5z"/>
          <path d="M12.4 11.8c1.4-.8 3.4-1.6 5.2-.8 1.6.7 2.4 2.5 1.6 4.1-.7 1.6-2.7 2.2-4.6 1.2-1.3-.7-2.2-2.1-2.2-4.5z"/>
          <path d="M12 12.2c-.1 3.4.6 6.2 2.2 8.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>
        </svg>`;
    }
  }
}

/* =========================================================================
   全域狀態與輕提示
   ========================================================================= */
let currentFriend = null;
let luckPoints = 0;
let toastTimer = null;
let hasEnteredOnce = false;

const toastBox = document.getElementById("toastBox");
function showToast(msg, iconName = "ph:sparkle-fill") {
  toastBox.innerHTML = `<iconify-icon icon="${iconName}" width="14" height="14" class="text-amber-300"></iconify-icon><span>${msg}</span>`;
  toastBox.classList.remove("opacity-0", "translate-y-2");
  toastBox.classList.add("opacity-100", "translate-y-0");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastBox.classList.remove("opacity-100", "translate-y-0");
    toastBox.classList.add("opacity-0", "translate-y-2");
  }, 2400);
}

/* =========================================================================
   音效引擎：清晰海浪＋海風混音 + 《暖暖》無限循環重播 + 互動音效
   ========================================================================= */
let audioCtx = null;
let masterBus = null;
let audioStarted = false;
let fallbackBgmTimer = null;
let ambientStarted = false;
const bgmAudio = document.getElementById("bgmAudio");

bgmAudio.loop = true;
bgmAudio.addEventListener("ended", () => {
  bgmAudio.currentTime = 0;
  bgmAudio.play().catch(() => {});
});

function ensureAudioCtx() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
      const comp = audioCtx.createDynamicsCompressor();
      comp.threshold.value = -10;
      comp.knee.value = 14;
      comp.ratio.value = 6;
      comp.attack.value = 0.003;
      comp.release.value = 0.14;

      masterBus = audioCtx.createGain();
      masterBus.gain.value = AUDIO_VOLUME.sfxMaster;
      masterBus.connect(comp);
      comp.connect(audioCtx.destination);
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
}

function getOut() {
  ensureAudioCtx();
  return masterBus || (audioCtx ? audioCtx.destination : null);
}

function normalizeBuffer(data, targetPeak = 0.85) {
  let maxAbs = 0;
  for (let i = 0; i < data.length; i++) {
    const a = Math.abs(data[i]);
    if (a > maxAbs) maxAbs = a;
  }
  if (maxAbs > 0) {
    const scale = targetPeak / maxAbs;
    for (let i = 0; i < data.length; i++) data[i] *= scale;
  }
}

function startWarmAudioExperience() {
  ensureAudioCtx();
  if (!audioStarted) {
    audioStarted = true;
    startOceanWavesAndBreeze();
    bgmAudio.loop = true;
    bgmAudio.volume = AUDIO_VOLUME.bgm;

    let fallbackTriggered = false;
    const triggerFallback = () => {
      if (fallbackTriggered) return;
      fallbackTriggered = true;
      startWarmElectricPianoFallback();
    };
    const sourceEl = bgmAudio.querySelector("source");
    if (sourceEl) sourceEl.addEventListener("error", triggerFallback, { once: true });
    bgmAudio.addEventListener("error", triggerFallback, { once: true });
  }

  if (bgmAudio.paused && !fallbackBgmTimer) {
    const p = bgmAudio.play();
    if (p !== undefined) {
      p.catch(() => {
        if (bgmAudio.error) startWarmElectricPianoFallback();
      });
    }
  }
}

function startOceanWavesAndBreeze() {
  if (ambientStarted || !audioCtx) return;
  ambientStarted = true;
  try {
    const ambientComp = audioCtx.createDynamicsCompressor();
    ambientComp.threshold.value = -8;
    ambientComp.knee.value = 12;
    ambientComp.ratio.value = 4;
    ambientComp.connect(audioCtx.destination);

    // 1A. 海浪低頻湧動層
    const waveLen = audioCtx.sampleRate * 4;
    const waveBuf = audioCtx.createBuffer(1, waveLen, audioCtx.sampleRate);
    const wData = waveBuf.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < waveLen; i++) {
      const white = Math.random() * 2 - 1;
      wData[i] = (lastOut + 0.028 * white) / 1.028;
      lastOut = wData[i];
    }
    normalizeBuffer(wData, 0.88);

    const waveSrc = audioCtx.createBufferSource();
    waveSrc.buffer = waveBuf;
    waveSrc.loop = true;

    const waveFilter = audioCtx.createBiquadFilter();
    waveFilter.type = "lowpass";
    waveFilter.Q.value = 0.7;
    waveFilter.frequency.value = 420;

    const waveGain = audioCtx.createGain();
    waveGain.gain.value = AUDIO_VOLUME.waveMin;

    waveSrc.connect(waveFilter);
    waveFilter.connect(waveGain);
    waveGain.connect(ambientComp);
    waveSrc.start();

    // 1B. 海浪拍岸浪花沙沙層
    const surfLen = audioCtx.sampleRate * 4;
    const surfBuf = audioCtx.createBuffer(1, surfLen, audioCtx.sampleRate);
    const sData = surfBuf.getChannelData(0);
    let sb0 = 0, sb1 = 0, sb2 = 0;
    for (let i = 0; i < surfLen; i++) {
      const white = Math.random() * 2 - 1;
      sb0 = 0.997 * sb0 + white * 0.099;
      sb1 = 0.963 * sb1 + white * 0.296;
      sb2 = 0.570 * sb2 + white * 1.052;
      sData[i] = sb0 + sb1 + sb2 + white * 0.25;
    }
    normalizeBuffer(sData, 0.8);

    const surfSrc = audioCtx.createBufferSource();
    surfSrc.buffer = surfBuf;
    surfSrc.loop = true;

    const surfFilter = audioCtx.createBiquadFilter();
    surfFilter.type = "bandpass";
    surfFilter.Q.value = 0.65;
    surfFilter.frequency.value = 1150;

    const surfGain = audioCtx.createGain();
    surfGain.gain.value = AUDIO_VOLUME.waveMin * 0.32;

    surfSrc.connect(surfFilter);
    surfFilter.connect(surfGain);
    surfGain.connect(ambientComp);
    surfSrc.start();

    // 2. 海岸微風聲
    const windLen = audioCtx.sampleRate * 5;
    const windBuf = audioCtx.createBuffer(1, windLen, audioCtx.sampleRate);
    const bData = windBuf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < windLen; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.0990460;
      b1 = 0.96300 * b1 + white * 0.2965164;
      b2 = 0.57000 * b2 + white * 1.0526913;
      bData[i] = b0 + b1 + b2 + white * 0.1848;
    }
    normalizeBuffer(bData, 0.85);

    const windSrc = audioCtx.createBufferSource();
    windSrc.buffer = windBuf;
    windSrc.loop = true;

    const windFilter = audioCtx.createBiquadFilter();
    windFilter.type = "bandpass";
    windFilter.Q.value = 1.45;
    windFilter.frequency.value = 620;

    const windGain = audioCtx.createGain();
    windGain.gain.value = AUDIO_VOLUME.windMin;

    windSrc.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(ambientComp);
    windSrc.start();

    const startTime = performance.now();
    function updateAmbient() {
      if (audioCtx && audioCtx.state === "running") {
        const t = (performance.now() - startTime) / 1000;
        const now = audioCtx.currentTime;

        const wavePhase = (Math.sin((t * Math.PI * 2) / 7.5 - Math.PI / 2) + 1) / 2;
        const wGainTarget = AUDIO_VOLUME.waveMin + wavePhase * (AUDIO_VOLUME.waveMax - AUDIO_VOLUME.waveMin);
        waveFilter.frequency.setTargetAtTime(280 + wavePhase * 820, now, 0.12);
        waveGain.gain.setTargetAtTime(wGainTarget, now, 0.12);

        surfFilter.frequency.setTargetAtTime(850 + wavePhase * 1250, now, 0.12);
        surfGain.gain.setTargetAtTime(wGainTarget * (0.24 + wavePhase * 0.28), now, 0.12);

        const windPhase = (Math.sin((t * Math.PI * 2) / 11 + 0.8) + 1) / 2;
        const wiGainTarget = AUDIO_VOLUME.windMin + windPhase * (AUDIO_VOLUME.windMax - AUDIO_VOLUME.windMin);
        windFilter.frequency.setTargetAtTime(420 + windPhase * 680, now, 0.15);
        windGain.gain.setTargetAtTime(wiGainTarget, now, 0.15);
      }
      requestAnimationFrame(updateAmbient);
    }
    updateAmbient();
  } catch (e) {}
}

function startWarmElectricPianoFallback() {
  if (fallbackBgmTimer || !audioCtx) return;
  const bgmGain = audioCtx.createGain();
  bgmGain.gain.value = AUDIO_VOLUME.bgm * 0.85;
  bgmGain.connect(getOut());

  const chords = [
    [261.63, 329.63, 392.00, 493.88],
    [220.00, 261.63, 329.63, 392.00],
    [174.61, 220.00, 261.63, 329.63],
    [196.00, 246.94, 293.66, 329.63]
  ];
  const melody = [
    523.25, 587.33, 659.25, 523.25,
    440.00, 523.25, 587.33, 523.25,
    349.23, 440.00, 523.25, 440.00,
    392.00, 440.00, 493.88, 392.00
  ];
  let step = 0;

  const playStep = () => {
    if (!audioCtx || audioCtx.state !== "running") return;
    const now = audioCtx.currentTime;
    if (step % 4 === 0) {
      const chord = chords[(step / 4) % chords.length];
      chord.forEach((freq) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.16, now + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.65);
        osc.connect(gain);
        gain.connect(bgmGain);
        osc.start(now);
        osc.stop(now + 2.75);
      });
    }
    const mOsc = audioCtx.createOscillator();
    const mGain = audioCtx.createGain();
    mOsc.type = "triangle";
    mOsc.frequency.setValueAtTime(melody[step % melody.length], now);
    mGain.gain.setValueAtTime(0.0001, now);
    mGain.gain.linearRampToValueAtTime(0.28, now + 0.03);
    mGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
    mOsc.connect(mGain);
    mGain.connect(bgmGain);
    mOsc.start(now);
    mOsc.stop(now + 1.25);
    step++;
  };
  playStep();
  fallbackBgmTimer = setInterval(playStep, 660);
}

function playTone(freq, dur = 0.25, vol = 0.26, type = "sine") {
  const out = getOut();
  if (!audioCtx || !out) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  osc.connect(gain);
  gain.connect(out);
  osc.start(now);
  osc.stop(now + dur + 0.03);
}

function playArpeggio(notes, gap = 70, vol = 0.32) {
  notes.forEach((n, idx) => {
    setTimeout(() => playTone(n, 0.42, vol, "triangle"), idx * gap);
  });
}

function playIntroHarpChord() {
  const notes = [392.0, 493.88, 587.33, 783.99, 987.77, 1174.66];
  notes.forEach((f, i) => {
    setTimeout(() => playTone(f, 0.85, 0.65, "triangle"), i * 48);
  });
}

function playCountdownBeat(sec) {
  const out = getOut();
  if (!audioCtx || !out) return;
  const now = audioCtx.currentTime;
  const chimeFreq = sec === 1 ? 1046.5 : (sec === 2 ? 783.99 : 659.25);

  [chimeFreq, chimeFreq * 1.5].forEach((f, idx) => {
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = idx === 0 ? "triangle" : "sine";
    osc.frequency.setValueAtTime(f, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(idx === 0 ? 0.82 : 0.48, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);
    osc.connect(g);
    g.connect(out);
    osc.start(now);
    osc.stop(now + 0.65);
  });

  const bass = audioCtx.createOscillator();
  const bGain = audioCtx.createGain();
  bass.type = "sine";
  bass.frequency.setValueAtTime(115, now);
  bass.frequency.exponentialRampToValueAtTime(42, now + 0.28);
  bGain.gain.setValueAtTime(0.85, now);
  bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
  bass.connect(bGain);
  bGain.connect(out);
  bass.start(now);
  bass.stop(now + 0.34);
}

function playNewYearFanfare() {
  const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
  chord.forEach((f, i) => {
    setTimeout(() => playTone(f, 1.15, 0.72, "triangle"), i * 45);
  });
}

function playFireworkPop() {
  const out = getOut();
  if (!audioCtx || !out) return;
  const now = audioCtx.currentTime;

  const whooshLen = Math.floor(audioCtx.sampleRate * 0.16);
  const wBuf = audioCtx.createBuffer(1, whooshLen, audioCtx.sampleRate);
  const wData = wBuf.getChannelData(0);
  for (let i = 0; i < whooshLen; i++) {
    wData[i] = (Math.random() * 2 - 1) * (i / whooshLen);
  }
  const wSrc = audioCtx.createBufferSource();
  wSrc.buffer = wBuf;
  const bp = audioCtx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 3.0;
  bp.frequency.setValueAtTime(450, now);
  bp.frequency.exponentialRampToValueAtTime(2400, now + 0.15);
  const wGain = audioCtx.createGain();
  wGain.gain.setValueAtTime(0.45, now);
  wGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
  wSrc.connect(bp);
  bp.connect(wGain);
  wGain.connect(out);
  wSrc.start(now);

  const boomAt = now + 0.08;
  const subOsc = audioCtx.createOscillator();
  const subGain = audioCtx.createGain();
  subOsc.type = "sine";
  subOsc.frequency.setValueAtTime(160, boomAt);
  subOsc.frequency.exponentialRampToValueAtTime(32, boomAt + 0.36);
  subGain.gain.setValueAtTime(0.88, boomAt);
  subGain.gain.exponentialRampToValueAtTime(0.001, boomAt + 0.4);
  subOsc.connect(subGain);
  subGain.connect(out);
  subOsc.start(boomAt);
  subOsc.stop(boomAt + 0.42);

  const crackLen = Math.floor(audioCtx.sampleRate * 0.48);
  const cBuf = audioCtx.createBuffer(1, crackLen, audioCtx.sampleRate);
  const cData = cBuf.getChannelData(0);
  for (let i = 0; i < crackLen; i++) {
    const env = Math.exp(-i / (audioCtx.sampleRate * 0.13));
    const spike = Math.random() > 0.91 ? 2.1 : 0.65;
    cData[i] = (Math.random() * 2 - 1) * env * spike;
  }
  const cSrc = audioCtx.createBufferSource();
  cSrc.buffer = cBuf;
  const lp = audioCtx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.setValueAtTime(2200, boomAt);
  lp.frequency.exponentialRampToValueAtTime(360, boomAt + 0.44);
  const cGain = audioCtx.createGain();
  cGain.gain.setValueAtTime(0.76, boomAt);
  cGain.gain.exponentialRampToValueAtTime(0.001, boomAt + 0.46);
  cSrc.connect(lp);
  lp.connect(cGain);
  cGain.connect(out);
  cSrc.start(boomAt);
}

function playSilkRustle(ratio) {
  const out = getOut();
  if (!audioCtx || !out) return;
  const now = audioCtx.currentTime;
  const buf = audioCtx.createBuffer(1, audioCtx.sampleRate * 0.06, audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.5;
  const src = audioCtx.createBufferSource();
  src.buffer = buf;
  const bp = audioCtx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 1800 + ratio * 1200;
  const gain = audioCtx.createGain();
  gain.gain.value = 0.28;
  src.connect(bp);
  bp.connect(gain);
  gain.connect(out);
  src.start(now);
  playTone(460 + ratio * 360, 0.14, 0.22, "sine");
}

// 刮剝封蠟時的即時摩擦＋細碎剝落聲
function playWaxScratchSound(progress = 0) {
  const out = getOut();
  if (!audioCtx || !out) return;
  const now = audioCtx.currentTime;

  const dur = 0.068;
  const len = Math.floor(audioCtx.sampleRate * dur);
  const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    const env = Math.sin((i / len) * Math.PI);
    const grit = Math.random() > 0.86 ? 1.85 : 0.65;
    data[i] = (Math.random() * 2 - 1) * env * grit;
  }
  const src = audioCtx.createBufferSource();
  src.buffer = buf;

  const bp = audioCtx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 1.9;
  bp.frequency.setValueAtTime(1900 + Math.random() * 900 + progress * 600, now);

  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.36, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

  src.connect(bp);
  bp.connect(gain);
  gain.connect(out);
  src.start(now);

  if (Math.random() > 0.35) {
    playTone(1150 + Math.random() * 650, 0.032, 0.16, "triangle");
  }
}

// 封蠟完全撕離信封時的「嘶拉—啪！」紙張撕開＋封蠟彈開聲
function playPaperTearAndWaxPop() {
  const out = getOut();
  if (!audioCtx || !out) return;
  const now = audioCtx.currentTime;

  const tearLen = Math.floor(audioCtx.sampleRate * 0.24);
  const tBuf = audioCtx.createBuffer(1, tearLen, audioCtx.sampleRate);
  const tData = tBuf.getChannelData(0);
  for (let i = 0; i < tearLen; i++) {
    const p = i / tearLen;
    const env = Math.pow(Math.sin(p * Math.PI), 0.7);
    const fiber = Math.random() > 0.82 ? 2.0 : 0.55;
    tData[i] = (Math.random() * 2 - 1) * env * fiber;
  }
  const tSrc = audioCtx.createBufferSource();
  tSrc.buffer = tBuf;

  const bp = audioCtx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 1.4;
  bp.frequency.setValueAtTime(1400, now);
  bp.frequency.exponentialRampToValueAtTime(3400, now + 0.22);

  const tGain = audioCtx.createGain();
  tGain.gain.setValueAtTime(0.62, now);
  tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

  tSrc.connect(bp);
  bp.connect(tGain);
  tGain.connect(out);
  tSrc.start(now);

  const popAt = now + 0.14;
  const popLen = Math.floor(audioCtx.sampleRate * 0.09);
  const pBuf = audioCtx.createBuffer(1, popLen, audioCtx.sampleRate);
  const pData = pBuf.getChannelData(0);
  for (let i = 0; i < popLen; i++) {
    pData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * 0.018));
  }
  const pSrc = audioCtx.createBufferSource();
  pSrc.buffer = pBuf;
  const hp = audioCtx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 1500;
  const pGain = audioCtx.createGain();
  pGain.gain.value = 0.65;
  pSrc.connect(hp);
  hp.connect(pGain);
  pGain.connect(out);
  pSrc.start(popAt);
  playTone(1480, 0.06, 0.24, "triangle");
}

function playBambooRattle() {
  const out = getOut();
  if (!audioCtx || !out) return;
  [880, 1140, 960, 1320, 1040].forEach((f, i) => {
    setTimeout(() => {
      playTone(f + Math.random() * 160, 0.065, 0.38, "triangle");
      playTone(f * 1.45, 0.04, 0.24, "square");
    }, i * 36);
  });
}

["pointerdown", "touchstart", "click"].forEach((evt) => {
  document.addEventListener(evt, () => {
    if (audioStarted) {
      ensureAudioCtx();
      if (bgmAudio.paused && !fallbackBgmTimer) {
        bgmAudio.play().catch(() => {});
      }
    }
  }, { passive: true });
});

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && audioStarted) {
    ensureAudioCtx();
    if (bgmAudio.paused && !fallbackBgmTimer) {
      bgmAudio.play().catch(() => {});
    }
  }
});

document.getElementById("musicStatusBtn").addEventListener("click", () => {
  startWarmAudioExperience();
  showToast("暖暖旋律與海風海浪陪伴中，這份溫暖不會關掉喔", "mdi:music-note");
});

/* =========================================================================
   開場：3 秒倒數 + 台北 101 煙火秀（手動點擊進入海邊，絕不自動跳轉）
   ========================================================================= */
const introScreen = document.getElementById("intro-screen");
const mainWorld = document.getElementById("mainWorld");
const introStartBox = document.getElementById("introStartBox");
const countdownStage = document.getElementById("countdownStage");
const countdownNum = document.getElementById("countdownNum");
const fireworkBanner = document.getElementById("fireworkBanner");
const manualEnterWrap = document.getElementById("manualEnterWrap");
const enterWorldBtnLabel = document.getElementById("enterWorldBtnLabel");
const fw101Canvas = document.getElementById("firework101Canvas");
const fw101Ctx = fw101Canvas.getContext("2d");

let fw101Particles = [];
let fw101Active = false;
let fw101AutoTimer = null;
let revealBtnTimer = null;

function resize101Canvas() {
  fw101Canvas.width = window.innerWidth;
  fw101Canvas.height = window.innerHeight;
}

function spawn101Burst(x, y, count = 42) {
  const palette = ["#FDE68A", "#FB7185", "#38BDF8", "#F59E0B", "#A7F3D0", "#F9A8D4", "#FFFFFF"];
  const color = palette[Math.floor(Math.random() * palette.length)];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
    const speed = 1.6 + Math.random() * 4.4;
    fw101Particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: 0.014 + Math.random() * 0.012,
      color,
      size: 1.8 + Math.random() * 2.2
    });
  }
  playFireworkPop();
}

function loop101Canvas() {
  if (fw101Active) {
    fw101Ctx.fillStyle = "rgba(7, 12, 28, 0.22)";
    fw101Ctx.fillRect(0, 0, fw101Canvas.width, fw101Canvas.height);
    for (let i = fw101Particles.length - 1; i >= 0; i--) {
      const p = fw101Particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.048;
      p.alpha -= p.decay;
      if (p.alpha <= 0) {
        fw101Particles.splice(i, 1);
        continue;
      }
      fw101Ctx.globalAlpha = p.alpha;
      fw101Ctx.fillStyle = p.color;
      fw101Ctx.beginPath();
      fw101Ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fw101Ctx.fill();
    }
    fw101Ctx.globalAlpha = 1;
  }
  requestAnimationFrame(loop101Canvas);
}

function startCountdownSequence() {
  startWarmAudioExperience();
  playIntroHarpChord();
  introStartBox.classList.add("hidden");
  fireworkBanner.classList.add("hidden");
  manualEnterWrap.classList.add("hidden");
  manualEnterWrap.classList.remove("reveal-up");
  countdownStage.classList.remove("hidden");
  countdownStage.classList.add("flex");

  let sec = 3;
  const tick = () => {
    countdownNum.textContent = String(sec);
    countdownNum.classList.remove("count-pop");
    void countdownNum.offsetWidth;
    countdownNum.classList.add("count-pop");
    playCountdownBeat(sec);

    if (sec > 1) {
      sec--;
      setTimeout(tick, 960);
    } else {
      setTimeout(launch101FireworkShow, 950);
    }
  };
  setTimeout(tick, 260);
}

function launch101FireworkShow() {
  countdownStage.classList.add("hidden");
  fireworkBanner.classList.remove("hidden");
  fireworkBanner.classList.add("flex");
  fw101Active = true;
  playNewYearFanfare();

  enterWorldBtnLabel.textContent = hasEnteredOnce ? "回到暖陽海邊" : "走進 2027 暖陽海邊";

  const cx = window.innerWidth / 2;
  const cy = window.innerHeight * 0.42;
  spawn101Burst(cx, cy - 40, 56);
  setTimeout(() => spawn101Burst(cx - 85, cy + 10, 42), 280);
  setTimeout(() => spawn101Burst(cx + 85, cy + 10, 42), 520);

  clearInterval(fw101AutoTimer);
  fw101AutoTimer = setInterval(() => {
    if (!fw101Active) return;
    const rx = window.innerWidth * (0.18 + Math.random() * 0.64);
    const ry = window.innerHeight * (0.18 + Math.random() * 0.36);
    spawn101Burst(rx, ry, 40);
  }, 1150);

  clearTimeout(revealBtnTimer);
  revealBtnTimer = setTimeout(() => {
    manualEnterWrap.classList.remove("hidden");
    manualEnterWrap.classList.add("reveal-up");
  }, 2500);
}

function enterMainWorld(e) {
  if (e) e.stopPropagation();
  hasEnteredOnce = true;
  clearInterval(fw101AutoTimer);
  clearTimeout(revealBtnTimer);
  fw101Active = false;
  playIntroHarpChord();
  introScreen.classList.add("fade-out");
  mainWorld.classList.remove("opacity-0");
  setTimeout(() => {
    introScreen.style.display = "none";
    introScreen.style.pointerEvents = "none";
    resizeOceanCanvas();
    resizeMainFx();
  }, 950);
}

document.getElementById("startCountdownBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  startCountdownSequence();
});
document.getElementById("enterWorldBtn").addEventListener("click", enterMainWorld);

introScreen.addEventListener("click", (e) => {
  if (!fw101Active || e.target.closest("button")) return;
  spawn101Burst(e.clientX, e.clientY, 44);
});

document.getElementById("replay101Btn").addEventListener("click", () => {
  introScreen.style.display = "flex";
  introScreen.style.pointerEvents = "auto";
  requestAnimationFrame(() => introScreen.classList.remove("fade-out"));
  fw101Particles = [];
  fw101Ctx.clearRect(0, 0, fw101Canvas.width, fw101Canvas.height);
  startCountdownSequence();
});

/* =========================================================================
   主畫面金色煙火 Canvas + 全自動海洋波光 Canvas
   ========================================================================= */
const mainFxCanvas = document.getElementById("mainFxCanvas");
const mainFxCtx = mainFxCanvas.getContext("2d");
let mainParticles = [];

function resizeMainFx() {
  mainFxCanvas.width = window.innerWidth;
  mainFxCanvas.height = window.innerHeight;
}

function spawnMainSparkBurst(x, y, count = 30, silent = false) {
  const colors = ["#F59E0B", "#FB7185", "#FBBF24", "#34D399", "#38BDF8", "#FFFBEB"];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
    const speed = 1.4 + Math.random() * 3.8;
    mainParticles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.8,
      alpha: 1,
      decay: 0.018 + Math.random() * 0.012,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 2 + Math.random() * 2.2
    });
  }
  if (!silent) playFireworkPop();
}

function loopMainFx() {
  if (mainParticles.length > 0) {
    mainFxCtx.clearRect(0, 0, mainFxCanvas.width, mainFxCanvas.height);
    for (let i = mainParticles.length - 1; i >= 0; i--) {
      const p = mainParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.alpha -= p.decay;
      if (p.alpha <= 0) {
        mainParticles.splice(i, 1);
        continue;
      }
      mainFxCtx.globalAlpha = p.alpha;
      mainFxCtx.fillStyle = p.color;
      mainFxCtx.beginPath();
      mainFxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      mainFxCtx.fill();
    }
    mainFxCtx.globalAlpha = 1;
  } else {
    mainFxCtx.clearRect(0, 0, mainFxCanvas.width, mainFxCanvas.height);
  }
  requestAnimationFrame(loopMainFx);
}

document.getElementById("horizon101Btn").addEventListener("click", (e) => {
  e.stopPropagation();
  const rect = e.currentTarget.getBoundingClientRect();
  spawnMainSparkBurst(rect.left + rect.width * 0.7, rect.top + 10, 38);
  setTimeout(() => spawnMainSparkBurst(rect.left + rect.width * 0.5, rect.top - 22, 28), 220);
  showToast("遠方的台北 101 為你綻放暖陽煙火！", "mdi:firework");
});

document.getElementById("skyInteractiveZone").addEventListener("click", (e) => {
  if (e.target.closest("button")) return;
  spawnMainSparkBurst(e.clientX, e.clientY, 26);
});

const oceanCanvas = document.getElementById("oceanCanvas");
const oceanCtx = oceanCanvas.getContext("2d");
let oceanTime = 0;

function resizeOceanCanvas() {
  if (!oceanCanvas) return;
  const rect = oceanCanvas.parentElement.getBoundingClientRect();
  oceanCanvas.width = rect.width;
  oceanCanvas.height = rect.height;
}

function loopOceanCanvas() {
  if (oceanCanvas && oceanCtx && oceanCanvas.width > 0) {
    oceanTime += 0.016;
    const w = oceanCanvas.width;
    const h = oceanCanvas.height;
    oceanCtx.clearRect(0, 0, w, h);

    for (let i = 0; i < 6; i++) {
      const y = (h * (i + 0.6)) / 6.8 + Math.sin(oceanTime + i * 1.15) * 4.5;
      const xOff = Math.sin(oceanTime * 0.72 + i) * 26;
      oceanCtx.beginPath();
      oceanCtx.moveTo(xOff - 50, y);
      oceanCtx.quadraticCurveTo(w * 0.32 + xOff, y - 5.5, w * 0.64 + xOff, y + 3.5);
      oceanCtx.quadraticCurveTo(w * 0.85 + xOff, y + 7, w + 50, y - 2);
      oceanCtx.strokeStyle = `rgba(255, 252, 240, ${0.15 + (i % 2) * 0.07})`;
      oceanCtx.lineWidth = 1.5;
      oceanCtx.stroke();
    }

    for (let j = 0; j < 14; j++) {
      const sx = w * 0.12 + ((j * 43) % (w * 0.78)) + Math.sin(oceanTime * 1.4 + j) * 7;
      const sy = ((j * 25) % (h * 0.74)) + 14;
      const alpha = 0.22 + 0.48 * Math.abs(Math.sin(oceanTime * 2.1 + j * 0.85));
      oceanCtx.fillStyle = `rgba(255, 246, 206, ${alpha})`;
      oceanCtx.fillRect(sx, sy, 9 + (j % 3) * 5, 2);
    }
  }
  requestAnimationFrame(loopOceanCanvas);
}

function startAutoCoastalBreeze() {
  setInterval(() => {
    const treeGifts = document.querySelectorAll(".tree-hanging-gift");
    treeGifts.forEach((el, idx) => {
      setTimeout(() => {
        el.classList.remove("gusting");
        void el.offsetWidth;
        el.classList.add("gusting");
        setTimeout(() => el.classList.remove("gusting"), 1450);
      }, idx * 170);
    });
  }, 9200);
}

/* =========================================================================
   渲染六位朋友禮物盒（五棵獨立海邊願望樹組成樹叢 + 黃文澔海面帆船）
   ========================================================================= */
const oceanSingleContainer = document.getElementById("oceanSingleContainer");
const treeRowTop = document.getElementById("treeRowTop");
const treeRowMid = document.getElementById("treeRowMid");
const treeRowBottom = document.getElementById("treeRowBottom");

const TREE_LEAF_PALETTES = [
  { dark: "#529268", mid: "#66AE7B", light: "#7CC28E" },
  { dark: "#4C8C66", mid: "#5FA579", light: "#75BC8C" },
  { dark: "#57986A", mid: "#6CB480", light: "#82C894" },
  { dark: "#4F9065", mid: "#63AA78", light: "#79BF8C" },
  { dark: "#55946B", mid: "#69AF7E", light: "#80C592" }
];

function createTreeGiftNode(friend, idx) {
  const leaf = TREE_LEAF_PALETTES[idx % TREE_LEAF_PALETTES.length];
  const wrapper = document.createElement("div");
  wrapper.className = "grove-tree-unit";

  wrapper.innerHTML = `
    <svg class="pointer-events-none absolute inset-0 w-full h-full drop-shadow-[0_6px_12px_rgba(120,72,38,0.13)]"
         viewBox="0 0 160 174" fill="none" aria-hidden="true">
      <ellipse cx="80" cy="162" rx="44" ry="7" fill="#C9965E" opacity="0.45"/>
      <path d="M72,161 C74,136 75,112 73,90 L87,90 C85,112 86,136 88,161 Z" fill="#8A5A3B"/>
      <path d="M77,112 Q58,95 44,82" stroke="#8A5A3B" stroke-width="5" stroke-linecap="round"/>
      <path d="M83,110 Q102,93 116,80" stroke="#8A5A3B" stroke-width="5" stroke-linecap="round"/>

      <g class="tree-canopy-sway" style="--canopy-dur: ${5.4 + (idx % 3) * 0.7}s; --canopy-delay: ${-idx * 0.9}s;">
        <circle cx="44" cy="76" r="34" fill="${leaf.dark}"/>
        <circle cx="116" cy="76" r="34" fill="${leaf.dark}"/>
        <circle cx="80" cy="50" r="40" fill="${leaf.mid}"/>
        <circle cx="56" cy="52" r="29" fill="${leaf.light}"/>
        <circle cx="104" cy="52" r="29" fill="${leaf.light}"/>
        <circle cx="80" cy="78" r="36" fill="${leaf.mid}"/>
        <path d="M50,62 Q80,55 110,62" stroke="#7A4E32" stroke-width="3.2" stroke-linecap="round" opacity="0.72"/>
        <circle cx="42" cy="52" r="3.4" fill="#FDE68A" opacity="0.9"/>
        <circle cx="118" cy="50" r="3.2" fill="#FBCFE8" opacity="0.9"/>
        <circle cx="80" cy="24" r="3" fill="${friend.lightBg}" opacity="0.95"/>
        <circle cx="122" cy="84" r="2.8" fill="#FEF08A" opacity="0.85"/>
      </g>
    </svg>

    <div class="absolute top-[56px] left-1/2 -translate-x-1/2 z-20">
      <button type="button"
              class="tree-hanging-gift pointer-events-auto flex flex-col items-center group focus:outline-none"
              style="--sway-dur: ${3.8 + (idx % 3) * 0.6}s; --sway-delay: ${-idx * 0.85}s;">
        <span class="w-2 h-2 rounded-full bg-amber-200 border border-amber-800/50 -mb-0.5 shadow-xs"></span>
        <span class="w-[1.8px] h-4 bg-amber-950/60"></span>

        <div class="relative w-12 h-11 rounded-xl shadow-md flex items-center justify-center transition-transform group-active:scale-95 border border-white/80"
             style="background: linear-gradient(135deg, ${friend.color}, ${friend.color}DD);">
          <div class="absolute inset-x-0 h-2 bg-white/35"></div>
          <div class="absolute inset-y-0 w-2 bg-white/35"></div>
          <iconify-icon icon="mdi:gift" width="22" height="22" class="relative z-10 text-white drop-shadow-sm"></iconify-icon>
        </div>

        <div class="mt-1.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/95 shadow-md border whitespace-nowrap"
             style="border-color: ${friend.color}77; color: ${friend.color};">
          <iconify-icon icon="${friend.frontIcon}" width="13" height="13"></iconify-icon>
          <span class="text-[11px] font-bold tracking-tight">${friend.name}</span>
          <iconify-icon icon="${friend.backIcon}" width="13" height="13"></iconify-icon>
        </div>
      </button>
    </div>
  `;

  wrapper.querySelector("button").addEventListener("click", () => handleGiftClick(friend));
  return wrapper;
}

function createOceanSailboatGift(friend) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "ocean-boat-gift relative flex flex-col items-center group focus:outline-none px-2";

  btn.innerHTML = `
    <div class="relative flex flex-col items-center">
      <div class="w-0 h-0 border-l-[10px] border-l-transparent border-r-[24px] border-r-transparent border-b-[26px] border-b-amber-50/90 drop-shadow-sm -mb-2 translate-x-2"></div>
      <div class="relative z-10 w-14 h-12 rounded-xl shadow-lg flex items-center justify-center transition-transform group-active:scale-95 border border-white/70"
           style="background: linear-gradient(135deg, ${friend.color}, #124E78);">
        <div class="absolute inset-x-0 h-2 bg-amber-100/60"></div>
        <div class="absolute inset-y-0 w-2 bg-amber-100/60"></div>
        <iconify-icon icon="mdi:gift" width="24" height="24" class="relative z-10 text-white drop-shadow-sm"></iconify-icon>
      </div>
    </div>
    <div class="relative -mt-2 w-24 h-5 rounded-b-full shadow-md border-b-2 border-amber-950/30"
         style="background: linear-gradient(180deg, #C98B53 0%, #8C5830 100%);">
      <div class="boat-wake-ring"></div>
    </div>
    <div class="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 shadow-md border whitespace-nowrap"
         style="border-color: ${friend.color}88; color: ${friend.color};">
      <iconify-icon icon="${friend.frontIcon}" width="14" height="14"></iconify-icon>
      <span class="text-xs font-bold tracking-wide">${friend.name}</span>
      <iconify-icon icon="${friend.backIcon}" width="14" height="14"></iconify-icon>
    </div>
  `;

  btn.addEventListener("click", () => handleGiftClick(friend));
  return btn;
}

function renderAllGifts() {
  oceanSingleContainer.innerHTML = "";
  treeRowTop.innerHTML = "";
  treeRowMid.innerHTML = "";
  treeRowBottom.innerHTML = "";

  let treeIdx = 0;
  FRIENDS_DATA.forEach((friend) => {
    if (friend.location === "ocean") {
      oceanSingleContainer.appendChild(createOceanSailboatGift(friend));
    } else {
      const node = createTreeGiftNode(friend, treeIdx++);
      if (friend.row === "top") treeRowTop.appendChild(node);
      else if (friend.row === "mid") treeRowMid.appendChild(node);
      else treeRowBottom.appendChild(node);
    }
  });
}

/* =========================================================================
   幸運四葉草/三葉草 + 沙灘小羊（左右永不重複、每點必換新台詞）+ 祝福雨
   ========================================================================= */
const luckCountEl = document.getElementById("luckCount");

function triggerBlessingRain() {
  const iconPool = [
    { name: "mdi:clover", color: "#10B981" },
    { name: "emojione-monotone:shamrock", color: "#34D399" },
    { name: "ph:sparkle-fill", color: "#F59E0B" },
    { name: "mdi:heart", color: "#FB7185" },
    { name: "mdi:star-four-points", color: "#FBBF24" },
    { name: "mdi:sheep", color: "#D97706" }
  ];
  for (let i = 0; i < 28; i++) {
    const pick = iconPool[Math.floor(Math.random() * iconPool.length)];
    const el = document.createElement("div");
    el.className = "blessing-particle";
    el.style.left = `${Math.random() * 94}%`;
    el.style.color = pick.color;
    el.style.setProperty("--dur", `${2.8 + Math.random() * 2.2}s`);
    el.style.animationDelay = `${Math.random() * 0.9}s`;
    el.innerHTML = `<iconify-icon icon="${pick.name}" width="22" height="22"></iconify-icon>`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 5600);
  }
}

function triggerCloverLuck(btnEl) {
  playArpeggio([587.33, 739.99, 880], 60, 0.36);
  if (btnEl) {
    btnEl.classList.add("clover-spin");
    setTimeout(() => btnEl.classList.remove("clover-spin"), 480);
  }
  luckPoints = Math.min(5, luckPoints + 1);
  luckCountEl.textContent = String(luckPoints);

  if (luckPoints === 5) {
    showToast("集滿 5 份幸運！2027 幸運草與金光祝福雨降臨！", "mdi:clover");
    triggerBlessingRain();
    luckPoints = 0;
    setTimeout(() => { luckCountEl.textContent = "0"; }, 1800);
  } else {
    showToast(`收集到第 ${luckPoints} 份新年好運！`, "mdi:clover");
  }
}

document.getElementById("leftCloverBtn").addEventListener("click", function (e) {
  e.stopPropagation();
  triggerCloverLuck(this);
});
document.getElementById("rightShamrockBtn").addEventListener("click", function (e) {
  e.stopPropagation();
  triggerCloverLuck(this);
});
document.getElementById("luckBadgeBtn").addEventListener("click", () => triggerCloverLuck(null));

function bindSheep(btnId, bubbleId, otherBubbleId) {
  const btn = document.getElementById(btnId);
  const bubble = document.getElementById(bubbleId);
  const otherBubble = document.getElementById(otherBubbleId);

  const triggerSheep = () => {
    playArpeggio([523.25, 659.25], 80, 0.35);

    btn.classList.remove("sheep-hop");
    void btn.offsetWidth;
    btn.classList.add("sheep-hop");

    const currentText = bubble.textContent.trim();
    const otherText = otherBubble ? otherBubble.textContent.trim() : "";
    const candidates = SHEEP_LINES.filter((line) => line !== currentText && line !== otherText);
    const nextLine = candidates[Math.floor(Math.random() * candidates.length)] || SHEEP_LINES[0];

    bubble.textContent = nextLine;
    bubble.classList.remove("bubble-pop");
    void bubble.offsetWidth;
    bubble.classList.add("bubble-pop");
  };

  btn.addEventListener("click", triggerSheep);
  bubble.addEventListener("click", triggerSheep);
}
bindSheep("sheepLeftBtn", "sheepLeftBubble", "sheepRightBubble");
bindSheep("sheepRightBtn", "sheepRightBubble", "sheepLeftBubble");

/* =========================================================================
   安全彈窗開關工具（強制歸零頂部捲動）
   ========================================================================= */
function openModalSafe(modalEl) {
  if (document.activeElement && typeof document.activeElement.blur === "function") {
    document.activeElement.blur();
  }
  document.documentElement.classList.add("modal-open");
  document.body.classList.add("modal-open");
  modalEl.classList.add("active");
  modalEl.scrollTop = 0;
  requestAnimationFrame(() => { modalEl.scrollTop = 0; });
  setTimeout(() => { modalEl.scrollTop = 0; }, 50);
  setTimeout(() => { modalEl.scrollTop = 0; }, 160);
}

function closeModalSafe(modalEl) {
  modalEl.classList.remove("active");
  const anyOpen = document.querySelector(".modal-backdrop.active");
  if (!anyOpen) {
    document.documentElement.classList.remove("modal-open");
    document.body.classList.remove("modal-open");
  }
}

// 放天燈彈窗
const lanternModal = document.getElementById("lanternModal");
const lanternInput = document.getElementById("lanternInput");

document.getElementById("openLanternBtn").addEventListener("click", () => {
  lanternInput.value = "";
  openModalSafe(lanternModal);
});
document.getElementById("closeLanternBtn").addEventListener("click", () => closeModalSafe(lanternModal));
document.querySelectorAll(".wish-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    lanternInput.value = chip.textContent;
    playTone(659.25, 0.16, 0.25);
  });
});

document.getElementById("launchLanternBtn").addEventListener("click", () => {
  const wish = lanternInput.value.trim() || "2027 一切順利";
  closeModalSafe(lanternModal);

  const lantern = document.createElement("div");
  lantern.className = "sky-lantern flex flex-col items-center";
  lantern.style.left = `${18 + Math.random() * 64}%`;
  lantern.innerHTML = `
    <div class="w-16 h-20 rounded-t-2xl rounded-b-lg bg-gradient-to-b from-amber-300 via-orange-400 to-rose-500 shadow-[0_0_24px_rgba(251,146,60,0.85)] border border-amber-100/80 flex items-center justify-center p-1 text-center">
      <span class="font-serif-tc text-[10px] font-bold text-[#4A1D0B] leading-tight text-balance">${escapeHtml(wish)}</span>
    </div>
    <div class="w-4 h-2 bg-yellow-100 rounded-full blur-[2px] -mt-1"></div>
  `;
  document.body.appendChild(lantern);
  playArpeggio([440, 554.37, 659.25, 880], 85, 0.36);
  showToast(`「${wish}」天燈已乘著海風升空！`, "mdi:lantern");
  setTimeout(() => lantern.remove(), 11800);
});

/* =========================================================================
   步驟一：雙重生日相加密碼鎖
   ========================================================================= */
const passwordModal = document.getElementById("passwordModal");
const passwordCard = document.getElementById("passwordCard");
const pwdBadge = document.getElementById("pwdBadge");
const pwdFrontIcon = document.getElementById("pwdFrontIcon");
const pwdBackIcon = document.getElementById("pwdBackIcon");
const pwdFriendName = document.getElementById("pwdFriendName");
const pwdInput = document.getElementById("pwdInput");
const pwdErrorMsg = document.getElementById("pwdErrorMsg");
const submitPwdBtn = document.getElementById("submitPwdBtn");
const demoUnlockBtn = document.getElementById("demoUnlockBtn");

function handleGiftClick(friend) {
  currentFriend = friend;
  playTone(587.33, 0.18, 0.3, "triangle");

  passwordCard.style.borderColor = friend.color;
  pwdBadge.style.background = friend.lightBg;
  pwdBadge.style.color = friend.color;
  pwdFrontIcon.innerHTML = `<iconify-icon icon="${friend.frontIcon}" width="15" height="15"></iconify-icon>`;
  pwdBackIcon.innerHTML = `<iconify-icon icon="${friend.backIcon}" width="15" height="15"></iconify-icon>`;
  pwdFriendName.textContent = friend.name;
  submitPwdBtn.style.background = friend.color;

  pwdInput.value = "";
  pwdErrorMsg.textContent = "";

  if (DEMO_MODE) demoUnlockBtn.classList.remove("hidden");
  else demoUnlockBtn.classList.add("hidden");

  openModalSafe(passwordModal);
}

document.getElementById("closePwdBtn").addEventListener("click", () => closeModalSafe(passwordModal));

const keyFreqs = {
  "1": 261.63, "2": 293.66, "3": 329.63,
  "4": 349.23, "5": 392.00, "6": 440.00,
  "7": 493.88, "8": 523.25, "9": 587.33, "0": 659.25
};
document.querySelectorAll(".num-key").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (pwdInput.value.length >= 10) return;
    const n = btn.dataset.num;
    pwdInput.value += n;
    pwdErrorMsg.textContent = "";
    playTone(keyFreqs[n] || 440, 0.18, 0.28, "triangle");
  });
});
document.getElementById("keyClearBtn").addEventListener("click", () => {
  pwdInput.value = "";
  pwdErrorMsg.textContent = "";
  playTone(220, 0.1, 0.2);
});
document.getElementById("keyDelBtn").addEventListener("click", () => {
  pwdInput.value = pwdInput.value.slice(0, -1);
  playTone(260, 0.1, 0.2);
});

function tryPreRequestMotionPermission() {
  if (
    !motionListenerAttached &&
    typeof DeviceMotionEvent !== "undefined" &&
    typeof DeviceMotionEvent.requestPermission === "function"
  ) {
    DeviceMotionEvent.requestPermission()
      .then((res) => {
        if (res === "granted") attachMotionListener();
      })
      .catch(() => {});
  }
}

function verifyPassword() {
  if (!currentFriend) return;
  const expected = Number(currentFriend.birthday) + MY_BIRTHDAY;
  const entered = parseInt(pwdInput.value.trim(), 10);

  if (entered === expected) {
    tryPreRequestMotionPermission();
    playArpeggio([523.25, 659.25, 783.99, 1046.5], 65, 0.38);
    closeModalSafe(passwordModal);
    openUnboxModal(currentFriend);
  } else {
    pwdErrorMsg.textContent = "密碼不太對喔，再算一次看看";
    passwordCard.classList.remove("shake-error");
    void passwordCard.offsetWidth;
    passwordCard.classList.add("shake-error");
    playTone(190, 0.22, 0.28, "sawtooth");
  }
}

submitPwdBtn.addEventListener("click", verifyPassword);
pwdInput.addEventListener("keydown", (e) => { if (e.key === "Enter") verifyPassword(); });

demoUnlockBtn.addEventListener("click", () => {
  if (!currentFriend) return;
  tryPreRequestMotionPermission();
  playArpeggio([523.25, 659.25, 783.99], 65, 0.36);
  closeModalSafe(passwordModal);
  openUnboxModal(currentFriend);
});

/* =========================================================================
   步驟二 & 三：滑動慢慢鬆開立體蝴蝶結 -> 刮刮樂式 3D 火漆印章
   ========================================================================= */
const unwrapModal = document.getElementById("unwrapModal");
const unboxCard = document.getElementById("unboxCard");
const unboxSubtitle = document.getElementById("unboxSubtitle");
const unboxTitle = document.getElementById("unboxTitle");
const ribbonStage = document.getElementById("ribbonStage");
const sealStage = document.getElementById("sealStage");
const ribbonProgressHint = document.getElementById("ribbonProgressHint");

const svgBoxBase = document.getElementById("svgBoxBase");
const svgBoxLidRect = document.getElementById("svgBoxLidRect");
const svgGiftLid = document.getElementById("svgGiftLid");
const svgBoxRibbonV = document.getElementById("svgBoxRibbonV");
const svgBoxRibbonH = document.getElementById("svgBoxRibbonH");
const svgLidRibbonV = document.getElementById("svgLidRibbonV");
const svgBowGroup = document.getElementById("svgBowGroup");
const bowLoopLeft = document.getElementById("bowLoopLeft");
const bowLoopRight = document.getElementById("bowLoopRight");
const bowTailLeft = document.getElementById("bowTailLeft");
const bowTailRight = document.getElementById("bowTailRight");
const bowCenterKnot = document.getElementById("bowCenterKnot");

const ribbonTrack = document.getElementById("ribbonTrack");
const ribbonFill = document.getElementById("ribbonFill");
const ribbonThumb = document.getElementById("ribbonThumb");

const envelopeBody = document.getElementById("envelopeBody");
const waxScratchZone = document.getElementById("waxScratchZone");
const waxScratchCanvas = document.getElementById("waxScratchCanvas");
const waxCtx = waxScratchCanvas.getContext("2d", { willReadFrequently: true });
const waxPeelBar = document.getElementById("waxPeelBar");
const sealGuideText = document.getElementById("sealGuideText");

let isDraggingRibbon = false;
let ribbonStartX = 0;
let lastRustleStep = 0;

let isScratchingWax = false;
let waxBroken = false;
let waxLastPos = null;
let lastScratchSoundAt = 0;
let lastScratchVibAt = 0;
let currentWaxPalette = ["#F08CA8", "#B83558", "#6B122C"];

function drawWaxSealOnCanvas(palette) {
  const [cLight, cMid, cDark] = palette;
  currentWaxPalette = palette;
  const cx = 90;
  const cy = 90;

  waxCtx.globalCompositeOperation = "source-over";
  waxCtx.clearRect(0, 0, 180, 180);

  // 1. 不規則手工融蠟外緣
  waxCtx.beginPath();
  const steps = 72;
  for (let i = 0; i <= steps; i++) {
    const ang = (Math.PI * 2 * i) / steps;
    const r = 74 + Math.sin(ang * 3) * 2.8 + Math.cos(ang * 5 + 0.6) * 2.2 + Math.sin(ang * 7) * 1.1;
    const x = cx + Math.cos(ang) * r;
    const y = cy + Math.sin(ang) * r;
    if (i === 0) waxCtx.moveTo(x, y);
    else waxCtx.lineTo(x, y);
  }
  waxCtx.closePath();

  const outerGrad = waxCtx.createRadialGradient(cx - 22, cy - 26, 8, cx, cy, 80);
  outerGrad.addColorStop(0, cLight);
  outerGrad.addColorStop(0.58, cMid);
  outerGrad.addColorStop(1, cDark);
  waxCtx.fillStyle = outerGrad;
  waxCtx.fill();

  // 2. 左上立體高光反光弧
  waxCtx.beginPath();
  waxCtx.arc(cx, cy, 62, Math.PI * 1.08, Math.PI * 1.56);
  waxCtx.strokeStyle = "rgba(255, 255, 255, 0.36)";
  waxCtx.lineWidth = 6;
  waxCtx.lineCap = "round";
  waxCtx.stroke();

  // 3. 內部壓印凹槽圓面
  waxCtx.beginPath();
  waxCtx.arc(cx, cy, 52, 0, Math.PI * 2);
  const innerGrad = waxCtx.createRadialGradient(cx + 16, cy + 18, 6, cx, cy, 55);
  innerGrad.addColorStop(0, cMid);
  innerGrad.addColorStop(0.72, cDark);
  innerGrad.addColorStop(1, "#26090F");
  waxCtx.fillStyle = innerGrad;
  waxCtx.fill();
  waxCtx.strokeStyle = "rgba(255, 255, 255, 0.22)";
  waxCtx.lineWidth = 2.4;
  waxCtx.stroke();

  // 4. 燙金虛線細環
  const goldGrad = waxCtx.createLinearGradient(40, 40, 140, 140);
  goldGrad.addColorStop(0, "#FFF7D6");
  goldGrad.addColorStop(0.5, "#F6C85F");
  goldGrad.addColorStop(1, "#C68B2C");

  waxCtx.save();
  waxCtx.beginPath();
  waxCtx.arc(cx, cy, 44, 0, Math.PI * 2);
  waxCtx.setLineDash([4.5, 3.5]);
  waxCtx.strokeStyle = goldGrad;
  waxCtx.lineWidth = 1.8;
  waxCtx.stroke();
  waxCtx.restore();

  // 5. 燙金 2027 與四葉草浮雕
  waxCtx.fillStyle = goldGrad;
  waxCtx.font = "900 24px 'Noto Serif TC', serif";
  waxCtx.textAlign = "center";
  waxCtx.textBaseline = "middle";
  waxCtx.fillText("2027", cx, cy - 8);

  const cloverY = cy + 18;
  [
    [-6, -4], [6, -4], [-6, 6], [6, 6]
  ].forEach(([dx, dy]) => {
    waxCtx.beginPath();
    waxCtx.arc(cx + dx, cloverY + dy, 5.2, 0, Math.PI * 2);
    waxCtx.fill();
  });
}

function eraseOrganicWaxAt(x, y) {
  waxCtx.save();
  waxCtx.globalCompositeOperation = "destination-out";
  waxCtx.beginPath();
  waxCtx.arc(x, y, 16, 0, Math.PI * 2);
  waxCtx.fill();
  for (let i = 0; i < 4; i++) {
    const ox = (Math.random() - 0.5) * 20;
    const oy = (Math.random() - 0.5) * 20;
    const r = 6 + Math.random() * 8;
    waxCtx.beginPath();
    waxCtx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
    waxCtx.fill();
  }
  waxCtx.restore();
}

function spawnWaxFlakes(clientX, clientY, count = 2) {
  for (let i = 0; i < count; i++) {
    const flake = document.createElement("span");
    flake.className = "wax-flake";
    const size = 4 + Math.random() * 5;
    flake.style.width = `${size}px`;
    flake.style.height = `${size * (0.7 + Math.random() * 0.5)}px`;
    flake.style.left = `${clientX + (Math.random() - 0.5) * 14}px`;
    flake.style.top = `${clientY + (Math.random() - 0.5) * 14}px`;
    flake.style.background = Math.random() > 0.45 ? currentWaxPalette[1] : currentWaxPalette[0];
    flake.style.setProperty("--fx", `${(Math.random() - 0.5) * 46}px`);
    flake.style.setProperty("--fy", `${26 + Math.random() * 38}px`);
    flake.style.setProperty("--frot", `${(Math.random() - 0.5) * 280}deg`);
    document.body.appendChild(flake);
    setTimeout(() => flake.remove(), 620);
  }
}

function getWaxClearedRatio() {
  const imgData = waxCtx.getImageData(0, 0, 180, 180).data;
  let totalInSeal = 0;
  let clearedInSeal = 0;
  for (let y = 18; y <= 162; y += 4) {
    for (let x = 18; x <= 162; x += 4) {
      const dx = x - 90;
      const dy = y - 90;
      if (dx * dx + dy * dy <= 66 * 66) {
        totalInSeal++;
        const alpha = imgData[(y * 180 + x) * 4 + 3];
        if (alpha < 80) clearedInSeal++;
      }
    }
  }
  return totalInSeal > 0 ? clearedInSeal / totalInSeal : 0;
}

function getCanvasPoint(e) {
  const rect = waxScratchCanvas.getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) / rect.width) * 180,
    y: ((e.clientY - rect.top) / rect.height) * 180
  };
}

function completeWaxPeel() {
  if (waxBroken) return;
  waxBroken = true;
  isScratchingWax = false;

  const rect = waxScratchZone.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  waxPeelBar.style.width = "100%";
  playPaperTearAndWaxPop();
  if (navigator.vibrate) navigator.vibrate([35, 25, 55]);

  spawnWaxFlakes(cx, cy, 10);
  waxScratchZone.classList.add("peeled-done");
  sealGuideText.textContent = "封蠟已撕開，正在展開手寫信箋...";
  spawnMainSparkBurst(cx, cy, 26, true);

  setTimeout(() => {
    envelopeBody.classList.add("opened");
    playArpeggio([523.25, 659.25, 783.99, 1046.5], 65, 0.38);
  }, 340);

  setTimeout(() => {
    closeModalSafe(unwrapModal);
    openLetterModal(currentFriend);
  }, 1180);
}

function handleWaxScratchMove(e) {
  if (!isScratchingWax || waxBroken) return;
  const pt = getCanvasPoint(e);

  if (waxLastPos) {
    const dist = Math.hypot(pt.x - waxLastPos.x, pt.y - waxLastPos.y);
    const segs = Math.max(1, Math.ceil(dist / 7));
    for (let i = 1; i <= segs; i++) {
      const ix = waxLastPos.x + ((pt.x - waxLastPos.x) * i) / segs;
      const iy = waxLastPos.y + ((pt.y - waxLastPos.y) * i) / segs;
      eraseOrganicWaxAt(ix, iy);
    }
  } else {
    eraseOrganicWaxAt(pt.x, pt.y);
  }
  waxLastPos = pt;

  const now = Date.now();
  if (now - lastScratchSoundAt > 62) {
    lastScratchSoundAt = now;
    const rawRatio = getWaxClearedRatio();
    const displayPct = Math.min(100, Math.round((rawRatio / 0.62) * 100));

    playWaxScratchSound(displayPct / 100);
    spawnWaxFlakes(e.clientX, e.clientY, 2);

    waxPeelBar.style.width = `${displayPct}%`;
    if (displayPct < 35) {
      sealGuideText.textContent = `封蠟剝落中（${displayPct}%）繼續來回刮開～`;
    } else if (displayPct < 80) {
      sealGuideText.textContent = `快撕開囉（${displayPct}%）再刮幾下！`;
    } else {
      sealGuideText.textContent = `就差最後一點點（${displayPct}%）！`;
    }

    if (now - lastScratchVibAt > 120) {
      lastScratchVibAt = now;
      if (navigator.vibrate) navigator.vibrate(10);
    }

    if (rawRatio >= 0.62) {
      completeWaxPeel();
    }
  }
}

waxScratchCanvas.addEventListener("pointerdown", (e) => {
  if (waxBroken) return;
  isScratchingWax = true;
  waxLastPos = null;
  waxScratchCanvas.setPointerCapture(e.pointerId);
  handleWaxScratchMove(e);
});

waxScratchCanvas.addEventListener("pointermove", handleWaxScratchMove);

function stopWaxScratch() {
  if (isScratchingWax && !waxBroken) {
    const rawRatio = getWaxClearedRatio();
    if (rawRatio >= 0.62) completeWaxPeel();
  }
  isScratchingWax = false;
  waxLastPos = null;
}
waxScratchCanvas.addEventListener("pointerup", stopWaxScratch);
waxScratchCanvas.addEventListener("pointercancel", stopWaxScratch);

function updateBowUntieVisual(r) {
  const knotScale = 1 - r * 0.45;
  bowCenterKnot.setAttribute("transform", `translate(100, 65) scale(${1 + r * 0.25}, ${knotScale}) translate(-100, -65)`);
  bowCenterKnot.style.opacity = String(Math.max(0, 1 - r * 1.15));

  bowLoopLeft.setAttribute("transform", `translate(${-r * 22}, ${r * 12}) rotate(${-r * 28}, 96, 64) scale(${1 + r * 0.15}, ${Math.max(0.25, 1 - r * 0.65)})`);
  bowLoopRight.setAttribute("transform", `translate(${r * 22}, ${r * 12}) rotate(${r * 28}, 104, 64) scale(${1 + r * 0.15}, ${Math.max(0.25, 1 - r * 0.65)})`);

  bowTailLeft.setAttribute("transform", `translate(${-r * 16}, ${r * 16}) rotate(${r * 18}, 96, 66) scale(1, ${1 + r * 0.35})`);
  bowTailRight.setAttribute("transform", `translate(${r * 16}, ${r * 16}) rotate(${-r * 18}, 104, 66) scale(1, ${1 + r * 0.35})`);

  const ribOp = Math.max(0, 0.92 - r * 1.1);
  svgBoxRibbonV.style.opacity = String(ribOp);
  svgBoxRibbonH.style.opacity = String(ribOp);
  svgLidRibbonV.style.opacity = String(ribOp);
  svgBowGroup.style.opacity = String(Math.max(0, 1 - Math.max(0, (r - 0.72) * 3.6)));

  if (r < 0.94) {
    svgGiftLid.style.transform = `translateY(${-r * 6}px) rotate(${Math.sin(r * 14) * 2.5}deg)`;
  } else {
    svgGiftLid.style.transform = "translateY(-28px) rotate(-14deg)";
  }

  if (r > 0.15 && r < 0.85) {
    ribbonProgressHint.innerHTML = `<iconify-icon icon="mdi:ribbon" width="15" height="15"></iconify-icon><span>蝴蝶結正在一點一點慢慢鬆開...</span>`;
  } else if (r >= 0.85) {
    ribbonProgressHint.innerHTML = `<iconify-icon icon="ph:sparkle-fill" width="15" height="15"></iconify-icon><span>就快完全解開了</span>`;
  } else {
    ribbonProgressHint.innerHTML = `<iconify-icon icon="mdi:hand-pointing-right" width="15" height="15"></iconify-icon><span>向右滑動，慢慢鬆開蝴蝶結</span>`;
  }
}

function openUnboxModal(friend) {
  unboxCard.style.borderColor = friend.color;
  unboxSubtitle.style.color = friend.color;
  unboxSubtitle.textContent = `給 ${friend.name} 的專屬禮物`;
  unboxTitle.textContent = "慢慢鬆開專屬蝴蝶結";

  svgBoxBase.setAttribute("fill", friend.color);
  svgBoxLidRect.setAttribute("fill", friend.color);
  ribbonFill.style.background = friend.color;
  ribbonThumb.style.background = friend.color;
  waxPeelBar.style.background = friend.color;
  waxPeelBar.style.width = "0%";

  drawWaxSealOnCanvas(friend.waxPalette);

  ribbonStage.classList.remove("hidden");
  sealStage.classList.add("hidden");
  ribbonThumb.style.left = "4px";
  ribbonFill.style.width = "48px";
  lastRustleStep = 0;
  updateBowUntieVisual(0);

  waxBroken = false;
  isScratchingWax = false;
  waxLastPos = null;
  envelopeBody.classList.remove("opened");
  waxScratchZone.classList.remove("peeled-done");
  sealGuideText.textContent = "用手指在火漆印章上來回刮一刮，把封蠟慢慢撕開";

  openModalSafe(unwrapModal);
}

document.getElementById("closeUnboxBtn").addEventListener("click", () => closeModalSafe(unwrapModal));

ribbonThumb.addEventListener("pointerdown", (e) => {
  isDraggingRibbon = true;
  ribbonStartX = e.clientX - (parseFloat(ribbonThumb.style.left) || 4);
  ribbonThumb.setPointerCapture(e.pointerId);
});

ribbonThumb.addEventListener("pointermove", (e) => {
  if (!isDraggingRibbon) return;
  const maxLeft = ribbonTrack.clientWidth - ribbonThumb.clientWidth - 4;
  const nextLeft = Math.max(4, Math.min(maxLeft, e.clientX - ribbonStartX));
  ribbonThumb.style.left = `${nextLeft}px`;
  ribbonFill.style.width = `${nextLeft + 40}px`;

  const ratio = (nextLeft - 4) / Math.max(1, maxLeft - 4);
  updateBowUntieVisual(ratio);

  const step = Math.floor(ratio * 7);
  if (step > lastRustleStep) {
    lastRustleStep = step;
    playSilkRustle(ratio);
  }

  if (ratio >= 0.96) {
    isDraggingRibbon = false;
    updateBowUntieVisual(1);
    playArpeggio([587.33, 739.99, 880, 1174.66], 60, 0.38);
    spawnMainSparkBurst(window.innerWidth / 2, window.innerHeight * 0.45, 24, true);
    setTimeout(() => {
      ribbonStage.classList.add("hidden");
      sealStage.classList.remove("hidden");
      unboxTitle.textContent = "刮開火漆，撕開封口";
      unwrapModal.scrollTop = 0;
    }, 420);
  }
});

function resetRibbonOnCancel() {
  if (!isDraggingRibbon) return;
  isDraggingRibbon = false;
  ribbonThumb.style.left = "4px";
  ribbonFill.style.width = "48px";
  lastRustleStep = 0;
  updateBowUntieVisual(0);
}
ribbonThumb.addEventListener("pointerup", resetRibbonOnCancel);
ribbonThumb.addEventListener("pointercancel", resetRibbonOnCancel);

/* =========================================================================
   步驟四：手寫信箋 + 純晃手機 3D 紅金竹籤筒幸運籤（驚喜籤永不重複）
   ========================================================================= */
const letterModal = document.getElementById("letterModal");
const letterFrame = document.getElementById("letterFrame");
const letterSoftTint = document.getElementById("letterSoftTint");
const letterHeaderTag = document.getElementById("letterHeaderTag");
const letterHeaderIcon = document.getElementById("letterHeaderIcon");
const letterSalutation = document.getElementById("letterSalutation");
const letterPaperBox = document.getElementById("letterPaperBox");
const letterBody = document.getElementById("letterBody");
const customSilhouetteImg = document.getElementById("customSilhouetteImg");
const defaultSilhouette = document.getElementById("defaultSilhouette");

const fortuneTubeBox = document.getElementById("fortuneTubeBox");
const fortuneResultBox = document.getElementById("fortuneResultBox");
const shakeTubeBtn = document.getElementById("shakeTubeBtn");
const bambooCylinderSvg = document.getElementById("bambooCylinderSvg");
const goldenShootStick = document.getElementById("goldenShootStick");
const runningSheepWrap = document.getElementById("runningSheepWrap");
const shakeStatusPill = document.getElementById("shakeStatusPill");
const shakeBarFill = document.getElementById("shakeBarFill");
const shakePercentText = document.getElementById("shakePercentText");
const enableMotionBtn = document.getElementById("enableMotionBtn");
const motionActiveBadge = document.getElementById("motionActiveBadge");
const desktopShakeBtn = document.getElementById("desktopShakeBtn");
const fortuneCardStyled = document.getElementById("fortuneCardStyled");
const fortuneLevelBadge = document.getElementById("fortuneLevelBadge");
const fortuneBadgeText = document.getElementById("fortuneBadgeText");
const fortuneKeyword = document.getElementById("fortuneKeyword");
const fortuneText = document.getElementById("fortuneText");
const fortuneLuckyTags = document.getElementById("fortuneLuckyTags");
const warmShowerBtn = document.getElementById("warmShowerBtn");

let shakeProgress = 0;
let fortuneDrawn = false;
let isShootingStick = false;
let fortuneRevealLockUntil = 0;
let lastShakeTime = 0;
let lastAcc = { x: null, y: null, z: null };
let motionListenerAttached = false;
let bonusDeck = [];

let bambooShakeResetTimer = null;
let bambooShakeRaf = null;
let goldenStickRaf = null;
let cardFlipRaf = null;
let fortuneRevealTimer = null;

// SVG 專用安全動畫重播器（解決第二次與切換朋友後沒有搖晃動畫的問題）
function triggerBambooShakeAnim() {
  clearTimeout(bambooShakeResetTimer);
  cancelAnimationFrame(bambooShakeRaf);
  bambooCylinderSvg.classList.remove("bamboo-shaking");
  void bambooCylinderSvg.getBoundingClientRect();
  bambooShakeRaf = requestAnimationFrame(() => {
    bambooCylinderSvg.classList.add("bamboo-shaking");
    bambooShakeResetTimer = setTimeout(() => {
      bambooCylinderSvg.classList.remove("bamboo-shaking");
    }, 460);
  });
}

function triggerGoldenStickAnim() {
  cancelAnimationFrame(goldenStickRaf);
  goldenShootStick.classList.remove("golden-stick-shooting");
  void goldenShootStick.getBoundingClientRect();
  goldenStickRaf = requestAnimationFrame(() => {
    goldenShootStick.classList.add("golden-stick-shooting");
  });
}

function triggerCardFlipAnim() {
  cancelAnimationFrame(cardFlipRaf);
  fortuneResultBox.classList.remove("card-flip-reveal");
  void fortuneResultBox.getBoundingClientRect();
  cardFlipRaf = requestAnimationFrame(() => {
    fortuneResultBox.classList.add("card-flip-reveal");
  });
}

function getNextUniqueBonusLot(excludeKw) {
  if (bonusDeck.length === 0) {
    bonusDeck = BONUS_LOTS.slice();
    for (let i = bonusDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bonusDeck[i], bonusDeck[j]] = [bonusDeck[j], bonusDeck[i]];
    }
    if (bonusDeck.length > 1 && bonusDeck[bonusDeck.length - 1].kw === excludeKw) {
      const first = bonusDeck.shift();
      bonusDeck.push(first);
    }
  }
  const picked = bonusDeck.pop();
  if (picked.kw === excludeKw && bonusDeck.length > 0) {
    const alt = bonusDeck.pop();
    bonusDeck.unshift(picked);
    return alt;
  }
  return picked;
}

function renderLuckyTags(item, colorName) {
  fortuneLuckyTags.innerHTML = `
    <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/95 border border-amber-200 text-[10px] font-bold text-[#6E3F2E]">
      <iconify-icon icon="mdi:clover" width="12" height="12" class="text-emerald-500"></iconify-icon>
      <span>幸運小物：${item}</span>
    </span>
    <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/95 border border-amber-200 text-[10px] font-bold text-[#6E3F2E]">
      <iconify-icon icon="mdi:palette-outline" width="12" height="12" class="text-amber-500"></iconify-icon>
      <span>幸運色：${colorName}</span>
    </span>
  `;
}

function updateShakeUI() {
  const pct = Math.min(100, Math.round(shakeProgress));
  shakeBarFill.style.width = `${pct}%`;
  shakePercentText.textContent = `${pct}%`;
  if (runningSheepWrap) {
    runningSheepWrap.style.left = `${Math.min(92, pct)}%`;
  }

  if (pct === 0) {
    shakeStatusPill.innerHTML = `<iconify-icon icon="mdi:cellphone-vibrate" width="14" height="14" class="text-amber-500"></iconify-icon><span>拿起手機搖一搖，搖出 2027 專屬好運！</span>`;
  } else if (pct < 65) {
    shakeStatusPill.innerHTML = `<iconify-icon icon="mdi:sheep" width="14" height="14" class="text-amber-600"></iconify-icon><span>叩叩叩！繼續搖手機，好運正在飆升～</span>`;
  } else if (pct < 100) {
    shakeStatusPill.innerHTML = `<iconify-icon icon="mdi:star-four-points" width="13" height="13" class="text-rose-500"></iconify-icon><span>再搖一下！好運快掉出來了！</span>`;
  } else {
    shakeStatusPill.innerHTML = `<iconify-icon icon="ph:sparkle-fill" width="14" height="14" class="text-amber-500"></iconify-icon><span>咻！金色上上籤彈出啦！</span>`;
  }
}

function performShakeStep(amount = 34) {
  if (!currentFriend || isShootingStick) return;
  if (fortuneDrawn) {
    if (Date.now() < fortuneRevealLockUntil) return;
    fortuneRevealLockUntil = Date.now() + 700;
    drawBonusLot();
    return;
  }

  playBambooRattle();
  if (navigator.vibrate) navigator.vibrate([35, 25, 45]);

  triggerBambooShakeAnim();

  const rect = shakeTubeBtn.getBoundingClientRect();
  spawnMainSparkBurst(rect.left + rect.width / 2, rect.top + 26, 16, true);

  shakeProgress = Math.min(100, shakeProgress + amount);
  updateShakeUI();

  if (shakeProgress >= 100) {
    isShootingStick = true;
    fortuneDrawn = true;

    triggerGoldenStickAnim();

    clearTimeout(fortuneRevealTimer);
    fortuneRevealTimer = setTimeout(() => {
      playArpeggio([659.25, 783.99, 1046.5, 1318.5], 65, 0.42);
      if (navigator.vibrate) navigator.vibrate([50, 40, 80]);
      fortuneTubeBox.classList.add("hidden");
      fortuneResultBox.classList.remove("hidden");
      triggerCardFlipAnim();
      spawnMainSparkBurst(window.innerWidth / 2, window.innerHeight * 0.58, 34, true);
      fortuneRevealLockUntil = Date.now() + 1800;
      isShootingStick = false;
    }, 680);
  }
}

function drawBonusLot() {
  playBambooRattle();
  if (navigator.vibrate) navigator.vibrate(35);

  const currentKw = fortuneKeyword.textContent.trim();
  const lot = getNextUniqueBonusLot(currentKw);

  fortuneBadgeText.textContent = "2027 隨機小驚喜籤";
  fortuneKeyword.textContent = lot.kw;
  fortuneText.textContent = lot.txt;
  renderLuckyTags(lot.item, lot.color);

  triggerCardFlipAnim();
  spawnMainSparkBurst(window.innerWidth / 2, window.innerHeight * 0.58, 22, true);
}

function handleDeviceMotion(e) {
  if (!letterModal.classList.contains("active")) return;
  const now = Date.now();
  if (now - lastShakeTime < 320) return;

  const pureAcc = e.acceleration;
  if (pureAcc && (pureAcc.x !== null || pureAcc.y !== null || pureAcc.z !== null)) {
    const mag = Math.hypot(pureAcc.x || 0, pureAcc.y || 0, pureAcc.z || 0);
    if (mag > 10.5) {
      lastShakeTime = now;
      performShakeStep(34);
      return;
    }
  }

  const acc = e.accelerationIncludingGravity;
  if (!acc || acc.x === null) return;
  if (lastAcc.x !== null) {
    const delta = Math.abs(acc.x - lastAcc.x) + Math.abs(acc.y - lastAcc.y) + Math.abs(acc.z - lastAcc.z);
    if (delta > 15) {
      lastShakeTime = now;
      performShakeStep(34);
    }
  }
  lastAcc = { x: acc.x, y: acc.y, z: acc.z };
}

function attachMotionListener() {
  if (motionListenerAttached) return;
  window.addEventListener("devicemotion", handleDeviceMotion);
  motionListenerAttached = true;
  enableMotionBtn.classList.add("hidden");
  motionActiveBadge.classList.remove("hidden");
}

function requestMotionPermissionInteractive() {
  if (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") {
    DeviceMotionEvent.requestPermission()
      .then((res) => {
        if (res === "granted") {
          attachMotionListener();
          showToast("搖一搖已開啟，快晃晃手機抽籤吧！", "mdi:cellphone-vibrate");
        } else {
          showToast("請允許動作感應，才能搖手機抽籤喔", "mdi:cellphone-vibrate");
        }
      })
      .catch(() => {});
  }
}

function setupShakeSupport() {
  const isDesktopOnly = window.matchMedia("(pointer: fine)").matches && navigator.maxTouchPoints === 0;
  desktopShakeBtn.classList.add("hidden");

  if (isDesktopOnly || typeof DeviceMotionEvent === "undefined") {
    enableMotionBtn.classList.add("hidden");
    motionActiveBadge.classList.add("hidden");
    desktopShakeBtn.classList.remove("hidden");
    return;
  }

  if (typeof DeviceMotionEvent.requestPermission === "function") {
    if (!motionListenerAttached) {
      enableMotionBtn.classList.remove("hidden");
      motionActiveBadge.classList.add("hidden");
    } else {
      enableMotionBtn.classList.add("hidden");
      motionActiveBadge.classList.remove("hidden");
    }
  } else {
    attachMotionListener();
  }
}

enableMotionBtn.addEventListener("click", requestMotionPermissionInteractive);
desktopShakeBtn.addEventListener("click", () => performShakeStep(35));

shakeTubeBtn.addEventListener("click", () => {
  if (
    !motionListenerAttached &&
    typeof DeviceMotionEvent !== "undefined" &&
    typeof DeviceMotionEvent.requestPermission === "function"
  ) {
    requestMotionPermissionInteractive();
    return;
  }
  triggerBambooShakeAnim();
  playTone(620, 0.12, 0.22, "triangle");
  showToast("不用點喔，拿起手機搖一搖就能抽籤！", "mdi:cellphone-vibrate");
});

function openLetterModal(friend) {
  letterFrame.style.borderColor = friend.color;
  letterSoftTint.style.background = `linear-gradient(180deg, ${friend.lightBg}, #FFFBF2)`;
  letterHeaderTag.style.color = friend.color;
  letterHeaderIcon.innerHTML = `<iconify-icon icon="${friend.frontIcon}" width="16" height="16"></iconify-icon>`;
  letterPaperBox.style.borderColor = `${friend.color}44`;
  warmShowerBtn.style.background = friend.color;

  letterSalutation.style.color = friend.color;
  letterSalutation.innerHTML = `
    <iconify-icon icon="${friend.frontIcon}" width="18" height="18"></iconify-icon>
    <span>${friend.salutation}</span>
    <iconify-icon icon="${friend.backIcon}" width="18" height="18"></iconify-icon>
  `;

  if (friend.silhouetteImage && friend.silhouetteImage.trim() !== "") {
    customSilhouetteImg.src = friend.silhouetteImage;
    customSilhouetteImg.classList.remove("hidden");
    defaultSilhouette.classList.add("hidden");
  } else {
    customSilhouetteImg.classList.add("hidden");
    defaultSilhouette.classList.remove("hidden");
  }

  letterBody.innerHTML = formatLetterHTML(friend.letter);

  clearTimeout(bambooShakeResetTimer);
  clearTimeout(fortuneRevealTimer);
  cancelAnimationFrame(bambooShakeRaf);
  cancelAnimationFrame(goldenStickRaf);
  cancelAnimationFrame(cardFlipRaf);

  shakeProgress = 0;
  fortuneDrawn = false;
  isShootingStick = false;
  fortuneRevealLockUntil = 0;
  lastAcc = { x: null, y: null, z: null };
  bonusDeck = [];
  bambooCylinderSvg.classList.remove("bamboo-shaking");
  goldenShootStick.classList.remove("golden-stick-shooting");
  fortuneResultBox.classList.remove("card-flip-reveal");
  updateShakeUI();
  fortuneTubeBox.classList.remove("hidden");
  fortuneResultBox.classList.add("hidden");

  fortuneCardStyled.style.background = friend.lightBg;
  fortuneCardStyled.style.borderColor = friend.color;
  fortuneLevelBadge.style.background = friend.color;
  fortuneBadgeText.textContent = "2027 羊年專屬上上籤";
  fortuneKeyword.textContent = friend.fortuneKeyword;
  fortuneText.textContent = friend.fortuneText;
  renderLuckyTags(friend.luckyItem, friend.luckyColor);

  openModalSafe(letterModal);
  setupShakeSupport();
}

function closeLetterModalClean() {
  clearTimeout(bambooShakeResetTimer);
  clearTimeout(fortuneRevealTimer);
  cancelAnimationFrame(bambooShakeRaf);
  cancelAnimationFrame(goldenStickRaf);
  cancelAnimationFrame(cardFlipRaf);
  bambooCylinderSvg.classList.remove("bamboo-shaking");
  goldenShootStick.classList.remove("golden-stick-shooting");
  closeModalSafe(letterModal);
}

document.getElementById("closeLetterBtn").addEventListener("click", closeLetterModalClean);
document.getElementById("backHomeBtn").addEventListener("click", closeLetterModalClean);
document.getElementById("drawBonusLotBtn").addEventListener("click", drawBonusLot);

warmShowerBtn.addEventListener("click", () => {
  playArpeggio([523.25, 659.25, 783.99, 1046.5], 65, 0.4);
  triggerBlessingRain();
  showToast("已灑下 2027 暖暖祝福雨！", "ph:sparkle-fill");
});

/* =========================================================================
   初始化（不需等大型音檔載完即可立即點擊）
   ========================================================================= */
function initApp() {
  resize101Canvas();
  resizeMainFx();
  resizeOceanCanvas();
  renderAllGifts();
  loop101Canvas();
  loopMainFx();
  loopOceanCanvas();
  startAutoCoastalBreeze();
  setTimeout(ensureCloverIconsRendered, 1200);
}

window.addEventListener("resize", () => {
  resize101Canvas();
  resizeMainFx();
  resizeOceanCanvas();
});

window.addEventListener("load", () => {
  resize101Canvas();
  resizeMainFx();
  resizeOceanCanvas();
});

initApp();
