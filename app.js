/* 다온이 개념+매일 학습 — 다온(예비 초2) 전용 학습 웹앱/미니앱
   외부 요청 없음. 모든 기록은 daily_study_* 키에 저장. */
(function () {
  "use strict";

  // ============================================================ 상수
  var CHILDREN = {
    daon: { id: "daon", name: "다온", grade: "초2", label: "예비 초2", minutes: 25 }
  };
  var REC_KEYS = { daon: "daily_study_daon_records" };
  var SET_KEY = "daily_study_parent_settings";
  // v1.4 2-1: 부모 탭 PIN 잠금 — 기존 3키와 분리된 별도 키. 내보내기/불러오기 대상이 아니다.
  var LOCK_KEY = "daily_study_parent_lock";
  // v1.9 웹앱(PWA) 호환 저장소 계층
  //  ① Pickle 미니앱 브리지(window.pickle / window.pickle.storage / window.pickle.state)가 있으면 그리로,
  //  ② 없으면 이 브라우저의 localStorage,
  //  ③ 둘 다 막혀 있으면(사생활 보호 모드·용량 초과 등) 메모리 저장소로 조용히 떨어진다.
  //  일반 브라우저(GitHub Pages)에서는 ②만으로 100% 독립 동작한다.
  var PICKLE_BRIDGE = (function () {
    try {
      if (typeof window === "undefined" || !window.pickle) return null;
      var p = window.pickle;
      if (typeof p.getItem === "function" && typeof p.setItem === "function") return p;
      if (p.storage && typeof p.storage.getItem === "function" && typeof p.storage.setItem === "function") return p.storage;
      if (p.state && typeof p.state.getItem === "function" && typeof p.state.setItem === "function") return p.state;
    } catch (e) { /* 브리지 없음 */ }
    return null;
  })();
  var Store = (function () {
    var mem = {};
    if (PICKLE_BRIDGE) {
      return {
        backend: "pickle",
        getItem: function (k) { try { var v = PICKLE_BRIDGE.getItem(k); return v === undefined ? null : String(v); } catch (e) { return null; } },
        setItem: function (k, v) { try { PICKLE_BRIDGE.setItem(k, String(v)); } catch (e) { /* ignore */ } },
        removeItem: function (k) { try { if (typeof PICKLE_BRIDGE.removeItem === "function") PICKLE_BRIDGE.removeItem(k); } catch (e) { /* ignore */ } }
      };
    }
    var ls = null;
    try {
      var probe = "__daily_study_probe__";
      window.localStorage.setItem(probe, "1");
      window.localStorage.removeItem(probe);
      ls = window.localStorage;
    } catch (e) { ls = null; }
    if (ls) {
      return {
        backend: "localStorage",
        getItem: function (k) { try { return ls.getItem(k); } catch (e) { return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; } },
        setItem: function (k, v) { try { ls.setItem(k, String(v)); } catch (e) { mem[k] = String(v); } },
        removeItem: function (k) { try { ls.removeItem(k); } catch (e) { /* ignore */ } delete mem[k]; }
      };
    }
    return {
      backend: "memory",
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; },
      setItem: function (k, v) { mem[k] = String(v); },
      removeItem: function (k) { delete mem[k]; }
    };
  })();
  var IS_PICKLE_HOST = !!PICKLE_BRIDGE; // Pickle 미니앱 안에서만 true
  var IS_MINIAPP = IS_PICKLE_HOST; // Pickle 전용 저장 문구는 브리지가 있을 때만 쓴다
  var CONCEPTS = window.__CONCEPTS__ || {}; // concepts.js — 다온 10개 단원/유형 '한 입 개념' 카드
  var LOCK_VERSION = 1;
  var PBKDF2_ITERATIONS = 100000;
  var RECOVERY_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32자, 0/O·1/I/l 없음
  var FAIL_THRESHOLDS = [5, 10, 15, 20, 25];

  var UNITS = [
    "1단원: 세 자리 수", "2단원: 여러 가지 도형", "3단원: 덧셈과 뺄셈",
    "4단원: 길이 재기", "5단원: 분류하기", "6단원: 곱셈"
  ];
  // v1.6 80% 통과 게이트 · 약점 보강 — 5문항 중 4개(80%) 이상이면 통과 (정수 비교)
  var GATE = { total: 5, passNum: 4 };
  // ============================================================ 하늘냥 음성 강의 (daon-cache-v9 · 시작하기 직행)
  // v9: '시작하기' → 하늘냥 음성·판서 강의 직행. '먼저 들어 볼까요?' 안내 모달은 쓰지 않는다.
  var VOICE_KEY = "daily_study_voice_log"; // 완청 기록 — 신규 키 하나만 추가(기존 daily_study_* 키 무변경)
  var VOICE_RETURN_KEY = "daily_study_return_task"; // 강의 ↔ 앱 복귀표(세션 저장) — { taskKey, dateKey, from, action? }
  var VOICE = (window.__VOICE_LECTURES__ && window.__VOICE_LECTURES__.lectures) || [];
  var VOICE_BY_KEY = {}, VOICE_BY_ID = {};
  VOICE.forEach(function (v) { if (v && v.key) VOICE_BY_KEY[v.key] = v; if (v && v.id) VOICE_BY_ID[v.id] = v; });
  function voiceForCategory(cat) { if (!cat) return null; var v = VOICE_BY_KEY[cat]; return (v && v.available) ? v : null; }
  function voiceForId(id) { var v = VOICE_BY_ID[id]; return (v && v.available) ? v : null; }
  function voiceDone(id) {
    try { var log = JSON.parse(Store.getItem(VOICE_KEY) || "{}") || {}; return !!(log[id] && log[id].done); } catch (e) { return false; }
  }
  function voiceTimeLabel(sec) { var s = Math.round(Number(sec) || 0); return Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + (s % 60); }
  // v8 보완: "3:04 만에" 대신 아이가 읽기 쉬운 "3분 정도면" (단원별 실제 길이 반올림, 최소 1분)
  function voiceMinPhrase(sec) { return Math.max(1, Math.round((Number(sec) || 0) / 60)) + "분 정도면"; }
  // 오늘 과제 하나에 맞는 음성 강의의 개념 키 (수학: 단원, 영어: 유형)
  function voiceCategoryForTask(t) {
    if (!t) return null;
    if (t.subject === "math") return t.gateCategory || (t.unit ? unitCategory(t.unit) : null) || (t.fillCategories && t.fillCategories[0]) || null;
    if (t.subject === "english") return t.gateCategory || (t.categories && t.categories[0]) || null;
    return null;
  }
  // '시작하기'에서 바로 열 강의 — 수학·영어 학습 과제만. 금요일 오답 재도전(retry)·토요일 미니테스트(test)는 제외.
  function taskDirectVoice(task) {
    if (!task) return null;
    if (task.key === "test" || task.retry) return null;
    if (task.subject !== "math" && task.subject !== "english") return null;
    var cat = voiceCategoryForTask(task);
    return cat ? voiceForCategory(cat) : null;
  }
  function openVoice(v, taskKey, dateKey, from) {
    if (!v || !v.available) return;
    try {
      if (taskKey) sessionStorage.setItem(VOICE_RETURN_KEY, JSON.stringify({ taskKey: taskKey, dateKey: dateKey, from: from || "start" }));
      else sessionStorage.removeItem(VOICE_RETURN_KEY);
    } catch (e) { /* ignore */ }
    location.href = v.href;
  }
  var SKILL_CARDS = window.__SKILL_CARDS__ || {}; // skill-cards.js — 소주제 33개 × 3줄 보강 카드
  var MATH_STAGES = [
    { label: "개념 + 확인 문제", short: "개념+기본", subTypes: ["개념확인", "기본"] },
    { label: "이어서 기본 문제", short: "기본", subTypes: ["기본"] },
    { label: "문장제·활용 문제", short: "문장제", subTypes: ["문장제", "활용"] },
    { label: "단원 정리 문제", short: "정리", subTypes: ["개념확인", "기본", "문장제", "활용"] }
  ];
  var ENG_TYPES = [
    { category: "단모음(a/e)", title: "단모음 a·e 소리 구분", short: "단모음 a·e" },
    { category: "a/an", title: "a/an 구분", short: "a/an" },
    { category: "복수 -s", title: "복수형 -s", short: "복수 -s" },
    { category: "소유격(he/she/his/her)", title: "he/she/his/her ‘그의·그녀의’ 말", short: "‘그의·그녀의’ 말" }
  ];
  var DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"]; // JS getDay() 순서
  var DAY_KO = { mon: "월", tue: "화", wed: "수", thu: "목", fri: "금", sat: "토", sun: "일" };
  var DAY_ORDER = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  var SUBJECT_KO = { math: "수학", english: "영어", test: "주간 테스트" };

  var ENCOURAGE_OK = [
    "정답이에요! 정말 잘했어요!",
    "맞았어요! 멋져요!",
    "정확해요! 최고예요!",
    "와, 맞았어요! 계속 가요!"
  ];
  var ENCOURAGE_NO = [
    "괜찮아요! 해설을 보면 금방 기억해요.",
    "아쉬워요! 해설을 읽고 다시 기억해 봐요.",
    "조금만 더! 해설을 보고 한 번 더 기억해요."
  ];

  // ============================================================ 아이콘 (인라인 SVG, 이모지 사용 안 함)
  var P = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  var ICONS = {
    book: '<svg class="ic" ' + P + '><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',
    calculator: '<svg class="ic" ' + P + '><rect x="5" y="3" width="14" height="18" rx="2.5"/><line x1="8.5" y1="7.5" x2="15.5" y2="7.5"/><circle cx="8.8" cy="11.8" r="0.6"/><circle cx="12" cy="11.8" r="0.6"/><circle cx="15.2" cy="11.8" r="0.6"/><circle cx="8.8" cy="15.2" r="0.6"/><circle cx="12" cy="15.2" r="0.6"/><circle cx="15.2" cy="15.2" r="0.6"/><circle cx="8.8" cy="18.2" r="0.6"/><circle cx="12" cy="18.2" r="0.6"/><circle cx="15.2" cy="18.2" r="0.6"/></svg>',
    globe: '<svg class="ic" ' + P + '><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>',
    check: '<svg class="ic" ' + P + '><polyline points="4.5 12.5 10 18 19.5 6.5"/></svg>',
    x: '<svg class="ic" ' + P + '><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>',
    clock: '<svg class="ic" ' + P + '><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',
    chart: '<svg class="ic" ' + P + '><line x1="4" y1="20" x2="20" y2="20"/><rect x="6" y="11" width="3" height="7" rx="1"/><rect x="11" y="6" width="3" height="12" rx="1"/><rect x="16" y="9" width="3" height="9" rx="1"/></svg>',
    home: '<svg class="ic" ' + P + '><path d="M4 11 12 4l8 7"/><path d="M6 10v9h12v-9"/></svg>',
    note: '<svg class="ic" ' + P + '><rect x="5" y="4" width="14" height="17" rx="2"/><line x1="9" y1="9" x2="15" y2="9"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/></svg>',
    users: '<svg class="ic" ' + P + '><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15 14a5 5 0 0 1 6 5"/></svg>',
    target: '<svg class="ic" ' + P + '><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>',
    refresh: '<svg class="ic" ' + P + '><path d="M20 11a8 8 0 0 0-14-5L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14 5l2-2"/><path d="M20 20v-4h-4"/></svg>',
    download: '<svg class="ic" ' + P + '><path d="M12 4v11"/><polyline points="7 11 12 16 17 11"/><path d="M5 20h14"/></svg>',
    upload: '<svg class="ic" ' + P + '><path d="M12 16V5"/><polyline points="7 9 12 4 17 9"/><path d="M5 20h14"/></svg>',
    back: '<svg class="ic" ' + P + '><polyline points="14 6 8 12 14 18"/></svg>',
    right: '<svg class="ic" ' + P + '><polyline points="10 6 16 12 10 18"/></svg>',
    down: '<svg class="ic ic-sm" ' + P + '><polyline points="6 10 12 16 18 10"/></svg>',
    star: '<svg class="ic" ' + P + '><polygon points="12 3 14.8 9 21 9.7 16.5 14 17.7 20 12 17 6.3 20 7.5 14 3 9.7 9.2 9"/></svg>',
    trophy: '<svg class="ic" ' + P + '><path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a2 2 0 0 0 2 3"/><path d="M16 6h3a2 2 0 0 1-2 3"/><path d="M12 13v4"/><path d="M8 20h8"/></svg>',
    sun: '<svg class="ic" ' + P + '><circle cx="12" cy="12" r="4"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="5.2" y1="5.2" x2="7" y2="7"/><line x1="17" y1="17" x2="18.8" y2="18.8"/><line x1="5.2" y1="18.8" x2="7" y2="17"/><line x1="17" y1="7" x2="18.8" y2="5.2"/></svg>',
    user: '<svg class="ic" ' + P + '><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    flag: '<svg class="ic" ' + P + '><path d="M6 21V4"/><path d="M6 5h11l-2 4 2 4H6"/></svg>',
    shield: '<svg class="ic ic-sm" ' + P + '><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/><polyline points="9 12 11 14 15 10"/></svg>',
    checkCircle: '<svg class="ic" ' + P + '><circle cx="12" cy="12" r="9"/><polyline points="8 12.5 11 15.5 16.5 9"/></svg>',
    xCircle: '<svg class="ic" ' + P + '><circle cx="12" cy="12" r="9"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>',
    sparkle: '<svg class="ic" ' + P + '><path d="M12 3v4"/><path d="M12 17v4"/><path d="M3 12h4"/><path d="M17 12h4"/><path d="M6 6l2.5 2.5"/><path d="M15.5 15.5 18 18"/><path d="M18 6l-2.5 2.5"/><path d="M8.5 15.5 6 18"/></svg>',
    pencil: '<svg class="ic" ' + P + '><path d="M4 20l4-1 10.5-10.5a2 2 0 0 0-3-3L5 16z"/><path d="M13.5 6.5l3 3"/></svg>',
    audio: '<svg class="ic" ' + P + '><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9.2a4 4 0 0 1 0 5.6"/><path d="M18.2 6.6a7.8 7.8 0 0 1 0 10.8"/></svg>',
    lock: '<svg class="ic" ' + P + '><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1.4"/></svg>',
    key: '<svg class="ic" ' + P + '><circle cx="8" cy="15" r="4"/><path d="M11 12l8-8"/><path d="M16 7l2.5 2.5"/><path d="M14 9l2 2"/></svg>',
    warn: '<svg class="ic" ' + P + '><path d="M12 4 3 20h18z"/><line x1="12" y1="10" x2="12" y2="14"/><circle cx="12" cy="17" r="0.6"/></svg>',
    info: '<svg class="ic" ' + P + '><circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16"/><circle cx="12" cy="8" r="0.6"/></svg>',
    del: '<svg class="ic" ' + P + '><path d="M9 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6-7z"/><line x1="12" y1="9" x2="18" y2="15"/><line x1="18" y1="9" x2="12" y2="15"/></svg>'
  };

  // ============================================================ 유틸
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function fmtDate(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function fmtDateKo(d) { return (d.getMonth() + 1) + "월 " + d.getDate() + "일 " + "일월화수목금토".charAt(d.getDay()) + "요일"; }
  function fmtShort(d) { return (d.getMonth() + 1) + "." + d.getDate(); }
  function fmtClock(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(sec / 60), s = sec % 60;
    return pad2(m) + ":" + pad2(s);
  }
  function fmtDuration(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    if (sec < 60) return sec + "초";
    var m = Math.floor(sec / 60), s = sec % 60;
    return s ? m + "분 " + s + "초" : m + "분";
  }
  function pct(c, t) { return t > 0 ? Math.round((c / t) * 100) : 0; }
  // v8: 화면을 옮길 때마다 맨 위에서 보여 준다(홈 음성 카드로 과제 카드가 아래로 내려가도 개념 화면·음성 버튼이 첫 화면에 보이게)
  function scrollScreenTop() { try { window.scrollTo(0, 0); } catch (e) { /* ignore */ } }
  function hashStr(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return h;
  }
  function dayIndexFromDate(d) { return (d.getDay() + 6) % 7; } // 월=0 ... 일=6
  function weekDates(base) {
    var d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
    d.setDate(d.getDate() - dayIndexFromDate(d));
    var out = [];
    for (var i = 0; i < 7; i++) {
      var x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
      out.push(x);
    }
    return out;
  }

  // ============================================================ 80% 게이트 · 약점 보강 도우미
  function isGatePass(correct, total) { return total > 0 && correct * 5 >= total * 4; } // pct() 반올림 대신 정수 비교
  function unitCategory(unit) { var i = UNITS.indexOf(unit); return i >= 0 ? UNITS[i].split(": ")[1] : null; }
  function engTypeFor(cat) {
    for (var i = 0; i < ENG_TYPES.length; i++) if (ENG_TYPES[i].category === cat) return ENG_TYPES[i];
    return ENG_TYPES[0];
  }
  function skillName(tag) { return (SKILL_CARDS[tag] && SKILL_CARDS[tag].name) || tag; }
  function emptyMastery() {
    return {
      version: 1,
      math: { cursor: UNITS[0], stage: 0, passed: {}, stagePassed: {}, gate: null, last: null, weakTags: [], advance: null, done: false, initialized: false },
      english: { cursor: ENG_TYPES[0].category, passed: {}, gate: null, last: null, weakTags: [], advance: null, initialized: false },
      clearedAt: 0
    };
  }
  function normalizePassMap(sp) {
    var out = {};
    if (!sp || typeof sp !== "object") return out;
    Object.keys(sp).forEach(function (k) {
      var v = sp[k];
      if (v && typeof v === "object") out[k] = { at: v.at ? String(v.at) : "", tries: isInt(v.tries) ? v.tries : 1, forced: !!v.forced };
    });
    return out;
  }
  function normalizeLast(l) {
    if (!l || typeof l !== "object" || !l.date) return null;
    return {
      date: String(l.date), scope: String(l.scope || ""), stage: isInt(l.stage) ? l.stage : 0,
      total: isInt(l.total) ? l.total : 0, correct: isInt(l.correct) ? l.correct : 0,
      passed: !!l.passed, forced: !!l.forced,
      wrongIds: Array.isArray(l.wrongIds) ? l.wrongIds.filter(function (x) { return typeof x === "string"; }) : [],
      weakTags: Array.isArray(l.weakTags) ? l.weakTags.filter(function (x) { return typeof x === "string"; }) : []
    };
  }
  function normalizeGate(g) {
    if (!g || typeof g !== "object" || !g.scope) return null;
    return {
      scope: String(g.scope), stage: isInt(g.stage) ? g.stage : 0,
      weakTags: Array.isArray(g.weakTags) ? g.weakTags.filter(function (x) { return typeof x === "string"; }) : [],
      missStreak: isInt(g.missStreak) && g.missStreak > 0 ? g.missStreak : 1,
      since: g.since ? String(g.since) : "",
      last: normalizeLast(g.last)
    };
  }
  function normalizeAdvance(a) {
    if (!a || typeof a !== "object" || !a.date) return null;
    return {
      date: String(a.date), nextUnit: !!a.nextUnit, unit: a.unit ? String(a.unit) : "",
      nextStage: isInt(a.nextStage) ? a.nextStage : null, scope: a.scope ? String(a.scope) : "",
      tries: isInt(a.tries) && a.tries > 0 ? a.tries : 1
    };
  }
  // 예전 저장값(mastery 없음)도 기본값으로 복원 — 기존 기록·설정과 호환
  function normalizeMastery(raw) {
    var m = emptyMastery();
    if (!raw || typeof raw !== "object") return m;
    var rm = raw.math && typeof raw.math === "object" ? raw.math : {};
    var re = raw.english && typeof raw.english === "object" ? raw.english : {};
    if (UNITS.indexOf(rm.cursor) >= 0) m.math.cursor = rm.cursor;
    if (isInt(rm.stage) && rm.stage >= 0 && rm.stage < MATH_STAGES.length) m.math.stage = rm.stage;
    m.math.passed = normalizePassMap(rm.passed);
    m.math.stagePassed = normalizePassMap(rm.stagePassed);
    m.math.gate = normalizeGate(rm.gate);
    m.math.last = normalizeLast(rm.last);
    m.math.weakTags = Array.isArray(rm.weakTags) ? rm.weakTags.filter(function (x) { return typeof x === "string"; }) : [];
    m.math.advance = normalizeAdvance(rm.advance);
    m.math.done = !!rm.done;
    m.math.initialized = !!rm.initialized;
    for (var i = 0; i < ENG_TYPES.length; i++) if (ENG_TYPES[i].category === re.cursor) { m.english.cursor = re.cursor; break; }
    m.english.passed = normalizePassMap(re.passed);
    m.english.gate = normalizeGate(re.gate);
    m.english.last = normalizeLast(re.last);
    m.english.weakTags = Array.isArray(re.weakTags) ? re.weakTags.filter(function (x) { return typeof x === "string"; }) : [];
    m.english.advance = normalizeAdvance(re.advance);
    m.english.initialized = !!re.initialized;
    m.clearedAt = isInt(raw.clearedAt) ? raw.clearedAt : 0;
    return m;
  }

  // ============================================================ 저장소
  function emptyRecords(child) {
    return { version: 1, child: child, attempts: [], wrong: {}, completed: {}, mastery: emptyMastery() };
  }
  function normalizeRecords(child, raw) {
    var base = emptyRecords(child);
    if (!raw || typeof raw !== "object") return base;
    base.version = 1;
    base.child = child;
    base.attempts = Array.isArray(raw.attempts) ? raw.attempts.filter(function (a) { return a && a.questionId; }) : [];
    base.wrong = raw.wrong && typeof raw.wrong === "object" ? raw.wrong : {};
    base.completed = raw.completed && typeof raw.completed === "object" ? raw.completed : {};
    base.mastery = normalizeMastery(raw.mastery);
    return base;
  }
  function loadRecords(child) {
    try {
      var raw = Store.getItem(REC_KEYS[child]);
      return normalizeRecords(child, raw ? JSON.parse(raw) : null);
    } catch (e) { return emptyRecords(child); }
  }
  function saveRecords(child, rec) {
    try { Store.setItem(REC_KEYS[child], JSON.stringify(rec)); } catch (e) { /* 저장 실패 시 조용히 넘어감 */ }
    syncTouch(REC_KEYS[child], false);
  }
  function defaultSettings() {
    return {
      version: 1,
      daonMath: {
        currentUnit: UNITS[0],
        weekPlan: { mon: UNITS[0], tue: UNITS[0], wed: UNITS[0], thu: UNITS[0] },
        autoProgress: true
      }
    };
  }
  function normalizeSettings(raw) {
    var s = defaultSettings();
    if (!raw || typeof raw !== "object") return s;
    var dm = raw.daonMath || {};
    var cur = UNITS.indexOf(dm.currentUnit) >= 0 ? dm.currentUnit : UNITS[0];
    s.daonMath.currentUnit = cur;
    var wp = dm.weekPlan || {};
    ["mon", "tue", "wed", "thu"].forEach(function (d) {
      s.daonMath.weekPlan[d] = UNITS.indexOf(wp[d]) >= 0 ? wp[d] : cur;
    });
    // 예전 설정(autoProgress 없음)은 80% 통과 잠금 사용(true)이 기본
    s.daonMath.autoProgress = dm.autoProgress === undefined ? true : !!dm.autoProgress;
    return s;
  }
  function loadSettings() {
    try {
      var raw = Store.getItem(SET_KEY);
      return normalizeSettings(raw ? JSON.parse(raw) : null);
    } catch (e) { return defaultSettings(); }
  }
  function saveSettings(s) {
    try { Store.setItem(SET_KEY, JSON.stringify(s)); } catch (e) { /* ignore */ }
    syncTouch(SET_KEY, false);
  }

  // ============================================================ 부모 잠금 (PIN) — v1.4 2-1
  // 저장은 LOCK_KEY 하나만 쓴다. PIN·복구 코드 원문은 저장하지 않고 PBKDF2 해시·salt만 저장한다.
  var PIN_STORE_NOTE = IS_MINIAPP
    ? "PIN 자체는 저장되지 않고, 확인용 암호값만 이 Pickle 계정의 미니앱 저장소에 저장돼요.<br>밖으로 보내지 않아요."
    : "PIN 자체는 저장되지 않고, 확인용 암호값만 이 브라우저에 저장돼요.<br>밖으로 보내지 않아요.";
  var PARENT_PRIVACY_TEXT = IS_MINIAPP
    ? "이름 외 개인정보는 모으지 않고, 기록은 Pickle 계정의 미니앱 저장소에 저장되어 이 계정으로 로그인한 기기에서 함께 보여요. 외부로 보내지 않아요."
    : "이름 외 개인정보는 모으지 않고, 기록은 이 브라우저에만 저장되며 외부로 보내지 않아요.";
  // 연동 중일 때는 '외부로 보내지 않아요' 단정 문구를 상태에 맞게 바꾼다.
  function parentPrivacyText() {
    if (syncState.key) {
      return "이름 외 개인정보는 모으지 않고, 학습 기록은 우리 가족만 아는 가족 코드로 우리 가족 클라우드(Supabase)와 이 기기에 저장돼요. 다른 곳으로는 보내지 않아요.";
    }
    return PARENT_PRIVACY_TEXT;
  }

  // ============================================================ ☁️ 가족 진도 연동 (Supabase · 안 B)
  //  · 지훈이 앱(english-adventure-world)과 같은 Supabase 프로젝트·같은 RPC(get_eaw_progress / save_eaw_progress)를 쓰되,
  //    행은 따로다 — family_key = "<가족코드>:DAON" (지훈이 행 "<가족코드>"와 섞이지 않는다 · Supabase 변경 0).
  //  · 동기화 대상은 이 앱의 학습 기록 2키뿐(허용목록). PIN 해시·설치 배너·가족 코드 설정은 기기 로컬 전용.
  //  · 가족 코드가 없는 기기는 네트워크 요청을 전혀 보내지 않는다.
  var SYNC_URL = "https://bjmysmhlddbykcxntgfa.supabase.co";
  var SYNC_API_KEY = "sb_publishable_P6lpue29XGT6hrsu2elDsA_OGwzkMLk";
  var SYNC_CFG_KEY = "daily_study_family_key";        // 기기 로컬: 가족 코드
  var SYNC_META_KEY = "daily_study_family_meta";      // 기기 로컬: 키별 수정 시각·마지막 동기화 상태
  var SYNC_OFF_KEY = "daily_study_family_disabled";   // 기기 로컬: 사용자가 직접 '연동 해제'했는지
  var SYNC_ROW_SUFFIX = ":DAON";                      // 안 B: eaw_progress 의 다온 전용 행 접미사
  var SYNC_PUSH_DELAY = 1300;                         // 값 저장 뒤 업로드까지 디바운스(ms)
  var SYNC_TIMEOUT = 9000;
  var SYNC_KEYS = [REC_KEYS.daon, SET_KEY];           // 동기화 허용목록 (이 2키만)
  var SYNC_APP_TAG = "daon";
  var SYNC_MAX_ATTEMPTS = 3000;                        // 앱의 attempts 상한과 같음
  var syncState = {
    key: "", idx: {}, at: 0, err: "", disabled: false, fromUrl: false, assimilate: false,
    job: null, pushTimer: null, applying: false
  };

  function syncIsSynced(k) {
    for (var i = 0; i < SYNC_KEYS.length; i++) if (SYNC_KEYS[i] === k) return true;
    return false;
  }
  function syncCode(raw) {
    return String(raw === null || raw === undefined ? "" : raw).replace(/\s+/g, "").toUpperCase();
  }
  function syncValidCode(code) {
    return !!code && code.length >= 4 && code.length <= 24 && /^[A-Z0-9]+$/.test(code);
  }
  // 주소의 ?family=코드 (대소문자·공백은 syncCode로 정리한다)
  function syncUrlFamily() {
    var search = "";
    try { search = String(window.location.search || ""); } catch (e) { return ""; }
    var m = /[?&]family=([^&#]*)/.exec(search);
    if (!m) return "";
    var raw = m[1].replace(/\+/g, " ");
    try { raw = decodeURIComponent(raw); } catch (e) { /* ignore */ }
    var code = syncCode(raw);
    return syncValidCode(code) ? code : "";
  }
  // 링크로 받은 코드를 주소에서 지운다 (다른 쿼리는 그대로 둔다)
  function syncStripUrlFamily() {
    try {
      if (!window.history || !window.history.replaceState) return;
      var kept = String(window.location.search || "").replace(/^\?/, "").split("&").filter(function (p) {
        return p && !/^family($|=)/i.test(p);
      });
      window.history.replaceState(window.history.state, "", window.location.pathname + (kept.length ? "?" + kept.join("&") : "") + (window.location.hash || ""));
    } catch (e) { /* ignore */ }
  }
  function syncLoad() {
    var off = !!Store.getItem(SYNC_OFF_KEY);
    syncState.disabled = off;
    syncState.fromUrl = false;
    syncState.assimilate = false;
    syncState.key = "";
    if (IS_PICKLE_HOST) {   // Pickle 미니앱에서는 자동 연동을 시도하지 않는다(브라우저 웹앱에서만)
      syncState.idx = {}; syncState.at = 0; syncState.err = "";
      return;
    }
    var stored = Store.getItem(SYNC_CFG_KEY);
    var fromUrl = syncUrlFamily();
    // 새 기기는 연동하지 않은 상태(기기 내 저장만)로 시작한다. 가족 코드가 저장된 기기만 연동을 유지한다.
    syncState.key = stored ? syncCode(stored) : "";
    if (fromUrl) {
      if (fromUrl !== syncState.key) {
        syncState.key = fromUrl;
        syncState.disabled = false;
        syncState.fromUrl = true;
        syncState.assimilate = true;
        Store.setItem(SYNC_CFG_KEY, fromUrl);
        Store.removeItem(SYNC_OFF_KEY);
      }
      syncStripUrlFamily();
    }
    var m = null;
    try { m = JSON.parse(Store.getItem(SYNC_META_KEY) || "null"); } catch (e) { m = null; }
    m = (m && typeof m === "object") ? m : {};
    syncState.idx = (m.idx && typeof m.idx === "object") ? m.idx : {};
    syncState.at = Number(m.at) || 0;
    syncState.err = m.err ? String(m.err) : "";
    // 이 기기에서 아직 한 번도 동기화에 성공하지 않았으면 첫 동기화 때 빈 기기 기준으로 서버 값을 받아들인다
    if (syncState.key && !syncState.at) syncState.assimilate = true;
  }
  function syncSaveMeta() {
    try { Store.setItem(SYNC_META_KEY, JSON.stringify({ idx: syncState.idx, at: syncState.at, err: syncState.err })); } catch (e) { /* ignore */ }
  }
  // 앱이 진도를 바꿀 때마다 그 키의 수정 시각을 남긴다 (병합 기준). 연동을 꺼 둔 동안에도 남겨서
  // 나중에 다시 연동했을 때 그 동안의 학습이 오래된 클라우드 값에 밀리지 않는다.
  function syncTouch(k, deleted) {
    if (syncState.applying || !syncIsSynced(k)) return;
    syncState.idx[k] = { t: Date.now(), d: deleted ? 1 : 0 };
    syncSaveMeta();
    if (syncState.key) syncSchedule();
  }
  // 기록에서 가장 최근 시각 — 업그레이드 직후 키 시각(idx)이 없을 때 1회 시드한다
  function syncRecordsTime(rec) {
    if (!rec || typeof rec !== "object") return 0;
    var t = 0;
    if (Array.isArray(rec.attempts)) rec.attempts.forEach(function (a) { var x = Number(a && a.ts) || 0; if (x > t) t = x; });
    if (rec.wrong && typeof rec.wrong === "object") Object.keys(rec.wrong).forEach(function (k) {
      var w = rec.wrong[k] || {};
      var x = Math.max(Number(w.lastWrongAt) || 0, Number(w.resolvedAt) || 0);
      if (x > t) t = x;
    });
    if (rec.mastery) { var c = Number(rec.mastery.clearedAt) || 0; if (c > t) t = c; }
    return t;
  }
  function dateKeyMs(d) {
    if (!d) return 0;
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(d));
    if (!m) return 0;
    return Date.UTC(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10));
  }
  // mastery 의 '학습 최신 시각' — 날짜 문자열은 UTC 자정 ms로 바꿔 clearedAt(ms)과 비교한다
  function syncActivityMs(rec) {
    var m = rec && rec.mastery;
    if (!m) return 0;
    var t = 0;
    function up(v) { if (v > t) t = v; }
    function dt(x) { if (x && x.date) up(dateKeyMs(x.date)); }
    if (m.math) { dt(m.math.last); dt(m.math.advance); if (m.math.gate && m.math.gate.last) dt(m.math.gate.last); }
    if (m.english) { dt(m.english.last); dt(m.english.advance); if (m.english.gate && m.english.gate.last) dt(m.english.gate.last); }
    up(Number(m.clearedAt) || 0);
    return t;
  }
  function syncSeedIdx() {
    if (IS_PICKLE_HOST) return;
    syncState.applying = true;
    try {
      var any = false;
      if (!syncState.idx[REC_KEYS.daon]) {
        var rec = null;
        try { rec = JSON.parse(Store.getItem(REC_KEYS.daon) || "null"); } catch (e) { rec = null; }
        var t = syncRecordsTime(rec);
        if (t > 0) { syncState.idx[REC_KEYS.daon] = { t: t }; any = true; }
      }
      if (!syncState.idx[SET_KEY]) {
        var rawS = Store.getItem(SET_KEY);
        if (rawS) {
          var s = null;
          try { s = JSON.parse(rawS); } catch (e) { s = null; }
          if (s && typeof s === "object" && JSON.stringify(normalizeSettings(s)) !== JSON.stringify(defaultSettings())) {
            syncState.idx[SET_KEY] = { t: Date.now() }; any = true;
          }
        }
      }
      if (any) syncSaveMeta();
    } finally {
      syncState.applying = false;
    }
  }
  function syncEnv() {
    var keys = {};
    for (var i = 0; i < SYNC_KEYS.length; i++) {
      var k = SYNC_KEYS[i];
      var e = syncState.idx[k] || {};
      var v = Store.getItem(k);
      if (v === null && !e.d) continue;
      keys[k] = { v: v === null ? null : String(v), t: Number(e.t) || 0 };
    }
    return { app: SYNC_APP_TAG, v: 1, at: Date.now(), keys: keys };
  }
  // 서버 응답 → { key: {v, t} }. jsonb 그대로, [{data:…}], 평평한 맵까지 모두 받아들인다
  function syncEnvFrom(body) {
    var c = body;
    if (Array.isArray(c)) c = c.length ? c[0] : null;
    else if (c && typeof c === "object" && "data" in c && c.data !== undefined) c = c.data;
    if (typeof c === "string") { try { c = JSON.parse(c); } catch (e) { return null; } }
    if (c && typeof c === "object" && c.p_data !== undefined) c = c.p_data;
    if (typeof c === "string") { try { c = JSON.parse(c); } catch (e) { return null; } }
    if (!c || typeof c !== "object" || Array.isArray(c)) return null;
    var src = (c.keys && typeof c.keys === "object") ? c.keys : null;
    var out = {}, any = false;
    if (src) {
      Object.keys(src).forEach(function (k) {
        if (!syncIsSynced(k)) return;
        var e = src[k];
        if (e && typeof e === "object") out[k] = { v: (e.v === null || e.v === undefined) ? null : String(e.v), t: Number(e.t) || 0 };
        else out[k] = { v: (e === null || e === undefined) ? null : String(e), t: 0 };
        any = true;
      });
    } else {
      Object.keys(c).forEach(function (k) {
        if (!syncIsSynced(k)) return;
        var v = c[k];
        out[k] = { v: (v === null || v === undefined) ? null : String(v), t: 0 };
        any = true;
      });
    }
    if (!any) return null;
    return { app: SYNC_APP_TAG, v: 1, at: Number(c.at) || 0, keys: out };
  }
  function syncEnvSame(a, b) {
    if (!a || !b || !a.keys || !b.keys) return false;
    var ka = Object.keys(a.keys), kb = Object.keys(b.keys);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      var x = a.keys[ka[i]], y = b.keys[ka[i]];
      if (!y) return false;
      if ((x.v === null ? null : String(x.v)) !== (y.v === null ? null : String(y.v))) return false;
      if ((Number(x.t) || 0) !== (Number(y.t) || 0)) return false;
    }
    return true;
  }
  function syncSettingsFrom(sv) {
    if (sv === null || sv === undefined) return null;
    var raw;
    try { raw = JSON.parse(String(sv)); } catch (e) { return null; }
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    if (!raw.daonMath || typeof raw.daonMath !== "object" || Array.isArray(raw.daonMath)) return null;
    return normalizeSettings(raw);
  }
  function syncRecordsFrom(sv) {
    if (sv === null || sv === undefined) return null;
    var raw;
    try { raw = JSON.parse(String(sv)); } catch (e) { return null; }
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    if (!Array.isArray(raw.attempts)) return null;
    if (!raw.wrong || typeof raw.wrong !== "object" || Array.isArray(raw.wrong)) return null;
    if (!raw.completed || typeof raw.completed !== "object" || Array.isArray(raw.completed)) return null;
    return normalizeRecords("daon", raw);
  }
  // 두 기록을 레코드별로 합친다 (base = 키 시각이 더 큰 쪽, 같으면 로컬)
  //  attempts 합집합(questionId|ts 중복 제거, ts 오름차순, 3000 상한) · wrong 은 문항마다 최근 이벤트 ·
  //  completed 는 날짜마다 base 우선 + 다른 쪽에만 있는 완료 추가 · mastery 는 학습 최신 시각이 큰 쪽 하나를 통째로
  function syncMergeRecords(localRec, cloudRec, localIsBase) {
    var base = localIsBase ? localRec : cloudRec;
    var other = localIsBase ? cloudRec : localRec;
    var out = emptyRecords("daon");
    var seen = {}, attempts = [];
    [base.attempts || [], other.attempts || []].forEach(function (arr) {
      arr.forEach(function (a) {
        if (!a || !a.questionId) return;
        var k = a.questionId + "|" + (Number(a.ts) || 0);
        if (seen[k]) return;
        seen[k] = 1;
        attempts.push(a);
      });
    });
    attempts.sort(function (x, y) { return (Number(x.ts) || 0) - (Number(y.ts) || 0); });
    if (attempts.length > SYNC_MAX_ATTEMPTS) attempts = attempts.slice(-SYNC_MAX_ATTEMPTS);
    out.attempts = attempts;
    var wrong = {}, wkeys = {};
    Object.keys(base.wrong || {}).forEach(function (k) { wkeys[k] = 1; });
    Object.keys(other.wrong || {}).forEach(function (k) { wkeys[k] = 1; });
    Object.keys(wkeys).forEach(function (qid) {
      var bw = base.wrong ? base.wrong[qid] : null;
      var ow = other.wrong ? other.wrong[qid] : null;
      if (!bw) { if (ow) wrong[qid] = ow; return; }
      if (!ow) { wrong[qid] = bw; return; }
      var bt = Math.max(Number(bw.lastWrongAt) || 0, Number(bw.resolvedAt) || 0);
      var ot = Math.max(Number(ow.lastWrongAt) || 0, Number(ow.resolvedAt) || 0);
      if (ot > bt) wrong[qid] = ow;
      else if (bt > ot) wrong[qid] = bw;
      else if ((Number(ow.wrongCount) || 0) > (Number(bw.wrongCount) || 0)) wrong[qid] = ow;
      else wrong[qid] = bw;
    });
    out.wrong = wrong;
    var dates = {};
    Object.keys(base.completed || {}).forEach(function (d) { dates[d] = 1; });
    Object.keys(other.completed || {}).forEach(function (d) { dates[d] = 1; });
    var completed = {};
    Object.keys(dates).forEach(function (d) {
      var bm = (base.completed && base.completed[d]) || {};
      var om = (other.completed && other.completed[d]) || {};
      var mm = {};
      Object.keys(bm).forEach(function (tk) { mm[tk] = !!bm[tk]; });
      Object.keys(om).forEach(function (tk) {
        if (!Object.prototype.hasOwnProperty.call(mm, tk) && om[tk]) mm[tk] = true;
      });
      completed[d] = mm;
    });
    out.completed = completed;
    var la = syncActivityMs(localRec), ca = syncActivityMs(cloudRec);
    var pickLocal = (la > ca) || (la === ca && localIsBase);
    out.mastery = (pickLocal ? localRec : cloudRec).mastery;
    return normalizeRecords("daon", out);
  }
  // 부팅 초기화로 저장된 '빈 기록'인지 (시도·오답·완료·실제 mastery 진행이 없음)
  function syncRecordsEmpty(rec) {
    if (!rec) return true;
    if (Array.isArray(rec.attempts) && rec.attempts.length) return false;
    if (rec.wrong && Object.keys(rec.wrong).length) return false;
    if (rec.completed && Object.keys(rec.completed).length) return false;
    var m = rec.mastery;
    if (m) {
      if (Number(m.clearedAt) || 0) return false;
      var sides = [m.math, m.english];
      for (var i = 0; i < sides.length; i++) {
        var s = sides[i];
        if (!s) continue;
        if (s.gate || s.last || s.advance || s.done) return false;
        if (s.weakTags && s.weakTags.length) return false;
        if (s.passed && Object.keys(s.passed).length) return false;
        if (s.stagePassed && Object.keys(s.stagePassed).length) return false;
      }
    }
    return true;
  }
  // 클라우드 → 로컬 병합. 바뀐 로컬 키 수를 돌려준다
  //  assimilate=true(처음 연동하는 기기의 첫 동기화): 기본 설정·빈 기록은 '없음'으로 보고 서버 값을 받아들인다
  function syncMerge(cloud, assimilate) {
    if (!cloud || !cloud.keys) return 0;
    var changed = 0;
    syncState.applying = true;
    try {
      Object.keys(cloud.keys).forEach(function (k) {
        if (!syncIsSynced(k)) return;
        var c = cloud.keys[k];
        if (!c) return;
        var ct = Number(c.t) || 0;
        var entry = syncState.idx[k];
        var lt = entry ? (Number(entry.t) || 0) : 0;
        var lv = Store.getItem(k);
        if (c.v === null || c.v === undefined) {
          if (lv !== null && ct >= lt) { Store.removeItem(k); changed++; }
          if (lv === null || ct >= lt) syncState.idx[k] = { t: Math.max(ct, lt), d: 1 };
          return;
        }
        var sv = String(c.v);
        if (k === SET_KEY) {
          var cs = syncSettingsFrom(sv);
          if (!cs) return;   // 파싱 실패·형식 불일치 값은 적용하지 않음
          var cstr = JSON.stringify(cs);
          if (lv === null) {
            if (entry && entry.d && lt > ct) return;
            Store.setItem(k, cstr); changed++;
            syncState.idx[k] = { t: ct };
            return;
          }
          var lstr = JSON.stringify(loadSettings());
          if (lstr === cstr) {   // 내용이 같음 — 표기만 맞추고 시각만 맞춘다
            if (lv !== lstr) Store.setItem(k, lstr);
            if (ct > lt) syncState.idx[k] = { t: ct };
            return;
          }
          var defStr = JSON.stringify(defaultSettings());
          if (assimilate && lstr === defStr && cstr !== defStr) {
            // 처음 연동하는 기기의 기본 설정(부팅 초기화 포함)은 '없음'으로 보고 클라우드 설정을 받는다
            Store.setItem(k, cstr); changed++;
            syncState.idx[k] = { t: ct };
            return;
          }
          if (ct > lt) {
            Store.setItem(k, cstr); changed++;
            syncState.idx[k] = { t: ct };
          }
          return;
        }
        if (k === REC_KEYS.daon) {
          var cloudRec = syncRecordsFrom(sv);
          if (!cloudRec) return;   // 파싱 실패·형식 불일치 값은 적용하지 않음
          if (lv === null) {
            if (entry && entry.d && lt > ct) return;
            Store.setItem(k, JSON.stringify(cloudRec)); changed++;
            syncState.idx[k] = { t: ct };
            return;
          }
          var localRec = null;
          try { localRec = normalizeRecords("daon", JSON.parse(lv)); } catch (e) { localRec = null; }
          if (!localRec) {
            Store.setItem(k, JSON.stringify(cloudRec)); changed++;
            syncState.idx[k] = { t: ct };
            return;
          }
          if (assimilate && syncRecordsEmpty(localRec) && !syncRecordsEmpty(cloudRec)) {
            // 처음 연동하는 기기의 빈 기록(부팅 초기화 포함)은 '없음'으로 보고 클라우드 기록을 받는다
            Store.setItem(k, JSON.stringify(cloudRec)); changed++;
            syncState.idx[k] = { t: ct };
            return;
          }
          var baseIsLocal = lt >= ct;
          var merged = syncMergeRecords(localRec, cloudRec, baseIsLocal);
          var mstr = JSON.stringify(merged);
          var localStr = JSON.stringify(localRec);
          if (mstr !== localStr) {
            Store.setItem(k, mstr);
            changed++;
            syncState.idx[k] = { t: Date.now() };
          } else {
            if (lv !== localStr) Store.setItem(k, localStr);   // 내용은 같고 정규화 표기만 맞춤
            if (ct > lt) syncState.idx[k] = { t: ct };
          }
          return;
        }
      });
    } finally {
      syncState.applying = false;
    }
    syncSaveMeta();
    return changed;
  }
  function syncErrText(e) {
    var s = String((e && e.message) || e || "error");
    return s.slice(0, 80);
  }
  function syncRpc(name, payload) {
    if (typeof window.fetch !== "function") return Promise.reject(new Error("no-fetch"));
    var opts = {
      method: "POST",
      headers: {
        "apikey": SYNC_API_KEY,
        "Authorization": "Bearer " + SYNC_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    };
    var timer = null;
    try {
      if (window.AbortController) {
        var ctrl = new AbortController();
        opts.signal = ctrl.signal;
        timer = setTimeout(function () { try { ctrl.abort(); } catch (e) { /* ignore */ } }, SYNC_TIMEOUT);
      }
    } catch (e) { /* ignore */ }
    var p;
    try {
      p = window.fetch(SYNC_URL + "/rest/v1/rpc/" + name, opts);
    } catch (e) {
      if (timer) clearTimeout(timer);
      return Promise.reject(e);
    }
    return p.then(function (res) {
      return res.text().then(function (txt) {
        if (timer) clearTimeout(timer);
        if (!res.ok) throw new Error("http " + res.status + " " + String(txt || "").slice(0, 100));
        if (!txt) return null;
        try { return JSON.parse(txt); } catch (e) { return null; }
      });
    }, function (e) {
      if (timer) clearTimeout(timer);
      throw e;
    });
  }
  // 한 번의 동기화 = 읽기 → 병합 → (로컬이 다를 때만) 저장. 빈 로컬이 클라우드를 덮어쓰지 않는다
  function syncNow() {
    if (!syncState.key || IS_PICKLE_HOST) return Promise.resolve(null);
    if (syncState.job) return syncState.job;
    if (syncState.pushTimer) { clearTimeout(syncState.pushTimer); syncState.pushTimer = null; }
    var pkey = syncState.key + SYNC_ROW_SUFFIX;
    var job = syncRpc("get_eaw_progress", { p_key: pkey }).then(function (body) {
      var cloud = syncEnvFrom(body);
      var changed = cloud ? syncMerge(cloud, syncState.assimilate) : 0;
      syncState.assimilate = false;
      var env = syncEnv();
      var n = Object.keys(env.keys).length;
      var same = syncEnvSame(env, cloud);
      syncState.at = Date.now();
      syncState.err = "";
      syncSaveMeta();
      if ((!n && !cloud) || same) return { changed: changed, pushed: false, error: "" };
      return syncRpc("save_eaw_progress", { p_key: pkey, p_data: env }).then(function () {
        syncState.at = Date.now(); syncState.err = ""; syncSaveMeta();
        return { changed: changed, pushed: true, error: "" };
      }, function (e) {
        syncState.err = syncErrText(e); syncSaveMeta();
        return { changed: changed, pushed: false, error: syncState.err };
      });
    }, function (e) {
      syncState.err = syncErrText(e); syncSaveMeta();
      return { changed: 0, pushed: false, error: syncState.err };
    });
    syncState.job = job.then(function (r) { syncState.job = null; return r; }, function (e) {
      syncState.job = null;
      return { changed: 0, pushed: false, error: syncErrText(e) };
    });
    return syncState.job;
  }
  function syncSchedule() {
    if (!syncState.key) return;
    if (syncState.pushTimer) clearTimeout(syncState.pushTimer);
    syncState.pushTimer = setTimeout(function () {
      syncState.pushTimer = null;
      syncNow();
    }, SYNC_PUSH_DELAY);
  }
  function syncFlush() {
    if (!syncState.key) return;
    syncNow();
  }
  // 동기화 결과로 화면을 다시 그리는 건 아이가 학습 중이 아니고, 모달·PIN 입력 중도 아닐 때만
  function syncRender() {
    if (state.session || state.modal) return;
    if (state.screen === "parent") {
      if (!state.parentUnlocked || state.parentFlow !== "main" || state.pinBusy) return;
    } else if (state.screen !== "home") {
      return;
    }
    try {
      if (state.child) state.records = loadRecords(state.child);
      render();
    } catch (e) { /* ignore */ }
  }
  function syncKick() {
    if (!syncState.key || IS_PICKLE_HOST) return Promise.resolve(null);
    var hadStatus = !!syncState.err || !syncState.at;
    return syncNow().then(function (r) {
      if (r && (r.changed > 0 || (hadStatus && !r.error))) syncRender();
      return r;
    });
  }
  function syncConnect(raw) {
    var code = syncCode(raw);
    if (!syncValidCode(code)) {
      toast("가족 코드는 영문·숫자 4자리 이상으로 정해 주세요.");
      return;
    }
    if (IS_PICKLE_HOST) {
      toast("가족 진도 연동은 브라우저(웹앱)에서 할 수 있어요.");
      return;
    }
    var changed = code !== syncState.key;
    syncState.key = code;
    syncState.disabled = false;
    Store.setItem(SYNC_CFG_KEY, code);
    Store.removeItem(SYNC_OFF_KEY);
    if (changed) { syncState.at = 0; syncState.err = ""; syncState.assimilate = true; syncSaveMeta(); }
    state.syncInput = "";
    toast("☁️ 가족 진도를 확인하는 중…");
    syncNow().then(function (r) {
      if (!r || r.error) toast("지금은 연결이 안 돼요. 기기에 저장해 두고 다시 시도할게요.");
      else if (r.changed > 0) toast("가족 진도를 불러왔어요");
      else if (r.pushed) toast("이 기기의 진도를 가족 코드에 올렸어요");
      else toast("가족 진도와 맞췄어요");
      syncRender();
    });
  }
  function syncDisconnect() {
    syncState.key = "";
    syncState.at = 0;
    syncState.err = "";
    syncState.disabled = true;
    syncState.fromUrl = false;
    syncState.assimilate = false;
    if (syncState.pushTimer) { clearTimeout(syncState.pushTimer); syncState.pushTimer = null; }
    Store.removeItem(SYNC_CFG_KEY);
    Store.setItem(SYNC_OFF_KEY, "1");
    syncSaveMeta();
    state.modal = null;
    modalConfirmCb = null;
    state.syncInput = "";
    toast("연동을 해제했어요. 기록은 이 기기에 그대로 있어요.");
  }
  function syncNowManual() {
    if (!syncState.key) return;
    toast("☁️ 가족 진도를 확인하는 중…");
    syncNow().then(function (r) {
      if (!r || r.error) toast("연결이 안 돼요. 이 기기 기록은 그대로예요.");
      else if (r.changed > 0) toast("최신 진도로 맞췄어요");
      else if (r.pushed) toast("이 기기의 진도를 올렸어요");
      else toast("이미 최신이에요");
      syncRender();
    });
  }
  function syncLabel() {
    if (!syncState.key) return "미연동";
    if (syncState.err) return "오프라인";
    if (!syncState.at) return "연결 대기";
    return "연동됨";
  }
  function syncTimeText() {
    if (!syncState.at) return "";
    var d = new Date(syncState.at), n = new Date();
    var hm = pad2(d.getHours()) + ":" + pad2(d.getMinutes());
    if (d.toDateString() === n.toDateString()) return hm;
    return (d.getMonth() + 1) + "월 " + d.getDate() + "일 " + hm;
  }
  // 부모 화면 맨 아래(내보내기 위)의 가족 코드 카드 — 아이 화면에는 어떤 것도 그리지 않는다
  function syncCardHtml() {
    if (IS_PICKLE_HOST) {
      return '<section class="card" data-testid="sync-card" data-sync-state="mini">' +
        '<div class="sync-head"><span class="sync-ic">' + ICONS.globe + '</span><strong>가족 진도 연동</strong><span class="sync-badge" data-testid="sync-badge">미연동</span></div>' +
        '<p class="muted small sync-help" data-testid="sync-mini-note">Pickle 미니앱 화면에서는 가족 진도 연동이 동작하지 않아요. 브라우저(웹앱)로 열면 가족 코드를 넣어 연동할 수 있어요.</p></section>';
    }
    var on = !!syncState.key;
    var st = !on ? "off" : (syncState.err ? "offline" : (syncState.at ? "linked" : "pending"));
    var bcls = "sync-badge" + (st === "linked" ? " on" : st === "pending" ? " wait" : st === "offline" ? " warn" : "");
    var head = '<div class="sync-head"><span class="sync-ic">' + ICONS.globe + '</span><strong>가족 진도 연동</strong>' +
      '<span class="' + bcls + '" data-testid="sync-badge" data-sync-state="' + st + '">' + esc(syncLabel()) + '</span></div>';
    var help = '<p class="sync-help" data-testid="sync-help">가족 코드를 아는 사람은 누구든 이 기록을 읽고 쓸 수 있어요. 다른 사람과 나누지 마세요. 인터넷이 안 될 때는 이 기기에 저장해 두고 다음에 이어서 올려요.</p>';
    if (!on) {
      return '<section class="card" data-testid="sync-card" data-sync-state="off">' + head +
        '<p class="muted small sync-desc" data-testid="sync-desc">가족 코드를 넣으면 피클 채팅에서 다온이 학습 기록을 바로 볼 수 있어요. 기록은 이 기기와 우리 가족 클라우드에 함께 저장돼요.</p>' +
        '<div class="sync-input-row">' +
        '<input id="syncFamilyCode" class="sync-code-input" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24" placeholder="가족 코드" data-input="sync-code" data-enter="sync-connect" data-testid="sync-code-input" aria-label="가족 코드" value="' + esc(state.syncInput || "") + '">' +
        '<button class="btn primary" type="button" data-action="sync-connect" data-testid="sync-connect-btn">' + ICONS.key + '연동하기</button>' +
        '</div>' + help + '</section>';
    }
    var lastText = syncState.at ? '마지막 동기화 ' + syncTimeText() : '연결 대기 중';
    return '<section class="card" data-testid="sync-card" data-sync-state="' + st + '">' + head +
      '<div class="sync-code-line"><span class="sync-code-label">가족 코드</span><strong class="sync-code-val" data-testid="sync-code-value">' + esc(syncState.key) + '</strong></div>' +
      '<p class="muted small sync-time" data-testid="sync-time">' + esc(lastText) + '</p>' +
      (syncState.err ? '<p class="sync-warn small" data-testid="sync-warn">지금은 연결이 안 돼요. 기록은 이 기기에 저장해 두고 다음에 이어서 올려요.</p>' : '') +
      '<div class="sync-actions">' +
      '<button class="btn soft" type="button" data-action="sync-now" data-testid="sync-now-btn">' + ICONS.refresh + '지금 새로고침</button>' +
      '<button class="btn danger" type="button" data-action="sync-off" data-testid="sync-off-btn">연동 해제</button>' +
      '</div>' + help + '</section>';
  }
  function syncBoot() {
    if (!syncState.key || IS_PICKLE_HOST) return;
    var fromUrl = syncState.fromUrl;
    syncState.fromUrl = false;
    setTimeout(function () {
      if (fromUrl) toast("☁️ 가족 코드로 연결하는 중…");
      syncKick().then(function (r) {
        if (!fromUrl) return;
        if (!r || r.error) toast("지금은 연결이 안 돼요. 기기에 저장해 두고 다시 시도할게요.");
        else if (r.changed > 0) toast("가족 진도를 불러왔어요");
        else if (r.pushed) toast("이 기기의 진도를 가족 코드에 올렸어요");
        else toast("가족 진도와 맞췄어요");
      });
    }, 500);
  }
  document.addEventListener("visibilitychange", function () {
    if (!syncState.key) return;
    if (document.hidden) { syncFlush(); return; }
    syncKick();
  });
  window.addEventListener("online", function () { syncKick(); });
  window.addEventListener("pagehide", function () { syncFlush(); });
  // v9: 하늘냥 음성 강의에서 돌아올 때(BFCache 복귀) — 복귀표(action)가 있으면 문제/개념 화면으로, 없으면 홈을 다시 그린다
  window.addEventListener("pageshow", function (ev) {
    if (!ev.persisted) return;
    try {
      if (window.__dailyStudyReady && consumeVoiceReturn()) return;
      render();
    } catch (e) { try { render(); } catch (e2) { /* ignore */ } }
  });

  function cryptoAvailable() {
    try {
      return window.isSecureContext === true && !!(window.crypto && window.crypto.subtle &&
        typeof window.crypto.subtle.importKey === "function" &&
        typeof window.crypto.subtle.deriveBits === "function" &&
        typeof window.crypto.getRandomValues === "function");
    } catch (e) { return false; }
  }
  function bytesToB64(u8) {
    var s = "";
    for (var i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]);
    return btoa(s);
  }
  function b64ToBytes(b64) {
    try {
      var bin = atob(String(b64));
      var u = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      return u;
    } catch (e) { return null; }
  }
  function randomBytes(n) {
    var u = new Uint8Array(n);
    window.crypto.getRandomValues(u);
    return u;
  }
  function pbkdf2(secret, saltBytes, iterations) {
    var enc = new TextEncoder();
    return window.crypto.subtle.importKey("raw", enc.encode(String(secret)), "PBKDF2", false, ["deriveBits"])
      .then(function (key) {
        return window.crypto.subtle.deriveBits({ name: "PBKDF2", salt: saltBytes, iterations: iterations, hash: "SHA-256" }, key, 256);
      })
      .then(function (bits) { return new Uint8Array(bits); });
  }
  function safeEqual(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    var diff = 0;
    for (var i = 0; i < a.length; i++) diff |= (a[i] ^ b[i]);
    return diff === 0;
  }
  function makeHashRecord(secret) {
    var salt = randomBytes(16);
    return pbkdf2(secret, salt, PBKDF2_ITERATIONS).then(function (hash) {
      return { algo: "PBKDF2-SHA256", iterations: PBKDF2_ITERATIONS, salt: bytesToB64(salt), hash: bytesToB64(hash) };
    });
  }
  function verifyHashRecord(secret, rec) {
    if (!rec || rec.algo !== "PBKDF2-SHA256" || !rec.salt || !rec.hash) return Promise.resolve(false);
    var salt = b64ToBytes(rec.salt);
    var expect = b64ToBytes(rec.hash);
    var iters = rec.iterations;
    if (!salt || !expect || salt.length !== 16 || expect.length !== 32 || !(iters >= 1000 && iters <= 10000000)) return Promise.resolve(false);
    return pbkdf2(secret, salt, iters).then(function (got) { return safeEqual(got, expect); }).catch(function () { return false; });
  }
  function isInt(n) { return typeof n === "number" && isFinite(n) && Math.floor(n) === n; }
  function validHashRec(r) {
    if (!r || typeof r !== "object") return false;
    if (r.algo !== "PBKDF2-SHA256") return false;
    if (!isInt(r.iterations) || r.iterations < 1000 || r.iterations > 10000000) return false;
    var s = b64ToBytes(r.salt), h = b64ToBytes(r.hash);
    return !!s && s.length === 16 && !!h && h.length === 32;
  }
  // 반환: { status: "none" | "ok" | "broken", rec }
  function loadLockRaw() {
    var raw;
    try { raw = Store.getItem(LOCK_KEY); } catch (e) { return { status: "broken", rec: null }; }
    if (!raw) return { status: "none", rec: null };
    var rec;
    try { rec = JSON.parse(raw); } catch (e) { return { status: "broken", rec: null }; }
    if (!rec || typeof rec !== "object") return { status: "broken", rec: null };
    if (rec.version !== LOCK_VERSION || !validHashRec(rec.pin) || !validHashRec(rec.recovery)) return { status: "broken", rec: null };
    rec.failCount = isInt(rec.failCount) && rec.failCount >= 0 && rec.failCount <= 100000 ? rec.failCount : 0;
    rec.lockUntil = isFinite(rec.lockUntil) && rec.lockUntil > 0 ? Math.floor(rec.lockUntil) : 0;
    rec.lockStartedAt = isFinite(rec.lockStartedAt) && rec.lockStartedAt > 0 ? Math.floor(rec.lockStartedAt) : 0;
    rec.lockDurationMs = isFinite(rec.lockDurationMs) && rec.lockDurationMs > 0 ? Math.min(Math.floor(rec.lockDurationMs), 86400000) : 0;
    rec.lastSeenAt = isFinite(rec.lastSeenAt) && rec.lastSeenAt > 0 ? Math.floor(rec.lastSeenAt) : 0;
    rec.setAt = isFinite(rec.setAt) && rec.setAt > 0 ? Math.floor(rec.setAt) : 0;
    rec.updatedAt = isFinite(rec.updatedAt) && rec.updatedAt > 0 ? Math.floor(rec.updatedAt) : 0;
    return { status: "ok", rec: rec };
  }
  function saveLock(rec) {
    try { rec.updatedAt = Date.now(); Store.setItem(LOCK_KEY, JSON.stringify(rec)); return true; }
    catch (e) { return false; }
  }
  function waitMsFor(failCount) {
    if (failCount >= 25) return 3600000;
    if (failCount >= 20) return 900000;
    if (failCount >= 15) return 300000;
    if (failCount >= 10) return 60000;
    if (failCount >= 5) return 30000;
    return 0;
  }
  function waitLabel(ms) {
    if (ms >= 3600000) return "60분";
    if (ms >= 900000) return "15분";
    if (ms >= 300000) return "5분";
    if (ms >= 60000) return "1분";
    return "30초";
  }
  function attemptsLeft(failCount) {
    for (var i = 0; i < FAIL_THRESHOLDS.length; i++) {
      if (failCount < FAIL_THRESHOLDS[i]) return FAIL_THRESHOLDS[i] - failCount;
    }
    return 1;
  }
  function fmtLockTimer(ms) {
    var sec = Math.ceil(Math.max(0, ms) / 1000);
    if (sec > 3599) sec = 3599; // 60분 잠금은 59:59부터 표시
    return pad2(Math.floor(sec / 60)) + ":" + pad2(sec % 60);
  }
  function fmtDateTimeKo(ms) {
    var d = new Date(ms);
    return (d.getMonth() + 1) + "월 " + d.getDate() + "일 " + pad2(d.getHours()) + ":" + pad2(d.getMinutes());
  }
  function lockSetAtText(rec) {
    if (!rec || !rec.setAt) return "";
    var when = fmtDateTimeKo(rec.setAt);
    return (IS_MINIAPP ? "이 Pickle 계정의 PIN이 " : "이 기기에서 PIN이 ") + when + "에 설정되었어요";
  }
  // 쉬운 PIN 114개: 같은 숫자 4번(10) + 연속 4자리(14) + 두 숫자 번갈아 반복(90)
  function isEasyPin(pin) {
    if (!/^\d{4}$/.test(pin)) return false;
    var d = pin.split("").map(function (x) { return parseInt(x, 10); });
    if (d[0] === d[1] && d[1] === d[2] && d[2] === d[3]) return true;
    if (Math.abs(d[1] - d[0]) === 1 && (d[1] - d[0] === d[2] - d[1]) && (d[2] - d[1] === d[3] - d[2])) return true;
    if (d[0] === d[2] && d[1] === d[3] && d[0] !== d[1]) return true;
    return false;
  }
  function makeRecoveryCodeRaw() {
    var bytes = randomBytes(8);
    var raw = "";
    for (var i = 0; i < 8; i++) raw += RECOVERY_ALPHABET.charAt(bytes[i] & 31);
    return raw;
  }
  function formatCodeInput(raw) {
    var s = String(raw || "");
    return s.length > 4 ? s.slice(0, 4) + "-" + s.slice(4, 8) : s;
  }
  function normalizeCodeInput(str) {
    var out = "";
    String(str || "").toUpperCase().split("").forEach(function (ch) {
      if (RECOVERY_ALPHABET.indexOf(ch) >= 0 && out.length < 8) out += ch;
    });
    return out;
  }
  function makeLockRecord(pinHash, recoveryHash, now) {
    return {
      version: LOCK_VERSION, pin: pinHash, recovery: recoveryHash,
      failCount: 0, lockUntil: 0, lockStartedAt: 0, lockDurationMs: 0,
      lastSeenAt: now, setAt: now, updatedAt: now
    };
  }

  // ============================================================ 상태
  var state = {
    bank: [],
    byId: {},
    child: "daon",
    screen: "home",
    tab: "home",
    records: null,
    session: null,
    result: null,
    wrongFilter: "전체",
    toastMsg: null,
    modal: null,
    conceptTab: null,   // 개념 먼저 보기 화면에서 고른 단원(카테고리)
    conceptSlide: 0,    // 1단원 '한 장씩 보기' 카드 위치(메모리에만 두는 값 — 저장하지 않음)
    conceptSheet: null, // 문제 풀다 여는 '개념 다시 보기' 시트 { category }
    // 부모 탭 PIN 잠금 상태 (메모리에만 두는 값 — 저장하지 않음)
    parentUnlocked: false,
    parentFlow: "main",
    parentShowNav: false,
    pinEntry: "",
    pinWrong: false,
    pinBusy: false,
    setup: { pin1: "", pin2: "", error: "" },
    change: { cur: "", n1: "", n2: "", curOk: false, error: "" },
    rec1: { raw: "", error: "" },
    recNew: { pin1: "", pin2: "", error: "" },
    pendingCode: "",
    codeChecked: false,
    codeContext: "",
    syncInput: "",   // 부모 화면 가족 코드 입력칸의 임시 값(저장 안 함)
    adult: { a: 0, b: 0, ans: 0, input: "", error: "" },
    adultVerified: false,
    lockClockBack: false,
    lockMonoBase: null,
    lockRemaining: null,
    lockTimerNeeded: false
  };
  var modalConfirmCb = null;
  var modalCancelCb = null;
  var timerHandle = null;
  var lockTimerHandle = null;

  function stopLockTimer() { if (lockTimerHandle) { clearInterval(lockTimerHandle); lockTimerHandle = null; } }
  function startLockTimer() { if (!lockTimerHandle) lockTimerHandle = setInterval(lockTick, 250); }

  function resetParentTransient() {
    state.parentUnlocked = false;
    state.parentFlow = "main";
    state.pinEntry = "";
    state.pinWrong = false;
    state.pinBusy = false;
    state.setup = { pin1: "", pin2: "", error: "" };
    state.change = { cur: "", n1: "", n2: "", curOk: false, error: "" };
    state.rec1 = { raw: "", error: "" };
    state.recNew = { pin1: "", pin2: "", error: "" };
    state.pendingCode = "";
    state.codeChecked = false;
    state.codeContext = "";
    state.syncInput = "";
    state.adult = { a: 0, b: 0, ans: 0, input: "", error: "" };
    state.adultVerified = false;
    state.lockMonoBase = null;
    state.lockRemaining = null;
    state.lockClockBack = false;
    state.lockTimerNeeded = false;
    stopLockTimer();
  }
  function lockNow() {
    resetParentTransient();
    state.parentFlow = "entry";
    state.modal = null;
    modalConfirmCb = null;
  }
  function clearFail(rec) {
    rec.failCount = 0;
    rec.lockUntil = 0;
    rec.lockStartedAt = 0;
    rec.lockDurationMs = 0;
    state.lockMonoBase = null;
    state.lockRemaining = null;
  }
  function registerFail(rec) {
    var now = Date.now();
    rec.failCount = (rec.failCount || 0) + 1;
    var wait = waitMsFor(rec.failCount);
    if (wait > 0) {
      rec.lockStartedAt = now;
      rec.lockDurationMs = wait;
      rec.lockUntil = now + wait;
      state.lockMonoBase = { lockUntil: rec.lockUntil, lockStartedAt: now, durationMs: wait, remaining: wait, mono: performance.now() };
      state.lockRemaining = wait;
    }
    rec.lastSeenAt = Math.max(rec.lastSeenAt || 0, now);
    saveLock(rec);
  }
  function newAdultProblem() {
    var a = 12 + Math.floor(Math.random() * 88); // 12~99
    var b = 2 + Math.floor(Math.random() * 8);   // 2~9
    state.adult = { a: a, b: b, ans: a * b, input: "", error: "" };
  }
  function computeLockRemaining(rec) {
    if (!rec || !rec.lockUntil) return 0;
    var b = state.lockMonoBase;
    if (b && b.lockUntil === rec.lockUntil && b.lockStartedAt === rec.lockStartedAt && b.durationMs === rec.lockDurationMs) {
      return Math.max(0, Math.min(b.remaining - (performance.now() - b.mono), rec.lockDurationMs || b.durationMs));
    }
    var rem = Math.max(0, Math.min(rec.lockUntil - Date.now(), rec.lockDurationMs || 0));
    state.lockMonoBase = { lockUntil: rec.lockUntil, lockStartedAt: rec.lockStartedAt, durationMs: rec.lockDurationMs, remaining: rem, mono: performance.now() };
    return rem;
  }
  function loadLockAndTouch() {
    var res = loadLockRaw();
    if (res.status === "ok") {
      var rec = res.rec, now = Date.now(), changed = false;
      if (rec.lastSeenAt && now < rec.lastSeenAt - 10000) state.lockClockBack = true;
      if (now > rec.lastSeenAt) { rec.lastSeenAt = now; changed = true; }
      if (changed) saveLock(rec);
    }
    return res;
  }

  function toast(msg) {
    state.toastMsg = msg;
    render();
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { state.toastMsg = null; render(); }, 2400);
  }
  function openModal(opts) {
    state.modal = { title: opts.title, body: opts.body, confirmText: opts.confirmText || "확인", cancelText: opts.cancelText || "취소", danger: !!opts.danger };
    modalConfirmCb = opts.onConfirm || null;
    modalCancelCb = opts.onCancel || null;
    render();
  }
  function closeModal() {
    state.modal = null;
    modalConfirmCb = null;
    modalCancelCb = null;
    render();
  }

  // ============================================================ 주간 계획 · 80% 통과 게이트(v1.6)
  // 예전 주간 고정 스케줄 (autoProgress를 끄면 그대로 동작하는 롤백 모드)
  function legacyDayTasks(dayKey, settings) {
    var unit = settings.daonMath.weekPlan[dayKey] || UNITS[0];
    if (dayKey === "fri") {
      return [
        { key: "math", subject: "math", minutes: 10, title: "오답 재도전", retry: true, retryMax: 5, count: 5, bonus: true, gated: false },
        { key: "english", subject: "english", minutes: 15, title: "오답 재도전 + 짧은 문장", retry: true, retryMax: 5, count: 5, bonus: true, gated: false }
      ];
    }
    var mByDay = {
      mon: { t: "개념 + 확인 문제", subTypes: ["개념확인", "기본"] },
      tue: { t: "이어서 기본 문제", subTypes: ["기본"] },
      wed: { t: "문장제·활용 문제", subTypes: ["문장제", "활용"] },
      thu: { t: "단원 정리 문제", subTypes: ["개념확인", "기본", "문장제", "활용"] }
    };
    var eByDay = { mon: "단모음(a/e)", tue: "a/an", wed: "복수 -s", thu: "소유격(he/she/his/her)" };
    var md = mByDay[dayKey] || mByDay.mon;
    var et = engTypeFor(eByDay[dayKey] || eByDay.mon);
    return [
      { key: "math", subject: "math", minutes: 10, title: unit + " · " + md.t, unit: unit, subTypes: md.subTypes, count: 5, gated: false },
      { key: "english", subject: "english", minutes: 15, title: et.title, categories: [et.category], count: 5, gated: false }
    ];
  }

  // 지난 날의 통과를 커서로 옮긴다 — 같은 날 '다시 풀기'는 연습으로 남기기 위해 다음 날에 반영
  function applyPendingAdvance(rec, todayKey) {
    var m = rec.mastery, changed = false;
    if (m.math.advance && m.math.advance.date && m.math.advance.date < todayKey) {
      var am = m.math.advance;
      if (am.nextUnit) {
        var idx = UNITS.indexOf(am.unit);
        if (idx >= 0 && idx + 1 < UNITS.length) { m.math.cursor = UNITS[idx + 1]; m.math.stage = 0; }
        else { m.math.done = true; }
      } else if (isInt(am.nextStage) && am.nextStage >= 0 && am.nextStage < MATH_STAGES.length) {
        m.math.stage = am.nextStage;
      }
      m.math.advance = null;
      changed = true;
    }
    if (m.english.advance && m.english.advance.date && m.english.advance.date < todayKey) {
      var ae = m.english.advance;
      var ei = -1;
      for (var i = 0; i < ENG_TYPES.length; i++) if (ENG_TYPES[i].category === ae.scope) ei = i;
      m.english.cursor = ENG_TYPES[(ei + 1) % ENG_TYPES.length].category;
      m.english.advance = null;
      changed = true;
    }
    return changed;
  }
  function ensureMasteryCursors(rec, settings, dayKey) {
    var changed = false;
    var m = rec.mastery;
    // 아직 판정 기록이 없는 첫 진도면 부모가 정한 현재 단원을 그대로 따라간다
    var pristine = !m.math.gate && !m.math.last && !m.math.advance && !m.math.done &&
      Object.keys(m.math.stagePassed).length === 0 && Object.keys(m.math.passed).length === 0;
    if (!m.math.initialized || (pristine && m.math.cursor !== settings.daonMath.currentUnit)) {
      m.math.cursor = settings.daonMath.currentUnit;
      m.math.stage = 0;
      m.math.initialized = true;
      changed = true;
    }
    // 영어도 아직 판정 기록이 없으면 오늘 요일의 유형부터 시작 (월 단모음 → 화 a/an → 수 복수 → 목 소유격)
    var pristineE = !m.english.gate && !m.english.last && !m.english.advance && Object.keys(m.english.passed).length === 0;
    var eDay = { mon: "단모음(a/e)", tue: "a/an", wed: "복수 -s", thu: "소유격(he/she/his/her)" };
    var eStart = eDay[dayKey] || ENG_TYPES[0].category;
    if (!m.english.initialized || (pristineE && m.english.cursor !== eStart)) {
      m.english.cursor = eStart;
      m.english.initialized = true;
      changed = true;
    }
    return changed;
  }
  function syncSettingsToCursor(settings, m) {
    if (m && m.math && !m.math.done && UNITS.indexOf(m.math.cursor) >= 0) {
      settings.daonMath.currentUnit = m.math.cursor;
      settings.daonMath.weekPlan = { mon: m.math.cursor, tue: m.math.cursor, wed: m.math.cursor, thu: m.math.cursor };
    }
  }
  function buildMathTask(m, dateKey) {
    if (m.math.done) {
      return { key: "math", subject: "math", minutes: 10, title: "수학 전체 복습", allMath: true, count: 5, gated: false, bonus: true };
    }
    var g = m.math.gate;
    var unit = (g && g.scope) ? g.scope : m.math.cursor;
    var stage = (g && isInt(g.stage)) ? g.stage : m.math.stage;
    var st = MATH_STAGES[stage] || MATH_STAGES[0];
    var last = m.math.last;
    var sameDay = !!(last && last.date === dateKey && last.scope === unit && last.stage === stage);
    var retry = !!g && !sameDay;
    var title = retry ? (unit + " · 한 번 더 도전") : (unit + " · " + st.label);
    return {
      key: "math", subject: "math", minutes: 10, title: title,
      unit: unit, gateScope: unit, gateCategory: unitCategory(unit), stage: stage, stageSubTypes: st.subTypes, stageLabel: st.label,
      gateRetry: retry, gated: true, practiceToday: sameDay, count: 5,
      weakTags: retry ? (g.weakTags || []) : [], missStreak: retry ? (g.missStreak || 0) : 0,
      baseTitle: unit + " · " + st.label, bonus: false
    };
  }
  function buildEnglishTask(m, dateKey) {
    var g = m.english.gate;
    var cat = (g && g.scope) ? g.scope : m.english.cursor;
    var info = engTypeFor(cat);
    var last = m.english.last;
    var sameDay = !!(last && last.date === dateKey && last.scope === cat);
    var retry = !!g && !sameDay;
    var title = retry ? (info.title + " · 한 번 더 도전") : info.title;
    return {
      key: "english", subject: "english", minutes: 15, title: title,
      gateScope: cat, gateCategory: cat, categories: [cat],
      gateRetry: retry, gated: true, practiceToday: sameDay, count: 5,
      weakTags: retry ? (g.weakTags || []) : [], missStreak: retry ? (g.missStreak || 0) : 0,
      baseTitle: info.title, bonus: false
    };
  }

  function getTasks(child, dateObj) {
    var dayKey = DAY_KEYS[dateObj.getDay()];
    var settings = loadSettings();
    if (dayKey === "sun") return [];
    if (dayKey === "sat") {
      return [{ key: "test", subject: "test", minutes: 25, title: "주간 미니테스트 10문항", sub: "수학 5문제 + 영어 5문제", mathCount: 5, englishCount: 5 }];
    }
    if (!settings.daonMath.autoProgress) return legacyDayTasks(dayKey, settings);
    var dateKey = fmtDate(dateObj);
    var rec = loadRecords(child);
    var m = rec.mastery;
    if (dayKey === "fri") {
      // 금요일 오답 재도전(복습)은 게이트 제외 — 통과로 인한 커서 이동도 다음 학습일(월)에 반영한다
      var curCh = ensureMasteryCursors(rec, settings, dayKey);
      if (curCh) saveRecords(child, rec);
      return [
        { key: "math", subject: "math", minutes: 10, title: "오답 재도전", retry: true, retryMax: 5, count: 5, unit: (m.math.done ? UNITS[UNITS.length - 1] : m.math.cursor), fillCategories: [unitCategory(m.math.done ? UNITS[UNITS.length - 1] : m.math.cursor)], bonus: true, gated: false },
        { key: "english", subject: "english", minutes: 15, title: "오답 재도전 + 짧은 문장", retry: true, retryMax: 5, count: 5, bonus: true, gated: false }
      ];
    }
    // 월~목 학습일: 지난 학습일의 통과를 커서로 옮긴다 (같은 날 '다시 풀기'는 연습으로 남기기 위해 다음 날에 반영)
    var advanced = applyPendingAdvance(rec, dateKey);
    var curChanged = ensureMasteryCursors(rec, settings, dayKey);
    if (advanced) syncSettingsToCursor(settings, rec.mastery);
    if (advanced || curChanged) {
      saveRecords(child, rec);
      saveSettings(settings);
    }
    return [buildMathTask(m, dateKey), buildEnglishTask(m, dateKey)];
  }

  function taskSubtitle(child, task) {
    var rec = loadRecords(child);
    if (task.key === "test") return task.sub + " · " + task.minutes + "분";
    if (task.gated) {
      if (task.practiceToday) return task.count + "문제 · 오늘 한 번 봤어요 (연습으로 다시 풀기)";
      if (task.gateRetry) {
        var wt = task.weakTags && task.weakTags.length ? "약점 콕! " + skillName(task.weakTags[0]) + " · " : "";
        var easy = (task.missStreak >= 2) ? " · 쉬운 문제부터" : "";
        return wt + "다른 문제 " + task.count + "문제 · " + GATE.passNum + "개 이상 맞히면 통과!" + easy;
      }
      return (task.stage !== undefined ? (task.stage + 1) + "차시 · " : "") + task.count + "문제 · " + GATE.passNum + "개 이상 맞히면 통과!";
    }
    var unresolved = Object.keys(rec.wrong).map(function (k) { return rec.wrong[k]; })
      .filter(function (w) { return !w.resolved && w.subject === task.subject; });
    if (task.retry) {
      var n = Math.min(unresolved.length, task.retryMax || task.count);
      return n > 0 ? task.count + "문제 · 오답 " + n + "문제 다시 풀기" : task.count + "문제 · 복습으로 실력 굳히기";
    }
    var sub = task.count + "문제";
    if (unresolved.length > 0) sub += " · 오답 재도전 " + Math.min(2, unresolved.length) + "문제 포함";
    return sub;
  }

  function pickNew(candidates, n, rec, exclude, seed) {
    if (n <= 0) return [];
    var counts = {}, last = {};
    rec.attempts.forEach(function (a) {
      if (a.mode === "test") return; // 주간 미니테스트 시도는 '새 문제' 우선순위에서 제외
      counts[a.questionId] = (counts[a.questionId] || 0) + 1;
      last[a.questionId] = Math.max(last[a.questionId] || 0, a.ts || 0);
    });
    return candidates.filter(function (q) { return !exclude[q.id]; })
      .map(function (q) {
        return { q: q, c: counts[q.id] || 0, l: last[q.id] || 0, h: hashStr(q.id + "|" + seed) };
      })
      .sort(function (a, b) { return (a.c - b.c) || (a.l - b.l) || (a.h - b.h); })
      .slice(0, n).map(function (x) { return x.q; });
  }

  function weekScopeMatch(child, subject, q) {
    if (child === "daon" && subject === "math") {
      var s = loadSettings();
      var units = ["mon", "tue", "wed", "thu"].map(function (d) { return s.daonMath.weekPlan[d]; });
      return units.indexOf(q.unit) >= 0;
    }
    return true;
  }
  function testPool(child, subject, settings) {
    var pool = state.bank.filter(function (q) { return q.child === child && q.subject === subject; });
    if (child === "daon" && subject === "math") {
      var units = ["mon", "tue", "wed", "thu"].map(function (d) { return settings.daonMath.weekPlan[d]; });
      var f = pool.filter(function (q) { return units.indexOf(q.unit) >= 0; });
      if (f.length) return f;
    }
    return pool;
  }
  function makeSession(child, task, items, title, dateKey) {
    return {
      child: child, taskKey: task.key, subject: task.subject, title: title || task.title,
      minutes: task.minutes || null, questions: items, index: 0, selected: null, checked: false,
      answers: [], startedAt: Date.now(), qStartedAt: Date.now(), elapsedSec: 0, dateKey: dateKey || fmtDate(new Date()),
      bonus: !!task.bonus, gated: !!task.gated, practiceToday: !!task.practiceToday
    };
  }
  function buildSession(child, task, dateObj) {
    var rec = loadRecords(child);
    var bank = state.bank;
    var qById = function (id) { return state.byId[id]; };
    var dateKey = fmtDate(dateObj);
    var seed = dateKey + "|" + task.key;
    if (task.gated) return buildGateSession(child, task, dateObj);
    var items = [];
    var exclude = {};
    var unresolved = Object.keys(rec.wrong).map(function (k) { return rec.wrong[k]; })
      .filter(function (w) { return !w.resolved; })
      .sort(function (a, b) { return (b.wrongCount - a.wrongCount) || ((b.lastWrongAt || 0) - (a.lastWrongAt || 0)); });
    var inScope = function (q) {
      if (!q) return false;
      if (task.mix) return task.mix.some(function (m) { return m.category === q.category; });
      if (task.categories) return task.categories.indexOf(q.category) >= 0;
      if (task.unit) {
        if (q.unit !== task.unit) return false;
        if (task.subTypes) return task.subTypes.indexOf(q.subType) >= 0;
        return true;
      }
      return true;
    };
    if (task.subject === "test") {
      var settings = loadSettings();
      pickNew(testPool(child, "math", settings), task.mathCount, rec, exclude, seed + "|m").forEach(function (q) {
        items.push({ q: q, mode: "test" }); exclude[q.id] = true;
      });
      pickNew(testPool(child, "english", settings), task.englishCount, rec, exclude, seed + "|e").forEach(function (q) {
        items.push({ q: q, mode: "test" }); exclude[q.id] = true;
      });
      if (!items.length) return null;
      return makeSession(child, task, items, task.title, dateKey);
    }
    var subject = task.subject;
    var pool = bank.filter(function (q) { return q.child === child && q.subject === subject; });
    var poolIds = {};
    pool.forEach(function (q) { poolIds[q.id] = true; });
    var subjWrong = unresolved.filter(function (w) { return w.subject === subject && poolIds[w.questionId]; });
    var retryMax = task.retry ? (task.retryMax || task.count) : 2;
    var retrySorted = subjWrong.slice().sort(function (a, b) {
      var sa = inScope(qById(a.questionId)) ? 1 : 0, sb = inScope(qById(b.questionId)) ? 1 : 0;
      return (sb - sa) || (b.wrongCount - a.wrongCount) || ((b.lastWrongAt || 0) - (a.lastWrongAt || 0));
    });
    for (var i = 0; i < retrySorted.length; i++) {
      if (items.length >= retryMax) break;
      var w = retrySorted[i];
      var q = qById(w.questionId);
      if (q && !exclude[q.id]) {
        items.push({ q: q, mode: "retry" });
        exclude[q.id] = true;
      }
    }
    var mode = task.retry ? "review" : "daily";
    if (task.mix) {
      for (var mi = 0; mi < task.mix.length; mi++) {
        var mx = task.mix[mi];
        var need = Math.min(mx.count, task.count - items.length);
        if (need <= 0) break;
        var catPool = pool.filter(function (qq) { return qq.category === mx.category; });
        pickNew(catPool, need, rec, exclude, seed + "|" + mx.category).forEach(function (qq) {
          items.push({ q: qq, mode: mode }); exclude[qq.id] = true;
        });
      }
    }
    if (items.length < task.count) {
      var remain = task.count - items.length;
      var scopeFn;
      if (task.retry) {
        if (task.fillCategories) scopeFn = function (qq) { return task.fillCategories.indexOf(qq.category) >= 0; };
        else scopeFn = function (qq) { return weekScopeMatch(child, subject, qq); };
      } else {
        scopeFn = inScope;
      }
      var scoped = pool.filter(scopeFn);
      pickNew(scoped, remain, rec, exclude, seed).forEach(function (qq) {
        items.push({ q: qq, mode: mode }); exclude[qq.id] = true;
      });
      // 같은 단원(또는 같은 유형) 안에서만 먼저 보충하고, 그래도 부족할 때만 전체에서 보충한다
      if (items.length < task.count && task.unit) {
        pickNew(pool.filter(function (qq) { return qq.unit === task.unit; }), task.count - items.length, rec, exclude, seed + "|u").forEach(function (qq) {
          items.push({ q: qq, mode: mode }); exclude[qq.id] = true;
        });
      }
      if (items.length < task.count && task.categories) {
        pickNew(pool.filter(function (qq) { return task.categories.indexOf(qq.category) >= 0; }), task.count - items.length, rec, exclude, seed + "|c").forEach(function (qq) {
          items.push({ q: qq, mode: mode }); exclude[qq.id] = true;
        });
      }
      if (items.length < task.count) {
        pickNew(pool, task.count - items.length, rec, exclude, seed + "|b").forEach(function (qq) {
          items.push({ q: qq, mode: mode }); exclude[qq.id] = true;
        });
      }
    }
    if (!items.length) return null;
    return makeSession(child, task, items, task.title, dateKey);
  }

  // ---------- 80% 게이트 세션 (v1.6) ----------
  // 분모는 그날 그 진도(scope) 5문항만. 같은 scope 미해결 오답 최대 2개, 다른 단원 오답은 넣지 않는다(복습 보너스로 분리).
  function attemptStats(rec) {
    var counts = {}, last = {};
    rec.attempts.forEach(function (a) {
      if (a.mode === "test") return; // 주간 미니테스트 시도는 우선순위에서 제외
      counts[a.questionId] = (counts[a.questionId] || 0) + 1;
      last[a.questionId] = Math.max(last[a.questionId] || 0, a.ts || 0);
    });
    return { counts: counts, last: last };
  }
  function qInPool(q, pool) {
    if (!q) return false;
    for (var i = 0; i < pool.length; i++) if (pool[i].id === q.id) return true;
    return false;
  }
  function buildGateSession(child, task, dateObj) {
    var rec = loadRecords(child);
    var dateKey = fmtDate(dateObj);
    var subject = task.subject;
    var scopeKey = task.gateScope;
    var seed = dateKey + "|" + task.key + "|gate";
    var all = state.bank.filter(function (q) {
      return q.child === child && q.subject === subject && (subject === "math" ? q.unit === scopeKey : q.category === scopeKey);
    });
    var stagePool = all;
    if (subject === "math" && task.stageSubTypes && task.stageSubTypes.length) {
      stagePool = all.filter(function (q) { return task.stageSubTypes.indexOf(q.subType) >= 0; });
    }
    var poolIds = {};
    all.forEach(function (q) { poolIds[q.id] = true; });
    var stats = attemptStats(rec);
    var items = [], exclude = {};
    var count = isInt(task.count) ? task.count : GATE.total;
    var pickN = function (cands, n, salt, opts) {
      opts = opts || {};
      if (n <= 0 || items.length >= count) return 0;
      var list = cands.filter(function (q) { return !exclude[q.id]; }).map(function (q) {
        var c = stats.counts[q.id] || 0;
        var l = stats.last[q.id] || 0;
        return { q: q, c: c, l: l, e: opts.preferEasy ? (q.level <= 2 ? 0 : 1) : 0, h: hashStr(q.id + "|" + seed + "|" + salt) };
      });
      if (opts.unseenOnly) list = list.filter(function (x) { return x.c === 0; });
      list.sort(function (a, b) { return (a.e - b.e) || (a.c - b.c) || (a.l - b.l) || (a.h - b.h); });
      var added = 0;
      list.slice(0, n).forEach(function (x) {
        if (items.length >= count) return;
        items.push({ q: x.q, mode: opts.mode || "daily", weakBoost: !!opts.weakBoost, again: !!opts.again });
        exclude[x.q.id] = true;
        added++;
      });
      return added;
    };
    var missStreak = task.missStreak || 0;
    var preferEasy = missStreak >= 2; // 2회 연속 미달 → 3회차 재도전은 Lv.1~2 위주
    var weakTags = task.weakTags || [];
    var isRetry = !!task.gateRetry;

    // 1) 재도전일: 약점 소주제의 '아직 안 푼 다른 문제' 최대 3개 먼저
    if (isRetry && weakTags.length) {
      var weakCap = 3;
      for (var wi = 0; wi < weakTags.length && items.length < weakCap && items.length < count; wi++) {
        var tag = weakTags[wi];
        var tagPool = all.filter(function (q) { return q.skillTag === tag; });
        pickN(tagPool, weakCap - items.length, "weak|" + tag, { unseenOnly: true, preferEasy: preferEasy, mode: "daily", weakBoost: true });
      }
    }
    // 2) 같은 scope(단원/유형)의 미해결 오답 최대 2개 — 다른 단원 오답은 넣지 않는다
    var wrongList = Object.keys(rec.wrong).map(function (k) { return rec.wrong[k]; })
      .filter(function (w) { return !w.resolved && w.subject === subject && poolIds[w.questionId]; })
      .sort(function (a, b) {
        var inA = qInPool(state.byId[a.questionId], stagePool) ? 1 : 0, inB = qInPool(state.byId[b.questionId], stagePool) ? 1 : 0;
        return (inB - inA) || (b.wrongCount - a.wrongCount) || ((b.lastWrongAt || 0) - (a.lastWrongAt || 0));
      });
    var wrongMax = 2;
    for (var i = 0; i < wrongList.length && wrongMax > 0 && items.length < count; i++) {
      var wq = state.byId[wrongList[i].questionId];
      if (wq && !exclude[wq.id]) { items.push({ q: wq, mode: "retry" }); exclude[wq.id] = true; wrongMax--; }
    }
    // 3) 아직 안 푼 새 문제 — 재도전일은 단원 전체, 보통 차시는 그 차시 subType 먼저 → 부족하면 단원 전체
    if (items.length < count) pickN(isRetry ? all : stagePool, count - items.length, "new1", { unseenOnly: true, preferEasy: preferEasy, mode: "daily" });
    if (items.length < count && !isRetry) pickN(all, count - items.length, "new2", { unseenOnly: true, preferEasy: preferEasy, mode: "daily" });
    // 4) 그래도 부족하면 가장 적게 푼 문제(다시 보기 배지)
    if (items.length < count) pickN(all, count - items.length, "again", { preferEasy: preferEasy, mode: "daily", again: true });
    if (!items.length) return null;
    var s = makeSession(child, task, items, task.title, dateKey);
    s.gated = true;
    s.gateScope = scopeKey;
    s.gateStage = subject === "math" ? (isInt(task.stage) ? task.stage : 0) : 0;
    s.gateRetry = !!task.gateRetry;
    s.weakTags = weakTags.slice(0, 3);
    s.practiceToday = !!task.practiceToday;
    s.missStreak = missStreak;
    s.bonus = false;
    s.stageLabel = task.stageLabel || "";
    return s;
  }
  function buildRetrySession(child, ids) {
    var items = [];
    ids.forEach(function (id) {
      var q = state.byId[id];
      if (q) items.push({ q: q, mode: "retry" });
    });
    if (!items.length) return null;
    var now = new Date();
    return makeSession(child, { key: "retry", subject: items[0].q.subject, minutes: null }, items, "오답 다시 풀기", fmtDate(now));
  }

  // ============================================================ 한 입 개념 카드 (v1.5)
  function conceptFor(category) {
    return (category && Object.prototype.hasOwnProperty.call(CONCEPTS, category)) ? CONCEPTS[category] : null;
  }
  function conceptCategoriesForSession(s) {
    var cats = [];
    if (!s || !s.questions) return cats;
    s.questions.forEach(function (it) {
      var c = it.q && it.q.category;
      if (c && cats.indexOf(c) < 0) cats.push(c);
    });
    return cats;
  }
  function conceptCardHtml(cat) {
    var c = conceptFor(cat);
    if (!c) {
      return '<article class="card concept-card" data-testid="concept-card" data-category="' + esc(cat) + '">' +
        '<h2 class="concept-title" data-testid="concept-title">' + esc(cat) + '</h2>' +
        '<p class="muted">이 단원의 개념 카드는 준비 중이에요.</p></article>';
    }
    var subjClass = c.subject === "math" ? "math" : "english";
    var subjLabel = c.subject === "math" ? "수학" : "영어";
    var meta = [c.grade, c.tag].filter(Boolean).join(" · ");
    var visualHtml = c.diagram
      ? '<figure class="concept-visual" data-testid="concept-visual" data-category="' + esc(cat) + '">' + c.diagram +
        (c.diagramCap ? '<figcaption class="concept-visual-cap" data-testid="concept-visual-cap">' + esc(c.diagramCap) + '</figcaption>' : '') + '</figure>'
      : '';
    var introHtml = c.intro ? '<p class="concept-intro" data-testid="concept-intro">' + esc(c.intro) + '</p>' : '';
    var keysHtml = (c.keys && c.keys.length)
      ? '<section class="concept-block keys" data-testid="concept-keys">' +
        '<h3 class="concept-block-title">먼저 콕! 핵심 ' + c.keys.length + '줄</h3><ul class="concept-keys-list">' +
        c.keys.map(function (kt) { return '<li>' + esc(kt) + '</li>'; }).join('') + '</ul></section>'
      : '';
    var coreHtml = (c.core || []).map(function (line) { return '<li>' + esc(line) + '</li>'; }).join("");
    var stepsHtml = (c.steps && c.steps.length)
      ? '<section class="concept-block concept-steps" data-testid="concept-steps">' +
        '<h3 class="concept-block-title">② 순서대로 이렇게 풀어요</h3><ol class="concept-steps-list">' +
        c.steps.map(function (st) { return '<li>' + esc(st) + '</li>'; }).join("") + '</ol></section>'
      : '';
    var exHtml = (c.examples || []).map(function (ex, i) {
      var exSteps = (ex.steps && ex.steps.length)
        ? '<ol class="concept-ex-steps">' + ex.steps.map(function (st) { return '<li>' + esc(st) + '</li>'; }).join("") + '</ol>'
        : '';
      return '<div class="concept-ex" data-testid="concept-ex-' + (i + 1) + '">' +
        '<div class="concept-ex-q"><span class="ex-tag">예시 ' + (i + 1) + '</span><span>' + esc(ex.q) + '</span></div>' +
        exSteps +
        '<div class="concept-ex-a" data-testid="concept-ex-a-' + (i + 1) + '">' + esc(ex.a) + '</div></div>';
    }).join("");
    var detailHtml = visualHtml + introHtml + keysHtml +
      '<section class="concept-block core" data-testid="concept-core">' +
      '<h3 class="concept-block-title">① 그림처럼 하나씩 풀어서 이해해요</h3><ul class="concept-core-list">' + coreHtml + '</ul></section>' +
      stepsHtml +
      '<section class="concept-block examples" data-testid="concept-examples">' +
      '<h3 class="concept-block-title">③ 직접 풀어 보는 예시</h3><div class="concept-ex-list">' + exHtml + '</div></section>' +
      '<section class="concept-block trap" data-testid="concept-trap">' +
      '<h3 class="concept-block-title">④ 자주 하는 실수 조심하기</h3><p class="concept-trap-text">' + esc(c.trap) + '</p></section>';
    // 1단원 '한 장씩 보기' — slides가 있는 개념은 맨 위에 슬라이드 뷰, 기존 상세는 "한 번에 보기" 접기 안에 보존
    var topHtml = "";
    if (c.slides && c.slides.length) {
      var total = c.slides.length;
      var si = Math.max(0, Math.min(total - 1, state.conceptSlide || 0));
      state.conceptSlide = si;
      var sl = c.slides[si];
      var dots = c.slides.map(function (_s, i) {
        return '<button class="concept-slide-dot' + (i === si ? " active" : "") + '" type="button" data-action="concept-slide" data-index="' + i + '" data-testid="concept-slide-dot-' + i + '" aria-label="' + (i + 1) + '번째 개념 카드"' + (i === si ? ' aria-current="true"' : '') + '></button>';
      }).join("");
      topHtml =
        '<section class="concept-slides" data-testid="concept-slides">' +
        '<div class="concept-slide" data-testid="concept-slide" data-index="' + si + '" aria-live="polite">' +
        '<figure class="concept-slide-visual" data-testid="concept-slide-visual">' + sl.svg + '</figure>' +
        '<h3 class="concept-slide-title" data-testid="concept-slide-title">' + esc(sl.title) + '</h3>' +
        '<p class="concept-slide-text" data-testid="concept-slide-text">' + esc(sl.text) + '</p>' +
        '</div>' +
        '<div class="concept-slide-nav" data-testid="concept-slide-nav">' +
        '<button class="concept-slide-btn" type="button" data-action="concept-slide" data-index="' + (si - 1) + '" data-testid="concept-slide-prev" aria-label="이전 개념 카드"' + (si === 0 ? ' disabled' : '') + '>◀</button>' +
        '<span class="concept-slide-pos" data-testid="concept-slide-pos">' + (si + 1) + ' / ' + total + '</span>' +
        '<button class="concept-slide-btn" type="button" data-action="concept-slide" data-index="' + (si + 1) + '" data-testid="concept-slide-next" aria-label="다음 개념 카드"' + (si === total - 1 ? ' disabled' : '') + '>▶</button>' +
        '</div>' +
        '<div class="concept-slide-dots" data-testid="concept-slide-dots">' + dots + '</div>' +
        '</section>';
      detailHtml =
        '<details class="concept-all" data-testid="concept-all">' +
        '<summary data-testid="concept-all-summary">한 번에 보기</summary>' +
        '<div class="concept-all-body" data-testid="concept-all-body">' + detailHtml + '</div>' +
        '</details>';
    }
    return '<article class="card concept-card" data-testid="concept-card" data-category="' + esc(cat) + '">' +
      '<div class="concept-top"><span class="subject-chip ' + subjClass + '">' + subjLabel + '</span>' +
      '<span class="badge tag" data-testid="concept-meta">' + esc(meta) + '</span></div>' +
      '<h2 class="concept-title" data-testid="concept-title">' + esc(c.short || cat) + '</h2>' +
      topHtml + detailHtml +
      '</article>';
  }
  function flowStepsHtml(active) {
    var steps = [
      { n: 1, label: "개념 보기" },
      { n: 2, label: "문제 풀기" },
      { n: 3, label: "오답 해설" }
    ];
    return '<div class="flow-steps" data-testid="flow-steps">' + steps.map(function (st, i) {
      var cls = st.n === active ? " active" : "";
      return (i ? '<span class="flow-arrow" aria-hidden="true">›</span>' : "") +
        '<span class="flow-step' + cls + '"' + (st.n === active ? ' aria-current="step"' : '') + '>' +
        '<span class="num">' + st.n + '</span>' + st.label + '</span>';
    }).join("") + '</div>';
  }
  function conceptScreenHtml() {
    var s = state.session;
    if (!s) return "";
    var cats = conceptCategoriesForSession(s);
    if (state.conceptTab && cats.indexOf(state.conceptTab) < 0) state.conceptTab = null;
    if (!state.conceptTab) state.conceptTab = cats[0] || null;
    var activeCat = state.conceptTab;
    var subjClass = s.subject === "math" ? "math" : (s.subject === "english" ? "english" : "test");
    var subjLabel = SUBJECT_KO[s.subject] || "학습";
    var tabsHtml = "";
    if (cats.length > 1) {
      tabsHtml = '<div class="concept-tabs" role="tablist" aria-label="이번 학습의 단원" data-testid="concept-tabs">' + cats.map(function (cat, i) {
        var c = conceptFor(cat);
        var active = cat === activeCat;
        return '<button class="concept-tab' + (active ? " active" : "") + '" role="tab" aria-selected="' + (active ? "true" : "false") + '" data-action="concept-tab" data-category="' + esc(cat) + '" data-testid="concept-tab-' + i + '">' +
          esc(c && c.short ? c.short : cat) + '</button>';
      }).join("") + '</div>';
    }
    var cardHtml = activeCat ? conceptCardHtml(activeCat)
      : '<section class="card concept-card"><p class="muted">이번 학습에는 개념 카드가 없어요.</p></section>';
    // v1.6 재도전 개념 단계 — '어제의 약점 콕!' 3줄 보강 카드(최대 2개)
    var retry = !!(s.gated && s.gateRetry);
    var boostTags = (retry && s.weakTags && s.weakTags.length) ? s.weakTags.slice(0, 2) : [];
    var boostHtml = "";
    if (retry) {
      var boostCards = boostTags.map(function (tag, i) {
        var card = SKILL_CARDS[tag];
        var nm = (card && card.name) || tag;
        var lines = (card && card.lines) || [];
        var dg = (window.__SKILL_DIAGRAMS__ || {})[tag];
        var dgHtml = (dg && dg.svg) ? '<div class="weak-card-diagram">' + dg.svg + '</div>' +
          (dg.cap ? '<p class="weak-card-cap">' + esc(dg.cap) + '</p>' : '') : '';
        return '<article class="weak-card" data-testid="weak-card-' + i + '" data-tag="' + esc(tag) + '">' +
          '<div class="weak-card-head"><span class="weak-card-num">' + (i + 1) + '</span><strong class="weak-card-name">' + esc(nm) + '</strong></div>' +
          dgHtml +
          '<ol class="weak-card-lines">' + lines.map(function (ln) { return '<li>' + esc(ln) + '</li>'; }).join('') + '</ol></article>';
      }).join("");
      boostHtml = '<section class="weak-boost" data-testid="weak-boost">' +
        '<div class="weak-boost-head"><span class="weak-boost-kicker">어제의 약점 콕!</span>' +
        '<h2>3줄 보강 카드</h2>' +
        '<p>틀린 부분만 짧게 다시 보고 도전해요.</p></div>' +
        (boostCards ? '<div class="weak-cards" data-testid="weak-cards">' + boostCards + '</div>' : '') +
        (s.missStreak >= 2 ? '<p class="weak-easy-note" data-testid="easy-mode-note">오늘은 쉬운 문제부터 차근차근 나와요.</p>' : '') +
        '</section>';
    }
    var headingHtml = retry
      ? '<div class="concept-heading"><h2>약점 보강 뒤 한 번 더!</h2><p>틀린 소주제를 3줄로 먼저 챙기고, 오늘의 개념도 한 번 더 봐요.</p></div>'
      : '<div class="concept-heading"><h2>한 입 개념</h2><p>문제를 풀기 전에 오늘의 개념을 먼저 봐요.</p></div>';
    // 하늘냥 테마: 고양이 선생님 말풍선
    var teacherHtml = '<div class="cat-teacher" data-testid="cat-teacher">' +
      '<span class="cat-teacher-pic" aria-hidden="true"><img src="assets/cat/cat_study.webp" alt="" width="66" height="66"></span>' +
      '<div class="cat-bubble"><strong>' + (retry ? "냥냥! 어제의 약점을 같이 콕 집어 보자!" : "냥냥! 오늘의 개념을 같이 한 입 해 볼까?") + '</strong>' +
      '<span>' + (retry ? "선생님과 3줄 보강 카드를 먼저 보고 다시 도전해요." : "고양이 선생님이 그림처럼 하나씩 알려 줄게!") + '</span></div></div>';
    var doneLabel = retry ? "이해했어요! 다시 도전" : "이해했어요! 문제 풀기";
    return '<div class="screen concept-screen" data-screen="concept">' +
      '<div class="session-top">' +
      '<button class="icon-btn" data-action="concept-exit" data-testid="concept-back" aria-label="그만하기">' + ICONS.back + '</button>' +
      '<div class="session-subject"><span class="subject-chip ' + subjClass + '" style="align-self:flex-start">' + subjLabel + '</span>' +
      '<strong>' + esc(s.title) + '</strong></div>' +
      '<span class="badge level" data-testid="concept-qcount">문제 ' + s.questions.length + '개</span>' +
      '</div>' +
      flowStepsHtml(1) +
      teacherHtml +
      voiceButtonHtml(activeCat, s) +
      boostHtml +
      headingHtml +
      tabsHtml +
      cardHtml +
      '<div class="concept-actions">' +
      '<button class="btn primary big" data-action="concept-done" data-testid="concept-done-btn">' + doneLabel + '</button>' +
      '<p class="concept-foot-note">풀다가 막히면 문제 화면 위의 <strong>개념 다시 보기</strong>로 언제든 돌아올 수 있어요.</p>' +
      '</div></div>';
  }
  function conceptSheetHtml() {
    if (!state.conceptSheet) return "";
    var cat = state.conceptSheet.category;
    return '<div class="concept-sheet-backdrop" data-testid="concept-sheet-backdrop">' +
      '<div class="concept-sheet" role="dialog" aria-modal="true" aria-label="한 입 개념" data-testid="concept-sheet">' +
      '<div class="concept-sheet-head"><strong>한 입 개념 다시 보기</strong>' +
      '<button class="icon-btn" data-action="concept-sheet-close" data-testid="concept-sheet-close" aria-label="개념 닫기">' + ICONS.x + '</button></div>' +
      '<div class="concept-sheet-body">' + conceptCardHtml(cat) + '</div>' +
      '<div class="concept-sheet-foot"><button class="btn primary big" data-action="concept-sheet-close" data-testid="concept-sheet-ok">알겠어요, 다시 풀기</button></div>' +
      '</div></div>';
  }

  // ============================================================ 타이머
  function startTimer() {
    stopTimer();
    timerHandle = setInterval(function () {
      if (state.screen === "session" && state.session) {
        state.session.elapsedSec = Math.floor((Date.now() - state.session.startedAt) / 1000);
        var el = document.querySelector('[data-testid="session-timer"]');
        if (el) el.textContent = fmtClock(state.session.elapsedSec);
      }
    }, 400);
  }
  function stopTimer() {
    if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
  }

  // ============================================================ v1.9 PWA — 앱으로 설치하기
  //  · Android Chrome/Edge 등: beforeinstallprompt 이벤트를 잡아 "앱으로 설치하기" 버튼을 보여 준다.
  //  · iPhone/iPad Safari(미지원): "공유 → 홈 화면에 추가" 짧은 안내를 보여 준다.
  //  · 이미 standalone으로 실행 중이거나 설치됐으면 숨긴다.
  var PWA = { deferredPrompt: null, installed: false, dismissDays: 14 };
  var INSTALL_DISMISS_KEY = "daily_study_install_dismissed";
  function isStandaloneNow() {
    try {
      if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) return true;
      if (window.navigator && window.navigator.standalone === true) return true;
    } catch (e) { /* ignore */ }
    return false;
  }
  function isIOSDevice() {
    try {
      var ua = navigator.userAgent || "";
      if (/iphone|ipad|ipod/i.test(ua)) return true;
      // iPadOS 13+는 Mac 데스크톱처럼 보인다(MacIntel + 터치)
      if (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) return true;
    } catch (e) { /* ignore */ }
    return false;
  }
  function isIOSSafari() {
    try {
      var ua = navigator.userAgent || "";
      if (!isIOSDevice()) return false;
      return /safari/i.test(ua) && !/crios|fxios|edgios|opios/i.test(ua);
    } catch (e) { return false; }
  }
  function installDismissedRecently() {
    try {
      var t = parseInt(Store.getItem(INSTALL_DISMISS_KEY) || "0", 10);
      return t > 0 && (Date.now() - t) < PWA.dismissDays * 86400000;
    } catch (e) { return false; }
  }
  function installBannerMode() {
    if (IS_STANDALONE_NOW() || PWA.installed) return "";
    if (installDismissedRecently()) return "";
    if (PWA.deferredPrompt) return "prompt";
    if (isIOSSafari()) return "ios";
    return "";
  }
  // display-mode는 실행 중 바뀔 수 있어(브라우저 → 설치 앱) 매번 새로 본다.
  function IS_STANDALONE_NOW() { return isStandaloneNow(); }
  function installBannerHtml() {
    var mode = installBannerMode();
    if (!mode) return "";
    var ios = mode === "ios";
    var title = ios ? "홈 화면에 앱처럼 추가해 보세요" : "앱으로 설치할 수 있어요";
    var sub = ios
      ? "Safari의 공유 버튼을 누르고 ‘홈 화면에 추가’를 고르면 홈 화면에 아이콘이 생겨요."
      : "홈 화면에 추가하면 인터넷이 없어도 빠르게 열려요.";
    return '<section class="install-banner" data-testid="install-banner" data-mode="' + mode + '" aria-label="앱으로 설치 안내">' +
      '<div class="install-row">' +
      '<span class="install-ic install-cat" aria-hidden="true"><img src="assets/cat/cat_default.webp" alt="" width="38" height="38"></span>' +
      '<div class="install-body"><strong class="install-title" data-testid="install-title">' + esc(title) + '</strong>' +
      '<span class="install-sub" data-testid="install-sub">' + esc(sub) + '</span></div>' +
      '</div>' +
      (ios ? '' : '<button class="btn primary small install-btn" data-action="install-app" data-testid="install-app-btn">앱으로 설치하기</button>') +
      '<button class="install-close" data-action="dismiss-install" data-testid="install-dismiss" aria-label="설치 안내 닫기">' + ICONS.x + '</button>' +
      '</section>';
  }
  function installApp() {
    var dp = PWA.deferredPrompt;
    if (!dp) { render(); return; }
    PWA.deferredPrompt = null;
    try {
      dp.prompt();
      var choice = dp.userChoice;
      if (choice && typeof choice.then === "function") {
        choice.then(function (res) {
          if (res && res.outcome === "accepted") { PWA.installed = true; toast("앱으로 설치했어요!"); }
          else { toast("언제든 다시 설치할 수 있어요."); }
          render();
        }).catch(function () { render(); });
      } else {
        render();
      }
    } catch (e) {
      toast("지금은 설치 창을 열 수 없어요.");
      render();
    }
  }
  function dismissInstall() {
    try { Store.setItem(INSTALL_DISMISS_KEY, String(Date.now())); } catch (e) { /* ignore */ }
    render();
  }
  window.addEventListener("beforeinstallprompt", function (ev) {
    try { ev.preventDefault(); } catch (e) { /* ignore */ }
    PWA.deferredPrompt = ev;
    if (window.__dailyStudyReady) render();
  });
  window.addEventListener("appinstalled", function () {
    PWA.deferredPrompt = null;
    PWA.installed = true;
    if (window.__dailyStudyReady) render();
  });

  // ============================================================ 화면 조각
  function headerHtml(showParent) {
    return '<header class="app-header">' +
      '<div class="app-brand" data-testid="app-brand">' +
      '<span class="mini-avatar daon" aria-hidden="true"><img src="assets/cat/cat_default.webp" alt="" width="34" height="34"></span>' +
      '<span class="brand-title">다온이 개념+매일 학습</span>' +
      '</div>' +
      (showParent
        ? '<button class="btn ghost parent-entry-btn" data-action="go-parent" data-testid="parent-entry-btn" aria-label="부모 화면 열기 (PIN 필요)">' + ICONS.lock + '<span>부모 화면</span></button>'
        : '') +
      '</header>';
  }

  // v8: 홈 화면 '하늘냥 음성 강의' 카드 — hero-card 아래 · 오늘 진행률 위 (일요일·음성 없는 날은 숨김)
  function voiceCardHtml(tasks, dayKey, mst) {
    if (dayKey === "sun") return "";
    var cats = [], seen = {};
    (tasks || []).forEach(function (t) {
      if (!t) return;
      var cat = voiceCategoryForTask(t);
      if (cat && !seen[cat]) { seen[cat] = 1; cats.push(cat); }
    });
    if (dayKey === "sat" && mst) {
      var satCats = [
        (mst.math && mst.math.cursor) ? unitCategory(mst.math.cursor) : null,
        (mst.english && mst.english.cursor) ? mst.english.cursor : null
      ];
      satCats.forEach(function (c) { if (c && !seen[c]) { seen[c] = 1; cats.push(c); } });
    }
    var rows = cats.map(function (cat) {
      var v = voiceForCategory(cat);
      if (!v) return "";
      var done = voiceDone(v.id);
      var unitNo = String(v.id).replace(/^u/, "");
      var btnLabel = (done ? "다시 듣기" : "하늘냥 음성 강의 듣기") + " · " + voiceTimeLabel(v.seconds);
      return '<div class="voice-row" data-testid="voice-row-' + v.id + '">' +
        '<div class="voice-row-top">' +
        '<span class="voice-row-pic" aria-hidden="true"><img src="assets/cat/cat_talk_mid.webp" alt="" width="56" height="56"></span>' +
        '<div class="voice-row-text">' +
        '<div class="voice-title-line"><strong class="voice-title">' + esc(unitNo + "단원 " + v.title) + '</strong>' +
        (done ? '<span class="voice-done-badge" data-testid="voice-done-' + v.id + '">' + ICONS.check + '들었어요</span>' : '') + '</div>' +
        '<p class="voice-sub">하늘냥 선생님이 ' + voiceMinPhrase(v.seconds) + ' 알려 줘요</p>' +
        '</div></div>' +
        '<button class="voice-cta" data-action="open-voice" data-voice="' + v.id + '" data-testid="voice-cta-' + v.id + '">' +
        ICONS.audio + '<span>' + esc(btnLabel) + '</span></button>' +
        '</div>';
    }).join("");
    if (!rows) return "";
    return '<section class="card voice-card" data-testid="voice-card">' +
      '<div class="voice-card-head">' + ICONS.audio + '<h3>하늘냥 음성 강의</h3></div>' +
      rows + '</section>';
  }

  // v8: 개념 화면 — 하늘냥 말풍선 바로 아래 '하늘냥 음성 강의 듣기' 버튼 (해당 단원 음성이 있을 때만)
  function voiceButtonHtml(cat, s) {
    var v = voiceForCategory(cat);
    if (!v) return "";
    var done = voiceDone(v.id);
    var label = done ? "다 들었어요 · 다시 듣기" : "하늘냥 음성 강의 듣기";
    return '<button class="voice-btn' + (done ? " done" : "") + '" data-action="open-voice" data-voice="' + v.id + '"' +
      (s && s.taskKey ? ' data-task-key="' + esc(s.taskKey) + '" data-date-key="' + esc(s.dateKey) + '" data-from="concept"' : ' data-from="card"') +
      ' data-testid="voice-open-btn">' +
      '<span class="voice-btn-pic" aria-hidden="true"><img src="assets/cat/cat_talk_mid.webp" alt="" width="30" height="30"></span>' +
      '<span class="voice-btn-label">' + esc(label) + '</span>' +
      '<span class="voice-btn-time">' + esc(voiceTimeLabel(v.seconds)) + '</span>' +
      '</button>';
  }

  function homeScreenHtml() {
    var child = state.child;
    var c = CHILDREN[child];
    var now = new Date();
    var dateKey = fmtDate(now);
    var tasks = getTasks(child, now);
    var rec = loadRecords(child);
    state.records = rec;
    var dayKey = DAY_KEYS[now.getDay()];
    var doneMap = rec.completed[dateKey] || {};
    var doneCount = tasks.filter(function (t) { return !!doneMap[t.key]; }).length;
    var progress = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

    var body = "";
    var mst = rec.mastery || emptyMastery();
    var gateTriple = !!((mst.math && mst.math.gate && mst.math.gate.missStreak >= 3) || (mst.english && mst.english.gate && mst.english.gate.missStreak >= 3));
    var togetherNote = gateTriple ? '<div class="together-note" data-testid="parent-together-note">' + ICONS.users + '<span>같은 부분을 세 번 도전했어요. 부모님과 함께 다음 진도를 열어 볼 수 있어요.</span></div>' : '';
    // 다른 단원/유형의 미해결 오답은 오늘 80% 판정에 섞지 않고 '복습 보너스'로 분리
    var bonusCount = 0;
    var mScope = (mst.math && mst.math.gate && mst.math.gate.scope) || (mst.math && mst.math.cursor);
    var eScope = (mst.english && mst.english.gate && mst.english.gate.scope) || (mst.english && mst.english.cursor);
    Object.keys(rec.wrong).forEach(function (k) {
      var w = rec.wrong[k];
      if (w.resolved) return;
      var q = state.byId[w.questionId];
      if (!q) return;
      if (q.subject === "math" && q.unit !== mScope) bonusCount++;
      else if (q.subject === "english" && q.category !== eScope) bonusCount++;
    });
    var bonusNote = bonusCount > 0 ? '<div class="bonus-note-line" data-testid="review-bonus-note">' + ICONS.refresh + '<span>다른 단원 복습 보너스 ' + bonusCount + '문제는 금요일 오답 재도전에서 다시 봐요. 오늘 80% 판정에는 넣지 않아요.</span></div>' : '';
    if (dayKey === "sun" || tasks.length === 0) {
      body = '<section class="card rest-card" data-testid="rest-day">' +
        '<div class="rest-icon"><span style="display:inline-flex">' + ICONS.sun + '</span></div>' +
        '<h3>일요일은 쉬는 날이에요</h3>' +
        '<p>오늘은 푹 쉬고, 내일 다시 만나요!</p></section>';
    } else {
      var taskHtml = tasks.map(function (t) {
        var done = !!doneMap[t.key];
        var icon = t.key === "test" ? "flag" : (t.subject === "math" ? "calculator" : "globe");
        var subjLabel = t.key === "test" ? "주간 테스트" : SUBJECT_KO[t.subject];
        var subjClass = t.key === "test" ? "test" : t.subject;
        var iconClass = t.key === "test" ? "test" : t.subject;
        var minutes = t.minutes ? '<span class="muted small">' + t.minutes + '분</span>' : "";
        var startLabel = done ? "다시 풀기" : "시작하기";
        return '<article class="card task-card" data-testid="task-' + t.key + '">' +
          '<div class="task-icon ' + iconClass + '">' + ICONS[icon] + '</div>' +
          '<div class="task-body">' +
          '<div class="task-top"><span class="subject-chip ' + subjClass + '">' + subjLabel + '</span>' + minutes + '</div>' +
          '<h4 class="task-title" data-testid="task-title-' + t.key + '">' + esc(t.title) + '</h4>' +
          '<p class="task-sub" data-testid="task-sub-' + t.key + '">' + esc(taskSubtitle(child, t)) + '</p>' +
          '<div class="task-actions">' +
          '<button class="btn primary small" data-action="start-task" data-task="' + t.key + '" data-testid="start-' + t.key + '">' + startLabel + '</button>' +
          '<button class="check-toggle' + (done ? ' done' : '') + '" data-action="toggle-done" data-task="' + t.key + '" data-testid="check-' + t.key + '" aria-pressed="' + (done ? "true" : "false") + '">' +
          '<span class="check-box">' + (done ? ICONS.check : "") + '</span>완료</button>' +
          '</div></div></article>';
      }).join("");
      body = '<section class="card progress-card">' +
        '<div class="row space"><span style="font-weight:800">오늘 진행률</span><strong data-testid="progress-text" style="color:var(--primary);font-size:19px">' + progress + '%</strong></div>' +
        '<div class="bar blue"><div class="fill" data-testid="progress-fill" style="width:' + progress + '%"></div></div>' +
        '<div class="muted small" data-testid="progress-count">오늘 한 일 ' + doneCount + ' / ' + tasks.length + '</div></section>' +
        togetherNote + bonusNote +
        '<h3 class="section-title">오늘의 학습</h3><div class="task-list">' + taskHtml + '</div>';
    }

    return '<div class="screen" data-screen="home">' + headerHtml(true) + installBannerHtml() +
      '<section class="hero-card"><div class="hero-text"><p class="eyebrow">' + fmtDateKo(now) + '</p>' +
      '<h2 data-testid="home-greeting">' + esc(c.name) + '아, 반짝반짝 시작해 볼까?</h2>' +
      '<p class="muted">' + (dayKey === "sun" ? "오늘은 쉬는 날이에요. 하늘냥이랑 푹 쉬어요!" : "하늘냥이 별처럼 빛나게 도와줄게!") + '</p></div>' +
      '<div class="hero-mascot" aria-hidden="true"><span class="mascot-circle"><img src="assets/cat/cat_study.webp" alt="" width="90" height="90"></span>' +
      '<span class="ring" data-testid="progress-ring">' + progress + '%</span></div></section>' +
      voiceCardHtml(tasks, dayKey, mst) +
      body + '</div>';
  }

  function sessionScreenHtml() {
    var s = state.session;
    if (!s) return "";
    var item = s.questions[s.index];
    var q = item.q;
    var subjClass = q.subject === "math" ? "math" : "english";
    var subjLabel = q.subject === "math" ? "수학" : "영어";
    var chosen = s.selected;
    var showResult = s.checked;
    var choicesHtml = q.choices.map(function (ch, idx) {
      var cls = "choice";
      if (showResult) {
        if (idx === q.answerIndex) cls += " correct";
        else if (idx === chosen) cls += " wrong";
        else cls += " dim";
      } else if (chosen === idx) {
        cls += " selected";
      }
      var mark = "";
      if (showResult && idx === q.answerIndex) mark = '<span class="choice-mark">' + ICONS.checkCircle + '</span>';
      else if (showResult && idx === chosen && idx !== q.answerIndex) mark = '<span class="choice-mark">' + ICONS.xCircle + '</span>';
      return '<button class="' + cls + '" data-action="select-choice" data-index="' + idx + '" data-testid="choice-' + idx + '"' + (showResult ? ' disabled aria-disabled="true"' : '') + '>' +
        '<span class="choice-num">' + "ABCD".charAt(idx) + '</span>' +
        '<span class="choice-text">' + esc(ch) + '</span>' + mark + '</button>';
    }).join("");
    var feedback = "";
    if (showResult) {
      var ok = s.lastCorrect;
      feedback = '<div class="feedback ' + (ok ? "correct" : "wrong") + '" data-testid="feedback" data-result="' + (ok ? "correct" : "wrong") + '">' +
        '<span class="feedback-cat" aria-hidden="true"><img src="assets/cat/' + (ok ? "cat_happy.webp" : "cat_cheer.webp") + '" alt="" width="64" height="64"></span>' +
        '<div class="feedback-body"><strong class="feedback-title">' + (ok ? "냥냥! 정답이에요!" : "괜찮아요, 같이 다시 봐요!") + '</strong>' +
        '<span class="feedback-msg">' + esc(s.feedbackMsg || "") + '</span></div></div>' +
        (q.explainFigure ? '<figure class="q-figure q-figure-explain" data-testid="q-explain-figure">' + q.explainFigure + '</figure>' : '') +
        '<div class="explanation" data-testid="explanation"><div class="expl-label">해설</div><p>' + esc(q.explanation) + '</p></div>';
    }
    var last = s.index === s.questions.length - 1;
    var sessPct = pct(s.index + 1, s.questions.length);
    return '<div class="screen" data-screen="session">' +
      '<div class="session-top">' +
      '<button class="icon-btn" data-action="exit-session" data-testid="session-back" aria-label="그만하기">' + ICONS.back + '</button>' +
      '<div class="session-subject"><span class="subject-chip ' + subjClass + '" style="align-self:flex-start">' + subjLabel + '</span>' +
      '<strong>' + esc(s.title) + '</strong></div>' +
      '<span class="timer" data-testid="session-timer">' + ICONS.clock + '<span>' + fmtClock(s.elapsedSec) + '</span></span>' +
      '</div>' +
      '<div class="session-progress" data-testid="session-progress"><div class="bar blue"><div class="fill" style="width:' + sessPct + '%"></div></div></div>' +
      '<div class="session-tools">' +
      '<button class="concept-review-btn" data-action="concept-review" data-testid="concept-review-btn" aria-label="현재 문제의 개념 다시 보기">' + ICONS.book + '<span>개념 다시 보기</span></button>' +
      '<span class="session-tools-hint">막히면 다시 봐요</span>' +
      '</div>' +
      '<section class="card question-card">' +
      '<div class="q-head"><span class="q-counter" data-testid="q-counter">문제 ' + (s.index + 1) + ' / ' + s.questions.length + '</span>' +
      '<div class="badges"><span class="badge level" data-testid="q-level">Lv.' + q.level + '</span>' +
      (item.mode === "retry" ? '<span class="badge retry" data-testid="retry-badge">오답 재도전</span>' : '') +
      (item.mode === "review" ? '<span class="badge tag">복습</span>' : '') +
      (item.weakBoost ? '<span class="badge weakboost" data-testid="weak-badge">약점 보강</span>' : '') +
      (item.again ? '<span class="badge again" data-testid="again-badge">다시 보기</span>' : '') +
      '<span class="badge tag" data-testid="q-category">' + esc(q.category) + '</span></div></div>' +
      '<h2 class="q-text" data-testid="q-text">' + esc(q.question) + '</h2>' +
      (q.figure ? '<figure class="q-figure" data-testid="q-figure">' + q.figure + '</figure>' : '') +
      '<div class="choices" data-testid="choices">' + choicesHtml + '</div>' +
      feedback +
      '<button class="btn primary big" data-action="check-answer" data-testid="btn-check"' + (showResult || chosen === null ? ' disabled' : '') + '>정답 확인</button>' +
      '<button class="btn primary big" data-action="next-question" data-testid="btn-next"' + (showResult ? '' : ' hidden') + '>' + (last ? "결과 보기" : "다음 문제") + '</button>' +
      '</section></div>';
  }

  function resultScreenHtml() {
    var r = state.result;
    if (!r) return "";
    var c = CHILDREN[r.child];
    var rate = pct(r.correct, r.total);
    var g = r.gate;
    var msg;
    if (g && g.judged) {
      if (g.passed) {
        if (g.correct === g.total) msg = "모두 맞혔어요! 통과예요! 정말 대단해요!";
        else if (g.next === "unit") msg = "4문제 이상 맞혔어요! 통과! 다음 단원이 열렸어요 ✨";
        else if (g.next === "stage") msg = "4문제 이상 맞혔어요! 통과! 다음 차시가 열렸어요 ✨";
        else if (g.next === "english") msg = "4문제 이상 맞혔어요! 통과! 다음 유형이 열렸어요 ✨";
        else msg = "4문제 이상 맞혔어요! 통과! 수학 6단원을 모두 해냈어요! ✨";
      } else {
        msg = ((g.passNum - g.correct) === 1) ? "딱 1문제만 더 맞히면 통과였어요! 내일 약한 부분만 콕 집어서 한 번 더 도전해요." : "끝까지 해냈어요! 내일 약한 부분만 콕 집어서 한 번 더 도전해요.";
      }
    } else if (g && g.practice) {
      msg = rate === 100 ? "연습으로 모두 맞혔어요! 오늘 통과 결과는 그대로예요." : "연습으로 다시 풀었어요! 오늘 통과 결과는 그대로예요.";
    } else {
      msg = rate === 100 ? "모두 맞혔어요! 정말 대단해요!" : rate >= 70 ? "잘했어요! 틀린 문제는 오답노트에서 다시 봐요." : "끝까지 해냈어요! 오답노트로 한 번 더 보면 실력이 쑥쑥 자라요.";
    }
    // v1.6 80% 게이트 결과 표시 (5칸 · 80% 기준선 · 약점 소주제 칩)
    var gateHtml = "";
    if (g) {
      var slotsHtml = "";
      for (var si = 0; si < g.total; si++) {
        var filled = si < g.correct;
        slotsHtml += '<span class="gate-slot' + (filled ? " filled" : " empty") + '" data-testid="gate-slot-' + si + '" aria-label="' + (filled ? "맞힌 문제" : "틀린 문제") + '">' + (filled ? ICONS.check : "") + '</span>';
      }
      var weakHtml = "";
      if (g.weakTags && g.weakTags.length) {
        var chips = g.weakTags.slice(0, 2).map(function (tag, idx) {
          return '<span class="gate-weak-chip" data-testid="gate-weak-chip-' + idx + '" data-tag="' + esc(tag) + '">' + esc(skillName(tag)) + '</span>';
        }).join("");
        weakHtml = '<div class="gate-weak" data-testid="gate-weak-chips"><span class="gate-weak-label">약점 콕!</span>' + chips + '</div>';
      }
      if (g.judged) {
        var verdict;
        if (g.passed) {
          verdict = '<div class="gate-verdict pass" data-testid="gate-pass-badge">' + ICONS.checkCircle + '<strong>통과!</strong><span>' +
            (g.next === "unit" ? "다음 단원이 열렸어요" : g.next === "stage" ? "다음 차시가 열렸어요" : g.next === "english" ? "다음 유형이 열렸어요" : "수학 6단원을 모두 해냈어요") + '</span></div>';
        } else {
          verdict = '<div class="gate-verdict retry" data-testid="gate-retry-note">' + ICONS.refresh + '<strong>' + ((g.passNum - g.correct) === 1 ? "딱 1문제만 더!" : "한 번 더 도전!") + '</strong><span>내일 약한 부분만 다시 만나요.</span></div>';
        }
        gateHtml = '<div class="gate-result" data-testid="gate-result" data-passed="' + (g.passed ? "true" : "false") + '">' +
          '<div class="gate-scope">' + esc(g.scopeName || g.scope) + (g.subject === "math" && g.stageLabel ? ' · ' + (g.stage + 1) + '차시 ' + esc(g.stageLabel) : '') + '</div>' +
          '<div class="gate-slots-row"><div class="gate-slots" data-testid="gate-slots">' + slotsHtml + '</div>' +
          '<span class="gate-passline" data-testid="gate-passline">' + GATE.passNum + '개 이상 맞히면 통과 (80%)</span></div>' +
          verdict + weakHtml +
          ((!g.passed && g.missStreak >= 3) ? '<p class="gate-parent-hint" data-testid="gate-parent-hint">세 번 도전했어요. 부모님과 함께 다음 진도를 열어 볼 수 있어요.</p>' : '') +
          '</div>';
      } else if (g.practice) {
        gateHtml = '<div class="gate-practice" data-testid="gate-practice-note">' + ICONS.info + '<span>오늘 이미 한 번 봤어요. 이번 풀이는 연습이에요 — 오늘 통과 결과는 그대로예요.</span></div>';
      }
    }
    var bonusHtml = (r.bonus && !g) ? '<p class="bonus-note" data-testid="bonus-note">' + ICONS.refresh + '<span>복습 보너스 · 이 결과는 오늘 통과 판정과 상관없어요.</span></p>' : "";
    var levelRows = [1, 2, 3, 4].map(function (lv) {
      var l = r.levels[lv];
      var w = l.t ? pct(l.c, l.t) : 0;
      return '<div class="level-row" data-testid="level-row-' + lv + '"><span>Lv.' + lv + '</span>' +
        '<div class="bar blue"><div class="fill" style="width:' + w + '%"></div></div>' +
        '<span data-testid="level-val-' + lv + '">' + l.c + '/' + l.t + '</span></div>';
    }).join("");
    var wrongCount = r.total - r.correct;
    var resultCat = "cat_happy";
    if (g && g.judged && !g.passed) resultCat = "cat_cheer";
    else if (!(g && (g.judged || g.practice)) && rate < 70) resultCat = "cat_cheer";
    return '<div class="screen" data-screen="result"><div class="screen" style="max-width:520px;margin:24px auto 0">' +
      '<section class="card result-card">' +
      '<div class="result-cat" data-testid="result-cat" data-cat="' + (resultCat === "cat_happy" ? "happy" : "cheer") + '"><img src="assets/cat/' + resultCat + '.webp" alt="" width="104" height="104"></div>' +
      '<h2>' + esc(c.name) + ' 학습 끝!</h2>' +
      '<p class="result-score"><strong data-testid="result-score">' + r.correct + '</strong> / <span data-testid="result-total">' + r.total + '</span></p>' +
      gateHtml +
      '<p class="encourage" data-testid="result-encourage">' + esc(msg) + '</p>' +
      bonusHtml +
      '<div class="level-table" data-testid="level-table">' + levelRows +
      '<div class="level-row total" data-testid="level-total"><span>전체</span><div class="bar blue"><div class="fill" style="width:' + rate + '%"></div></div><span>' + r.correct + '/' + r.total + '</span></div>' +
      '</div>' +
      '<p class="muted small">걸린 시간 ' + fmtDuration(r.timeSec) + '</p>' +
      '<div class="result-actions">' +
      '<button class="btn soft" data-action="go-home" data-testid="result-home">홈으로</button>' +
      (wrongCount > 0 ? '<button class="btn primary" data-action="go-wrong" data-testid="result-wrong">오답노트 보기</button>' : '') +
      '</div></section></div></div>';
  }

  function wrongScreenHtml() {
    var child = state.child;
    var rec = state.records || loadRecords(child);
    var all = Object.keys(rec.wrong).map(function (k) { return rec.wrong[k]; });
    var unresolved = all.filter(function (w) { return !w.resolved; });
    var resolved = all.filter(function (w) { return w.resolved; });
    var body = "";
    if (!unresolved.length) {
      body = '<section class="card empty-card" data-testid="wrong-empty">' +
        '<div class="empty-cat" data-testid="empty-cat"><img src="assets/cat/cat_default.webp" alt="" width="96" height="96"></div>' +
        '<h3>아직 틀린 문제가 없어요</h3>' +
        '<p>문제를 풀고 틀린 문제는 여기에 모여서 다시 풀 수 있어요.</p></section>';
    } else {
      var cats = [];
      unresolved.forEach(function (w) { if (cats.indexOf(w.category) < 0) cats.push(w.category); });
      if (cats.indexOf(state.wrongFilter) < 0) state.wrongFilter = "전체";
      var chips = '<button class="chip' + (state.wrongFilter === "전체" ? " active" : "") + '" data-action="wrong-filter" data-filter="전체" data-testid="wrong-filter-all">전체 ' + unresolved.length + '</button>' +
        cats.map(function (cat, i) {
          var n = unresolved.filter(function (w) { return w.category === cat; }).length;
          return '<button class="chip' + (state.wrongFilter === cat ? " active" : "") + '" data-action="wrong-filter" data-filter="' + esc(cat) + '" data-testid="wrong-filter-' + i + '">' + esc(cat) + ' ' + n + '</button>';
        }).join("");
      var filtered = unresolved.filter(function (w) { return state.wrongFilter === "전체" || w.category === state.wrongFilter; })
        .sort(function (a, b) { return (b.lastWrongAt || 0) - (a.lastWrongAt || 0); });
      var list = filtered.map(function (w) {
        var q = state.byId[w.questionId];
        if (!q) return "";
        return '<article class="card wrong-card" data-testid="wrong-item" data-qid="' + esc(q.id) + '" data-category="' + esc(w.category) + '">' +
          '<div class="badges"><span class="badge tag">' + esc(w.category) + '</span><span class="badge level">Lv.' + q.level + '</span>' +
          '<span class="muted small">' + (w.wrongCount || 1) + '번 틀림</span></div>' +
          '<p class="wrong-q">' + esc(q.question) + '</p>' +
          '<button class="btn primary small" data-action="retry-one" data-qid="' + esc(q.id) + '" data-testid="retry-' + esc(q.id) + '">' + ICONS.refresh + '다시 풀기</button>' +
          '</article>';
      }).join("");
      body = '<div class="chips" data-testid="wrong-filters">' + chips + '</div>' +
        '<button class="btn primary big" data-action="retry-all" data-testid="btn-retry-all">' + ICONS.refresh + '보이는 문제 모두 다시 풀기 (' + filtered.length + '문제)</button>' +
        '<div class="wrong-list" data-testid="wrong-list">' + list + '</div>';
    }
    var resolvedHtml = "";
    if (resolved.length) {
      resolvedHtml = '<details class="resolved-box" data-testid="wrong-resolved"><summary>' + ICONS.checkCircle + '해결한 문제 ' + resolved.length + '개 보기</summary>' +
        resolved.map(function (w) {
          var q = state.byId[w.questionId];
          return '<div class="resolved-item"><strong>' + esc(w.category) + '</strong> · ' + esc(q ? q.question : w.questionId) + '</div>';
        }).join("") + '</details>';
    }
    return '<div class="screen" data-screen="wrong">' + headerHtml() +
      '<h2 class="page-title">오답노트</h2>' +
      '<p class="page-sub">틀린 문제를 유형별로 모아 두었어요. 다시 풀어 맞히면 해결돼요.</p>' +
      body + resolvedHtml + '</div>';
  }

  function collectStats(rec) {
    var attempts = rec.attempts || [];
    var total = attempts.length, correct = 0, timeSec = 0;
    var byCat = {};
    attempts.forEach(function (a) {
      if (a.correct) correct++;
      timeSec += a.timeSec || 0;
      if (!byCat[a.category]) byCat[a.category] = { category: a.category, total: 0, correct: 0, timeSec: 0 };
      byCat[a.category].total++;
      if (a.correct) byCat[a.category].correct++;
      byCat[a.category].timeSec += a.timeSec || 0;
    });
    var cats = Object.keys(byCat).map(function (k) { return byCat[k]; })
      .sort(function (a, b) { return (a.correct / a.total - b.correct / b.total) || (b.total - a.total); });
    return { total: total, correct: correct, timeSec: timeSec, categories: cats };
  }

  function reportScreenHtml() {
    var child = state.child;
    var c = CHILDREN[child];
    var rec = state.records || loadRecords(child);
    var now = new Date();
    var days = weekDates(now);
    var keys = days.map(fmtDate);
    var weekAttempts = rec.attempts.filter(function (a) { return keys.indexOf(a.date) >= 0; });

    var body;
    if (!weekAttempts.length) {
      body = '<section class="card empty-card" data-testid="report-empty">' +
        '<div class="empty-cat" data-testid="empty-cat"><img src="assets/cat/cat_default.webp" alt="" width="96" height="96"></div>' +
        '<h3>이번 주 기록이 아직 없어요</h3>' +
        '<p>문제를 풀면 요일별 정답률, 약점 유형, 풀이 시간이 여기에 보여요.</p></section>' +
        '<section class="card" style="margin-top:12px"><h3 style="font-size:18px;margin-bottom:6px">요일별 정답률</h3>' +
        '<div class="muted small" data-testid="report-week-range">' + fmtShort(days[0]) + ' ~ ' + fmtShort(days[6]) + '</div>' +
        days.map(function (d, i) {
          return '<div class="report-row" data-testid="report-day-' + i + '"><span class="day">' + DAY_KO[DAY_ORDER[i]] + '</span>' +
            '<div class="bar blue"><div class="fill" style="width:0%"></div></div><span class="rate none">기록 없음</span></div>';
        }).join("") + '</section>';
    } else {
      var dayRows = days.map(function (d, i) {
        var dk = fmtDate(d);
        var list = rec.attempts.filter(function (a) { return a.date === dk; });
        var cor = list.filter(function (a) { return a.correct; }).length;
        var rate = pct(cor, list.length);
        return '<div class="report-row" data-testid="report-day-' + i + '" data-date="' + dk + '">' +
          '<span class="day">' + DAY_KO[DAY_ORDER[i]] + '</span>' +
          '<div class="bar ' + (list.length ? (rate >= 70 ? '' : 'red') : 'blue') + '"><div class="fill" style="width:' + rate + '%"></div></div>' +
          '<span class="rate' + (list.length ? '' : ' none') + '">' + (list.length ? cor + '/' + list.length + ' (' + rate + '%)' : '기록 없음') + '</span></div>';
      }).join("");
      var stats = collectStats({ attempts: weekAttempts });
      var weakHtml = stats.categories.slice(0, 4).map(function (cat, i) {
        var rate = pct(cat.correct, cat.total);
        return '<div class="weak-row" data-testid="weak-row-' + i + '" data-category="' + esc(cat.category) + '">' +
          '<div class="weak-top"><span class="weak-name">' + esc(cat.category) + '</span>' +
          (i < 3 && rate < 100 ? '<span class="badge weak">약점 유형</span>' : '') +
          '<span class="weak-stat">' + cat.correct + '/' + cat.total + ' (' + rate + '%)</span></div>' +
          '<div class="bar ' + (rate >= 70 ? '' : 'red') + '"><div class="fill" style="width:' + rate + '%"></div></div></div>';
      }).join("");
      var mathSec = weekAttempts.filter(function (a) { return a.subject === "math"; }).reduce(function (s, a) { return s + (a.timeSec || 0); }, 0);
      var engSec = weekAttempts.filter(function (a) { return a.subject === "english"; }).reduce(function (s, a) { return s + (a.timeSec || 0); }, 0);
      var timeRows = days.map(function (d, i) {
        var dk = fmtDate(d);
        var sec = rec.attempts.filter(function (a) { return a.date === dk; }).reduce(function (s, a) { return s + (a.timeSec || 0); }, 0);
        return sec > 0 ? DAY_KO[DAY_ORDER[i]] + ' ' + fmtDuration(sec) : null;
      }).filter(Boolean).join(' · ');
      body = '<section class="card"><h3 style="font-size:18px;margin-bottom:6px">요일별 정답률</h3>' +
        '<div class="muted small" style="margin-bottom:6px" data-testid="report-week-range">' + fmtShort(days[0]) + ' ~ ' + fmtShort(days[6]) + '</div>' +
        dayRows + '</section>' +
        '<section class="card"><h3 style="font-size:18px;margin-bottom:6px">약점 유형</h3>' +
        '<div class="muted small" style="margin-bottom:6px">정답률이 낮은 유형부터 보여줘요.</div>' +
        '<div data-testid="weak-list">' + weakHtml + '</div></section>' +
        '<section class="card"><h3 style="font-size:18px;margin-bottom:10px">풀이 시간</h3>' +
        '<div class="stat-grid"><div class="stat-box"><strong data-testid="report-time-total">' + fmtDuration(stats.timeSec) + '</strong><span>이번 주 총 시간</span></div>' +
        '<div class="stat-box"><strong data-testid="report-time-math">' + fmtDuration(mathSec) + '</strong><span>수학</span></div>' +
        '<div class="stat-box"><strong data-testid="report-time-english">' + fmtDuration(engSec) + '</strong><span>영어</span></div>' +
        '<div class="stat-box"><strong>' + weekAttempts.length + '문제</strong><span>이번 주 푼 문제</span></div></div>' +
        (timeRows ? '<p class="muted small" style="margin-top:10px">요일별: ' + esc(timeRows) + '</p>' : '') +
        '</section>';
    }
    return '<div class="screen" data-screen="report">' + headerHtml(false) +
      '<h2 class="page-title">내 기록</h2>' +
      '<p class="page-sub">' + esc(c.name) + '의 이번 주 학습 기록이에요.</p>' + body + '</div>';
  }

  // ---------- 부모 탭 PIN 잠금 화면들 (v1.4 2-1)
  function pBackBar(title, withDate) {
    return '<div class="back-bar">' +
      '<button class="icon-btn" type="button" data-action="parent-back" data-testid="parent-back" aria-label="뒤로 가기 · 이 화면 닫고 나가기">' + ICONS.back + '</button>' +
      '<span class="bar-title">' + esc(title) + '</span>' +
      (withDate ? '<span class="date-label" style="margin-left:auto">' + fmtDateKo(new Date()) + '</span>' : '') +
      '</div>';
  }
  function pKeypad(disabled) {
    var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "sp", "0", "del"];
    return '<div class="keypad" role="group" aria-label="숫자 키패드" data-testid="keypad">' + keys.map(function (k) {
      if (k === "sp") return '<span class="key-spacer" aria-hidden="true"></span>';
      if (k === "del") return '<button class="key util" type="button" data-action="key" data-key="del" data-testid="key-del" aria-label="한 자리 지우기"' + (disabled ? ' disabled' : '') + '>' + ICONS.del + '</button>';
      return '<button class="key" type="button" data-action="key" data-key="' + k + '" data-testid="key-' + k + '"' + (disabled ? ' disabled' : '') + '>' + k + '</button>';
    }).join("") + '</div>';
  }
  function pDots(len, opts) {
    opts = opts || {};
    var out = "";
    for (var i = 0; i < 4; i++) {
      var cls = "dot";
      if (i < len) cls += " filled";
      else if (opts.focus && i === len) cls += " focus";
      out += '<span class="' + cls + '"></span>';
    }
    return '<div class="dots" aria-label="PIN 4자리 (' + len + '자리 입력됨)"' + (opts.testid ? ' data-testid="' + opts.testid + '"' : '') + '>' + out + '</div>';
  }
  function pPinBox(label, len, opts) {
    opts = opts || {};
    var cls = "pin-box" + (opts.boxClass ? " " + opts.boxClass : "");
    return '<div class="pin-field"><label>' + esc(label) + '</label>' +
      '<div class="' + cls + '"' + (opts.testid ? ' data-testid="' + opts.testid + '"' : '') + '>' +
      pDots(len, { focus: !!opts.focus }) + (opts.stateHtml || '') + '</div></div>';
  }
  function pSteps(labels, states) {
    return '<div class="steps" aria-label="단계" data-testid="steps">' + labels.map(function (l, i) {
      var st = states[i] || "";
      var num = st === "done" ? ICONS.check : String(i + 1);
      return '<span class="step' + (st ? " " + st : "") + '" data-testid="step-' + (i + 1) + '"><span class="num">' + num + '</span>' + esc(l) + '</span>';
    }).join("") + '</div>';
  }
  function pAlert(kind, icon, html, testid) {
    return '<div class="alert ' + kind + '" role="alert"' + (testid ? ' data-testid="' + testid + '"' : '') + '>' + icon + '<div>' + html + '</div></div>';
  }
  function pLockAlert(rec, remaining) {
    var dur = waitLabel(rec.lockDurationMs || waitMsFor(rec.failCount));
    return pAlert("lock", ICONS.lock,
      rec.failCount + '번 연속으로 틀려 ' + dur + ' 동안 잠겼어요.' +
      '<div class="timer-big" data-testid="lock-timer">' + fmtLockTimer(remaining) + '</div>' +
      '<small>남은 대기 시간 ' + dur + '</small>' +
      '<small style="display:block">잠금이 풀리면 다시 입력할 수 있어요.</small>' +
      '<small class="lock-escalate" style="display:block">계속 틀리면 대기 시간이 길어져요.</small>', "lock-alert");
  }

  function cryptoBlockedHtml() {
    state.parentShowNav = false;
    return '<div class="screen" data-screen="parent">' + pBackBar("부모 화면 잠금", false) +
      '<div class="center" style="margin-top:8px"><div class="pin-badge amber">' + ICONS.lock + '</div>' +
      '<h2 class="page-title">부모 화면을 열 수 없어요</h2>' +
      '<p class="page-sub" data-testid="crypto-blocked-msg">이 환경에서는 잠금 기능을 안전하게 사용할 수 없어요.<br><code>https://sunshinesoso.github.io/daon-study/</code> 주소(HTTPS)로 열거나 Pickle 앱을 최신 버전으로 업데이트해 주세요.<br>아이 학습 화면과 기록은 그대로 쓸 수 있어요.</p></div>' +
      '<button class="btn ghost big" type="button" data-action="parent-back" data-testid="crypto-blocked-back">' + ICONS.back + '홈으로 돌아가기</button></div>';
  }
  function brokenLockHtml() {
    state.parentShowNav = false;
    return '<div class="screen" data-screen="parent">' + pBackBar("부모 화면 잠금", false) +
      '<div class="center" style="margin-top:8px"><div class="pin-badge amber">' + ICONS.warn + '</div>' +
      '<h2 class="page-title">잠금 정보를 읽을 수 없어요</h2>' +
      '<p class="page-sub">저장된 잠금 정보가 손상되어 확인할 수 없어요.<br>부모 화면을 안전하게 열지 않습니다.</p></div>' +
      '<section class="card"><p class="muted small" data-testid="broken-lock-msg">이 앱의 기록을 되돌리려면 부모님께 확인을 받아 주세요. 앱 기록을 함부로 초기화하면 학습 기록이 사라질 수 있어요.</p></section>' +
      '<button class="btn ghost big" type="button" style="margin-top:12px" data-action="parent-back" data-testid="broken-back">' + ICONS.back + '홈으로 돌아가기</button></div>';
  }
  function adultGateHtml() {
    state.parentShowNav = false;
    var ad = state.adult;
    return '<div class="screen" data-screen="parent">' + pBackBar("부모 화면", true) +
      '<div class="center" style="margin-top:8px"><div class="pin-badge amber">' + ICONS.shield + '</div>' +
      '<h2 class="page-title">어른만 계속할 수 있어요</h2>' +
      '<p class="page-sub">부모님이 계산 문제를 풀어 주세요.<br>처음 PIN을 설정하기 전에 한 번 확인해요.</p></div>' +
      '<section class="card" data-testid="adult-gate">' +
      '<div class="adult-problem" data-testid="adult-problem">' + ad.a + ' × ' + ad.b + ' = ?</div>' +
      '<div class="pin-box active"><input class="adult-input" data-input="adult" data-enter="adult-submit" data-testid="adult-input" type="text" inputmode="numeric" autocomplete="off" value="' + esc(ad.input) + '" aria-label="계산 문제 답"></div>' +
      (ad.error ? pAlert("error", ICONS.xCircle, esc(ad.error), "adult-error") : '') +
      '<p class="muted small" style="margin-top:10px">문제와 답은 저장되지 않아요. 새로고침하면 새 문제가 나와요.</p>' +
      '</section>' +
      '<button class="btn primary big" type="button" style="margin-top:14px" data-action="adult-submit" data-testid="adult-submit">확인</button>' +
      '<button class="btn ghost big" type="button" style="margin-top:10px" data-action="parent-back" data-testid="adult-back">' + ICONS.back + '그만두고 나가기</button>' +
      '</div>';
  }
  function setupHtml() {
    state.parentShowNav = true;
    var s = state.setup;
    var f1 = s.pin1.length < 4;
    var full = s.pin1.length === 4 && s.pin2.length === 4;
    var same = full && s.pin1 === s.pin2;
    var p2Class = same ? "ok" : (!f1 ? "active" : "");
    var p2State = same ? '<span class="pin-state">' + ICONS.check + '같아요</span>' : '';
    return '<div class="screen" data-screen="parent">' + pBackBar("부모 화면", true) +
      '<div class="adult-notice" role="note" data-testid="adult-notice">' + ICONS.shield +
      '<div><strong>잠깐! 부모님이 직접 설정해 주세요.</strong>' +
      '<span>아이는 이 화면을 닫고 나가 주세요.</span>' +
      '<small>왼쪽 위 ← 버튼을 누르면 나갈 수 있어요.</small></div></div>' +
      '<div class="center"><div class="pin-badge">' + ICONS.lock + '</div>' +
      '<h2 class="page-title">부모 화면 잠금</h2>' +
      '<p class="page-sub">처음 부모 탭을 열었어요.<br>아이가 못 열도록 4자리 PIN을 정해 주세요.</p></div>' +
      '<div class="soft-note" data-testid="pin-store-note">' + ICONS.shield + '<span>' + PIN_STORE_NOTE + '</span></div>' +
      '<section class="card">' +
      pPinBox("새 PIN (4자리)", s.pin1.length, { boxClass: f1 ? "active" : "", focus: f1, testid: "setup-pin1" }) +
      pPinBox("새 PIN 확인", s.pin2.length, { boxClass: p2Class, focus: !f1 && !full, stateHtml: p2State, testid: "setup-pin2" }) +
      (same ? '<div class="hint-row ok">' + ICONS.checkCircle + '<span>두 번 입력한 PIN이 같아요.</span></div>' : '') +
      '<div class="hint-row">' + ICONS.info + '<span>1234, 1111처럼 쉬운 숫자는 피해 주세요.</span></div>' +
      (s.error ? pAlert("error", ICONS.xCircle, esc(s.error), "setup-error") : '') +
      '</section>' +
      pKeypad(state.pinBusy) +
      '<button class="btn primary big" type="button" style="margin-top:14px" data-action="setup-submit" data-testid="setup-submit"' + (state.pinBusy ? ' disabled' : '') + '>설정하고 복구 코드 받기</button>' +
      '<p class="muted small center" style="margin-top:10px">다음 화면에서 1회용 복구 코드를 보여 드려요.<br>PIN을 잊었을 때 꼭 필요해요.</p>' +
      '</div>';
  }
  function pinEntryHtml(rec, remaining) {
    state.parentShowNav = false;
    var locked = remaining > 0;
    var head = locked
      ? '<div class="pin-badge amber">' + ICONS.clock + '</div><h2 class="page-title">잠시 동안 잠겼어요</h2><p class="page-sub">부모 화면은 PIN으로 잠겨 있어요.</p>'
      : '<div class="pin-badge">' + ICONS.lock + '</div><h2 class="page-title">부모 PIN을 입력해 주세요</h2><p class="page-sub">부모 화면은 PIN으로 잠겨 있어요.</p>';
    var setAt = rec.setAt ? '<p class="set-at-line" data-testid="set-at-text">' + esc(lockSetAtText(rec)) + '</p>' : '';
    var body = '';
    if (locked) {
      body = pDots(0, { testid: "pin-dots" }) + pLockAlert(rec, remaining);
    } else {
      var err = '';
      if (state.pinWrong) {
        err = pAlert("error", ICONS.xCircle,
          'PIN이 맞지 않아요. 다시 입력해 주세요.' +
          '<small><span class="attempt-pill warn" data-testid="attempts-left">남은 시도 ' + attemptsLeft(rec.failCount) + '회</span></small>' +
          '<small style="display:block">5번 연속 틀리면 30초 동안 잠겨요.</small>', "pin-error");
      }
      body = pDots(state.pinEntry.length, { focus: state.pinEntry.length < 4, testid: "pin-dots" }) + err;
    }
    var clockBack = state.lockClockBack ? '<p class="muted small center" data-testid="clock-back-note" style="margin-top:8px">기기 시계가 바뀐 것 같아요. 잠금은 그대로 유지돼요.</p>' : '';
    return '<div class="screen" data-screen="parent">' + pBackBar("부모 화면 잠금", false) +
      '<div class="center" style="margin-top:8px">' + head + '</div>' + setAt + body +
      pKeypad(locked || state.pinBusy) +
      clockBack +
      '<button class="link-btn" type="button" data-action="recovery-link" data-testid="recovery-link">' + ICONS.key + 'PIN이 기억나지 않아요 · 복구 코드로 열기</button>' +
      (locked ? '' : '<p class="muted small center">5번 연속 틀리면 30초 동안 잠겨요.</p>') +
      '</div>';
  }
  function recovery1Html(rec, remaining) {
    state.parentShowNav = false;
    var locked = remaining > 0;
    var disabled = locked || state.pinBusy;
    return '<div class="screen" data-screen="parent">' + pBackBar("부모 화면 잠금", false) +
      '<h2 class="page-title">PIN 분실 복구</h2>' +
      '<p class="page-sub">복구 코드로 확인한 뒤 새 PIN을 정해요.</p>' +
      '<div class="privacy-note">' + ICONS.shield + '<span>복구 코드로 열어도 다온이의 학습 기록(진도·오답노트·완료)은 그대로 유지돼요.</span></div>' +
      pSteps(["복구 코드", "새 PIN", "새 복구 코드"], ["active", "", ""]) +
      '<section class="card">' +
      '<h3 class="step-heading">1. 복구 코드 입력</h3>' +
      '<p class="muted small" style="margin-bottom:8px">적어 둔 1회용 복구 코드를 입력해 주세요.</p>' +
      '<div class="pin-field"><label>1회용 복구 코드 (8자리)</label>' +
      '<div class="pin-box' + (disabled ? '' : ' active') + '" data-testid="recovery-box">' +
      '<input class="code-input" data-input="recovery-code" data-enter="recovery-submit" data-testid="recovery-input" type="text" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="XXXX-XXXX" maxlength="9" aria-label="1회용 복구 코드 8자리" value="' + esc(formatCodeInput(state.rec1.raw)) + '"' + (disabled ? ' disabled' : '') + '>' +
      '</div></div>' +
      '<div class="hint-row">' + ICONS.info + '<span>4자리-4자리로 입력해요. 헷갈리는 0/O, 1/I/l은 쓰지 않아요.</span></div>' +
      (locked ? pLockAlert(rec, remaining) :
        (state.rec1.error ? pAlert("error", ICONS.xCircle, esc(state.rec1.error), "recovery-error") : '') +
        '<div class="row space attempt-row" style="margin-top:10px"><span class="attempt-pill info" data-testid="attempts-left">남은 입력 기회 ' + attemptsLeft(rec.failCount) + '회</span><span class="muted small">5번 연속 틀리면 30초 잠금</span></div>') +
      '<button class="btn primary big" type="button" style="margin-top:12px" data-action="recovery-submit" data-testid="recovery-submit"' + (disabled ? ' disabled' : '') + '>복구 코드 확인</button>' +
      '</section>' +
      '<section class="card last-resort" style="margin-top:12px" aria-label="최후 수단 안내" data-testid="last-resort">' +
      '<div class="last-resort-head">' + ICONS.warn + '<div><strong>PIN도 복구 코드도 잃어버렸나요?</strong>' +
      '<p class="muted small" data-testid="last-resort-text">이 앱의 안전한 초기화 방법을 준비 중이에요. 브라우저의 \'사이트 데이터 삭제\'는 같은 주소의 다른 앱 기록도 지우니 누르지 마세요. 미리 내보낸 백업 파일을 잘 보관해 두세요.</p></div></div>' +
      '</section>' +
      '</div>';
  }
  function recovery2Html(rec) {
    state.parentShowNav = false;
    var r = state.recNew;
    var f1 = r.pin1.length < 4;
    var full = r.pin1.length === 4 && r.pin2.length === 4;
    var same = full && r.pin1 === r.pin2;
    return '<div class="screen" data-screen="parent">' + pBackBar("부모 화면 잠금", false) +
      '<h2 class="page-title">PIN 분실 복구</h2>' +
      '<p class="page-sub">복구 코드가 확인됐어요. 새 PIN을 정해 주세요.</p>' +
      '<div class="privacy-note">' + ICONS.shield + '<span>복구 코드로 열어도 다온이의 학습 기록(진도·오답노트·완료)은 그대로 유지돼요.</span></div>' +
      pSteps(["복구 코드", "새 PIN", "새 복구 코드"], ["done", "active", ""]) +
      '<section class="card">' +
      '<h3 class="step-heading">2. 새 PIN 정하기</h3>' +
      pPinBox("새 PIN (4자리)", r.pin1.length, { boxClass: f1 ? "active" : "", focus: f1, testid: "rec-pin1" }) +
      pPinBox("새 PIN 확인", r.pin2.length, { boxClass: same ? "ok" : (!f1 ? "active" : ""), focus: !f1 && !full, testid: "rec-pin2" }) +
      '<div class="hint-row">' + ICONS.info + '<span>새 PIN은 지금 PIN과 다르게 정해 주세요. 1234, 1111처럼 쉬운 숫자는 피해 주세요.</span></div>' +
      '<div class="hint-row">' + ICONS.refresh + '<span>새 PIN을 정하고 계속하면 다음 단계에서 새 복구 코드를 한 번 보여 드려요.</span></div>' +
      (r.error ? pAlert("error", ICONS.xCircle, esc(r.error), "rec-pin-error") : '') +
      '</section>' +
      pKeypad(state.pinBusy) +
      '<div class="row" style="margin-top:14px;align-items:stretch">' +
      '<button class="btn ghost" type="button" style="flex:1" data-action="recovery-cancel" data-testid="recovery-cancel">취소</button>' +
      '<button class="btn primary" type="button" style="flex:1.8" data-action="recovery-continue" data-testid="recovery-continue"' + (state.pinBusy ? ' disabled' : '') + '>새 PIN 정하고 계속</button>' +
      '</div>' +
      '<p class="muted small center" style="margin-top:10px">계속하기 전에 나가면 예전 PIN과 예전 복구 코드가 그대로 남아요.</p>' +
      '</div>';
  }
  function pinChangeHtml(rec) {
    state.parentShowNav = false;
    var c = state.change;
    var s1 = c.curOk ? "done" : "active";
    var s2 = (c.curOk && c.n1.length === 4) ? "done" : (c.curOk ? "active" : "");
    var s3 = (c.curOk && c.n1.length === 4) ? "active" : "";
    var curState = c.curOk ? '<span class="pin-state">' + ICONS.check + '확인됐어요</span>' : '';
    var same = c.curOk && c.n1.length === 4 && c.n2.length === 4 && c.n1 === c.n2;
    var ready = c.curOk && c.n1.length === 4 && c.n2.length === 4 && !state.pinBusy;
    return '<div class="screen" data-screen="parent">' + pBackBar("부모 화면", false) +
      '<h2 class="page-title">PIN 변경</h2>' +
      '<p class="page-sub">지금 쓰는 PIN을 확인한 뒤 새 PIN을 정해요.</p>' +
      pSteps(["현재 PIN", "새 PIN", "새 PIN 확인"], [s1, s2, s3]) +
      '<section class="card">' +
      pPinBox("현재 PIN", c.curOk ? 4 : c.cur.length, { boxClass: c.curOk ? "ok" : (c.cur.length ? "active" : ""), focus: !c.curOk && c.cur.length < 4, stateHtml: curState, testid: "change-cur" }) +
      pPinBox("새 PIN (4자리)", c.n1.length, { boxClass: (c.curOk && c.n1.length < 4) ? "active" : "", focus: c.curOk && c.n1.length < 4, testid: "change-new1" }) +
      pPinBox("새 PIN 확인", c.n2.length, { boxClass: same ? "ok" : ((c.curOk && c.n1.length === 4 && c.n2.length < 4) ? "active" : ""), focus: c.curOk && c.n1.length === 4 && c.n2.length < 4, testid: "change-new2" }) +
      '<div class="hint-row">' + ICONS.info + '<span>새 PIN은 지금 PIN과 다르게 정해 주세요. 1234, 1111처럼 쉬운 숫자는 피해 주세요.</span></div>' +
      '<div class="hint-row">' + ICONS.refresh + '<span>PIN을 바꾸면 예전 복구 코드는 쓸 수 없고, 새 복구 코드가 만들어져요.</span></div>' +
      (c.error ? pAlert("error", ICONS.xCircle, esc(c.error), "change-error") : '') +
      '</section>' +
      pKeypad(state.pinBusy) +
      '<div class="row" style="margin-top:14px;align-items:stretch">' +
      '<button class="btn ghost" type="button" style="flex:1" data-action="change-cancel" data-testid="change-cancel">취소</button>' +
      '<button class="btn primary" type="button" style="flex:1.6" data-action="change-submit" data-testid="change-submit"' + (ready ? '' : ' disabled') + '>PIN 바꾸기</button>' +
      '</div></div>';
  }
  function codeDisplayHtml(rec) {
    state.parentShowNav = false;
    var ctx = state.codeContext;
    var title = ctx === "setup" ? "복구 코드가 만들어졌어요" : "새 복구 코드가 만들어졌어요";
    var steps = ctx === "recovery" ? pSteps(["복구 코드", "새 PIN", "새 복구 코드"], ["done", "done", "active"]) : '';
    var note = (ctx === "reissue") ? "PIN을 잊었을 때 이 코드로 새 PIN을 만들 수 있어요." : "PIN을 잊거나 5번 틀려 잠겼을 때 이 코드로 새 PIN을 만들 수 있어요.";
    return '<div class="screen" data-screen="parent">' + steps +
      '<div class="center"><div class="pin-badge green">' + ICONS.key + '</div>' +
      '<h2 class="page-title" data-testid="code-title">' + title + '</h2>' +
      '<p class="page-sub">이 화면을 닫으면 다시 볼 수 없어요.</p></div>' +
      '<section class="card">' +
      '<div class="code-box"><div class="code-label">1회용 복구 코드</div>' +
      '<div class="code-value" data-testid="code-value">' + esc(state.pendingCode) + '</div>' +
      '<div class="code-note">이 화면은 한 번만 보여 드려요.</div></div>' +
      '<p class="muted small" style="margin-top:10px">복구 코드는 8자리(4자리-4자리)이고, 헷갈리기 쉬운 <strong>0/O, 1/I/l</strong>은 쓰지 않아요.</p>' +
      '</section>' +
      '<div class="warn-note" style="margin-top:12px">' + ICONS.warn + '<div><strong>꼭 적어 두세요.</strong> ' + note + '</div></div>' +
      '<div class="check-row' + (state.codeChecked ? ' checked' : '') + '" role="checkbox" aria-checked="' + (state.codeChecked ? 'true' : 'false') + '" tabindex="0" data-action="code-check" data-testid="code-check">' +
      '<span class="check-box">' + ICONS.check + '</span><span>적어 두었어요</span></div>' +
      '<p class="muted small" style="margin-top:6px">위 확인란에 체크해야 아래 버튼이 켜져요.</p>' +
      '<button class="btn primary big" type="button" style="margin-top:12px" data-action="code-done" data-testid="code-done"' + (state.codeChecked ? '' : ' disabled') + '>부모 화면 열기</button>' +
      '<p class="muted small center" style="margin-top:10px">부모 화면의 \'복구 코드 다시 만들기\'로 언제든 새 코드를 만들 수 있어요.</p>' +
      '</div>';
  }

  function parentGateHtml() {
    state.parentShowNav = false;
    if (!cryptoAvailable()) return cryptoBlockedHtml();
    var lockRes = loadLockAndTouch();
    if (lockRes.status === "broken") return brokenLockHtml();
    if (lockRes.status === "none") {
      if (!state.adultVerified) { if (!state.adult.a) newAdultProblem(); return adultGateHtml(); }
      return setupHtml();
    }
    var rec = lockRes.rec;
    if (rec.lockUntil) {
      var remNow = computeLockRemaining(rec);
      if (remNow <= 0) {
        rec.lockUntil = 0; rec.lockStartedAt = 0; rec.lockDurationMs = 0;
        saveLock(rec);
        state.lockMonoBase = null; state.lockRemaining = null; state.lockTimerNeeded = false;
      } else {
        state.lockRemaining = remNow;
      }
    }
    var remaining = rec.lockUntil ? (state.lockRemaining || 0) : 0;
    if (state.parentFlow === "codeDisplay" && state.pendingCode) return codeDisplayHtml(rec);
    if (!state.parentUnlocked) {
      if (state.parentFlow === "recovery2" && remaining <= 0) return recovery2Html(rec);
      if (state.parentFlow === "recovery1" || (state.parentFlow === "recovery2" && remaining > 0)) {
        if (remaining > 0) state.lockTimerNeeded = true;
        return recovery1Html(rec, remaining);
      }
      if (remaining > 0) { state.lockTimerNeeded = true; return pinEntryHtml(rec, remaining); }
      return pinEntryHtml(rec, 0);
    }
    if (state.parentFlow === "pinChange") return pinChangeHtml(rec);
    state.parentShowNav = true;
    return parentScreenHtml(rec);
  }

  // ---------- 부모 화면: 80% 통과 게이트 · 약점 보강 카드 (v1.6)
  function catAccuracy(rec, category) {
    var t = 0, c = 0;
    rec.attempts.forEach(function (a) { if (a.category === category && a.mode !== "test") { t++; if (a.correct) c++; } });
    return { total: t, correct: c, rate: pct(c, t) };
  }
  function masteryTagStats(rec) {
    var by = {}, cleared = (rec.mastery && rec.mastery.clearedAt) || 0;
    rec.attempts.forEach(function (a) {
      if (a.mode === "test") return;
      if (cleared && (a.ts || 0) <= cleared) return;
      var q = state.byId[a.questionId];
      var tag = (q && q.skillTag) || a.skillTag;
      if (!tag) return;
      if (!by[tag]) by[tag] = { tag: tag, total: 0, correct: 0 };
      by[tag].total++;
      if (a.correct) by[tag].correct++;
    });
    return Object.keys(by).map(function (k) { var x = by[k]; x.rate = pct(x.correct, x.total); return x; })
      .sort(function (a, b) { return (a.rate - b.rate) || (b.total - a.total); });
  }
  function masteryCardHtml(recD, settings) {
    var m = recD.mastery || emptyMastery();
    var passedStagesInUnit = function (u) {
      var n = 0;
      for (var s = 0; s < MATH_STAGES.length; s++) if (m.math.stagePassed[u + "#" + s]) n++;
      return n;
    };
    var curUnit = m.math.done ? UNITS[UNITS.length - 1] : m.math.cursor;
    var st = MATH_STAGES[m.math.stage] || MATH_STAGES[0];
    var curStages = m.math.done ? MATH_STAGES.length : passedStagesInUnit(curUnit);
    var mathCursorText = m.math.done ? "수학 6단원 모두 통과 — 전체 복습" : (curUnit + " · " + (m.math.stage + 1) + "차시 " + st.label + " · 이 단원 20칸 중 " + (curStages * GATE.total) + "칸 통과");
    var engCursorText = m.english.cursor + " · 통과한 유형 " + Object.keys(m.english.passed).length + "/" + ENG_TYPES.length;
    var gateBlock = function (subject) {
      var g = m[subject].gate;
      if (!g) return '<div class="gate-none muted small" data-testid="' + subject + '-gate-none">재도전 중인 차시가 없어요.</div>';
      var stageTxt = subject === "math" ? ((MATH_STAGES[g.stage] || MATH_STAGES[0]).label + " (" + (g.stage + 1) + "차시)") : engTypeFor(g.scope).title;
      var last = g.last || {};
      var p = last.total ? pct(last.correct, last.total) : 0;
      var chips = (g.weakTags || []).map(function (t) {
        return '<span class="badge weak" data-testid="' + subject + '-gate-weaktag">' + esc(skillName(t)) + '</span>';
      }).join(" ");
      var unitWord = subject === "math" ? "단원" : "유형";
      return '<div class="gate-status" data-testid="' + subject + '-gate-status">' +
        '<div class="gate-status-top"><span class="badge retry">한 번 더 도전 중</span><strong>' + esc(g.scope) + ' · ' + esc(stageTxt) + '</strong></div>' +
        '<div class="gate-status-meta" data-testid="' + subject + '-gate-meta">연속 ' + g.missStreak + '회 · 지난 정답률 ' + (last.correct || 0) + '/' + (last.total || 0) + ' (' + p + '%)' + (g.since ? ' · ' + esc(g.since) + '부터' : '') + '</div>' +
        (chips ? '<div class="gate-status-weak">약점 소주제: ' + chips + '</div>' : '') +
        (g.missStreak >= 3 ? '<div class="gate-alert" data-testid="' + subject + '-gate-alert">' + ICONS.info + '<span>3회 연속 한 번 더 도전 중이에요. 부모님이 다음 ' + unitWord + '을 열어 줄 수 있어요.</span></div>' +
          '<button class="btn primary small" type="button" data-action="open-next-unit" data-subject="' + subject + '" data-testid="open-next-unit' + (subject === "math" ? "" : "-english") + '">' + ICONS.flag + (subject === "math" ? "다음 단원 열기" : "다음 유형 열기") + '</button>' : '') +
        '</div>';
    };
    var unitRows = UNITS.map(function (u, i) {
      var n = passedStagesInUnit(u);
      var acc = catAccuracy(recD, unitCategory(u));
      var tries = m.math.passed[u] ? m.math.passed[u].tries : null;
      var dots = [0, 1, 2, 3].map(function (s) {
        var pr = m.math.stagePassed[u + "#" + s];
        return '<span class="stage-dot' + (pr ? " done" : "") + '" title="' + (s + 1) + '차시' + (pr ? ' 통과' : '') + '"></span>';
      }).join("");
      var isCur = (!m.math.done && m.math.cursor === u);
      return '<div class="unit-prog' + (isCur ? " current" : "") + '" data-testid="unit-progress-' + i + '">' +
        '<div class="unit-prog-top"><strong>' + esc(u) + '</strong>' + (m.math.passed[u] ? '<span class="badge done">통과' + (m.math.passed[u].forced ? ' · 부모' : '') + '</span>' : '') + '</div>' +
        '<div class="unit-prog-meta"><span class="stage-dots">' + dots + '</span><span>' + n + '/4차시 · ' + (n * GATE.total) + '/20칸' + (acc.total ? ' · 정답률 ' + acc.rate + '%' : '') + (tries ? ' · 시도 ' + tries + '회' : '') + '</span></div></div>';
    }).join("");
    var engRows = ENG_TYPES.map(function (t, i) {
      var done = !!m.english.passed[t.category];
      var acc = catAccuracy(recD, t.category);
      return '<div class="unit-prog' + ((m.english.cursor === t.category && !done) ? " current" : "") + '" data-testid="eng-progress-' + i + '">' +
        '<div class="unit-prog-top"><strong>' + esc(t.category) + '</strong>' + (done ? '<span class="badge done">통과' + (m.english.passed[t.category].forced ? ' · 부모' : '') + '</span>' : '') + '</div>' +
        '<div class="unit-prog-meta">' + (done ? esc(m.english.passed[t.category].at) + ' 통과 · 시도 ' + m.english.passed[t.category].tries + '회' : '아직') + (acc.total ? ' · 정답률 ' + acc.rate + '%' : '') + '</div></div>';
    }).join("");
    var tagStats = masteryTagStats(recD);
    var tagRows = tagStats.slice(0, 6).map(function (s, i) {
      return '<div class="weak-row" data-testid="weak-tag-row-' + i + '" data-tag="' + esc(s.tag) + '">' +
        '<div class="weak-top"><span class="weak-name">' + esc(skillName(s.tag)) + '</span>' +
        '<span class="weak-stat">' + s.correct + '/' + s.total + ' (' + s.rate + '%)</span></div>' +
        '<div class="bar ' + (s.rate >= 70 ? '' : 'red') + '"><div class="fill" style="width:' + s.rate + '%"></div></div></div>';
    }).join("") || '<p class="muted small" data-testid="weak-tag-empty">아직 소주제별 기록이 없어요.</p>';
    return '<section class="card mastery-card" data-testid="mastery-card">' +
      '<h3 style="font-size:18px;margin-bottom:6px">80% 통과 · 약점 보강</h3>' +
      '<p class="muted small">5문제 중 4문제(80%) 이상 맞히면 다음 차시가 열려요. 수학은 6단원 × 4차시(단원당 20칸), 영어는 4유형 순환으로 이어져요.</p>' +
      '<div class="mastery-cursor" data-testid="math-cursor"><span class="subject-chip math">수학</span><strong>' + esc(mathCursorText) + '</strong></div>' +
      '<div class="bar blue" style="margin:6px 0 10px"><div class="fill" style="width:' + (curStages / MATH_STAGES.length * 100) + '%"></div></div>' +
      gateBlock("math") +
      '<div class="mastery-cursor" data-testid="english-cursor"><span class="subject-chip english">영어</span><strong>' + esc(engCursorText) + '</strong></div>' +
      gateBlock("english") +
      '<div class="mastery-actions">' +
      '<button class="btn ghost small" type="button" data-action="clear-weak" data-testid="clear-weak-btn">' + ICONS.refresh + '약점 기록 지우기</button>' +
      '<label class="toggle-row"><span class="toggle-wrap"><input type="checkbox" class="toggle-input" data-change="auto-progress" data-testid="auto-progress-toggle"' + (settings.daonMath.autoProgress ? ' checked' : '') + '><span class="toggle-track" aria-hidden="true"><span class="toggle-thumb"></span></span></span><span>80% 통과 잠금 사용</span></label>' +
      '</div>' +
      '<h4 class="mastery-sub">단원별 차시 · 통과율</h4><div data-testid="unit-progress-list">' + unitRows + '<div class="eng-progress" data-testid="eng-progress-list">' + engRows + '</div></div>' +
      '<h4 class="mastery-sub">약점 소주제</h4><div data-testid="weak-tag-stats">' + tagRows + '</div>' +
      '</section>';
  }

  function parentScreenHtml(rec) {
    var settings = loadSettings();
    var statsCards = ["daon"].map(function (id) {
      var c = CHILDREN[id];
      var rec = loadRecords(id);
      var st = collectStats(rec);
      var acc = st.total ? pct(st.correct, st.total) + "%" : "기록 없음";
      var weak = st.categories.slice(0, 3).map(function (cat) {
        return '<span class="badge tag">' + esc(cat.category) + ' ' + pct(cat.correct, cat.total) + '%</span>';
      }).join(" ") || '<span class="muted small">아직 약점 기록이 없어요</span>';
      return '<article class="card child-stat-card" data-testid="parent-' + id + '-stats">' +
        '<div class="child-head"><span class="child-avatar ' + id + '" style="width:42px;height:42px;border-radius:14px"><img src="assets/cat/cat_default.webp" alt="" width="42" height="42"></span>' +
        '<div><strong>' + esc(c.name) + '</strong><div class="muted small">' + esc(c.label) + ' · 하루 ' + c.minutes + '분</div></div></div>' +
        '<div class="stat-grid"><div class="stat-box"><strong data-testid="parent-' + id + '-accuracy">' + acc + '</strong><span>전체 정답률</span></div>' +
        '<div class="stat-box"><strong>' + (st.total ? fmtDuration(st.timeSec) : "-") + '</strong><span>총 풀이 시간</span></div>' +
        '<div class="stat-box"><strong>' + st.total + '문제</strong><span>푼 문제 수</span></div>' +
        '<div class="stat-box"><strong>' + Object.keys(rec.wrong).filter(function (k) { return !rec.wrong[k].resolved; }).length + '개</strong><span>다시 풀 오답</span></div></div>' +
        '<div style="margin-top:10px"><div class="muted small" style="margin-bottom:4px;font-weight:700">약점 유형</div>' + weak + '</div>' +
        '</article>';
    }).join("");
    var plan = settings.daonMath.weekPlan;
    var unitOptions = function (selected) {
      return UNITS.map(function (u) { return '<option value="' + esc(u) + '"' + (u === selected ? " selected" : "") + '>' + esc(u) + '</option>'; }).join("");
    };
    var planRows = ["mon", "tue", "wed", "thu"].map(function (d, i) {
      return '<label><span>' + DAY_KO[d] + '요일</span><select class="select" data-change="day-unit" data-day="' + d + '" data-testid="plan-' + d + '">' + unitOptions(plan[d]) + '</select></label>';
    }).join("");
    return '<div class="screen" data-screen="parent">' + pBackBar("부모 화면", true) +
      '<h2 class="page-title">부모 화면</h2>' +
      '<p class="page-sub">다온이의 학습 현황을 보고, 수학 진도를 바꿀 수 있어요.</p>' +
      '<section class="card" data-testid="lock-card" aria-label="부모 탭 잠금 관리">' +
      '<div class="lock-toolbar">' +
      '<button class="btn ghost small" type="button" data-action="open-pin-change" data-testid="btn-pin-change">' + ICONS.pencil + 'PIN 변경</button>' +
      '<button class="btn primary small" type="button" data-action="lock-now" data-testid="btn-lock-now">' + ICONS.lock + '지금 잠그기</button>' +
      '<button class="btn ghost small wide" type="button" data-action="reissue-code" data-testid="btn-reissue-code">' + ICONS.refresh + '복구 코드 다시 만들기</button>' +
      '</div>' +
      '<p class="muted small" style="margin-top:8px">PIN을 잊었을 때를 대비해 <strong>기록 내보내기</strong>로 가끔 백업해 두세요.</p>' +
      (rec && rec.setAt ? '<p class="set-at-line" data-testid="set-at-text">' + esc(lockSetAtText(rec)) + '</p>' : '') +
      '</section>' +
      '<div class="privacy-note" style="margin-top:12px" data-testid="privacy-note">' + ICONS.shield + '<span>' + esc(parentPrivacyText()) + '</span></div>' +
      '<h3 class="section-title" style="margin-top:4px">다온이 학습 현황</h3>' +
      '<div class="parent-grid">' + statsCards + '</div>' +
      '<h3 class="section-title">80% 통과 · 약점 보강</h3>' +
      masteryCardHtml(loadRecords("daon"), settings) +
      '<h3 class="section-title">다온 수학 진도 설정</h3>' +
      '<section class="card" data-testid="daon-math-settings">' +
      '<label style="display:flex;align-items:center;gap:10px;font-weight:700;font-size:16px"><span style="width:88px;flex:none">현재 학습 단원</span>' +
      '<select class="select" data-change="current-unit" data-testid="current-unit">' + unitOptions(settings.daonMath.currentUnit) + '</select></label>' +
      '<p class="muted small" style="margin-top:8px">현재 단원을 바꾸면 월~목요일 진도가 모두 그 단원으로 바뀌어요. 위의 <strong>80% 통과 잠금 사용</strong>이 켜져 있으면 통과한 차시·단원을 따라 자동으로 넘어가고, 끄면 아래 요일별 단원대로 움직여요.</p>' +
      '<div class="unit-selects" data-testid="week-plan">' + planRows + '</div>' +
      '<p class="muted small" style="margin-top:10px">금요일은 오답 재도전, 토요일은 주간 미니테스트, 일요일은 쉬는 날이에요.</p>' +
      '</section>' +
      '<h3 class="section-title" data-testid="sync-title">☁️ 가족 진도 연동</h3>' +
      syncCardHtml() +
      '<h3 class="section-title">기록 내보내기 · 불러오기</h3>' +
      '<section class="card" data-testid="io-card">' +
      '<p class="muted small">다온이의 학습 기록과 부모 설정을 JSON 파일로 저장하거나, 저장한 파일을 불러와 되돌릴 수 있어요.</p>' +
      '<div class="io-row">' +
      '<button class="btn soft" data-action="export" data-testid="export-btn">' + ICONS.download + '내보내기</button>' +
      '<label class="btn ghost file-btn">' + ICONS.upload + '불러오기<input type="file" accept="application/json,.json" data-change="import-file" data-testid="import-input" style="position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer"></label>' +
      '</div></section></div>';
  }

  function navHtml() {
    var tabs = [
      { id: "home", label: "홈", icon: "home" },
      { id: "wrong", label: "오답노트", icon: "note" },
      { id: "report", label: "내 기록", icon: "chart" }
    ];
    return '<nav class="bottom-nav" data-testid="bottom-nav">' + tabs.map(function (t) {
      return '<button class="nav-btn' + (state.tab === t.id ? " active" : "") + '" data-action="go-tab" data-tab="' + t.id + '" data-testid="nav-' + t.id + '">' + ICONS[t.icon] + '<span>' + t.label + '</span></button>';
    }).join("") + '</nav>';
  }

  function modalHtml() {
    if (!state.modal) return "";
    var m = state.modal;
    return '<div class="modal-backdrop" data-testid="modal"><div class="modal" role="dialog" aria-modal="true">' +
      '<h3>' + esc(m.title) + '</h3><p>' + esc(m.body) + '</p>' +
      '<div class="modal-actions"><button class="btn ghost" data-action="modal-cancel" data-testid="modal-cancel">' + esc(m.cancelText) + '</button>' +
      '<button class="btn ' + (m.danger ? "danger" : "primary") + '" data-action="modal-confirm" data-testid="modal-confirm">' + esc(m.confirmText) + '</button></div></div></div>';
  }

  function render() {
    var root = document.getElementById("app");
    if (!root) return;
    var screenHtml;
    state.lockTimerNeeded = false;
    if (state.screen === "concept") {
      state.parentShowNav = false;
      screenHtml = conceptScreenHtml();
    } else if (state.screen === "session") {
      state.parentShowNav = false;
      screenHtml = sessionScreenHtml();
    } else if (state.screen === "result") {
      state.parentShowNav = false;
      screenHtml = resultScreenHtml();
    } else if (state.screen === "wrong") {
      state.parentShowNav = false;
      screenHtml = wrongScreenHtml();
    } else if (state.screen === "report") {
      state.parentShowNav = false;
      screenHtml = reportScreenHtml();
    } else if (state.screen === "parent") {
      screenHtml = parentGateHtml();
    } else {
      state.parentShowNav = false;
      screenHtml = homeScreenHtml();
    }
    var showNav = state.child && (["home", "wrong", "report"].indexOf(state.screen) >= 0);
    var sheetHtml = state.screen === "session" ? conceptSheetHtml() : "";
    root.innerHTML = '<div class="app-shell" id="shell">' + screenHtml + (showNav ? navHtml() : "") + '</div>' +
      sheetHtml + modalHtml() + (state.toastMsg ? '<div class="toast" role="status" data-testid="toast">' + esc(state.toastMsg) + '</div>' : "");
    if (state.lockTimerNeeded) startLockTimer(); else stopLockTimer();
  }

  function lockTick() {
    var res = loadLockRaw();
    if (res.status !== "ok" || !res.rec.lockUntil) { stopLockTimer(); return; }
    var rec = res.rec;
    var rem = computeLockRemaining(rec);
    if (rem <= 0) {
      rec.lockUntil = 0; rec.lockStartedAt = 0; rec.lockDurationMs = 0;
      saveLock(rec);
      state.lockMonoBase = null; state.lockRemaining = null; state.lockTimerNeeded = false;
      stopLockTimer();
      if (state.screen === "parent") render();
      return;
    }
    state.lockRemaining = rem;
    var nodes = document.querySelectorAll('[data-testid="lock-timer"]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = fmtLockTimer(rem);
  }

  // ============================================================ 동작들
  // v9: 시작하기 직행 — 수학·영어 과제는 개념 화면 대신 오늘 단원의 하늘냥 음성·판서 강의를 바로 연다.
  //  opts.direct: "quiz" → 강의에서 '문제로 가기/문제 풀기'로 돌아옴 (개념 건너뛰고 바로 startProblems())
  //               "concept" → 강의에서 '개념 다시 보기'/뒤로 돌아옴 (글로 된 개념 화면)
  function startTask(taskKey, opts) {
    opts = opts || {};
    var now = new Date();
    var tasks = getTasks(state.child, now);
    var task = null;
    for (var i = 0; i < tasks.length; i++) if (tasks[i].key === taskKey) task = tasks[i];
    if (!task) { toast("오늘은 이 학습이 없어요."); return; }
    var s = buildSession(state.child, task, now);
    if (!s) { toast("풀 문제를 찾지 못했어요."); return; }
    // 금요일 오답 재도전·토요일 미니테스트는 개념·강의 없이 문제로 바로 간다.
    var toProblems = (opts.direct === "quiz") || (opts.direct !== "concept" && (task.key === "test" || !!task.retry));
    if (toProblems) {
      state.conceptTab = null;
      state.conceptSlide = 0;
      state.session = s;
      startProblems();
      return;
    }
    if (opts.direct !== "concept") {
      var lec = taskDirectVoice(task);
      if (lec) { openVoice(lec, task.key, fmtDate(now), "start"); return; }
    }
    enterConceptStep(s);
  }

  function selectChoice(idx) {
    var s = state.session;
    if (!s || s.checked) return;
    s.selected = idx;
    render();
  }

  function checkAnswer() {
    var s = state.session;
    if (!s || s.checked || s.selected === null) return;
    var item = s.questions[s.index];
    var q = item.q;
    var correct = s.selected === q.answerIndex;
    var timeSec = Math.max(1, Math.round((Date.now() - s.qStartedAt) / 1000));
    s.checked = true;
    s.lastCorrect = correct;
    s.feedbackMsg = correct ? ENCOURAGE_OK[hashStr(q.id + s.index) % ENCOURAGE_OK.length] : ENCOURAGE_NO[hashStr(q.id + s.index) % ENCOURAGE_NO.length];
    s.answers.push({ q: q, correct: correct, timeSec: timeSec, mode: item.mode });
    var rec = loadRecords(state.child);
    rec.attempts.push({
      ts: Date.now(), date: s.dateKey, weekday: dayIndexFromDate(new Date(parseDateKey(s.dateKey))),
      subject: q.subject, category: q.category, unit: q.unit || null, level: q.level,
      questionId: q.id, correct: correct, timeSec: timeSec, mode: item.mode
    });
    if (rec.attempts.length > 3000) rec.attempts = rec.attempts.slice(-3000);
    if (correct) {
      if (rec.wrong[q.id] && !rec.wrong[q.id].resolved) {
        rec.wrong[q.id].resolved = true;
        rec.wrong[q.id].resolvedAt = Date.now();
      }
    } else {
      var w = rec.wrong[q.id] || { questionId: q.id, wrongCount: 0, firstWrongAt: Date.now() };
      w.subject = q.subject;
      w.category = q.category;
      w.unit = q.unit || null;
      w.level = q.level;
      w.wrongCount = (w.wrongCount || 0) + 1;
      w.lastWrongAt = Date.now();
      w.resolved = false;
      w.resolvedAt = null;
      rec.wrong[q.id] = w;
    }
    saveRecords(state.child, rec);
    state.records = rec;
    render();
    // v8: 채점 뒤 '다음 문제' 버튼이 화면 안에 들어오도록 (숨은 '정답 확인' 자리를 지나 바로)
    var nextBtnEl = document.querySelector('[data-testid="btn-next"]');
    if (nextBtnEl && !nextBtnEl.hidden) { try { nextBtnEl.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
  }

  function parseDateKey(dk) {
    var p = String(dk).split("-");
    return new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
  }

  function nextQuestion() {
    var s = state.session;
    if (!s || !s.checked) return;
    if (s.index + 1 < s.questions.length) {
      s.index += 1;
      s.selected = null;
      s.checked = false;
      s.qStartedAt = Date.now();
      render();
    } else {
      finishSession();
    }
  }

  // ---------- 80% 게이트 판정 (v1.6)
  function computeWeakTags(answers) {
    var byTag = {}, order = [];
    answers.filter(function (a) { return !a.correct; }).forEach(function (a) {
      var tag = a.q.skillTag || null;
      if (!tag) return;
      if (!byTag[tag]) { byTag[tag] = { tag: tag, count: 0, maxLevel: 0, first: order.length }; order.push(tag); }
      byTag[tag].count++;
      byTag[tag].maxLevel = Math.max(byTag[tag].maxLevel, a.q.level || 0);
    });
    // 틀린 개수 → 높은 레벨 → 먼저 나온 순으로 정렬해 최대 3개
    return order.map(function (t) { return byTag[t]; })
      .sort(function (a, b) { return (b.count - a.count) || (b.maxLevel - a.maxLevel) || (a.first - b.first); })
      .slice(0, 3).map(function (x) { return x.tag; });
  }

  function judgeGate(rec, s, total, correct) {
    var subject = s.subject;
    var m = rec.mastery[subject];
    var scope = s.gateScope;
    var stage = subject === "math" ? (isInt(s.gateStage) ? s.gateStage : 0) : 0;
    var today = s.dateKey;
    var lastSameDay = !!(m.last && m.last.date === today && m.last.scope === scope && (subject !== "math" || m.last.stage === stage));
    if (lastSameDay) {
      // 같은 날 첫 완료 결과로 1회만 판정 — 다시 풀기는 연습
      return { judged: false, practice: true, passed: !!m.last.passed, total: total, correct: correct, weakTags: [], passNum: Math.ceil(total * 4 / 5), scope: scope, scopeName: subject === "math" ? unitCategory(scope) : scope, stage: stage, stageLabel: subject === "math" ? (MATH_STAGES[stage] || MATH_STAGES[0]).label : "", subject: subject };
    }
    var weakTags = computeWeakTags(s.answers);
    var wrongIds = s.answers.filter(function (a) { return !a.correct; }).map(function (a) { return a.q.id; });
    var pass = isGatePass(correct, total);
    var prev = m.gate;
    var sameScope = !!(prev && prev.scope === scope && (subject !== "math" || prev.stage === stage));
    var tries = (sameScope ? (prev.missStreak || 0) : 0) + 1;
    m.last = { date: today, scope: scope, stage: stage, total: total, correct: correct, passed: pass, forced: false, wrongIds: wrongIds, weakTags: weakTags };
    m.weakTags = weakTags;
    var info = {
      judged: true, practice: false, passed: pass, total: total, correct: correct, weakTags: weakTags,
      passNum: Math.ceil(total * 4 / 5),
      scope: scope, scopeName: subject === "math" ? unitCategory(scope) : scope, stage: stage,
      stageLabel: subject === "math" ? (MATH_STAGES[stage] || MATH_STAGES[0]).label : "",
      subject: subject, missStreak: pass ? 0 : tries, tries: tries, next: "", nextUnit: null
    };
    if (pass) {
      m.gate = null;
      if (subject === "math") {
        m.stagePassed[scope + "#" + stage] = { at: today, tries: tries, forced: false };
        if (stage >= MATH_STAGES.length - 1) {
          m.passed[scope] = { at: today, tries: tries, forced: false };
          m.advance = { date: today, unit: scope, nextUnit: true, tries: tries };
          var ui = UNITS.indexOf(scope);
          if (ui >= 0 && ui + 1 < UNITS.length) { info.next = "unit"; info.nextUnit = UNITS[ui + 1]; }
          else info.next = "done";
        } else {
          m.advance = { date: today, nextStage: stage + 1, tries: tries };
          info.next = "stage";
        }
      } else {
        m.passed[scope] = { at: today, tries: tries, forced: false };
        m.advance = { date: today, scope: scope, tries: tries };
        info.next = "english";
      }
    } else {
      m.gate = { scope: scope, stage: stage, weakTags: weakTags, missStreak: tries, since: (sameScope && prev.since) ? prev.since : today, last: { date: today, scope: scope, stage: stage, total: total, correct: correct, passed: false, wrongIds: wrongIds, weakTags: weakTags } };
      info.next = "retry";
      info.missStreak = tries;
    }
    return info;
  }

  function finishSession() {
    stopTimer();
    var s = state.session;
    if (!s) return;
    var rec = loadRecords(state.child);
    if (s.taskKey !== "retry") {
      rec.completed[s.dateKey] = rec.completed[s.dateKey] || {};
      rec.completed[s.dateKey][s.taskKey] = true;
    }
    var total = s.questions.length;
    var correct = s.answers.filter(function (a) { return a.correct; }).length;
    var gateInfo = null;
    if (s.gated && (s.subject === "math" || s.subject === "english")) {
      gateInfo = judgeGate(rec, s, total, correct);
      if (gateInfo && gateInfo.judged) {
        var st = loadSettings();
        syncSettingsToCursor(st, rec.mastery);
        saveSettings(st);
      }
    }
    saveRecords(state.child, rec);
    state.records = loadRecords(state.child);
    if (syncState.key) syncNow();   // 세션 끝 — 오늘 한 세트 결과를 바로 올림
    var levels = { 1: { c: 0, t: 0 }, 2: { c: 0, t: 0 }, 3: { c: 0, t: 0 }, 4: { c: 0, t: 0 } };
    s.answers.forEach(function (a) {
      levels[a.q.level].t += 1;
      if (a.correct) levels[a.q.level].c += 1;
    });
    var timeSec = s.answers.reduce(function (x, a) { return x + a.timeSec; }, 0);
    state.result = { child: s.child, taskKey: s.taskKey, subject: s.subject, title: s.title, total: total, correct: correct, levels: levels, timeSec: timeSec, gate: gateInfo, bonus: !!s.bonus || s.taskKey === "retry" || s.taskKey === "test" };
    state.session = null;
    state.screen = "result";
    render();
    try { window.scrollTo(0, 0); } catch (e) { /* ignore */ }
  }

  function forceOpenNext(subj) {
    var rec = loadRecords(state.child);
    var m = rec.mastery[subj];
    var g = m.gate;
    if (!g) { state.modal = null; modalConfirmCb = null; render(); return; }
    var today = fmtDate(new Date());
    var stage = subj === "math" ? (isInt(g.stage) ? g.stage : 0) : 0;
    var tries = (g.missStreak || 0) + 1;
    m.last = { date: today, scope: g.scope, stage: stage, total: (g.last && g.last.total) || 0, correct: (g.last && g.last.correct) || 0, passed: true, forced: true, wrongIds: (g.last && g.last.wrongIds) || [], weakTags: g.weakTags || [] };
    m.gate = null;
    m.advance = null;
    if (subj === "math") {
      m.stagePassed[g.scope + "#" + stage] = { at: today, tries: tries, forced: true };
      if (stage >= MATH_STAGES.length - 1) {
        m.passed[g.scope] = { at: today, tries: tries, forced: true };
        var idx = UNITS.indexOf(g.scope);
        if (idx >= 0 && idx + 1 < UNITS.length) { m.cursor = UNITS[idx + 1]; m.stage = 0; }
        else { m.done = true; }
      } else {
        m.stage = stage + 1;
      }
    } else {
      m.passed[g.scope] = { at: today, tries: tries, forced: true };
      var ei = 0;
      for (var i = 0; i < ENG_TYPES.length; i++) if (ENG_TYPES[i].category === g.scope) ei = i;
      m.cursor = ENG_TYPES[(ei + 1) % ENG_TYPES.length].category;
    }
    var st = loadSettings();
    syncSettingsToCursor(st, rec.mastery);
    saveSettings(st);
    saveRecords(state.child, rec);
    state.records = rec;
    state.modal = null;
    modalConfirmCb = null;
    toast(subj === "math" ? "다음 차시·단원을 열었어요." : "다음 유형을 열었어요.");
  }

  function clearWeakRecords() {
    var rec = loadRecords(state.child);
    var m = rec.mastery;
    m.math.weakTags = [];
    m.english.weakTags = [];
    if (m.math.gate) m.math.gate.weakTags = [];
    if (m.english.gate) m.english.gate.weakTags = [];
    if (m.math.last) m.math.last.weakTags = [];
    if (m.english.last) m.english.last.weakTags = [];
    m.clearedAt = Date.now();
    saveRecords(state.child, rec);
    state.records = rec;
    state.modal = null;
    modalConfirmCb = null;
    toast("약점 기록을 지웠어요.");
  }

  function applyUnitChange(unit) {
    var s = loadSettings();
    s.daonMath.currentUnit = unit;
    s.daonMath.weekPlan = { mon: unit, tue: unit, wed: unit, thu: unit };
    saveSettings(s);
    var rec = loadRecords(state.child);
    var m = rec.mastery;
    m.math.cursor = unit; m.math.stage = 0; m.math.gate = null; m.math.advance = null; m.math.done = false; m.math.initialized = true;
    saveRecords(state.child, rec);
    state.records = rec;
    toast("현재 단원을 '" + unit + "'으로 바꿨어요.");
  }

  function retryQuestions(ids) {
    var s = buildRetrySession(state.child, ids);
    if (!s) { toast("다시 풀 문제를 찾지 못했어요."); return; }
    enterConceptStep(s);
  }

  // ---------- 한 입 개념 → 문제 풀이 흐름 (v1.5)
  function enterConceptStep(s) {
    stopTimer();
    state.session = s;
    var cats = conceptCategoriesForSession(s);
    state.conceptTab = cats[0] || null;
    state.conceptSheet = null;
    state.conceptSlide = 0;
    state.screen = "concept";
    scrollScreenTop();
    render();
  }
  function startProblems() {
    var s = state.session;
    if (!s) return;
    s.startedAt = Date.now();   // 개념을 읽은 시간은 풀이 시간에 넣지 않아요
    s.qStartedAt = Date.now();
    s.elapsedSec = 0;
    state.conceptSheet = null;
    state.screen = "session";
    scrollScreenTop();
    startTimer();
    render();
  }
  function openConceptSheet() {
    var s = state.session;
    if (!s) return;
    var item = s.questions[s.index];
    if (!item) return;
    state.conceptSlide = 0;
    state.conceptSheet = { category: item.q.category };
    render();
  }
  function closeConceptSheet() {
    if (!state.conceptSheet) return;
    state.conceptSheet = null;
    render();
  }

  function toggleDone(taskKey) {
    var rec = loadRecords(state.child);
    var dk = fmtDate(new Date());
    rec.completed[dk] = rec.completed[dk] || {};
    rec.completed[dk][taskKey] = !rec.completed[dk][taskKey];
    saveRecords(state.child, rec);
    state.records = rec;
    render();
  }

  function goTab(tab) {
    stopTimer();
    state.session = null;
    state.conceptSheet = null;
    if (tab !== "parent") resetParentTransient(); // 부모 화면을 벗어나면 즉시 재잠금
    state.tab = tab;
    state.screen = tab;
    scrollScreenTop();
    render();
  }

  // 부모 화면은 다온 홈 상단의 '부모 화면' 버튼으로만 들어가고, 나올 때는 다온 홈으로 돌아가며 즉시 다시 잠근다.
  function goMainFromParent() {
    stopTimer();
    resetParentTransient();
    state.session = null;
    state.conceptSheet = null;
    state.screen = "home";
    state.tab = "home";
    scrollScreenTop();
    render();
  }

  // ---------- 내보내기 / 불러오기
  function exportData() {
    var payload = {
      app: "daily-study", version: 1, exportedAt: new Date().toISOString(),
      keys: {
        "daily_study_daon_records": loadRecords("daon"),
        "daily_study_parent_settings": loadSettings()
      }
    };
    var text = JSON.stringify(payload, null, 1);
    try {
      var blob = new Blob([text], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "daily-study-records-" + fmtDate(new Date()) + ".json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 3000);
      toast("기록 파일을 내려받았어요.");
    } catch (e) {
      toast("내보내기에 실패했어요.");
    }
  }

  function validateImport(data) {
    if (!data || typeof data !== "object" || data.app !== "daily-study" || !data.keys || typeof data.keys !== "object") return "매일 학습 기록 파일이 아니에요.";
    var kids = ["daily_study_daon_records"];
    for (var i = 0; i < kids.length; i++) {
      var r = data.keys[kids[i]];
      if (!r || typeof r !== "object" || !Array.isArray(r.attempts) || typeof r.wrong !== "object" || r.wrong === null || typeof r.completed !== "object" || r.completed === null) {
        return "학습 기록 형식이 맞지 않아요.";
      }
    }
    var st = data.keys.daily_study_parent_settings;
    if (st && typeof st === "object") {
      var dm = st.daonMath || {};
      var wp = dm.weekPlan || {};
      var days = ["mon", "tue", "wed", "thu"];
      for (var j = 0; j < days.length; j++) {
        if (wp[days[j]] !== undefined && UNITS.indexOf(wp[days[j]]) < 0) return "진도 설정 형식이 맞지 않아요.";
      }
    }
    return null;
  }

  function importFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var data;
      try { data = JSON.parse(String(reader.result)); } catch (e) { toast("JSON 파일이 아니어서 불러오지 않았어요."); render(); return; }
      var err = validateImport(data);
      if (err) { toast(err + " 불러오지 않았어요."); render(); return; }
      openModal({
        title: "기록을 불러올까요?",
        body: "지금 기기의 기록이 이 파일의 내용으로 바뀌어요. 되돌릴 수 없어요.",
        confirmText: "불러오기",
        cancelText: "취소",
        onConfirm: function () {
          try {
            saveRecords("daon", normalizeRecords("daon", data.keys["daily_study_daon_records"]));
            saveSettings(normalizeSettings(data.keys["daily_study_parent_settings"]));
            if (state.child) state.records = loadRecords(state.child);
            state.modal = null;
            modalConfirmCb = null;
            toast("기록을 불러왔어요.");
          } catch (e2) {
            state.modal = null;
            toast("불러오지 못했어요.");
          }
        }
      });
    };
    reader.onerror = function () { toast("파일을 읽지 못했어요."); };
    reader.readAsText(file);
  }

  // ---------- 부모 잠금 동작들 (v1.4 2-1)
  function submitAdult() {
    var ad = state.adult;
    var v = String(ad.input || "").trim();
    if (!v) { ad.error = "답을 입력해 주세요."; render(); return; }
    if (/^\d+$/.test(v) && parseInt(v, 10) === ad.ans) {
      state.adultVerified = true;
      state.parentFlow = "setup";
      state.setup = { pin1: "", pin2: "", error: "" };
      state.adult.error = "";
      render();
    } else {
      ad.error = "부모님께 다시 물어봐 주세요.";
      ad.input = "";
      render();
      clearTimeout(submitAdult._t);
      submitAdult._t = setTimeout(function () {
        if (state.screen === "parent" && !state.adultVerified) { state.adult.error = ""; goMainFromParent(); }
      }, 1300);
    }
  }

  // 두 칸(새 PIN/확인 등) 입력: 입력은 앞 칸부터 채우고, 지우기는 뒤 칸부터 앞 칸으로 되돌아간다.
  function pairKeyInput(obj, a, b, key) {
    if (key === "del") {
      if (obj[b].length) obj[b] = obj[b].slice(0, -1);
      else if (obj[a].length) obj[a] = obj[a].slice(0, -1);
      return;
    }
    if (/^\d$/.test(key)) {
      if (obj[a].length < 4) obj[a] += key;
      else if (obj[b].length < 4) obj[b] += key;
    }
  }
  function keypadPress(key) {
    if (state.pinBusy) return;
    if (!state.parentUnlocked) {
      if (state.parentFlow === "recovery2") {
        var r = state.recNew;
        pairKeyInput(r, "pin1", "pin2", key);
        r.error = "";
        render();
        return;
      }
      var res = loadLockRaw();
      if (res.status === "none" && state.adultVerified) {
        var s = state.setup;
        pairKeyInput(s, "pin1", "pin2", key);
        s.error = "";
        render();
        return;
      }
      if (res.status === "ok") {
        var rec = res.rec;
        if (rec.lockUntil && computeLockRemaining(rec) > 0) return;
        if (state.pinWrong) { state.pinWrong = false; }
        if (key === "del") state.pinEntry = state.pinEntry.slice(0, -1);
        else if (/^\d$/.test(key) && state.pinEntry.length < 4) state.pinEntry += key;
        render();
        if (state.pinEntry.length === 4) submitPinEntry();
      }
      return;
    }
    if (state.parentFlow === "pinChange") {
      var c = state.change;
      if (!c.curOk) {
        if (key === "del") c.cur = c.cur.slice(0, -1);
        else if (c.cur.length < 4 && /^\d$/.test(key)) c.cur += key;
        c.error = "";
        render();
        if (c.cur.length === 4) verifyChangeCurrent();
        return;
      }
      pairKeyInput(c, "n1", "n2", key);
      c.error = "";
      render();
    }
  }

  function submitPinEntry() {
    if (state.pinBusy) return;
    var res = loadLockRaw();
    if (res.status !== "ok") { render(); return; }
    var rec = res.rec;
    if (rec.lockUntil && computeLockRemaining(rec) > 0) { render(); return; }
    state.pinBusy = true;
    render();
    var entered = state.pinEntry;
    verifyHashRecord(entered, rec.pin).then(function (ok) {
      state.pinBusy = false;
      var fresh = loadLockRaw();
      if (fresh.status !== "ok") { state.pinEntry = ""; render(); return; }
      rec = fresh.rec;
      if (ok) {
        clearFail(rec);
        rec.lastSeenAt = Math.max(rec.lastSeenAt || 0, Date.now());
        saveLock(rec);
        state.parentUnlocked = true;
        state.parentFlow = "main";
        state.pinEntry = "";
        state.pinWrong = false;
        state.lockClockBack = false;
        render();
      } else {
        state.pinEntry = "";
        registerFail(rec);
        state.pinWrong = !(rec.lockUntil && computeLockRemaining(rec) > 0);
        render();
      }
    }).catch(function () {
      state.pinBusy = false;
      state.pinEntry = "";
      toast("확인 중 문제가 생겼어요. 다시 시도해 주세요.");
      render();
    });
  }

  function setupSubmit() {
    if (state.pinBusy) return;
    var s = state.setup;
    if (s.pin1.length < 4 || s.pin2.length < 4) { s.error = "새 PIN을 두 번 입력해 주세요."; render(); return; }
    if (s.pin1 !== s.pin2) { s.error = "두 번 입력한 PIN이 같지 않아요."; render(); return; }
    if (isEasyPin(s.pin1)) { s.error = "쉬운 숫자는 쓸 수 없어요. (0000, 1234, 1212 같은 값) 다른 숫자를 정해 주세요."; render(); return; }
    var chk = loadLockRaw();
    if (chk.status !== "none") { state.parentFlow = "main"; state.adultVerified = false; render(); return; }
    if (!cryptoAvailable()) { render(); return; }
    state.pinBusy = true;
    render();
    var pin = s.pin1;
    var rawCode = makeRecoveryCodeRaw();
    var now = Date.now();
    Promise.all([makeHashRecord(pin), makeHashRecord(rawCode)]).then(function (hashes) {
      var rec = makeLockRecord(hashes[0], hashes[1], now);
      var ok = saveLock(rec);
      state.pinBusy = false;
      if (!ok) { state.setup.error = "저장하지 못했어요. 다시 시도해 주세요."; render(); return; }
      state.setup = { pin1: "", pin2: "", error: "" };
      state.pendingCode = formatCodeInput(rawCode);
      state.codeChecked = false;
      state.codeContext = "setup";
      state.parentFlow = "codeDisplay";
      render();
    }).catch(function () {
      state.pinBusy = false;
      state.setup.error = "저장하지 못했어요. 다시 시도해 주세요.";
      render();
    });
  }

  function recoverySubmit() {
    if (state.pinBusy) return;
    var res = loadLockRaw();
    if (res.status !== "ok") { render(); return; }
    var rec = res.rec;
    if (rec.lockUntil && computeLockRemaining(rec) > 0) { render(); return; }
    var raw = normalizeCodeInput(state.rec1.raw);
    state.rec1.error = "";
    if (raw.length !== 8) { state.rec1.error = "복구 코드는 8자리예요. 다시 확인해 주세요."; render(); return; }
    state.pinBusy = true;
    render();
    verifyHashRecord(raw, rec.recovery).then(function (ok) {
      state.pinBusy = false;
      var fresh = loadLockRaw();
      if (fresh.status !== "ok") { render(); return; }
      rec = fresh.rec;
      if (ok) {
        clearFail(rec);
        rec.lastSeenAt = Math.max(rec.lastSeenAt || 0, Date.now());
        saveLock(rec);
        state.rec1 = { raw: "", error: "" };
        state.recNew = { pin1: "", pin2: "", error: "" };
        state.parentFlow = "recovery2";
        render();
      } else {
        state.rec1.raw = "";
        registerFail(rec);
        if (rec.lockUntil && computeLockRemaining(rec) > 0) state.rec1.error = "";
        else state.rec1.error = "복구 코드가 맞지 않아요. 다시 확인해 주세요.";
        render();
      }
    }).catch(function () {
      state.pinBusy = false;
      state.rec1.error = "확인 중 문제가 생겼어요. 다시 시도해 주세요.";
      render();
    });
  }

  function recoveryCancel() {
    state.parentFlow = "entry";
    state.recNew = { pin1: "", pin2: "", error: "" };
    state.rec1 = { raw: "", error: "" };
    state.pinEntry = "";
    state.pinWrong = false;
    state.pinBusy = false;
    render();
  }

  function recoveryContinue() {
    if (state.pinBusy) return;
    var r = state.recNew;
    if (r.pin1.length < 4 || r.pin2.length < 4) { r.error = "새 PIN을 두 번 입력해 주세요."; render(); return; }
    if (r.pin1 !== r.pin2) { r.error = "두 번 입력한 PIN이 같지 않아요."; render(); return; }
    if (isEasyPin(r.pin1)) { r.error = "쉬운 숫자는 쓸 수 없어요. (0000, 1234, 1212 같은 값) 다른 숫자를 정해 주세요."; render(); return; }
    var res = loadLockRaw();
    if (res.status !== "ok") { render(); return; }
    var rec = res.rec;
    state.pinBusy = true;
    render();
    var pin = r.pin1;
    var rawCode = makeRecoveryCodeRaw();
    var now = Date.now();
    verifyHashRecord(pin, rec.pin).then(function (same) {
      if (same) throw new Error("same-as-current");
      return Promise.all([makeHashRecord(pin), makeHashRecord(rawCode)]);
    }).then(function (hashes) {
      var newRec = makeLockRecord(hashes[0], hashes[1], now);
      var ok = saveLock(newRec); // 새 PIN 해시 + 새 복구 코드 해시를 한 번에(원자적으로) 교체
      state.pinBusy = false;
      if (!ok) throw new Error("save-failed");
      state.recNew = { pin1: "", pin2: "", error: "" };
      state.pendingCode = formatCodeInput(rawCode);
      state.codeChecked = false;
      state.codeContext = "recovery";
      state.parentFlow = "codeDisplay";
      render();
    }).catch(function (err) {
      state.pinBusy = false;
      if (err && err.message === "same-as-current") state.recNew.error = "지금 쓰는 PIN과 다른 숫자로 정해 주세요.";
      else if (err && err.message === "save-failed") state.recNew.error = "저장하지 못했어요. 다시 시도해 주세요.";
      else state.recNew.error = "처리하지 못했어요. 다시 시도해 주세요.";
      render();
    });
  }

  function verifyChangeCurrent() {
    if (state.pinBusy) return;
    var res = loadLockRaw();
    if (res.status !== "ok") { render(); return; }
    var rec = res.rec;
    state.pinBusy = true;
    render();
    var entered = state.change.cur;
    verifyHashRecord(entered, rec.pin).then(function (ok) {
      state.pinBusy = false;
      var fresh = loadLockRaw();
      if (fresh.status !== "ok") { render(); return; }
      rec = fresh.rec;
      if (ok) {
        clearFail(rec);
        rec.lastSeenAt = Math.max(rec.lastSeenAt || 0, Date.now());
        saveLock(rec);
        state.change.curOk = true;
        state.change.error = "";
        state.change.n1 = "";
        state.change.n2 = "";
        render();
      } else {
        state.change.cur = "";
        state.change.curOk = false;
        registerFail(rec);
        if (rec.lockUntil && computeLockRemaining(rec) > 0) {
          state.parentUnlocked = false;
          state.parentFlow = "entry";
          state.pinEntry = "";
          state.pinWrong = false;
          state.change = { cur: "", n1: "", n2: "", curOk: false, error: "" };
        } else {
          state.change.error = "현재 PIN이 맞지 않아요. 다시 입력해 주세요. (남은 시도 " + attemptsLeft(rec.failCount) + "회)";
        }
        render();
      }
    }).catch(function () {
      state.pinBusy = false;
      state.change.error = "확인 중 문제가 생겼어요. 다시 시도해 주세요.";
      render();
    });
  }

  function changeSubmit() {
    if (state.pinBusy) return;
    var c = state.change;
    if (!c.curOk) { c.error = "현재 PIN을 먼저 확인해 주세요."; render(); return; }
    if (c.n1.length < 4 || c.n2.length < 4) { c.error = "새 PIN을 두 번 입력해 주세요."; render(); return; }
    if (c.n1 !== c.n2) { c.error = "두 번 입력한 PIN이 같지 않아요."; render(); return; }
    if (isEasyPin(c.n1)) { c.error = "쉬운 숫자는 쓸 수 없어요. (0000, 1234, 1212 같은 값) 다른 숫자를 정해 주세요."; render(); return; }
    if (c.cur && c.n1 === c.cur) { c.error = "지금 쓰는 PIN과 다른 숫자로 정해 주세요."; render(); return; }
    var res = loadLockRaw();
    if (res.status !== "ok") { render(); return; }
    var rec = res.rec;
    state.pinBusy = true;
    render();
    var pin = c.n1;
    var rawCode = makeRecoveryCodeRaw();
    var now = Date.now();
    verifyHashRecord(pin, rec.pin).then(function (same) {
      if (same) throw new Error("same-as-current");
      return Promise.all([makeHashRecord(pin), makeHashRecord(rawCode)]);
    }).then(function (hashes) {
      var newRec = makeLockRecord(hashes[0], hashes[1], now);
      var ok = saveLock(newRec); // 새 PIN + 새 복구 코드 한 번에 교체 (기존 복구 코드 폐기)
      state.pinBusy = false;
      if (!ok) throw new Error("save-failed");
      state.change = { cur: "", n1: "", n2: "", curOk: false, error: "" };
      state.pendingCode = formatCodeInput(rawCode);
      state.codeChecked = false;
      state.codeContext = "change";
      state.parentFlow = "codeDisplay";
      render();
    }).catch(function (err) {
      state.pinBusy = false;
      if (err && err.message === "same-as-current") state.change.error = "지금 쓰는 PIN과 다른 숫자로 정해 주세요.";
      else if (err && err.message === "save-failed") state.change.error = "저장하지 못했어요. 다시 시도해 주세요.";
      else state.change.error = "처리하지 못했어요. 다시 시도해 주세요.";
      render();
    });
  }

  function doReissue() {
    state.modal = null;
    modalConfirmCb = null;
    if (state.pinBusy) { render(); return; }
    var res = loadLockRaw();
    if (res.status !== "ok") { render(); return; }
    state.pinBusy = true;
    render();
    var rawCode = makeRecoveryCodeRaw();
    makeHashRecord(rawCode).then(function (rh) {
      var fresh = loadLockRaw();
      if (fresh.status !== "ok") throw new Error("broken");
      var cur = fresh.rec;
      cur.recovery = rh; // PIN 해시 유지, 복구 해시만 교체 — 한 번에 저장
      var ok = saveLock(cur);
      state.pinBusy = false;
      if (!ok) throw new Error("save-failed");
      state.pendingCode = formatCodeInput(rawCode);
      state.codeChecked = false;
      state.codeContext = "reissue";
      state.parentFlow = "codeDisplay";
      render();
    }).catch(function () {
      state.pinBusy = false;
      toast("복구 코드를 만들지 못했어요. 다시 시도해 주세요.");
      render();
    });
  }

  function codeDone() {
    if (!state.codeChecked || !state.pendingCode) return;
    state.pendingCode = "";
    state.codeChecked = false;
    state.codeContext = "";
    state.parentUnlocked = true;
    state.parentFlow = "main";
    render();
  }

  // ---------- 이벤트 (위임)
  document.addEventListener("click", function (ev) {
    if (state.conceptSheet) {
      var bd = ev.target.closest ? ev.target.closest(".concept-sheet-backdrop") : null;
      if (bd && ev.target === bd) { closeConceptSheet(); return; }
    }
    var el = ev.target.closest ? ev.target.closest("[data-action]") : null;
    if (!el) return;
    var action = el.getAttribute("data-action");
    if (action === "go-tab") {
      goTab(el.getAttribute("data-tab"));
    } else if (action === "go-parent") {
      goTab("parent");
    } else if (action === "start-task") {
      startTask(el.getAttribute("data-task"));
    } else if (action === "concept-tab") {
      state.conceptTab = el.getAttribute("data-category");
      state.conceptSlide = 0;
      render();
    } else if (action === "concept-slide") {
      var slIdx = parseInt(el.getAttribute("data-index"), 10);
      if (!isNaN(slIdx)) { state.conceptSlide = slIdx; render(); }
    } else if (action === "open-voice") {
      var voicePick = voiceForId(el.getAttribute("data-voice"));
      if (voicePick) {
        var vTask = el.getAttribute("data-task-key") || null;
        openVoice(voicePick, vTask, el.getAttribute("data-date-key") || null, el.getAttribute("data-from") || (vTask ? "concept" : "card"));
      }
    } else if (action === "concept-done") {
      // v9: '먼저 들어 볼까요?' 안내창(soft 모달) 없이 바로 문제로 넘어간다.
      startProblems();
    } else if (action === "concept-exit") {
      stopTimer();
      state.session = null;
      state.conceptSheet = null;
      state.screen = "home"; state.tab = "home";
      scrollScreenTop();
      render();
    } else if (action === "concept-review") {
      openConceptSheet();
    } else if (action === "concept-sheet-close") {
      closeConceptSheet();
    } else if (action === "toggle-done") {
      toggleDone(el.getAttribute("data-task"));
    } else if (action === "select-choice") {
      selectChoice(parseInt(el.getAttribute("data-index"), 10));
    } else if (action === "check-answer") {
      checkAnswer();
    } else if (action === "next-question") {
      nextQuestion();
    } else if (action === "exit-session") {
      openModal({
        title: "그만할까요?",
        body: "지금까지 푼 문제는 저장돼요.",
        confirmText: "그만하기", cancelText: "계속 풀기",
        onConfirm: function () {
          state.modal = null; modalConfirmCb = null;
          stopTimer();
          state.session = null;
          state.screen = "home"; state.tab = "home";
          scrollScreenTop();
          render();
        }
      });
    } else if (action === "go-home") {
      goTab("home");
    } else if (action === "go-wrong") {
      goTab("wrong");
    } else if (action === "wrong-filter") {
      state.wrongFilter = el.getAttribute("data-filter");
      render();
    } else if (action === "retry-one") {
      retryQuestions([el.getAttribute("data-qid")]);
    } else if (action === "retry-all") {
      var rec = state.records || loadRecords(state.child);
      var ids = Object.keys(rec.wrong).map(function (k) { return rec.wrong[k]; })
        .filter(function (w) { return !w.resolved && (state.wrongFilter === "전체" || w.category === state.wrongFilter); })
        .map(function (w) { return w.questionId; });
      retryQuestions(ids);
    } else if (action === "export") {
      exportData();
    } else if (action === "sync-connect") {
      var syncEl = document.getElementById("syncFamilyCode");
      syncConnect(syncEl ? syncEl.value : state.syncInput);
    } else if (action === "sync-now") {
      syncNowManual();
    } else if (action === "sync-off") {
      openModal({
        title: "연동을 해제할까요?",
        body: "이 기기의 학습 기록은 그대로 남아요. 자동으로 맞추는 것만 멈춰요.",
        confirmText: "해제", cancelText: "취소", danger: true,
        onConfirm: function () { syncDisconnect(); }
      });
    } else if (action === "sync-off-confirm") {
      syncDisconnect();
    } else if (action === "parent-back") {
      goMainFromParent();
    } else if (action === "key") {
      keypadPress(el.getAttribute("data-key"));
    } else if (action === "adult-submit") {
      submitAdult();
    } else if (action === "setup-submit") {
      setupSubmit();
    } else if (action === "recovery-link") {
      state.parentFlow = "recovery1";
      state.rec1 = { raw: "", error: "" };
      state.pinEntry = "";
      state.pinWrong = false;
      render();
    } else if (action === "recovery-submit") {
      recoverySubmit();
    } else if (action === "recovery-cancel") {
      recoveryCancel();
    } else if (action === "recovery-continue") {
      recoveryContinue();
    } else if (action === "open-pin-change") {
      state.parentFlow = "pinChange";
      state.change = { cur: "", n1: "", n2: "", curOk: false, error: "" };
      state.pinBusy = false;
      render();
    } else if (action === "change-cancel") {
      state.parentFlow = "main";
      state.change = { cur: "", n1: "", n2: "", curOk: false, error: "" };
      state.pinBusy = false;
      render();
    } else if (action === "change-submit") {
      changeSubmit();
    } else if (action === "lock-now") {
      lockNow();
      render();
    } else if (action === "reissue-code") {
      openModal({
        title: "복구 코드를 다시 만들까요?",
        body: "이전 복구 코드는 쓸 수 없게 돼요. 새 복구 코드가 만들어져요.",
        confirmText: "새로 만들기", cancelText: "취소",
        onConfirm: doReissue
      });
    } else if (action === "open-next-unit") {
      var subj = el.getAttribute("data-subject") || "math";
      var recOpen = loadRecords(state.child);
      var gg = recOpen.mastery[subj] && recOpen.mastery[subj].gate;
      if (!gg) { toast("재도전 중인 차시가 없어요."); return; }
      openModal({
        title: subj === "math" ? "다음 단원을 열까요?" : "다음 유형을 열까요?",
        body: "재도전 중인 차시를 넘기고 다음 " + (subj === "math" ? "차시·단원" : "유형") + "을 열어요. 약점 기록은 남아요.",
        confirmText: subj === "math" ? "다음 단원 열기" : "다음 유형 열기", cancelText: "취소",
        onConfirm: function () { forceOpenNext(subj); }
      });
    } else if (action === "clear-weak") {
      openModal({
        title: "약점 기록을 지울까요?",
        body: "보강 카드에 쓰는 약점 소주제 기록을 지워요. 학습 기록과 오답노트는 그대로 남아요.",
        confirmText: "약점 기록 지우기", cancelText: "취소", danger: true,
        onConfirm: function () { clearWeakRecords(); }
      });
    } else if (action === "code-check") {
      if (state.pendingCode) { state.codeChecked = !state.codeChecked; render(); }
    } else if (action === "code-done") {
      codeDone();
    } else if (action === "install-app") {
      installApp();
    } else if (action === "dismiss-install") {
      dismissInstall();
    } else if (action === "modal-cancel") {
      var cancelCb = modalCancelCb;
      state.modal = null; modalConfirmCb = null; modalCancelCb = null;
      if (cancelCb) cancelCb(); else render();
    } else if (action === "modal-confirm") {
      var cb = modalConfirmCb;
      modalConfirmCb = null;
      if (cb) cb(); else { state.modal = null; modalCancelCb = null; render(); }
    }
  });

  document.addEventListener("change", function (ev) {
    var el = ev.target;
    var kind = el.getAttribute && el.getAttribute("data-change");
    if (!kind) return;
    if (kind === "current-unit") {
      var unit = el.value;
      if (UNITS.indexOf(unit) < 0) return;
      var rec0 = loadRecords(state.child);
      if (rec0.mastery.math.gate) {
        el.value = loadSettings().daonMath.currentUnit; // 확인 전까지 선택 되돌림
        openModal({
          title: "재도전 중인 단원을 바꿀까요?",
          body: "지금 재도전 중인 차시를 넘기고 '" + unit + "'으로 바꿔요. 약점 기록은 남아요.",
          confirmText: "바꾸기", cancelText: "취소",
          onConfirm: function () { applyUnitChange(unit); state.modal = null; modalConfirmCb = null; render(); }
        });
        return;
      }
      applyUnitChange(unit);
    } else if (kind === "day-unit") {
      var day = el.getAttribute("data-day");
      var u2 = el.value;
      if (["mon", "tue", "wed", "thu"].indexOf(day) < 0 || UNITS.indexOf(u2) < 0) return;
      var rec1 = loadRecords(state.child);
      var applyDay = function () {
        var s2 = loadSettings();
        s2.daonMath.weekPlan[day] = u2;
        saveSettings(s2);
        if (rec1.mastery.math.gate && rec1.mastery.math.gate.scope !== u2) {
          rec1.mastery.math.gate = null;
          saveRecords(state.child, rec1);
          state.records = rec1;
        }
        toast(DAY_KO[day] + "요일 단원을 바꿨어요.");
        render();
      };
      if (rec1.mastery.math.gate) {
        el.value = loadSettings().daonMath.weekPlan[day];
        openModal({
          title: "재도전 중인 단원을 바꿀까요?",
          body: DAY_KO[day] + "요일 단원을 '" + u2 + "'으로 바꿔요. 약점 기록은 남아요.",
          confirmText: "바꾸기", cancelText: "취소",
          onConfirm: function () { applyDay(); state.modal = null; modalConfirmCb = null; render(); }
        });
        return;
      }
      applyDay();
    } else if (kind === "auto-progress") {
      var s3 = loadSettings();
      s3.daonMath.autoProgress = !!el.checked;
      saveSettings(s3);
      toast(el.checked ? "80% 통과 잠금을 켰어요." : "80% 통과 잠금을 껐어요. 예전 주간 고정 진도로 돌아가요.");
    } else if (kind === "import-file") {
      var f = el.files && el.files[0];
      el.value = "";
      importFile(f);
    }
  });

  document.addEventListener("input", function (ev) {
    var el = ev.target;
    var kind = el.getAttribute && el.getAttribute("data-input");
    if (!kind) return;
    if (kind === "adult") {
      state.adult.input = String(el.value || "").replace(/[^0-9]/g, "").slice(0, 6);
      el.value = state.adult.input;
    } else if (kind === "recovery-code") {
      var norm = normalizeCodeInput(el.value);
      state.rec1.raw = norm;
      el.value = formatCodeInput(norm);
    } else if (kind === "sync-code") {
      state.syncInput = String(el.value || "").slice(0, 24);
    }
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && state.conceptSheet) { closeConceptSheet(); return; }
    if (ev.key !== "Enter") return;
    var el = ev.target;
    var enter = el && el.getAttribute && el.getAttribute("data-enter");
    if (!enter) return;
    ev.preventDefault();
    var btn = document.querySelector('[data-action="' + enter + '"]');
    if (btn && !btn.disabled) btn.click();
  });

  // ============================================================ 시작 돌아오기 (v9)
  // 강의 → 앱 복귀표(sessionStorage)를 한 번만 소비한다.
  //   action "quiz"    → 오늘 과제 세션을 다시 만들고 개념을 건너뛰고 startProblems()
  //   action "concept" → 글로 된 개념 화면(enterConceptStep) — 개념 화면에서 강의로 갔을 때의 뒤로 가기 포함
  //   action 없음       → 그냥 뒤로(← · 기기 뒤로 가기) — 아무 동작 없이 홈을 그대로 보여 준다
  // BFCache 복귀(pageshow persisted)든 새로고침(init)이든 같은 함수를 쓴다.
  function consumeVoiceReturn() {
    var raw = null;
    try { raw = sessionStorage.getItem(VOICE_RETURN_KEY); } catch (e) { return false; }
    if (!raw) return false;
    try { sessionStorage.removeItem(VOICE_RETURN_KEY); } catch (e) { /* ignore */ }
    var ret = null;
    try { ret = JSON.parse(raw); } catch (e) { return false; }
    if (!ret || !ret.taskKey) return false;
    if (ret.dateKey !== fmtDate(new Date())) return false; // 다른 날의 복귀표는 버린다
    var action = ret.action || (ret.from === "concept" ? "concept" : null);
    if (action !== "quiz" && action !== "concept") return false;
    var hasTask = false;
    getTasks("daon", new Date()).forEach(function (t) { if (t.key === ret.taskKey) hasTask = true; });
    if (!hasTask) return false;
    startTask(ret.taskKey, { direct: action });
    return true;
  }

  // ============================================================ 시작
  // v9: 강의에서 돌아올 때 화면을 맨 위부터 보여 주기 위해 브라우저 스크롤 복원을 끈다(앱이 scrollScreenTop으로 직접 맞춘다).
  try { if (window.history && "scrollRestoration" in window.history) window.history.scrollRestoration = "manual"; } catch (e) { /* ignore */ }
  function init() {
    var bankReady = window.__QUESTION_BANK__ ? Promise.resolve(window.__QUESTION_BANK__) :
      fetch("question-bank.json").then(function (r) {
        if (!r.ok) throw new Error("bank load failed");
        return r.json();
      });
    bankReady.then(function (data) {
      state.bank = data.questions || [];
      state.byId = {};
      state.bank.forEach(function (q) { state.byId[q.id] = q; });
      // 다온(초2) 전용 — 아이 선택 화면 없이 바로 다온 홈으로 들어간다.
      state.child = "daon";
      state.records = loadRecords("daon");
      state.screen = "home";
      state.tab = "home";
      window.__dailyStudyReady = true;
      // v9: 강의에서 '문제로 가기'·'개념 다시 보기'·'다 들었어요'로 돌아왔으면 바로 그 화면으로 (홈 깜빡임 없음)
      var resumed = false;
      try { resumed = consumeVoiceReturn(); } catch (e) { resumed = false; }
      if (!resumed) render();
      syncLoad();
      syncSeedIdx();
      syncBoot();
      window.__dailyStudyReady = true;
    }).catch(function () {
      var root = document.getElementById("app");
      if (root) root.innerHTML = '<div class="app-shell"><div class="card" style="margin-top:30px;text-align:center"><h2>문제를 불러오지 못했어요</h2><p class="muted">잠시 후 다시 열어 주세요.</p></div></div>';
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  // 테스트에서 상태 확인용 (읽기 전용)
  window.__dailyStudy = {
    state: state,
    getTasks: getTasks,
    concepts: CONCEPTS,
    conceptFor: conceptFor,
    skillCards: SKILL_CARDS,
    isGatePass: isGatePass,
    validateImport: validateImport,
    normalizeRecords: normalizeRecords,
    normalizeSettings: normalizeSettings,
    syncState: function () {
      return { linked: !!syncState.key, keyLength: (syncState.key || "").length, at: syncState.at, err: syncState.err, disabled: syncState.disabled, applying: syncState.applying, idx: JSON.parse(JSON.stringify(syncState.idx)) };
    },
    syncMergeRecords: syncMergeRecords,
    syncActivityMs: syncActivityMs,
    syncRecordsTime: syncRecordsTime,
    syncRecordsFrom: syncRecordsFrom,
    syncSettingsFrom: syncSettingsFrom,
    storageBackend: function () { return Store.backend; },
    installState: function () {
      return {
        mode: installBannerMode(), standalone: isStandaloneNow(), iosSafari: isIOSSafari(),
        dismissed: installDismissedRecently(), hasPrompt: !!PWA.deferredPrompt, installed: PWA.installed
      };
    },
    getBank: function () { return state.bank; }
  };
})();
