/* 다온이 개념+매일 학습 — 하늘냥 음성 강의 완청 기록 브리지 (daon-cache-v8)
 * 새 localStorage 키 daily_study_voice_log 하나만 추가한다. 기존 daily_study_* 키는 건드리지 않는다.
 * 기록 모양: { "u1": { scenes:[0,1,2,3,4,5,6], total:7, done:true, at:ms, doneAt:ms } }
 * done 판정 = 모든 장면이 한 번씩 ended 까지 재생됨. done 은 한 번 켜지면 유지된다. */
(function () {
  var KEY = "daily_study_voice_log";
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  window.DaonVoice = {
    key: KEY,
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
    read: read
  };
  window.daonVoiceBack = function () {
    try { if (window.history.length > 1) { window.history.back(); return; } } catch (e) {}
    window.location.href = "../../";
  };
})();
