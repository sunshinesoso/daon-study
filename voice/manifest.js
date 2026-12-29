/* 다온이 개념+매일 학습 — 하늘냥 음성 강의 매니페스트 (daon-cache-v9)
 * key 는 concepts.js 의 최상위 단원/유형 키와 정확히 같다.
 * 1~8단원: available true (voice/u1~u8 — 수학 1~6 · 영어 7·8). 9~10단원 영어: 아직 available false — 버튼이 그려지지 않는다.
 * 9~10 합류는 voice/u9~u10 폴더 복사 + 아래 4개 항목의 실측값/available true 수정으로 끝난다. */
window.__VOICE_LECTURES__ = {
 "version": 1,
 "lectures": [
  {
   "id": "u1",
   "subject": "math",
   "key": "세 자리 수",
   "title": "세 자리 수",
   "href": "voice/u1/",
   "scenes": 7,
   "seconds": 184.0,
   "mp3": [
    "s1.mp3",
    "s2.mp3",
    "s3.mp3",
    "s4.mp3",
    "s5_skip.mp3",
    "s5.mp3",
    "s6.mp3"
   ],
   "available": true
  },
  {
   "id": "u2",
   "subject": "math",
   "key": "여러 가지 도형",
   "title": "여러 가지 도형",
   "href": "voice/u2/",
   "scenes": 6,
   "seconds": 134.0,
   "mp3": [
    "s1.mp3",
    "s2.mp3",
    "s3.mp3",
    "s4.mp3",
    "s5.mp3",
    "s6.mp3"
   ],
   "available": true
  },
  {
   "id": "u3",
   "subject": "math",
   "key": "덧셈과 뺄셈",
   "title": "덧셈과 뺄셈",
   "href": "voice/u3/",
   "scenes": 7,
   "seconds": 176.6,
   "mp3": [
    "s1.mp3",
    "s2.mp3",
    "s3.mp3",
    "s4.mp3",
    "s5.mp3",
    "s6.mp3",
    "s7.mp3"
   ],
   "available": true
  },
  {
   "id": "u4",
   "subject": "math",
   "key": "길이 재기",
   "title": "길이 재기",
   "href": "voice/u4/",
   "scenes": 6,
   "seconds": 149.3,
   "mp3": [
    "s1.mp3",
    "s2.mp3",
    "s3.mp3",
    "s4.mp3",
    "s5.mp3",
    "s6.mp3"
   ],
   "available": true
  },
  {
   "id": "u5",
   "subject": "math",
   "key": "분류하기",
   "title": "분류하기",
   "href": "voice/u5/",
   "scenes": 7,
   "seconds": 182.6,
   "mp3": [
    "s1.mp3",
    "s2.mp3",
    "s3.mp3",
    "s4.mp3",
    "s5.mp3",
    "s6.mp3",
    "s7.mp3"
   ],
   "available": true
  },
  {
   "id": "u6",
   "subject": "math",
   "key": "곱셈",
   "title": "곱셈",
   "href": "voice/u6/",
   "scenes": 6,
   "seconds": 173.4,
   "mp3": [
    "s1.mp3",
    "s2.mp3",
    "s3.mp3",
    "s4.mp3",
    "s5.mp3",
    "s6.mp3"
   ],
   "available": true
  },
  {
   "id": "u7",
   "subject": "english",
   "key": "단모음(a/e)",
   "title": "단모음 a·e 소리 구분",
   "href": "voice/u7/",
   "scenes": 6,
   "seconds": 222.7,
   "mp3": [
    "s1.mp3",
    "s2.mp3",
    "s3.mp3",
    "s4.mp3",
    "s5.mp3",
    "s6.mp3"
   ],
   "available": true
  },
  {
   "id": "u8",
   "subject": "english",
   "key": "a/an",
   "title": "a/an 구분",
   "href": "voice/u8/",
   "scenes": 6,
   "seconds": 190.1,
   "mp3": [
    "s1.mp3",
    "s2.mp3",
    "s3.mp3",
    "s4.mp3",
    "s5.mp3",
    "s6.mp3"
   ],
   "available": true
  },
  {
   "id": "u9",
   "subject": "english",
   "key": "복수 -s",
   "title": "복수형 -s",
   "href": "voice/u9/",
   "scenes": 0,
   "seconds": 0,
   "mp3": [],
   "available": false
  },
  {
   "id": "u10",
   "subject": "english",
   "key": "소유격(he/she/his/her)",
   "title": "he/she/his/her",
   "href": "voice/u10/",
   "scenes": 0,
   "seconds": 0,
   "mp3": [],
   "available": false
  }
 ]
};
