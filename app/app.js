const weekdayProfiles = [
  {
    weekday: "日曜日",
    color: "ラディアントレッド",
    emoji: "❤️",
    meaning: "前向きな一歩と、存在感を高めてくれる色",
    match: "クリームイエロー",
    accent: ["#f8a9b8", "#fff0a8"],
    foods: ["トムヤムスープ", "いちごのかき氷", "レッドカレー"],
    items: ["赤みリップ", "ルビー風チャーム", "明るいスカーフ"],
    actions: ["最初のひとことを自分から送る", "赤系の小物を身につける", "一番気になる用事から片づける"],
    advice: "今日は少しだけ目立つ選択が吉。言葉はやわらかく整えて。"
  },
  {
    weekday: "月曜日",
    color: "ムーンイエロー",
    emoji: "💛",
    meaning: "安心感とやさしい幸運を運んでくれる色",
    match: "ミントグリーン",
    accent: ["#ffe6a7", "#9fe6d0"],
    foods: ["マンゴースティッキーライス", "ふわふわ卵焼き", "タイミルクティー"],
    items: ["ゴールドリング", "黄色のノート", "やわらかいカーディガン"],
    actions: ["お財布の中を整える", "大切な人に短い連絡をする", "今日の目標をひとつ書く"],
    advice: "小さく整えるほど、運気がふわっと上がります。"
  },
  {
    weekday: "火曜日",
    color: "ブロッサムピンク",
    emoji: "💖",
    meaning: "恋愛運とかわいい魅力を引き出してくれる色",
    match: "スカイブルー",
    accent: ["#ffc1d6", "#a7ddff"],
    foods: ["ローズミルク", "ピンクヌードル", "ココナッツゼリー"],
    items: ["ピンクのポーチ", "ハートのステッカー", "つや感のあるスマホケース"],
    actions: ["誰かをひとつ褒める", "プロフィール写真を見直す", "返信を少しやさしくする"],
    advice: "自然体のかわいさが伝わる日。無理に飾らなくて大丈夫。"
  },
  {
    weekday: "水曜日",
    color: "ラッキーグリーン",
    emoji: "💚",
    meaning: "新しい発見と、軽やかな行動力をくれる色",
    match: "クリームイエロー",
    accent: ["#a8ead5", "#fff0a8"],
    foods: ["グリーンカレー", "抹茶スイーツ", "ソムタム"],
    items: ["グリーンのペン", "リーフモチーフ", "マイボトル"],
    actions: ["短い散歩をする", "役立つアイデアをひとつ保存する", "いつもと違う道を通る"],
    advice: "少し動くと、探していた答えに近づけそう。"
  },
  {
    weekday: "木曜日",
    color: "ハニーオレンジ",
    emoji: "🧡",
    meaning: "知性と金運の流れを整えてくれる色",
    match: "ラベンダー",
    accent: ["#ffd0b5", "#d9c7ff"],
    foods: ["タイティープリン", "かぼちゃプリン", "オレンジケーキ"],
    items: ["オレンジのカードケース", "ラッキーコイン", "小さなキャンドル"],
    actions: ["支出をひとつ見直す", "詳しい人に相談する", "返信前に一呼吸置く"],
    advice: "焦らず選ぶほど、あなたらしい答えになります。"
  },
  {
    weekday: "金曜日",
    color: "スカイブルー",
    emoji: "💙",
    meaning: "美しさとやさしい出会いを引き寄せる色",
    match: "ブロッサムピンク",
    accent: ["#a7ddff", "#ffc1d6"],
    foods: ["バタフライピー ティー", "ココナッツアイス", "シーフードヌードル"],
    items: ["ブルーのお守り", "シルバーのヘアクリップ", "さわやかな香り"],
    actions: ["スマホ画面をきれいにする", "軽やかな色を身につける", "やさしいメッセージを送る"],
    advice: "きれいだなと思うものを選ぶと、気持ちも明るく整います。"
  },
  {
    weekday: "土曜日",
    color: "ミスティックラベンダー",
    emoji: "💜",
    meaning: "心を守り、深く集中する力をくれる色",
    match: "ハニーオレンジ",
    accent: ["#d9c7ff", "#ffd0b5"],
    foods: ["紫いものスイーツ", "グレープソーダ", "なすの炒めもの"],
    items: ["アメジスト風チャーム", "ラベンダー色の靴下", "夜のメモ帳"],
    actions: ["気になることをひとつ手放す", "ゆっくりストレッチする", "予定を詰めすぎない"],
    advice: "静かな時間を大切にすると、運気がやさしく回復します。"
  }
];

const scoreLabels = [
  { key: "Love", label: "恋愛運" },
  { key: "Work", label: "仕事運" },
  { key: "Money", label: "金運" },
  { key: "Health", label: "健康運" },
  { key: "Overall", label: "総合運" }
];

const translations = {
  "今日のカラー同じだね": {
    en: "We have the same lucky color today.",
    ja: "今日のカラー同じだね",
    th: "วันนี้เรามีสีนำโชคเหมือนกันนะ",
    ko: "오늘 행운의 색이 같아."
  },
  "開運アクション一緒にやろう": {
    en: "Let's do the lucky action together.",
    ja: "開運アクション一緒にやろう",
    th: "มาทำแอ็กชันเสริมดวงด้วยกันนะ",
    ko: "행운 액션을 같이 해보자."
  },
  "今日の運勢カードかわいい": {
    en: "Today's fortune card is so cute.",
    ja: "今日の運勢カードかわいい",
    th: "การ์ดดวงวันนี้น่ารักมาก",
    ko: "오늘 운세 카드 정말 귀여워."
  }
};

const languageNames = {
  en: "英語",
  ja: "日本語",
  th: "タイ語",
  ko: "韓国語"
};

const openedDate = new Date();
openedDate.setHours(12, 0, 0, 0);

const zodiacSigns = [
  { name: "牡羊座", start: [3, 21], element: "火", theme: "直感のスイッチが入り、思い切った一歩に追い風が吹きます。" },
  { name: "牡牛座", start: [4, 20], element: "地", theme: "五感を満たす選択が、心とお金の流れを落ち着かせます。" },
  { name: "双子座", start: [5, 21], element: "風", theme: "会話と情報整理から、運気を軽く動かせる日です。" },
  { name: "蟹座", start: [6, 22], element: "水", theme: "身近な人へのやさしさが、自分の安心感にも戻ってきます。" },
  { name: "獅子座", start: [7, 23], element: "火", theme: "自分らしい表現が注目され、魅力が伝わりやすくなります。" },
  { name: "乙女座", start: [8, 23], element: "地", theme: "小さな調整と丁寧な準備が、大きな安心につながります。" },
  { name: "天秤座", start: [9, 23], element: "風", theme: "人とのバランスを整えるほど、うれしい誘いが増えます。" },
  { name: "蠍座", start: [10, 24], element: "水", theme: "本音を静かに見つめることで、深い納得に近づけます。" },
  { name: "射手座", start: [11, 23], element: "火", theme: "遠くの情報や新しい学びが、運気の扉を開きます。" },
  { name: "山羊座", start: [12, 22], element: "地", theme: "積み重ねてきた努力に、現実的な手応えが出やすい日です。" },
  { name: "水瓶座", start: [1, 20], element: "風", theme: "いつもと違う発想が、停滞していた空気を変えてくれます。" },
  { name: "魚座", start: [2, 19], element: "水", theme: "感性を信じるほど、やさしい偶然を受け取りやすくなります。" }
];

const moonPhases = ["新月の種まき", "三日月の準備", "上弦の決断", "満月の実り", "下弦の整理", "月の休息"];
const starAspects = ["金星", "水星", "火星", "木星", "土星", "月"];
const astroFocuses = [
  "恋愛は聞き役に回ると距離が縮まります。",
  "仕事は優先順位を3つに絞ると進みます。",
  "金運は小さな見直しで無駄を減らせます。",
  "健康運は睡眠と水分補給を整えるほど安定します。",
  "対人運は短い連絡にあたたかさを乗せると吉。",
  "学び運はメモを残すほどあとで役立ちます。"
];

const elements = {
  form: document.querySelector("#fortune-form"),
  birthDate: document.querySelector("#birth-date"),
  birthYear: document.querySelector("#birth-year"),
  birthMonth: document.querySelector("#birth-month"),
  birthDay: document.querySelector("#birth-day"),
  birthError: document.querySelector("#birth-error"),
  weekdayName: document.querySelector("#weekday-name"),
  overallScore: document.querySelector("#overall-score"),
  colorEmoji: document.querySelector("#color-emoji"),
  luckyColor: document.querySelector("#lucky-color"),
  colorMeaning: document.querySelector("#color-meaning"),
  dailyAdvice: document.querySelector("#daily-advice"),
  overallTitle: document.querySelector("#overall-title"),
  overallText: document.querySelector("#overall-text"),
  chart: document.querySelector("#bar-chart"),
  luckyFood: document.querySelector("#lucky-food"),
  luckyItem: document.querySelector("#lucky-item"),
  luckyAction: document.querySelector("#lucky-action"),
  oneLine: document.querySelector("#one-line"),
  sameColorCount: document.querySelector("#same-color-count"),
  matchColor: document.querySelector("#match-color"),
  emojiRow: document.querySelector("#emoji-row"),
  emojiNote: document.querySelector("#emoji-note"),
  sourceLanguage: document.querySelector("#source-language"),
  targetLanguage: document.querySelector("#target-language"),
  chatMessage: document.querySelector("#chat-message"),
  translationPreview: document.querySelector("#translation-preview"),
  premiumInsights: document.querySelector("#premium-insights"),
  astroCalendarList: document.querySelector("#astro-calendar-list")
};

function dateKey(date) {
  return Number(date.toISOString().slice(0, 10).replaceAll("-", ""));
}

function seededScore(seed, offset) {
  return 62 + ((seed + offset * 17) % 37);
}

function pick(list, seed, offset) {
  return list[(seed + offset) % list.length];
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  next.setHours(12, 0, 0, 0);
  return next;
}

function formatCalendarDate(date) {
  return `${date.getMonth() + 1}/${date.getDate()}`;
}

function getZodiacSign(date) {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  let current = zodiacSigns[9];
  zodiacSigns.forEach((sign) => {
    const [startMonth, startDay] = sign.start;
    if (month > startMonth || (month === startMonth && day >= startDay)) {
      current = sign;
    }
  });
  return current;
}

function getWednesdayProfile(date) {
  const day = date.getDay();
  if (day !== 3) {
    return weekdayProfiles[day];
  }
  return date.getHours() >= 18
    ? {
        ...weekdayProfiles[3],
        weekday: "水曜日の夜",
        color: "ナイトエメラルド",
        emoji: "🌙",
        meaning: "直感とリセットの時間を味方にする色"
      }
    : weekdayProfiles[3];
}

function buildFortune(date) {
  const profile = getWednesdayProfile(date);
  const seed = dateKey(date);
  const scores = {
    Love: seededScore(seed, 1),
    Work: seededScore(seed, 2),
    Money: seededScore(seed, 3),
    Health: seededScore(seed, 4)
  };
  scores.Overall = Math.round((scores.Love + scores.Work + scores.Money + scores.Health) / 4);
  return {
    profile,
    scores,
    food: pick(profile.foods, seed, 1),
    item: pick(profile.items, seed, 2),
    action: pick(profile.actions, seed, 3),
    count: 88 + (seed % 240)
  };
}

function renderChart(scores) {
  elements.chart.innerHTML = scoreLabels
    .map(({ key, label }) => {
      const score = Math.max(0, Math.min(100, scores[key]));
      return `
        <div class="bar-row" role="group" aria-label="${label} ${score}%">
          <span class="bar-label">${label}</span>
          <span class="bar-track" aria-hidden="true">
            <span class="bar-fill" style="width: ${score}%"></span>
          </span>
          <span class="bar-value">${score}%</span>
        </div>
      `;
    })
    .join("");
}

function buildAstroDay(date, offset, profile) {
  const seed = dateKey(date);
  const sign = getZodiacSign(date);
  const phase = pick(moonPhases, seed, offset);
  const planet = pick(starAspects, seed, offset + 2);
  const focus = pick(astroFocuses, seed, offset + 4);
  const score = seededScore(seed, offset + 6);
  return {
    date,
    sign,
    phase,
    planet,
    focus,
    score,
    title: `${planet}と${sign.name}の流れ`,
    text: `${sign.theme}${profile.color}をどこかに足すと、${phase}の力を受け取りやすくなります。`
  };
}

function renderDetailedFortune(profile) {
  const todayAstro = buildAstroDay(openedDate, 0, profile);
  elements.premiumInsights.innerHTML = `
    <div class="insight-card">
      <span>星座テーマ</span>
      <strong>${todayAstro.sign.name}・${todayAstro.sign.element}のエレメント</strong>
      <p>${todayAstro.sign.theme}</p>
    </div>
    <div class="insight-card">
      <span>今日の星まわり</span>
      <strong>${todayAstro.title}</strong>
      <p>${todayAstro.focus}</p>
    </div>
    <div class="insight-card">
      <span>深掘りアドバイス</span>
      <strong>${profile.color}で整える</strong>
      <p>朝は予定を軽く整理し、午後は人とのやり取りを丁寧に。夜は明日の準備をひとつだけ済ませると運勢が安定します。</p>
    </div>
  `;

  elements.astroCalendarList.innerHTML = Array.from({ length: 7 }, (_, index) => {
    const calendarDate = addDays(openedDate, index);
    const astro = buildAstroDay(calendarDate, index, profile);
    return `
      <article class="calendar-day">
        <div class="calendar-date">
          <strong>${formatCalendarDate(calendarDate)}</strong>
          <span>${index === 0 ? "今日" : `${index + 1}日目`}</span>
        </div>
        <div class="calendar-body">
          <h3>${astro.title}</h3>
          <p>${astro.text}</p>
          <div class="calendar-meta">
            <span>${astro.phase}</span>
            <span>${astro.score}%</span>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderFortune(date) {
  const fortune = buildFortune(date);
  const { profile, scores } = fortune;
  document.documentElement.style.setProperty("--pink", profile.accent[0]);
  document.documentElement.style.setProperty("--blue", profile.accent[1]);
  elements.weekdayName.textContent = `${profile.weekday}生まれ`;
  elements.overallScore.textContent = scores.Overall;
  elements.colorEmoji.textContent = profile.emoji;
  elements.luckyColor.textContent = profile.color;
  elements.colorMeaning.textContent = profile.meaning;
  elements.dailyAdvice.textContent = profile.advice;
  elements.overallTitle.textContent = scores.Overall >= 86 ? "きらめき運が高い日" : "やさしく整う日";
  elements.overallText.textContent = `${profile.color}が、今日のあなたをふんわり後押ししてくれます。`;
  elements.luckyFood.textContent = fortune.food;
  elements.luckyItem.textContent = fortune.item;
  elements.luckyAction.textContent = fortune.action;
  elements.oneLine.textContent = profile.advice;
  elements.sameColorCount.textContent = fortune.count;
  elements.matchColor.textContent = profile.match;
  renderChart(scores);
  renderDetailedFortune(profile);
}

function updateTranslation() {
  const message = elements.chatMessage.value.trim();
  const target = elements.targetLanguage.value;
  const known = translations[message];
  if (known) {
    elements.translationPreview.textContent = known[target];
    return;
  }
  const targetName = languageNames[target] || "相手の言語";
  elements.translationPreview.textContent = message
    ? `【${targetName}プレビュー】${message}`
    : "メッセージを入力すると、ここに翻訳プレビューが表示されます。";
}

function padDatePart(value) {
  return String(value).padStart(2, "0");
}

function setBirthInputs(date) {
  elements.birthYear.value = date.getFullYear();
  elements.birthMonth.value = date.getMonth() + 1;
  elements.birthDay.value = date.getDate();
  elements.birthDate.value = `${date.getFullYear()}-${padDatePart(date.getMonth() + 1)}-${padDatePart(date.getDate())}`;
}

function clearBirthError() {
  elements.birthError.textContent = "";
}

function showBirthError() {
  elements.birthError.textContent = "生年月日を正しく入力してください";
}

function getDateFromBirthInputs() {
  const year = Number(elements.birthYear.value);
  const month = Number(elements.birthMonth.value);
  const day = Number(elements.birthDay.value);

  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
    return null;
  }

  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const date = new Date(year, month - 1, day, 12, 0, 0);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }

  return date;
}

function syncCalendarFromInputs() {
  const date = getDateFromBirthInputs();
  if (!date) {
    return;
  }
  elements.birthDate.value = `${date.getFullYear()}-${padDatePart(date.getMonth() + 1)}-${padDatePart(date.getDate())}`;
}

function setDefaultDate() {
  const date = new Date();
  date.setFullYear(date.getFullYear() - 24);
  setBirthInputs(date);
  renderFortune(date);
}

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();
  const date = getDateFromBirthInputs();
  if (!date) {
    showBirthError();
    return;
  }
  clearBirthError();
  syncCalendarFromInputs();
  renderFortune(date);
});

[elements.birthYear, elements.birthMonth, elements.birthDay].forEach((input) => {
  input.addEventListener("input", () => {
    clearBirthError();
    syncCalendarFromInputs();
  });
});

elements.birthDate.addEventListener("change", () => {
  if (!elements.birthDate.value) {
    return;
  }
  const date = new Date(`${elements.birthDate.value}T12:00:00`);
  setBirthInputs(date);
  clearBirthError();
});

elements.emojiRow.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }
  elements.emojiRow.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  elements.emojiNote.textContent = `今日の気分は、${button.dataset.mood}。`;
});

document.querySelectorAll(".quick-messages button").forEach((button) => {
  button.addEventListener("click", () => {
    elements.chatMessage.value = button.textContent;
    updateTranslation();
  });
});

elements.sourceLanguage.addEventListener("change", updateTranslation);
elements.targetLanguage.addEventListener("change", updateTranslation);
elements.chatMessage.addEventListener("input", updateTranslation);
elements.emojiRow.querySelector("button").classList.add("active");
setDefaultDate();
updateTranslation();
