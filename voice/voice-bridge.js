/* 다온이 개념+매일 학습 — 하늘냥 음성 강의 완청 기록 · 복귀 브리지 (daon-cache-v9)
 * 새 localStorage 키 daily_study_voice_log 하나만 추가한다. 기존 daily_study_* 키는 건드리지 않는다.
 * 기록 모양: { "u1": { scenes:[0,1,2,3,4,5,6], total:7, done:true, at:ms, doneAt:ms } }
 * done 판정 = 모든 장면이 한 번씩 ended 까지 재생됨. done 은 한 번 켜지면 유지된다.
 *
 * 복귀표(sessionStorage daily_study_return_task) — 앱에서 강의를 열 때 앱이 적어 둔다.
 *   { taskKey: "math"|"english"|"test", dateKey: "YYYY-MM-DD", from: "start"|"concept"|"card", action?: "quiz"|"concept" }
 *   from "start"   = 오늘의 학습 '시작하기'에서 바로 들어옴 (자동 재생 시도 · 다 들으면 '문제 풀기')
 *   from "concept" = 개념 화면의 '하늘냥 음성 강의 듣기'에서 들어옴
 *   from "card"    = 홈 '하늘냥 음성 강의' 카드에서 들어옴 (복귀표 없음)
 *   강의에서 '문제로 가기'/'개념 다시 보기'를 누르면 action 을 붙여 history.back() 으로 앱에 돌아간다.
 *   뒤로 가기(←)는 action 을 붙이지 않으므로 앱은 홈(개념 화면에서 왔으면 개념 화면)을 그대로 보여 준다. */
(function () {
  var KEY = "daily_study_voice_log";
  var CTX_KEY = "daily_study_return_task";
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function readCtx() {
    try { var raw = sessionStorage.getItem(CTX_KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  function writeCtx(o) {
    try { if (o) sessionStorage.setItem(CTX_KEY, JSON.stringify(o)); else sessionStorage.removeItem(CTX_KEY); } catch (e) {}
  }
  window.DaonVoice = {
    key: KEY,
    ctxKey: CTX_KEY,
    sceneEnded: function (unitId, idx, total) {
      if (!unitId) return;
      var log = read(), e = log[unitId] || { scenes: [], done: false };
      if (!Array.isArray(e.scenes)) e.scenes = [];
      if (e.scenes.indexOf(idx) < 0) e.scenes.push(idx);
      e.scenes.sort(function (a, b) { return a - b; });
      e.total = total;
      var nowDone = total > 0 && e.scenes.length >= total;
      e.done = !!e.done || nowDone;
      e.at = Date.now();
      if (e.done && !e.doneAt) e.doneAt = e.at;
      log[unitId] = e;
      write(log);
    },
    isDone: function (unitId) { var e = read()[unitId]; return !!(e && e.done); },
    read: read,
    context: readCtx,
    setAction: function (action) {
      var c = readCtx();
      if (c) { c.action = action; writeCtx(c); }
      return c;
    }
  };
  // 강의에서 앱으로 복귀 (action 을 남기고 한 단계 뒤로)
  window.daonVoiceReturn = function (action) {
    window.DaonVoice.setAction(action || "quiz");
    try { if (window.history.length > 1) { window.history.back(); return false; } } catch (e) {}
    window.location.href = "../../";
    return false;
  };
  // 뒤로 가기(←) — 복귀 동작 없이 나간다(앱이 홈/개념 화면을 그대로 보여 준다)
  window.daonVoiceBack = function () {
    try { if (window.history.length > 1) { window.history.back(); return false; } } catch (e) {}
    window.location.href = "../../";
    return false;
  };
  // 강의 화면 맨 아래 기본 버튼 — 과제 문맥이 있으면 '문제 풀기', 없으면 '공부 화면으로'
  window.daonVoicePrimary = function () {
    var c = readCtx();
    if (c && c.taskKey) return window.daonVoiceReturn("quiz");
    return window.daonVoiceBack();
  };
})();
