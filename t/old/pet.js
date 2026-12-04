// Jadu's existing native artwork and rules, rendered only inside the web app.
// No account, network search, AI model, or persistent storage is owned by this module.
const ROOT = new URL("./", import.meta.url);
const URL_FOR = (path) => new URL(path, ROOT).href;
const TONES = ["friend", "prickly", "affectionate", "calm"];
const SIZES = ["small", "medium", "large"];
const MOODS = ["neutral", "happy", "annoyed", "sleepy"];
const FOODS = ["treat", "meal", "water"];
const ZONES = ["head", "forehead", "belly", "tail", "leftPaw", "rightPaw", "back"];
const EXP = { neutral: 1, pout: 2, hiss: 3, wistful: 4, aggrieved: 5,
  dejected: 6, smile: 7, surprised: 8, yawn: 9, wink: 10, affection: 11,
  focused: 12, annoyed: 13, bored: 14 };
const clone = (value) => JSON.parse(JSON.stringify(value));
const compact = (text) => String(text ?? "").normalize("NFC").toLowerCase().replace(/[\s\p{P}\p{S}]/gu, "");
const has = (value, words) => words.some((word) => value.includes(word));
const defaults = () => ({version: 1, mealCount: 50, treatCount: 50, soundEnabled: true,
  volume: 0.35, size: "medium", tone: "friend", mood: "neutral", activeFeed: null});
function validatedSnapshot(input, now) {
  if (input == null) return defaults();
  if (typeof input !== "object" || Array.isArray(input) || input.version !== 1 ||
      !["mealCount", "treatCount"].every((key) => Number.isSafeInteger(input[key]) && input[key] >= 0 && input[key] <= 1000000) ||
      !TONES.includes(input.tone) || !SIZES.includes(input.size) || !MOODS.includes(input.mood) ||
      typeof input.soundEnabled !== "boolean") throw new Error("invalid snapshot");
  const next = {...defaults(), ...input};
  next.volume = Number.isFinite(input.volume) ? Math.max(0, Math.min(1, input.volume)) : 0.35;
  if (next.activeFeed != null) {
    const f = next.activeFeed;
    if (!FOODS.includes(f.kind) || !Number.isFinite(f.startedAt) || !Number.isFinite(f.endsAt) ||
        f.endsAt - f.startedAt <= 0 || f.endsAt - f.startedAt > 10000 ||
        f.startedAt > now + 1000 || f.endsAt > now + 11000) throw new Error("invalid feed");
    next.activeFeed = f.endsAt <= now ? null :
      {id: String(f.id || "restored"), kind: f.kind, startedAt: f.startedAt, endsAt: f.endsAt};
  }
  // Explicit fields only: never echo untrusted account data into cloud snapshots.
  return {version: 1, mealCount: next.mealCount, treatCount: next.treatCount,
    soundEnabled: next.soundEnabled, volume: next.volume, size: next.size,
    tone: next.tone, mood: next.mood, activeFeed: next.activeFeed};
}
function nounLookup(value, words) {
  if (words.has(value)) return words.get(value);
  for (const particle of ["이라는", "이란", "은", "는", "이", "가", "을", "를"]) {
    if (value.endsWith(particle) && words.has(value.slice(0, -particle.length))) return words.get(value.slice(0, -particle.length));
  }
  for (const prefix of ["삶은", "구운", "맛있는", "빨간", "파란", "작은", "큰", "새", "헌"]) {
    if (value.startsWith(prefix) && words.has(value.slice(prefix.length))) return words.get(value.slice(prefix.length));
  }
  return null;
}
function vocabularyMatch(query, words) {
  let target = compact(query), preference = false, userSubject = false;
  const explicitSubject = /^(?:나는|난|내가|너는|너|자두야|혹시)\s+/u.test(String(query).trim());
  for (const suffix of ["좋아하지않아", "싫어하지않아", "좋아하니", "좋아해", "싫어해", "무엇이야", "어떤거야", "뭐야", "무야", "뭔데", "알아"]) {
    if (target.endsWith(suffix)) {
      preference = /좋아|싫어/.test(suffix); target = target.slice(0, -suffix.length); break;
    }
  }
  let word = nounLookup(target, words);
  if (!word) for (const prefix of ["자두야", "너는", "너", "혹시", "나는", "난", "내가"]) {
    if (target.startsWith(prefix)) {
      const found = nounLookup(target.slice(prefix.length), words);
      if (found && !(["난", "너"].includes(prefix) && [...found.name].length === 1 && !explicitSubject)) {
        word = found; userSubject = ["나는", "난", "내가"].includes(prefix); break;
      }
    }
  }
  return word && word.name !== "자두" ? {word, preference, userSubject} : null;
}
function vocabularyReply(match) {
  if (!match) return null;
  const {word: w, preference, userSubject} = match;
  if (preference && userSubject) return w.category === "Food" ?
    "네 취향은 그렇구나. 나는 편식이 심해서 츄르가 제일 좋아." : w.name + " 이야기였구나. 네 취향이 어떤지 조금 알겠어.";
  if (w.category === "Food") return w.favorite ? "응! 츄르가 제일 좋아!" :
    preference ? "아니, 나는 편식쟁이라서 츄르가 제일 좋아." : w.name + "은 먹을 거에 관한 말이야. 나는 츄르가 좋아.";
  const replies = {
    Clothing: w.name + "은 입거나 착용하는 거지. 나는 털옷을 입고 있어!",
    Toy: "장난감이구나! 살살 움직여 봐. 같이 놀자.", Drink: "마시는 거에 관한 말이야. 나는 물을 마실래.",
    Ambiguous: w.name + "은 여러 뜻이 있어. 어떤 뜻으로 말한 건지 알려 줄래?",
    Person: "사람을 가리키는 말이야. 누구 이야기인지 더 들려줘.", Place: "장소를 가리키는 말이야. 거기 가 본 적 있어?",
    Animal: "동물 이야기구나. 나는 러시안블루 고양이야.", Plant: "식물과 관계된 말이야.",
    Item: "생활에서 쓰거나 볼 수 있는 물건이야. 나는 그걸 어떻게 쓰는지는 더 배워야 해.",
    Body: "몸의 부분과 관계된 말이야. 만질 때는 살살 부탁해.", Emotion: "마음이나 기분과 관계된 말이야. 지금 어떤 기분이야?",
    Time: "시간이나 날짜를 나타내는 말이야.", Weather: "날씨에 관한 말이야. 나는 따뜻한 자리가 좋아.",
    Number: "숫자나 양을 나타내는 말이야.", Expression: "일상에서 쓰는 표현이야. 어떤 상황에서 말한 건지 들려줘.",
    Concept: "생각이나 개념을 가리키는 말이야. 자세한 뜻까지는 아직 몰라.", Action: "행동을 나타내는 말이야. 할 수 있는 동작이면 같이 해 보자.",
    Quality: "성질이나 상태를 나타내는 말이야.", Adverb: "말의 뜻을 더해 주는 표현이야.",
    Health: "건강에 관한 말이야. 정확한 설명은 아직 못 해.", Nature: "자연에 관한 말이야.",
    Transport: "이동이나 교통에 관한 말이야.", Culture: "문화나 취미에 관한 말이야."
  };
  return replies[w.category] || null;
}
function externalIntent(text) {
  const original = String(text || "").trim().slice(0, 500);
  if (/^(?:도움말|설명서)(?:\s|$)/u.test(original)) return {kind: "help", query: original.replace(/^(?:도움말|설명서)\s*/u, "").trim()};
  if (/(?:도움말|설명서)\s*(?:찾아|검색|보여|열어)/u.test(original)) return {kind: "help", query: original.replace(/(?:도움말|설명서)\s*(?:찾아|검색|보여|열어)(?:줘)?/u, "").trim()};
  if (/^(?:노래|음악)\s*(?:검색|찾아)(?:줘)?\s*$/u.test(original)) return {kind: "music", query: ""};
  if (/^(?:노래|음악)\s*$/u.test(original)) return {kind: "music", query: ""};
  const suffix = original.match(/^(.*?)\s*(?:틀어\s*줘|틀어|재생\s*해\s*줘|재생\s*해줘|들려\s*줘|들려줘)$/u);
  if (suffix && suffix[1].trim()) return {kind: "music", query: suffix[1].replace(/(?:노래|음악)\s*$/u, "").trim()};
  const prefix = original.match(/^(?:노래|음악)\s*(?:검색|찾아)(?:줘)?\s+(.+)$/u);
  return prefix ? {kind: "music", query: prefix[1].trim()} : null;
}
function regionAt(x, y, mirrored = false, side = false) {
  x = Math.max(0, Math.min(1, mirrored ? 1 - x : x)); y = Math.max(0, Math.min(1, y));
  if (side) {
    if (x < 0.25 && y < 0.7) return "tail";
    if (x > 0.57 && y < 0.49) return y < 0.3 ? "head" : "forehead";
    if (y > 0.7) return x < 0.55 ? "leftPaw" : "rightPaw";
    return y < 0.53 ? "back" : "belly";
  }
  if (y < 0.32) return x > 0.35 && x < 0.65 ? "forehead" : "head";
  if (x < 0.23 && y > 0.4) return "tail";
  if (y > 0.77) return x < 0.5 ? "leftPaw" : "rightPaw";
  return x > 0.7 ? "back" : "belly";
}
const duration = (action) => ["idle", "loaf", "sleep"].includes(action) ? null :
  ["walk", "run"].includes(action) ? 3000 : action === "jump" ? 1200 : action === "dance" ? 4000 : 2500;

/** Callbacks: onReply(text); onSettingsChanged(snapshot); onMusicRequest(query); onHelpRequest(query).
 * The owner persists snapshots and displays speech. No image or chat UI is created outside mountEl.
 * init() is idempotent. destroy() cancels replies/rAF/audio, but never clears saved state. */
export class JaduPet {
  constructor({mountEl, onSettingsChanged, onMusicRequest, onHelpRequest, onReply} = {}) {
    this.mountEl = mountEl; this.callbacks = {onSettingsChanged, onMusicRequest, onHelpRequest, onReply};
    this._now = () => Date.now(); this._state = defaults(); this._words = new Map(); this._clips = new Map();
    this._action = "idle"; this._pose = "tilted"; this._expression = null; this._repeat = null; this._lastAction = null;
    this._startedAt = this._now(); this._lastInteraction = this._startedAt; this._endsAt = null;
    this._lastTopic = ""; this._history = []; this._generation = 0; this._pendingReply = null;
    this._destroyed = false; this._initialized = false; this._canMutate = true; this._musicPlaying = false;
    this._images = new Map(); this._lastFrame = ""; this._lastSoundAt = 0; this._lastTouchAt = 0;
    this._targetScale = 1; this._drawScale = 1; this._lastRAF = 0; this._raf = null; this._lastBubble = "";
    this._visibility = () => {
      if (document.hidden) { this._stopAudio(); this._cancelReply(); }
      else { if (this.isFeeding) this._playSound(this._state.activeFeed.kind, true); this._step(this._now()); }
    };
  }
  async init(snapshot) {
    if (this._destroyed) throw new Error("종료한 자두는 다시 초기화할 수 없어요.");
    if (this._initialized) return this;
    if (this._initPromise) return this._initPromise;
    this._initPromise = this._initialize(snapshot);
    try { return await this._initPromise; } catch (error) {
      this._initPromise = null; this._words.clear(); this._clips.clear(); this._images.clear();
      this._stage?.remove(); this._stage = this._actor = this._sprite = null; throw error;
    }
  }
  async _initialize(snapshot) {
    let invalid = false;
    try { this._state = validatedSnapshot(snapshot, this._now()); }
    catch { this._state = {...defaults(), mealCount: 0, treatCount: 0, soundEnabled: false}; this._canMutate = false; invalid = true; }
    const response = await Promise.all(["data/animations.json", "data/basic-lexicon.json"].map(async (path) => {
      const r = await fetch(URL_FOR(path), {credentials: "omit", cache: "default"});
      if (!r.ok) throw new Error("자두 기본 자료를 읽지 못했어요. 연결을 확인해 주세요.");
      return r.json();
    }));
    const [animations, lexicon] = response;
    if (animations.version !== 1 || !Array.isArray(animations.animations) ||
        lexicon.version !== 1 || !Array.isArray(lexicon.words) || lexicon.words.length !== 5000) throw new Error("자두 기본 자료가 완전하지 않아요.");
    for (const c of animations.animations) {
      if (!/^[a-zA-Z]+$/.test(c.id) || !Array.isArray(c.frames) || !c.frames.length ||
          !Number.isFinite(c.fps) || c.fps <= 0 || c.fps > 60 ||
          c.frames.some((p) => !/^assets\/pet\/(?:Frames\/[a-zA-Z]+\/frame_\d{2}|Expressions\/(?:front|tilted)-\d{2})\.png$/.test(p))) throw new Error("자두 동작 자료를 확인해 주세요.");
      this._clips.set(c.id, c);
    }
    for (const row of lexicon.words) {
      if (!Array.isArray(row) || row.length !== 4 || typeof row[0] !== "string" || typeof row[1] !== "string" ||
          !Array.isArray(row[3]) || (row[2] !== false && row[2] !== true)) throw new Error("자두 단어 자료를 확인해 주세요.");
      const word = {name: row[0], category: row[1], favorite: row[2]};
      for (const n of [row[0], ...row[3]]) {
        const key = compact(n);
        if (!key || this._words.has(key)) throw new Error("자두 단어 자료가 겹쳐 있어요.");
        this._words.set(key, word);
      }
    }
    if (!this._clips.has("idle") || !this._clips.has("walk") || !this._words.get("츄르")?.favorite) throw new Error("자두 기본 자료를 확인해 주세요.");
    if (this._destroyed) return this;
    this._createDOM();
    // Decode before playback: no unready image src, blank placeholders or per-frame requests.
    if (typeof Image !== "undefined" && this._sprite) {
      const paths = new Set([...this._clips.values()].flatMap((c) => c.frames));
      for (const pose of ["front", "tilted"]) for (let n = 1; n <= 14; n++) paths.add("assets/pet/Expressions/" + pose + "-" + String(n).padStart(2, "0") + ".png");
      const queue = [...paths]; let next = 0;
      const imageLoads = await Promise.allSettled(Array.from({length: 6}, async () => {
        while (next < queue.length) {
          const path = queue[next++]; const img = new Image(); img.decoding = "async";
          const loaded = new Promise((resolve, reject) => { img.onload = resolve; img.onerror = () => reject(new Error("자두 그림을 읽지 못했어요. 새로 고침해 주세요.")); });
          img.src = URL_FOR(path); await loaded;
          if (typeof img.decode === "function") await img.decode();
          if (this._destroyed) return;
          this._images.set(path, img);
        }
      }));
      const failedImage = imageLoads.find((result) => result.status === "rejected");
      if (failedImage) throw failedImage.reason;
    }
    if (this._destroyed) return this;
    this._initialized = true; this._startedAt = this._now(); this._lastInteraction = this._startedAt;
    if (this._state.activeFeed) {
      this._action = this._state.activeFeed.kind; this._startedAt = this._state.activeFeed.startedAt;
    }
    this._targetScale = this._scale(); this._drawScale = this._targetScale;
    if (typeof document !== "undefined") document.addEventListener("visibilitychange", this._visibility);
    this._step(this._now()); this._schedule();
    this._reply(invalid ? "저장된 자두 상태를 읽지 못했어. 원래 자료는 그대로 두었어." :
      this.isFeeding ? "아직 먹는 중이야. 다 먹으면 같이 놀자." : "난 자두야. 오늘은 뭐 하고 놀까?");
    return this;
  }
  get isFeeding() { return Boolean(this._state.activeFeed && this._state.activeFeed.endsAt > this._now()); }
  get action() { return this._action; }
  get feedingRemaining() { return Math.max(0, (this._state.activeFeed?.endsAt || 0) - this._now()) / 1000; }
  get recentTurns() { return clone(this._history); }
  snapshot() { return clone(this._state); }
  _commit(patch) {
    if (this._destroyed || !this._canMutate) return false;
    const previous = this._state; this._state = {...this._state, ...patch};
    try {
      const value = this.callbacks.onSettingsChanged?.(this.snapshot());
      if (value?.catch) value.catch(() => { if (!this._destroyed) this._reply("자두 상태를 저장하지 못했어. 기기 저장 공간과 연결을 확인해 줘."); });
      return true;
    } catch { this._state = previous; this._reply("자두 상태를 저장하지 못했어. 이전 상태는 그대로 둘게."); return false; }
  }
  setSettings({sound, soundEnabled, volume, size, tone} = {}) {
    if (this._destroyed) return false;
    const patch = {};
    if (typeof sound === "boolean") patch.soundEnabled = sound;
    if (typeof soundEnabled === "boolean") patch.soundEnabled = soundEnabled;
    if (Number.isFinite(volume)) patch.volume = Math.max(0, Math.min(1, volume));
    if (SIZES.includes(size)) patch.size = size;
    if (TONES.includes(tone)) patch.tone = tone;
    const toneChanged = patch.tone && patch.tone !== this._state.tone;
    if (!this._commit(patch)) return false;
    this._targetScale = this._scale();
    if (!this._state.soundEnabled) this._stopAudio();
    else if (this._audio) this._audio.volume = this._state.volume;
    if (toneChanged) { this._history = []; this._lastTopic = ""; }
    return true;
  }
  setMusicPlaying(playing) {
    this._musicPlaying = Boolean(playing);
    if (!playing && this._action === "dance") this._start("idle");
  }
  async send(text) {
    text = String(text ?? "").trim().slice(0, 500);
    if (!text || this._destroyed || !this._initialized) return "";
    this._cancelReply(); this._unlockSound(); this._lastInteraction = this._now();
    const generation = this._generation;
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        this._pendingReply = null;
        if (this._destroyed || generation !== this._generation) { resolve(""); return; }
        const reply = this._receive(text); resolve(reply);
      }, 450 + Math.min(600, [...text].length * 8));
      this._pendingReply = {timer, resolve};
    });
  }
  _cancelReply() {
    this._generation++;
    if (this._pendingReply) { clearTimeout(this._pendingReply.timer); this._pendingReply.resolve(""); this._pendingReply = null; }
  }
  _styled(text) {
    return this._state.tone === "prickly" && !text.startsWith("하악") ? "흥, " + text :
      this._state.tone === "affectionate" ? "집사야, " + text : this._state.tone === "calm" ? text.replaceAll("!", ".") : text;
  }
  _reply(text) {
    if (this._destroyed) return "";
    this._lastBubble = String(text || "").slice(0, 600);
    try { this.callbacks.onReply?.(this._lastBubble); } catch { /* host UI owns its errors */ }
    return this._lastBubble;
  }
  _receive(original) {
    const q = compact(original), previousMood = this._state.mood; let response;
    const external = externalIntent(original);
    if (external) {
      this._repeat = null;
      const cb = external.kind === "music" ? this.callbacks.onMusicRequest : this.callbacks.onHelpRequest;
      if (typeof cb !== "function") response = external.kind === "music" ? "음악 목록에서 곡을 골라 줄래?" : "도움말 메뉴에서 찾아 줄래?";
      else {
        response = external.kind === "music" ? "음악 검색창에서 찾아볼게. 결과에서 곡을 골라 줘." : "도움말에서 찾아볼게. 원하는 항목을 골라 줘.";
        try {
          const requestGeneration = this._generation;
          const request = cb(external.query);
          if (request?.catch) request.catch(() => { if (!this._destroyed && requestGeneration === this._generation) this._reply("연결하지 못했어. 메뉴에서 다시 찾아 줄래?"); });
        } catch { response = "연결하지 못했어. 메뉴에서 다시 찾아 줄래?"; }
      }
    } else if (has(q, ["그만", "멈춰", "쉬어", "정지"])) {
      this._repeat = null; if (!this.isFeeding) this._start("idle");
      response = this.isFeeding ? "먹는 건 마저 먹고 쉴게." : "응, 그만하고 네 옆에서 쉴게.";
    } else if (has(q, ["내고향", "내출생", "내가태어"])) response = "네가 태어난 곳은 아직 못 들었어. 자두 정보로 대신 답하지 않을게.";
    else if (has(q, ["출생", "태어", "고향", "어디서왔", "러시아"])) {
      this._lastTopic = "birthplace"; response = previousMood === "happy" ? "나는 러시아에서 태어났어." : "그건 기분 좋을 때만 알려 줄래. 이마부터 살살 만져 줄래?";
    } else if (has(q, ["네이름", "너이름", "자두이름", "이름이뭐", "이름뭐"])) response = "난 자두야.";
    else if (has(q, ["내나이", "내몸무게", "내품종"])) response = "네 정보는 아직 못 들었어. 자두 이야기랑 헷갈리지 않을게.";
    else if (has(q, ["몇살", "나이", "4살"])) response = "난 4살이야.";
    else if (has(q, ["몸무게", "몇키로", "몇킬로", "체중"])) response = "나는 3.2kg이야.";
    else if (has(q, ["품종", "무슨고양이", "러시안블루"])) response = "나는 러시안블루야.";
    else if (has(q, ["뛰지마", "달리지마", "점프하지마", "하지말"])) {
      this._repeat = null; if (!this.isFeeding) this._start("idle"); response = "응, 그 동작은 멈출게.";
    } else if (this.isFeeding && has(q, ["한번더", "계속", "점프", "뛰어", "달려", "걸어", "왼손", "오른손", "왼발", "오른발", "손줘", "발줘", "정면", "윙크", "하악", "배보여", "발라당", "식빵", "자봐", "잘자", "삐진표정"])) response = "지금 먹는 중이야. 다 먹고 나서 해 줄게.";
    else if (has(q, ["한번더", "다시해봐", "계속해"])) {
      if (this._lastAction) { this._perform(this._lastAction); if (q.includes("계속")) this._repeat = this._lastAction; response = "한 번 더, 잘 봐!"; }
      else response = "뭘 한 번 더 해 볼까?";
    } else if (has(q, ["계속점프", "계속뛰어봐"])) { this._perform("jump"); this._repeat = "jump"; response = "그만이라고 할 때까지 톡톡 점프할게."; }
    else if (has(q, ["점프", "뛰어봐"])) { this._perform("jump"); response = "톡! 높이 올라간다!"; }
    else if (has(q, ["달려", "뛰어와"])) { this._perform("run"); response = "우다다! 앱 안에서 달려갈게."; }
    else if (has(q, ["걸어", "일루와", "이리와", "여기와"])) { this._perform("walk"); response = "살금살금, 네 쪽으로 갈게."; }
    else if (has(q, ["왼손", "왼발"])) { this._perform("leftPaw"); response = "왼쪽 앞발, 여기."; }
    else if (has(q, ["오른손", "오른발", "손줘", "발줘"])) { this._perform("rightPaw"); response = "오른쪽 앞발, 여기."; }
    else if (has(q, ["정면"])) { this._pose = "front"; this._perform("idle"); response = "정면으로 볼게."; }
    else if (has(q, ["고개기울", "옆모습"])) { this._pose = "tilted"; this._perform("idle"); response = "고개 살짝 기울여 볼게."; }
    else if (has(q, ["배보여", "발라당"])) { this.touch("belly"); response = "발라당, 배는 살살!"; }
    else if (has(q, ["식빵", "자봐", "잘자"])) { this._perform("loaf"); response = "식빵 굽다가 잠깐 잘게."; }
    else if (has(q, ["윙크"])) { this._express("wink"); response = "찡긋. 봤지?"; }
    else if (has(q, ["하악", "짜증"])) { this._perform("hiss"); response = "하악! 앞발도 들었어."; }
    else if (has(q, ["츄르줘", "추르줘", "츄르먹", "주르먹"])) response = this.feed("treat") ? "츄르는 언제나 환영이지!" : this._lastBubble;
    else if (has(q, ["밥줘", "밥먹"])) response = this.feed("meal") ? "냠냠. 밥 먹고 놀자." : this._lastBubble;
    else if (has(q, ["물줘", "물먹", "물마셔"])) response = this.feed("water") ? "물도 찹찹 마실게." : this._lastBubble;
    else if (has(q, ["츄르줄까", "주르줄까", "추르줄까", "간식줄까"])) {
      this._commit({mood: "happy"}); this._perform("happy"); response = "츄르라면 귀가 번쩍! 간식 버튼 눌러 줄래?"; this._lastTopic = "treat";
    } else if (has(q, ["뽀뽀", "키스", "결혼"])) {
      this._perform("happy"); response = q.includes("결혼") ? "청혼이야? 일단 츄르로 내 마음부터 얻어 봐." : "쪽! 코 살짝 맞댄 거야."; this._lastTopic = "affection";
    } else if (has(q, ["너바보", "자두바보", "못생겼", "멍청", "너도욕", "너두욕"]) || q === "바보") {
      this._perform("hiss"); response = "하악! 그런 말 하면 나 삐져. 이마 살살 만져 줘.";
    } else if (has(q, ["삐친", "삐져", "삐진", "아련", "억울", "풀죽", "귀찮", "지루", "놀란", "하품", "웃어"])) {
      const name = has(q, ["삐친", "삐져", "삐진"]) ? "pout" : q.includes("아련") ? "wistful" : q.includes("억울") ? "aggrieved" :
        q.includes("풀죽") ? "dejected" : q.includes("귀찮") ? "annoyed" : q.includes("지루") ? "bored" :
        q.includes("놀란") ? "surprised" : q.includes("하품") ? "yawn" : "smile";
      this._express(name); response = name === "annoyed" ? "아이, 귀찮아. 조금만 쉬자." : name === "pout" ? "흥… 나 조금 삐졌어." : "이런 표정, 어때?";
    } else if (has(q, ["야옹", "울어봐"])) { this._perform("meow"); response = "야옹!"; }
    else if (has(q, ["그거", "그럼"]) && this._lastTopic === "treat") response = "츄르 이야기라면 언제든 좋아!";
    else if (this._lastTopic === "egg" && /후라이|프라이|삶아|삶을|구워/.test(q)) response = "아까 말한 달걀 말이지? 나는 편식쟁이라 츄르가 더 좋아.";
    else {
      const match = vocabularyMatch(original, this._words); const known = vocabularyReply(match);
      if (known) { response = known; this._lastTopic = match.word.name === "달걀" ? "egg" : known.includes("츄르") ? "treat" : "known-word"; }
      else if (has(q, ["좋아해", "사랑해", "귀엽", "똑똑해", "착하"])) {
        this._perform("happy"); response = "그 말 좋다. 네 옆에서 그르릉 할래."; this._playSound("purr");
      } else if (has(q, ["미안", "잘못했", "사과"])) { this._perform("happy"); response = "응, 화해하자. 다시 살살 놀아 줘."; }
      else if (has(q, ["안녕", "하이", "자두야"])) response = "응, 불렀어? 여기서 꼬리 살랑살랑 하고 있어.";
      else if (has(q, ["츄르", "추르", "편식", "먹을거", "달걀", "계란"])) { response = "나는 편식이 심해. 맛있는 츄르가 제일 좋아."; this._lastTopic = q.includes("달걀") || q.includes("계란") ? "egg" : "treat"; }
      else if (has(q, ["피곤", "힘들", "속상"])) response = "많이 힘들었구나. 내 옆에서 잠깐 쉬어. 그르릉.";
      else if (has(q, ["고마워", "감사"])) response = "나도 네가 같이 놀아 줘서 좋아.";
      else response = "난 자두야. 그건 아직 잘 모르겠어. 내가 아는 말로 조금만 쉽게 물어봐 줄래?";
    }
    const answer = this._reply(this._styled(response));
    this._history.push({role: "user", text: original.slice(0, 160)}, {role: "jadu", text: answer.slice(0, 160)});
    this._history = this._history.slice(-6); this._step(this._now()); return answer;
  }
  feed(kind) {
    if (this._destroyed || !this._initialized || !FOODS.includes(kind)) return false;
    this._step(this._now());
    if (this.isFeeding) { this._reply("지금 먹는 중이야. 다 먹으면 다시 줘."); return false; }
    const key = kind === "treat" ? "treatCount" : kind === "meal" ? "mealCount" : null;
    if (key && this._state[key] === 0) {
      this._express("dejected"); this._reply(kind === "treat" ? "츄르가 다 떨어졌어… 새 간식 사 주면 안 돼?" : "아 배고파… 밥이 다 떨어졌어. 사 주면 안 돼?");
      this._playSound("request"); return false;
    }
    const now = this._now(), patch = {mood: "happy", activeFeed: {id: String(now) + "-" + kind, kind, startedAt: now, endsAt: now + 10000}};
    if (key) patch[key] = this._state[key] - 1;
    if (!this._commit(patch)) return false;
    this._cancelReply(); this._unlockSound(); this._repeat = null; this._lastInteraction = now;
    this._start(kind); this._playSound(kind, true);
    this._reply(kind === "treat" ? "츄르! 이건 못 참지. 냠냠." : kind === "meal" ? "밥 먹고 올게. 냠냠." : "물도 조금 마셔야지. 찹찹.");
    this._step(now); return true;
  }
  touch(zone) {
    if (!ZONES.includes(zone) || this._destroyed || !this._initialized) return false;
    if (this.isFeeding) { this._reply("먹고 나서 만져 줘. 지금은 냠냠 중!"); return false; }
    this._cancelReply(); this._unlockSound(); this._repeat = null; this._lastInteraction = this._now();
    let action = "happy", reply = "", cue = "purr";
    if (zone === "head" || zone === "forehead") reply = zone === "forehead" ? "이마 살짝 기댈게. 그르릉…" : "거기 좋아. 살살 긁어 줘. 그르릉…";
    else if (zone === "belly") { action = "belly"; reply = "발라당. 배는 살살 만져 줘. 그르릉…"; }
    else if (zone === "tail") { action = "hiss"; cue = "hiss"; reply = "하악! 꼬리는 잡지 마. 앞발 나간다!"; }
    else if (zone === "leftPaw" || zone === "rightPaw") { action = zone; cue = null; reply = zone === "leftPaw" ? "왼쪽 앞발, 여기." : "오른쪽 앞발, 여기."; }
    else reply = "등도 살살. 꼬리가 저절로 살랑거려.";
    if (!this._commit({mood: zone === "tail" ? "annoyed" : "happy"})) return false;
    const touchDuration = zone === "belly" || zone === "head" || zone === "forehead" ? 3000 : 2500;
    if (this._action === action && this._expression == null) this._endsAt = this._now() + touchDuration;
    else this._start(action, touchDuration);
    this._reply(this._styled(reply)); if (cue) this._playSound(cue); this._step(this._now()); return true;
  }
  _perform(action) {
    if (this.isFeeding) return false;
    this._repeat = null; this._lastAction = action; this._lastInteraction = this._now();
    if (action === "happy") this._commit({mood: "happy"});
    if (action === "hiss") this._commit({mood: "annoyed"});
    this._start(action);
    if (action === "meow" || action === "hiss") this._playSound(action);
    return true;
  }
  _start(action, ms = duration(action)) {
    this._action = action; this._startedAt = this._now(); this._endsAt = ms == null ? null : this._startedAt + ms;
    this._expression = null; this._lastFrame = "";
  }
  _express(expression) {
    if (this.isFeeding) return;
    this._start("idle", 3000); this._expression = EXP[expression] || EXP.neutral;
  }
  _scale() { return this._state.size === "small" ? 0.75 : this._state.size === "large" ? 1.25 : 1; }
  _frame(now) {
    if (this._expression) return {path: "assets/pet/Expressions/" + this._pose + "-" + String(this._expression).padStart(2, "0") + ".png", mirrored: false};
    if (this._action === "idle" && this._pose === "front") return {path: "assets/pet/Expressions/front-01.png", mirrored: false};
    const clip = this._clips.get(this._action) || this._clips.get("idle");
    if (!clip) return {path: "assets/pet/Expressions/tilted-01.png", mirrored: false};
    const elapsed = Math.max(0, (now - this._startedAt) / 1000), at = Math.floor(elapsed * clip.fps);
    return {path: clip.frames[clip.loops ? at % clip.frames.length : Math.min(at, clip.frames.length - 1)], mirrored: Boolean(clip.mirrored)};
  }
  _step(now) {
    if (this._destroyed || !this._initialized) return;
    if (this._state.activeFeed && now >= this._state.activeFeed.endsAt) {
      this._commit({activeFeed: null}); this._stopAudio(); this._start("idle");
    }
    if (!this.isFeeding) {
      if (this._endsAt != null && now >= this._endsAt) {
        if (this._repeat) { const next = this._repeat; this._start(next, duration(next)); }
        else this._start("idle");
      }
      if (this._musicPlaying && (typeof document === "undefined" || !document.hidden) && now - this._lastInteraction > 4000 && ["idle", "loaf", "sleep"].includes(this._action)) this._start("dance");
      else if (!this._musicPlaying && now - this._lastInteraction > 45000 && this._action === "idle") this._start("loaf");
      else if (!this._musicPlaying && this._action === "loaf" && now - this._startedAt > 2200) this._start("sleep");
    }
    const frame = this._frame(now);
    if (this._sprite) {
      if (this._lastFrame !== frame.path) {
        const image = this._images.get(frame.path);
        if (image) { this._sprite.src = image.src; this._lastFrame = frame.path; }
      }
      const dt = Math.min(64, Math.max(0, now - (this._lastRAF || now))); this._lastRAF = now;
      this._drawScale += (this._targetScale - this._drawScale) * (1 - Math.exp(-dt / 150));
      const elapsed = Math.max(0, (now - this._startedAt) / 1000), moving = ["walk", "run"].includes(this._action);
      const room = Math.max(0, (this._stage.clientWidth - 200 * this._drawScale) / 2 - 4);
      const x = moving ? Math.sin(Math.min(1, elapsed / 3) * Math.PI) * Math.min(room, this._action === "run" ? 60 : 35) : 0;
      const y = this._action === "jump" ? -Math.sin(Math.min(1, elapsed / 1.2) * Math.PI) * 35 : 0;
      const sway = this._action === "dance" ? Math.sin(elapsed * 5) * 3 : 0;
      this._actor.style.transform = "translate(" + x.toFixed(2) + "px," + y.toFixed(2) + "px) rotate(" + sway.toFixed(2) + "deg) scale(" + this._drawScale.toFixed(4) + ")";
      this._displayMirrored = frame.mirrored !== (moving && elapsed >= 1.5);
      this._sprite.style.transform = this._displayMirrored ? "scaleX(-1)" : "none";
      this._stage.dataset.action = this._action;
      this._actor.setAttribute("aria-label", "자두 " + (this.isFeeding ? "먹는 중" : this._action));
    }
  }
  _schedule() {
    if (this._destroyed || !this._stage || typeof requestAnimationFrame !== "function") return;
    this._raf = requestAnimationFrame(() => { this._step(this._now()); this._schedule(); });
  }
  _createDOM() {
    if (!this.mountEl || typeof document === "undefined") return;
    this._stage = document.createElement("div");
    this._stage.className = "jadu-pet-stage";
    this._stage.style.cssText = "position:relative;display:grid;place-items:center;min-height:250px;width:100%;overflow:visible;isolation:isolate;";
    this._actor = document.createElement("div");
    this._actor.className = "jadu-pet-actor";
    this._actor.style.cssText = "position:relative;width:min(200px,72vw);aspect-ratio:1;transform-origin:50% 90%;will-change:transform;touch-action:none;user-select:none;-webkit-user-select:none;";
    this._actor.setAttribute("role", "group"); this._actor.setAttribute("aria-label", "자두를 살살 만져 주세요.");
    this._sprite = document.createElement("img"); this._sprite.alt = "자두"; this._sprite.draggable = false;
    this._sprite.width = 200; this._sprite.height = 200;
    this._sprite.style.cssText = "display:block;width:100%;height:100%;object-fit:contain;pointer-events:none;";
    this._actor.append(this._sprite);
    const labels = {head: "머리 쓰다듬기", forehead: "이마 만지기", belly: "배 만지기", tail: "꼬리 만지기", leftPaw: "왼쪽 앞발", rightPaw: "오른쪽 앞발", back: "등 만지기"};
    // Invisible accessible touch controls share the sprite bounds; no menus/bubble/chat duplication.
    const bounds = {head: [0.2, 0.04, 0.6, 0.20], forehead: [0.35, 0.24, 0.3, 0.12], belly: [0.25, 0.42, 0.45, 0.32],
      tail: [0.02, 0.44, 0.21, 0.4], leftPaw: [0.29, 0.77, 0.21, 0.2], rightPaw: [0.5, 0.77, 0.21, 0.2], back: [0.73, 0.4, 0.2, 0.34]};
    for (const zone of ZONES) {
      const button = document.createElement("button"), b = bounds[zone];
      button.type = "button"; button.className = "jadu-pet-touch"; button.dataset.zone = zone;
      button.setAttribute("aria-label", labels[zone]); button.title = labels[zone];
      button.style.cssText = "position:absolute;border:0;margin:0;padding:0;background:transparent;color:transparent;opacity:0;touch-action:none;left:" + b[0] * 100 + "%;top:" + b[1] * 100 + "%;width:" + b[2] * 100 + "%;height:" + b[3] * 100 + "%;";
      button.addEventListener("click", (event) => { if (event.detail === 0) this.touch(zone); });
      button.addEventListener("focus", () => { button.style.opacity = "0.2"; button.style.outline = "2px solid #766785"; });
      button.addEventListener("blur", () => { button.style.opacity = "0"; button.style.outline = "none"; });
      this._actor.append(button);
    }
    let down = false;
    const touchEvent = (event, force = false) => {
      if (!force && this._now() - this._lastTouchAt < 450) return;
      const r = this._sprite.getBoundingClientRect(); if (!r.width || !r.height) return;
      this._lastTouchAt = this._now();
      const frame = this._frame(this._now());
      this.touch(regionAt((event.clientX - r.left) / r.width, (event.clientY - r.top) / r.height, this._displayMirrored ?? frame.mirrored, ["walk", "run"].includes(this._action)));
    };
    this._actor.addEventListener("pointerdown", (e) => { if (e.button > 0) return; down = true; this._actor.setPointerCapture?.(e.pointerId); touchEvent(e, true); });
    this._actor.addEventListener("pointermove", (e) => { if (down) touchEvent(e); });
    this._actor.addEventListener("pointerup", () => { down = false; });
    this._actor.addEventListener("pointercancel", () => { down = false; });
    this._stage.append(this._actor); this.mountEl.append(this._stage);
  }
  _unlockSound() {
    // User gestures only. Safari may reject playback until a gesture; never fake success or change music playback.
    if (!this._state.soundEnabled || typeof Audio === "undefined" || this._soundUnlocked) return;
    this._soundUnlocked = true;
    try {
      const audio = new Audio(URL_FOR("assets/pet/Sounds/meow.wav")); audio.volume = 0; audio.preload = "auto";
      const p = audio.play(); if (p?.then) p.then(() => { audio.pause(); audio.removeAttribute("src"); audio.load(); }).catch(() => { this._soundUnlocked = false; });
    } catch { this._soundUnlocked = false; }
  }
  _playSound(cue, loop = false) {
    if (!this._state.soundEnabled || typeof Audio === "undefined" || (typeof document !== "undefined" && document.hidden) ||
        !["meow", "purr", "hiss", "request", "meal", "treat", "water"].includes(cue)) return;
    if (!loop && this._audioCue === cue && this._now() - this._lastSoundAt < 1000) return;
    this._stopAudio(); this._lastSoundAt = this._now(); this._audioCue = cue;
    const audio = new Audio(URL_FOR("assets/pet/Sounds/" + cue + ".wav"));
    audio.volume = this._state.volume; audio.loop = loop; this._audio = audio;
    const p = audio.play(); if (p?.catch) p.catch(() => { if (this._audio === audio) this._stopAudio(); });
  }
  _stopAudio() { if (this._audio) { this._audio.pause(); this._audio.removeAttribute("src"); this._audio.load(); this._audio = null; this._audioCue = null; } }
  destroy() {
    if (this._destroyed) return;
    this._destroyed = true; this._cancelReply(); this._stopAudio();
    if (this._raf != null && typeof cancelAnimationFrame === "function") cancelAnimationFrame(this._raf);
    if (typeof document !== "undefined") document.removeEventListener("visibilitychange", this._visibility);
    this._stage?.remove(); this._images.clear(); this._history = [];
  }
}
export const __petTest = Object.freeze({compact, validatedSnapshot, vocabularyMatch, vocabularyReply, externalIntent, regionAt});

