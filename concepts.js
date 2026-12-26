/* '한 입 개념' 카드 데이터 — 다온(초2) 전용 10개 단원/유형 + 인라인 SVG 그림
   · 키는 question-bank의 각 문항 category 값과 똑같이 맞춘다.
   · 각 항목: diagram/caption · intro · core(풀어 쓴 개념) · steps · examples(단계별 풀이 2개) · trap */
window.__CONCEPTS__ = {
  "세 자리 수": {
    "short": "세 자리 수",
    "tag": "1단원",
    "child": "daon",
    "subject": "math",
    "grade": "초2",
    "diagramCap": "그림 1 · 345는 100이 3개, 10이 4개, 1이 5개 모인 수예요.",
    "diagram": "<svg data-testid=\"concept-svg\" viewBox=\"0 0 360 244\" role=\"img\" aria-label=\"345의 백의 자리 3, 십의 자리 4, 일의 자리 5와 블록 그림\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect x=\"0\" y=\"0\" width=\"360\" height=\"244\" rx=\"18\" fill=\"#eef5ff\"/>\n<g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\">\n  <rect x=\"24\" y=\"12\" width=\"96\" height=\"72\" rx=\"12\" fill=\"#d6e7ff\" stroke=\"#4f83e0\" stroke-width=\"2\"/>\n  <text x=\"72\" y=\"30\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">백의 자리</text>\n  <text x=\"72\" y=\"60\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"800\" fill=\"#1d4ed8\">3</text>\n  <text x=\"72\" y=\"77\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">300</text>\n  <rect x=\"132\" y=\"12\" width=\"96\" height=\"72\" rx=\"12\" fill=\"#d6f1e1\" stroke=\"#2f9e64\" stroke-width=\"2\"/>\n  <text x=\"180\" y=\"30\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#147038\">십의 자리</text>\n  <text x=\"180\" y=\"60\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"800\" fill=\"#147038\">4</text>\n  <text x=\"180\" y=\"77\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#147038\">40</text>\n  <rect x=\"240\" y=\"12\" width=\"96\" height=\"72\" rx=\"12\" fill=\"#ffe5be\" stroke=\"#e59a2f\" stroke-width=\"2\"/>\n  <text x=\"288\" y=\"30\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#9a4a08\">일의 자리</text>\n  <text x=\"288\" y=\"60\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"800\" fill=\"#9a4a08\">5</text>\n  <text x=\"288\" y=\"77\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#9a4a08\">5</text>\n  <text x=\"24\" y=\"103\" font-size=\"12\" font-weight=\"700\" fill=\"#5f6b84\">블록 그림으로 나타내면</text>\n  <g>\n    <rect x=\"24\" y=\"112\" width=\"60\" height=\"60\" rx=\"4\" fill=\"#7fb0ff\" stroke=\"#4f83e0\" stroke-width=\"1.5\"/>\n    <path d=\"M30 112v60M36 112v60M42 112v60M48 112v60M54 112v60M60 112v60M66 112v60M72 112v60M78 112v60M24 118h60M24 124h60M24 130h60M24 136h60M24 142h60M24 148h60M24 154h60M24 160h60M24 166h60\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/>\n    <rect x=\"88\" y=\"112\" width=\"60\" height=\"60\" rx=\"4\" fill=\"#7fb0ff\" stroke=\"#4f83e0\" stroke-width=\"1.5\"/>\n    <path d=\"M94 112v60M100 112v60M106 112v60M112 112v60M118 112v60M124 112v60M130 112v60M136 112v60M142 112v60M88 118h60M88 124h60M88 130h60M88 136h60M88 142h60M88 148h60M88 154h60M88 160h60M88 166h60\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/>\n    <rect x=\"152\" y=\"112\" width=\"60\" height=\"60\" rx=\"4\" fill=\"#7fb0ff\" stroke=\"#4f83e0\" stroke-width=\"1.5\"/>\n    <path d=\"M158 112v60M164 112v60M170 112v60M176 112v60M182 112v60M188 112v60M194 112v60M200 112v60M206 112v60M152 118h60M152 124h60M152 130h60M152 136h60M152 142h60M152 148h60M152 154h60M152 160h60M152 166h60\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/>\n    <text x=\"118\" y=\"188\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#1d4ed8\">100이 3개</text>\n  </g>\n  <g>\n    <rect x=\"222\" y=\"112\" width=\"6\" height=\"60\" rx=\"1.5\" fill=\"#58c98a\" stroke=\"#2f9e64\" stroke-width=\"1\"/>\n    <path d=\"M222 118h6M222 124h6M222 130h6M222 136h6M222 142h6M222 148h6M222 154h6M222 160h6M222 166h6\" stroke=\"#ffffff\" stroke-opacity=\"0.75\" stroke-width=\"0.7\"/>\n    <rect x=\"236\" y=\"112\" width=\"6\" height=\"60\" rx=\"1.5\" fill=\"#58c98a\" stroke=\"#2f9e64\" stroke-width=\"1\"/>\n    <path d=\"M236 118h6M236 124h6M236 130h6M236 136h6M236 142h6M236 148h6M236 154h6M236 160h6M236 166h6\" stroke=\"#ffffff\" stroke-opacity=\"0.75\" stroke-width=\"0.7\"/>\n    <rect x=\"250\" y=\"112\" width=\"6\" height=\"60\" rx=\"1.5\" fill=\"#58c98a\" stroke=\"#2f9e64\" stroke-width=\"1\"/>\n    <path d=\"M250 118h6M250 124h6M250 130h6M250 136h6M250 142h6M250 148h6M250 154h6M250 160h6M250 166h6\" stroke=\"#ffffff\" stroke-opacity=\"0.75\" stroke-width=\"0.7\"/>\n    <rect x=\"264\" y=\"112\" width=\"6\" height=\"60\" rx=\"1.5\" fill=\"#58c98a\" stroke=\"#2f9e64\" stroke-width=\"1\"/>\n    <path d=\"M264 118h6M264 124h6M264 130h6M264 136h6M264 142h6M264 148h6M264 154h6M264 160h6M264 166h6\" stroke=\"#ffffff\" stroke-opacity=\"0.75\" stroke-width=\"0.7\"/>\n    <text x=\"246\" y=\"188\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#147038\">10이 4개</text>\n  </g>\n  <g>\n    <rect x=\"286\" y=\"112\" width=\"6\" height=\"6\" rx=\"1.5\" fill=\"#ffb84d\" stroke=\"#e59a2f\" stroke-width=\"1.2\"/>\n    <rect x=\"297\" y=\"112\" width=\"6\" height=\"6\" rx=\"1.5\" fill=\"#ffb84d\" stroke=\"#e59a2f\" stroke-width=\"1.2\"/>\n    <rect x=\"308\" y=\"112\" width=\"6\" height=\"6\" rx=\"1.5\" fill=\"#ffb84d\" stroke=\"#e59a2f\" stroke-width=\"1.2\"/>\n    <rect x=\"319\" y=\"112\" width=\"6\" height=\"6\" rx=\"1.5\" fill=\"#ffb84d\" stroke=\"#e59a2f\" stroke-width=\"1.2\"/>\n    <rect x=\"330\" y=\"112\" width=\"6\" height=\"6\" rx=\"1.5\" fill=\"#ffb84d\" stroke=\"#e59a2f\" stroke-width=\"1.2\"/>\n    <text x=\"311\" y=\"188\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#9a4a08\">1이 5개</text>\n  </g>\n  <rect x=\"24\" y=\"198\" width=\"312\" height=\"30\" rx=\"12\" fill=\"#ffffff\" stroke=\"#cfe0fb\" stroke-width=\"1.5\"/>\n  <text x=\"180\" y=\"218\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#172033\"><tspan fill=\"#1d4ed8\">300</tspan> + <tspan fill=\"#147038\">40</tspan> + <tspan fill=\"#9a4a08\">5</tspan> = 345</text>\n</g>\n</svg>\n",
    "intro": "345처럼 숫자 세 개가 나란히 있는 수를 세 자리 수라고 해요. 100원 동전 뭉치, 10원 동전 뭉치, 1원 낱개로 나누어 세어 본다고 생각하면 쉬워요. 같은 숫자라도 어느 자리에 있느냐에 따라 값이 달라져요!",
    "core": [
      "자리는 왼쪽부터 백의 자리, 십의 자리, 일의 자리예요. 백의 자리는 100이 몇 개인지, 십의 자리는 10이 몇 개인지, 일의 자리는 1이 몇 개인지를 나타내요.",
      "345를 그림처럼 펼쳐 보면 100이 3개(300), 10이 4개(40), 1이 5개(5)예요. 이 셋을 더하면 300 + 40 + 5 = 345가 돼요.",
      "수를 읽을 때는 백의 자리부터 '삼백·사백…'이라고 읽고, 십의 자리는 '오십·육십…', 일의 자리는 '일·이…'라고 읽어요. 그래서 352는 '삼백오십이', 740은 '칠백사십'으로 읽어요.",
      "0은 '아무것도 없다'는 표시이면서, 빈자리를 지켜 주는 역할도 해요. 605에서 십의 자리 0이 없으면 65가 되어 버리니까, 0도 꼭 써 줘야 해요.",
      "100씩 뛰어 세면 300, 400, 500, 600, 10씩 뛰어 세면 270, 280, 290, 300이에요. 뛰어 세기는 '얼마씩 커지는지'를 먼저 찾으면 금방 할 수 있어요.",
      "수를 비교할 때는 백의 자리부터 봐요. 백의 자리 숫자가 다르면 그 숫자가 큰 쪽이 더 큰 수이고, 같으면 십의 자리, 그다음 일의 자리를 비교해요.",
      "수 카드로 가장 큰 세 자리 수를 만들 때는 가장 큰 숫자를 백의 자리에 놓고, 남은 숫자 중 가장 큰 것을 십의 자리, 마지막을 일의 자리에 놓아요. 가장 작은 수는 반대로 작은 숫자부터 놓으면 돼요. 0 카드가 있을 때는 0을 백의 자리에 놓을 수 없으니까, 0이 아닌 가장 작은 숫자를 백의 자리에 놓아야 해요."
    ],
    "steps": [
      "수를 백의 자리·십의 자리·일의 자리 세 칸에 나누어 써요.",
      "각 칸에 몇 개가 들어 있는지 세고, 100이 3개면 300, 10이 4개면 40, 1이 5개면 5처럼 ‘몇 개 모인 수’로 값을 구해요.",
      "세 값을 모두 더하면 그 수가 돼요.",
      "읽을 때는 백의 자리부터 차례로 읽고, 0이 있는 자리는 빠뜨리지 않아요.",
      "크기를 비교할 때도 백의 자리부터 차례로 봐요."
    ],
    "examples": [
      {
        "q": "472에서 7이 나타내는 값은 얼마일까요?",
        "steps": [
          "472를 자리별로 나누면 백의 자리 4, 십의 자리 7, 일의 자리 2예요.",
          "7은 십의 자리에 있으니까 10이 7개, 그래서 70을 나타내요."
        ],
        "a": "70 (십의 자리라서 10이 7개)"
      },
      {
        "q": "수 카드 4, 7, 2를 한 번씩 써서 가장 큰 세 자리 수를 만들면?",
        "steps": [
          "가장 큰 숫자 7을 백의 자리에 놓아요.",
          "남은 4와 2 중 큰 4를 십의 자리에, 2를 일의 자리에 놓아요.",
          "그래서 742가 돼요."
        ],
        "a": "742"
      }
    ],
    "trap": "472의 7을 그냥 7이라고 쓰면 안 돼요. 자리마다 값이 달라서 십의 자리 7은 70이에요. 또 605를 65로 쓰지 않도록 가운데 0을 꼭 확인해요. 수 카드로 가장 작은 세 자리 수를 만들 때는 어떤 숫자를 백의 자리에 놓았는지 한 번 더 살펴보세요.",
    "keys": [
      "왼쪽부터 백의 자리 → 십의 자리 → 일의 자리예요.",
      "345 = 300 + 40 + 5 (100이 3개, 10이 4개, 1이 5개)",
      "605의 0처럼 빈자리를 지켜 주는 0도 꼭 써야 해요!"
    ],
    "slides": [
      {
        "title": "세 자리 수",
        "text": "345처럼 숫자 세 개가 나란히 있으면 세 자리 수예요.",
        "svg": "<svg viewBox=\"0 0 320 130\" role=\"img\" aria-label=\"숫자 카드 3, 4, 5를 나란히 놓은 세 자리 수\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"130\" rx=\"14\" fill=\"#eef5ff\"/><g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\"><rect x=\"76\" y=\"16\" width=\"52\" height=\"60\" rx=\"12\" fill=\"#d6e7ff\" stroke=\"#4f83e0\" stroke-width=\"2.5\"/><text x=\"102\" y=\"58\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"800\" fill=\"#1d4ed8\">3</text><rect x=\"134\" y=\"16\" width=\"52\" height=\"60\" rx=\"12\" fill=\"#d6f1e1\" stroke=\"#2f9e64\" stroke-width=\"2.5\"/><text x=\"160\" y=\"58\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"800\" fill=\"#147038\">4</text><rect x=\"192\" y=\"16\" width=\"52\" height=\"60\" rx=\"12\" fill=\"#ffe5be\" stroke=\"#e59a2f\" stroke-width=\"2.5\"/><text x=\"218\" y=\"58\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"800\" fill=\"#9a4a08\">5</text><rect x=\"100\" y=\"88\" width=\"120\" height=\"28\" rx=\"14\" fill=\"#ffffff\" stroke=\"#cfe0fb\" stroke-width=\"1.5\"/><text x=\"160\" y=\"107\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#172033\">세 자리 수</text></g></svg>"
      },
      {
        "title": "자리 이름",
        "text": "왼쪽부터 백의 자리, 십의 자리, 일의 자리예요.",
        "svg": "<svg viewBox=\"0 0 320 130\" role=\"img\" aria-label=\"왼쪽부터 백의 자리 3, 십의 자리 4, 일의 자리 5인 345의 자리표\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"130\" rx=\"14\" fill=\"#eef5ff\"/><g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\"><rect x=\"14\" y=\"12\" width=\"92\" height=\"96\" rx=\"12\" fill=\"#d6e7ff\" stroke=\"#4f83e0\" stroke-width=\"2.5\"/><text x=\"60\" y=\"36\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#1d4ed8\">백의 자리</text><text x=\"60\" y=\"72\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"800\" fill=\"#1d4ed8\">3</text><text x=\"60\" y=\"94\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#1d4ed8\">300</text><rect x=\"114\" y=\"12\" width=\"92\" height=\"96\" rx=\"12\" fill=\"#d6f1e1\" stroke=\"#2f9e64\" stroke-width=\"2.5\"/><text x=\"160\" y=\"36\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#147038\">십의 자리</text><text x=\"160\" y=\"72\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"800\" fill=\"#147038\">4</text><text x=\"160\" y=\"94\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#147038\">40</text><rect x=\"214\" y=\"12\" width=\"92\" height=\"96\" rx=\"12\" fill=\"#ffe5be\" stroke=\"#e59a2f\" stroke-width=\"2.5\"/><text x=\"260\" y=\"36\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#9a4a08\">일의 자리</text><text x=\"260\" y=\"72\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"800\" fill=\"#9a4a08\">5</text><text x=\"260\" y=\"94\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#9a4a08\">5</text><text x=\"160\" y=\"124\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#5f6b84\">왼쪽부터 백 → 십 → 일</text></g></svg>"
      },
      {
        "title": "345 펼치기",
        "text": "345는 100이 3개, 10이 4개, 1이 5개예요. 300 + 40 + 5 = 345",
        "svg": "<svg viewBox=\"0 0 320 130\" role=\"img\" aria-label=\"100 모형 3개, 10 막대 4개, 1 낱개 5개로 나타낸 345와 300 + 40 + 5 = 345\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"130\" rx=\"14\" fill=\"#eef5ff\"/><g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\"><rect x=\"18\" y=\"16\" width=\"32\" height=\"32\" rx=\"4\" fill=\"#7fb0ff\" stroke=\"#4f83e0\" stroke-width=\"1.5\"/><path d=\"M21.2 16v32M18 19.2h32M24.4 16v32M18 22.4h32M27.6 16v32M18 25.6h32M30.8 16v32M18 28.8h32M34.0 16v32M18 32.0h32M37.2 16v32M18 35.2h32M40.4 16v32M18 38.4h32M43.6 16v32M18 41.6h32M46.8 16v32M18 44.8h32\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.6\"/><rect x=\"54\" y=\"16\" width=\"32\" height=\"32\" rx=\"4\" fill=\"#7fb0ff\" stroke=\"#4f83e0\" stroke-width=\"1.5\"/><path d=\"M57.2 16v32M54 19.2h32M60.4 16v32M54 22.4h32M63.6 16v32M54 25.6h32M66.8 16v32M54 28.8h32M70.0 16v32M54 32.0h32M73.2 16v32M54 35.2h32M76.4 16v32M54 38.4h32M79.6 16v32M54 41.6h32M82.8 16v32M54 44.8h32\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.6\"/><rect x=\"90\" y=\"16\" width=\"32\" height=\"32\" rx=\"4\" fill=\"#7fb0ff\" stroke=\"#4f83e0\" stroke-width=\"1.5\"/><path d=\"M93.2 16v32M90 19.2h32M96.4 16v32M90 22.4h32M99.6 16v32M90 25.6h32M102.8 16v32M90 28.8h32M106.0 16v32M90 32.0h32M109.2 16v32M90 35.2h32M112.4 16v32M90 38.4h32M115.6 16v32M90 41.6h32M118.8 16v32M90 44.8h32\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.6\"/><text x=\"69\" y=\"66\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1d4ed8\">100이 3개</text><rect x=\"146\" y=\"16\" width=\"6\" height=\"32\" rx=\"1.5\" fill=\"#58c98a\" stroke=\"#2f9e64\" stroke-width=\"1\"/><path d=\"M146 19.2h6M146 22.4h6M146 25.6h6M146 28.8h6M146 32.0h6M146 35.2h6M146 38.4h6M146 41.6h6M146 44.8h6\" stroke=\"#ffffff\" stroke-opacity=\"0.75\" stroke-width=\"0.6\"/><rect x=\"156\" y=\"16\" width=\"6\" height=\"32\" rx=\"1.5\" fill=\"#58c98a\" stroke=\"#2f9e64\" stroke-width=\"1\"/><path d=\"M156 19.2h6M156 22.4h6M156 25.6h6M156 28.8h6M156 32.0h6M156 35.2h6M156 38.4h6M156 41.6h6M156 44.8h6\" stroke=\"#ffffff\" stroke-opacity=\"0.75\" stroke-width=\"0.6\"/><rect x=\"166\" y=\"16\" width=\"6\" height=\"32\" rx=\"1.5\" fill=\"#58c98a\" stroke=\"#2f9e64\" stroke-width=\"1\"/><path d=\"M166 19.2h6M166 22.4h6M166 25.6h6M166 28.8h6M166 32.0h6M166 35.2h6M166 38.4h6M166 41.6h6M166 44.8h6\" stroke=\"#ffffff\" stroke-opacity=\"0.75\" stroke-width=\"0.6\"/><rect x=\"176\" y=\"16\" width=\"6\" height=\"32\" rx=\"1.5\" fill=\"#58c98a\" stroke=\"#2f9e64\" stroke-width=\"1\"/><path d=\"M176 19.2h6M176 22.4h6M176 25.6h6M176 28.8h6M176 32.0h6M176 35.2h6M176 38.4h6M176 41.6h6M176 44.8h6\" stroke=\"#ffffff\" stroke-opacity=\"0.75\" stroke-width=\"0.6\"/><text x=\"163\" y=\"66\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#147038\">10이 4개</text><rect x=\"208\" y=\"16\" width=\"7\" height=\"7\" rx=\"1.5\" fill=\"#ffb84d\" stroke=\"#e59a2f\" stroke-width=\"1.2\"/><rect x=\"218\" y=\"16\" width=\"7\" height=\"7\" rx=\"1.5\" fill=\"#ffb84d\" stroke=\"#e59a2f\" stroke-width=\"1.2\"/><rect x=\"228\" y=\"16\" width=\"7\" height=\"7\" rx=\"1.5\" fill=\"#ffb84d\" stroke=\"#e59a2f\" stroke-width=\"1.2\"/><rect x=\"238\" y=\"16\" width=\"7\" height=\"7\" rx=\"1.5\" fill=\"#ffb84d\" stroke=\"#e59a2f\" stroke-width=\"1.2\"/><rect x=\"248\" y=\"16\" width=\"7\" height=\"7\" rx=\"1.5\" fill=\"#ffb84d\" stroke=\"#e59a2f\" stroke-width=\"1.2\"/><text x=\"232\" y=\"66\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#9a4a08\">1이 5개</text><rect x=\"26\" y=\"82\" width=\"268\" height=\"34\" rx=\"12\" fill=\"#ffffff\" stroke=\"#cfe0fb\" stroke-width=\"1.5\"/><text x=\"160\" y=\"105\" text-anchor=\"middle\" font-size=\"15.5\" font-weight=\"800\" fill=\"#172033\"><tspan fill=\"#1d4ed8\">300</tspan> + <tspan fill=\"#147038\">40</tspan> + <tspan fill=\"#9a4a08\">5</tspan> = 345</text></g></svg>"
      },
      {
        "title": "읽기 ① 352",
        "text": "352는 백의 자리부터 읽어 ‘삼백오십이’라고 해요.",
        "svg": "<svg viewBox=\"0 0 320 130\" role=\"img\" aria-label=\"352 세 칸을 백의 자리부터 읽어 삼백오십이\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"130\" rx=\"14\" fill=\"#eef5ff\"/><g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\"><rect x=\"71\" y=\"8\" width=\"54\" height=\"56\" rx=\"12\" fill=\"#d6e7ff\" stroke=\"#4f83e0\" stroke-width=\"2.5\"/><text x=\"98.0\" y=\"46.8\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#1d4ed8\">3</text><rect x=\"133\" y=\"8\" width=\"54\" height=\"56\" rx=\"12\" fill=\"#d6f1e1\" stroke=\"#2f9e64\" stroke-width=\"2.5\"/><text x=\"160.0\" y=\"46.8\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#147038\">5</text><rect x=\"195\" y=\"8\" width=\"54\" height=\"56\" rx=\"12\" fill=\"#ffe5be\" stroke=\"#e59a2f\" stroke-width=\"2.5\"/><text x=\"222.0\" y=\"46.8\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#9a4a08\">2</text><path d=\"M160,68 L160,84\" stroke=\"#5f6b84\" stroke-width=\"2.4\" fill=\"none\"/><polygon points=\"154,79 160,87 166,79\" fill=\"#5f6b84\"/><text x=\"160\" y=\"108\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"800\" fill=\"#172033\">삼백오십이</text><text x=\"160\" y=\"125\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#5f6b84\">백의 자리부터 읽어요</text></g></svg>"
      },
      {
        "title": "읽기 ② 740",
        "text": "740은 ‘칠백사십’. 일의 자리 0은 읽지 않아요.",
        "svg": "<svg viewBox=\"0 0 320 130\" role=\"img\" aria-label=\"740 세 칸을 읽어 칠백사십, 일의 자리 0은 읽지 않음\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"130\" rx=\"14\" fill=\"#eef5ff\"/><g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\"><rect x=\"71\" y=\"8\" width=\"54\" height=\"56\" rx=\"12\" fill=\"#d6e7ff\" stroke=\"#4f83e0\" stroke-width=\"2.5\"/><text x=\"98.0\" y=\"46.8\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#1d4ed8\">7</text><rect x=\"133\" y=\"8\" width=\"54\" height=\"56\" rx=\"12\" fill=\"#d6f1e1\" stroke=\"#2f9e64\" stroke-width=\"2.5\"/><text x=\"160.0\" y=\"46.8\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#147038\">4</text><rect x=\"195\" y=\"8\" width=\"54\" height=\"56\" rx=\"12\" fill=\"#ffe5be\" stroke=\"#e59a2f\" stroke-width=\"2.5\"/><text x=\"222.0\" y=\"46.8\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#9a4a08\">0</text><path d=\"M160,68 L160,84\" stroke=\"#5f6b84\" stroke-width=\"2.4\" fill=\"none\"/><polygon points=\"154,79 160,87 166,79\" fill=\"#5f6b84\"/><text x=\"160\" y=\"108\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"800\" fill=\"#172033\">칠백사십</text><text x=\"160\" y=\"125\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#9a4a08\">일의 자리 0은 읽지 않아요</text></g></svg>"
      },
      {
        "title": "0의 역할",
        "text": "605에서 십의 자리 0이 없으면 65가 돼요. 0은 빈자리를 지켜 줘요.",
        "svg": "<svg viewBox=\"0 0 320 130\" role=\"img\" aria-label=\"605와 0이 없는 65를 나란히 비교 — 십의 자리 빈자리 0\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"130\" rx=\"14\" fill=\"#eef5ff\"/><g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\"><text x=\"76\" y=\"22\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#5f6b84\">605</text><rect x=\"20\" y=\"30\" width=\"46\" height=\"54\" rx=\"12\" fill=\"#ffffff\" stroke=\"#4f83e0\" stroke-width=\"2.5\"/><text x=\"43.0\" y=\"67.08\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#172033\">6</text><rect x=\"72\" y=\"30\" width=\"46\" height=\"54\" rx=\"12\" fill=\"#ffe5be\" stroke=\"#e59a2f\" stroke-width=\"3.2\"/><text x=\"95.0\" y=\"67.08\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#9a4a08\">0</text><rect x=\"124\" y=\"30\" width=\"46\" height=\"54\" rx=\"12\" fill=\"#ffffff\" stroke=\"#e59a2f\" stroke-width=\"2.5\"/><text x=\"147.0\" y=\"67.08\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#172033\">5</text><rect x=\"72\" y=\"30\" width=\"46\" height=\"54\" rx=\"10\" fill=\"#fff4e0\" stroke=\"#e59a2f\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\"/><text x=\"95\" y=\"66\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#e59a2f\">0</text><text x=\"95\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#9a4a08\">빈자리!</text><path d=\"M178,58 L200,58\" stroke=\"#9a4a08\" stroke-width=\"2.4\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M193,53 L200,58 L193,63\" stroke=\"#9a4a08\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/><text x=\"242\" y=\"22\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#5f6b84\">65</text><rect x=\"214\" y=\"30\" width=\"46\" height=\"54\" rx=\"12\" fill=\"#d6e7ff\" stroke=\"#4f83e0\" stroke-width=\"2.5\"/><text x=\"237.0\" y=\"67.08\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#1d4ed8\">6</text><rect x=\"266\" y=\"30\" width=\"46\" height=\"54\" rx=\"12\" fill=\"#ffe5be\" stroke=\"#e59a2f\" stroke-width=\"2.5\"/><text x=\"289.0\" y=\"67.08\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#9a4a08\">5</text><text x=\"312\" y=\"100\" text-anchor=\"end\" font-size=\"11\" font-weight=\"800\" fill=\"#5f6b84\">0이 없으면 65</text></g></svg>"
      },
      {
        "title": "뛰어 세기 ① (100씩)",
        "text": "100씩 뛰어 세면 300, 400, 500, 600이에요.",
        "svg": "<svg viewBox=\"0 0 320 130\" role=\"img\" aria-label=\"100씩 뛰어 세기 300, 400, 500, 600\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"130\" rx=\"14\" fill=\"#eef5ff\"/><g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\"><rect x=\"130\" y=\"10\" width=\"60\" height=\"22\" rx=\"11\" fill=\"#dbeafe\" stroke=\"#4f83e0\" stroke-width=\"1.5\"/><text x=\"160\" y=\"26\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1d4ed8\">100씩</text><rect x=\"10\" y=\"42\" width=\"56\" height=\"40\" rx=\"10\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2\" /><text x=\"38.0\" y=\"68\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#172033\">300</text><polygon points=\"69,55 78,62 69,69\" fill=\"#5f6b84\"/><rect x=\"86\" y=\"42\" width=\"56\" height=\"40\" rx=\"10\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2\" /><text x=\"114.0\" y=\"68\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#172033\">400</text><polygon points=\"145,55 154,62 145,69\" fill=\"#5f6b84\"/><rect x=\"162\" y=\"42\" width=\"56\" height=\"40\" rx=\"10\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2\" /><text x=\"190.0\" y=\"68\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#172033\">500</text><polygon points=\"221,55 230,62 221,69\" fill=\"#5f6b84\"/><rect x=\"238\" y=\"42\" width=\"56\" height=\"40\" rx=\"10\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2\" /><text x=\"266.0\" y=\"68\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#172033\">600</text><text x=\"160\" y=\"112\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#5f6b84\">백의 자리 숫자가 1씩 커져요</text></g></svg>"
      },
      {
        "title": "뛰어 세기 ② (10씩)",
        "text": "10씩 뛰어 세면 270, 280, 290, 300이에요. 십의 자리 9 다음은 0, 백의 자리가 1 커져요.",
        "svg": "<svg viewBox=\"0 0 320 130\" role=\"img\" aria-label=\"10씩 뛰어 세기 270, 280, 290, 300 — 290 다음 300에서 백의 자리가 1 커짐\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"130\" rx=\"14\" fill=\"#eef5ff\"/><g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\"><rect x=\"130\" y=\"8\" width=\"60\" height=\"22\" rx=\"11\" fill=\"#dbeafe\" stroke=\"#4f83e0\" stroke-width=\"1.5\"/><text x=\"160\" y=\"24\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1d4ed8\">10씩</text><rect x=\"10\" y=\"40\" width=\"56\" height=\"40\" rx=\"10\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2\" /><text x=\"38.0\" y=\"66\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#172033\">270</text><polygon points=\"69,53 78,60 69,67\" fill=\"#5f6b84\"/><rect x=\"86\" y=\"40\" width=\"56\" height=\"40\" rx=\"10\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2\" /><text x=\"114.0\" y=\"66\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#172033\">280</text><polygon points=\"145,53 154,60 145,67\" fill=\"#5f6b84\"/><rect x=\"162\" y=\"40\" width=\"56\" height=\"40\" rx=\"10\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2\" /><text x=\"190.0\" y=\"66\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#172033\">290</text><polygon points=\"221,53 230,60 221,67\" fill=\"#5f6b84\"/><rect x=\"238\" y=\"40\" width=\"56\" height=\"40\" rx=\"10\" fill=\"#ffe5be\" stroke=\"#e59a2f\" stroke-width=\"2\" /><text x=\"266.0\" y=\"66\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#9a4a08\">300</text><text x=\"236\" y=\"30\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#1d4ed8\">십 9→0, 백 +1</text><text x=\"160\" y=\"112\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#9a4a08\">십의 자리 9 다음은 0, 백의 자리가 1 커져요</text></g></svg>"
      },
      {
        "title": "크기 비교",
        "text": "수를 비교할 때는 백의 자리부터 봐요. 839 > 497 — 이 기호는 벌어진 쪽이 큰 수예요.",
        "svg": "<svg viewBox=\"0 0 320 130\" role=\"img\" aria-label=\"839와 497 비교 — 백의 자리 8과 4를 강조하고, 꺾쇠 기호는 벌어진 쪽이 큰 수\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"130\" rx=\"14\" fill=\"#eef5ff\"/><g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\"><rect x=\"10\" y=\"22\" width=\"30\" height=\"42\" rx=\"8\" fill=\"#d6e7ff\" stroke=\"#4f83e0\" stroke-width=\"2.8\"/><text x=\"25\" y=\"51\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#1d4ed8\">8</text><rect x=\"42\" y=\"22\" width=\"30\" height=\"42\" rx=\"8\" fill=\"#ffffff\" stroke=\"#cfe0fb\" stroke-width=\"1.5\"/><text x=\"57\" y=\"51\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#172033\">3</text><rect x=\"74\" y=\"22\" width=\"30\" height=\"42\" rx=\"8\" fill=\"#ffffff\" stroke=\"#cfe0fb\" stroke-width=\"1.5\"/><text x=\"89\" y=\"51\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#172033\">9</text><rect x=\"216\" y=\"22\" width=\"30\" height=\"42\" rx=\"8\" fill=\"#d6e7ff\" stroke=\"#4f83e0\" stroke-width=\"2.8\"/><text x=\"231\" y=\"51\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#1d4ed8\">4</text><rect x=\"248\" y=\"22\" width=\"30\" height=\"42\" rx=\"8\" fill=\"#ffffff\" stroke=\"#cfe0fb\" stroke-width=\"1.5\"/><text x=\"263\" y=\"51\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#172033\">9</text><rect x=\"280\" y=\"22\" width=\"30\" height=\"42\" rx=\"8\" fill=\"#ffffff\" stroke=\"#cfe0fb\" stroke-width=\"1.5\"/><text x=\"295\" y=\"51\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#172033\">7</text><text x=\"160\" y=\"54\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"800\" fill=\"#172033\">&gt;</text><path d=\"M156,84 C152,78 146,74 141,71\" fill=\"none\" stroke=\"#e59a2f\" stroke-width=\"2.2\" marker-end=\"url(#ar-s9)\"/><rect x=\"96\" y=\"86\" width=\"128\" height=\"24\" rx=\"12\" fill=\"#fff4e0\" stroke=\"#e59a2f\" stroke-width=\"1.5\"/><polygon points=\"104,98 114,92 114,104\" fill=\"#e59a2f\"/><text x=\"118\" y=\"102\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"800\" fill=\"#9a4a08\">벌어진 쪽이 큰 수</text></g></svg>"
      },
      {
        "title": "수 카드 · 가장 큰 수",
        "text": "가장 큰 숫자를 백의 자리에 놓아요. 4, 7, 2 → 742",
        "svg": "<svg viewBox=\"0 0 320 130\" role=\"img\" aria-label=\"수 카드 4, 7, 2를 가장 큰 세 자리 수 742로 배열\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"130\" rx=\"14\" fill=\"#eef5ff\"/><g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\"><rect x=\"70\" y=\"6\" width=\"48\" height=\"38\" rx=\"10\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2\"/><text x=\"94\" y=\"33\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#172033\">4</text><rect x=\"130\" y=\"6\" width=\"48\" height=\"38\" rx=\"10\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2\"/><text x=\"154\" y=\"33\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#172033\">7</text><rect x=\"190\" y=\"6\" width=\"48\" height=\"38\" rx=\"10\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2\"/><text x=\"214\" y=\"33\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#172033\">2</text><path d=\"M160,46 L160,62\" stroke=\"#5f6b84\" stroke-width=\"2.4\" fill=\"none\"/><polygon points=\"154,57 160,65 166,57\" fill=\"#5f6b84\"/><rect x=\"70\" y=\"66\" width=\"48\" height=\"38\" rx=\"10\" fill=\"#d6e7ff\" stroke=\"#4f83e0\" stroke-width=\"2.5\"/><text x=\"94\" y=\"93\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#1d4ed8\">7</text><rect x=\"130\" y=\"66\" width=\"48\" height=\"38\" rx=\"10\" fill=\"#d6f1e1\" stroke=\"#2f9e64\" stroke-width=\"2.5\"/><text x=\"154\" y=\"93\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#147038\">4</text><rect x=\"190\" y=\"66\" width=\"48\" height=\"38\" rx=\"10\" fill=\"#ffe5be\" stroke=\"#e59a2f\" stroke-width=\"2.5\"/><text x=\"214\" y=\"93\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#9a4a08\">2</text><text x=\"160\" y=\"124\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1d4ed8\">가장 큰 숫자 7을 백의 자리에!</text></g></svg>"
      },
      {
        "title": "수 카드 · 가장 작은 수",
        "text": "가장 작은 수는 작은 숫자부터 놓아요. 0이 있으면 0은 백의 자리에 놓을 수 없어요.",
        "svg": "<svg viewBox=\"0 0 320 130\" role=\"img\" aria-label=\"수 카드 0, 4, 7을 가장 작은 세 자리 수 407로 배열 — 0은 백의 자리에 못 옴\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"130\" rx=\"14\" fill=\"#eef5ff\"/><g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\"><rect x=\"70\" y=\"6\" width=\"48\" height=\"38\" rx=\"10\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2\"/><text x=\"94\" y=\"33\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#172033\">0</text><rect x=\"130\" y=\"6\" width=\"48\" height=\"38\" rx=\"10\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2\"/><text x=\"154\" y=\"33\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#172033\">4</text><rect x=\"190\" y=\"6\" width=\"48\" height=\"38\" rx=\"10\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2\"/><text x=\"214\" y=\"33\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#172033\">7</text><path d=\"M160,46 L160,62\" stroke=\"#5f6b84\" stroke-width=\"2.4\" fill=\"none\"/><polygon points=\"154,57 160,65 166,57\" fill=\"#5f6b84\"/><rect x=\"70\" y=\"66\" width=\"48\" height=\"38\" rx=\"10\" fill=\"#d6e7ff\" stroke=\"#4f83e0\" stroke-width=\"2.5\"/><text x=\"94\" y=\"93\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#1d4ed8\">4</text><rect x=\"130\" y=\"66\" width=\"48\" height=\"38\" rx=\"10\" fill=\"#d6f1e1\" stroke=\"#2f9e64\" stroke-width=\"2.5\"/><text x=\"154\" y=\"93\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#147038\">0</text><rect x=\"190\" y=\"66\" width=\"48\" height=\"38\" rx=\"10\" fill=\"#ffe5be\" stroke=\"#e59a2f\" stroke-width=\"2.5\"/><text x=\"214\" y=\"93\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#9a4a08\">7</text><text x=\"94\" y=\"58\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">✗</text><text x=\"160\" y=\"124\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#9a4a08\">0은 백의 자리에 못 와요</text></g></svg>"
      },
      {
        "title": "조심! · 열쇠",
        "text": "472의 7은 7이 아니라 70이에요. 605의 0처럼 빈자리를 지키는 0도 꼭 써요.",
        "svg": "<svg viewBox=\"0 0 320 130\" role=\"img\" aria-label=\"472의 십의 자리 7은 70, 605의 0은 빈자리를 지키는 0\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"130\" rx=\"14\" fill=\"#eef5ff\"/><g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\"><rect x=\"20\" y=\"10\" width=\"32\" height=\"36\" rx=\"8\" fill=\"#ffffff\" stroke=\"#cfe0fb\" stroke-width=\"1.5\"/><text x=\"36\" y=\"35\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#172033\">4</text><rect x=\"56\" y=\"10\" width=\"32\" height=\"36\" rx=\"8\" fill=\"#d6f1e1\" stroke=\"#2f9e64\" stroke-width=\"2.8\"/><text x=\"72\" y=\"35\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#147038\">7</text><rect x=\"92\" y=\"10\" width=\"32\" height=\"36\" rx=\"8\" fill=\"#ffffff\" stroke=\"#cfe0fb\" stroke-width=\"1.5\"/><text x=\"108\" y=\"35\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#172033\">2</text><path d=\"M130,28 L150,28\" stroke=\"#5f6b84\" stroke-width=\"2.4\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M143,23 L150,28 L143,33\" stroke=\"#5f6b84\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/><rect x=\"156\" y=\"8\" width=\"148\" height=\"40\" rx=\"10\" fill=\"#d6f1e1\" stroke=\"#2f9e64\" stroke-width=\"1.5\"/><text x=\"230\" y=\"33\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"800\" fill=\"#147038\">십의 자리 7 → 70</text><rect x=\"20\" y=\"70\" width=\"32\" height=\"36\" rx=\"8\" fill=\"#ffffff\" stroke=\"#cfe0fb\" stroke-width=\"1.5\"/><text x=\"36\" y=\"95\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#172033\">6</text><rect x=\"56\" y=\"70\" width=\"32\" height=\"36\" rx=\"8\" fill=\"#ffe5be\" stroke=\"#e59a2f\" stroke-width=\"2.8\"/><text x=\"72\" y=\"95\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#9a4a08\">0</text><rect x=\"92\" y=\"70\" width=\"32\" height=\"36\" rx=\"8\" fill=\"#ffffff\" stroke=\"#cfe0fb\" stroke-width=\"1.5\"/><text x=\"108\" y=\"95\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#172033\">5</text><path d=\"M130,88 L150,88\" stroke=\"#5f6b84\" stroke-width=\"2.4\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M143,83 L150,88 L143,93\" stroke=\"#5f6b84\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/><rect x=\"156\" y=\"68\" width=\"148\" height=\"40\" rx=\"10\" fill=\"#ffe5be\" stroke=\"#e59a2f\" stroke-width=\"1.5\"/><text x=\"230\" y=\"93\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"800\" fill=\"#9a4a08\">0이 없으면 65!</text></g></svg>"
      }
    ]
  },
  "여러 가지 도형": {
    "short": "여러 가지 도형",
    "tag": "2단원",
    "child": "daon",
    "subject": "math",
    "grade": "초2",
    "diagramCap": "그림 2 · 삼각형·사각형·원의 생김새와 칠교판 7조각.",
    "diagram": "<svg data-testid=\"concept-svg\" viewBox=\"0 0 360 220\" role=\"img\" aria-label=\"삼각형, 사각형, 원의 변과 꼭짓점, 칠교판 7조각\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect x=\"0\" y=\"0\" width=\"360\" height=\"220\" rx=\"18\" fill=\"#f1f8ff\"/>\n<g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\">\n  <polygon points=\"64,18 28,82 100,82\" fill=\"#ffd6e8\" stroke=\"#e56b9a\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n  <circle cx=\"64\" cy=\"18\" r=\"4\" fill=\"#d63384\"/><circle cx=\"28\" cy=\"82\" r=\"4\" fill=\"#d63384\"/><circle cx=\"100\" cy=\"82\" r=\"4\" fill=\"#d63384\"/>\n  <text x=\"64\" y=\"103\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#be185d\">삼각형</text>\n  <text x=\"64\" y=\"120\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#be185d\">변 3 · 꼭짓점 3</text>\n  <rect x=\"144\" y=\"34\" width=\"52\" height=\"52\" rx=\"6\" fill=\"#cfe2ff\" stroke=\"#4f83e0\" stroke-width=\"3\"/>\n  <circle cx=\"144\" cy=\"34\" r=\"4\" fill=\"#2563eb\"/><circle cx=\"196\" cy=\"34\" r=\"4\" fill=\"#2563eb\"/><circle cx=\"196\" cy=\"86\" r=\"4\" fill=\"#2563eb\"/><circle cx=\"144\" cy=\"86\" r=\"4\" fill=\"#2563eb\"/>\n  <text x=\"170\" y=\"103\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#1d4ed8\">사각형</text>\n  <text x=\"170\" y=\"120\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">변 4 · 꼭짓점 4</text>\n  <circle cx=\"292\" cy=\"60\" r=\"28\" fill=\"#d8f3dc\" stroke=\"#2f9e64\" stroke-width=\"3\"/>\n  <text x=\"292\" y=\"103\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#147038\">원</text>\n  <text x=\"292\" y=\"120\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#147038\">변·꼭짓점 없음</text>\n  <line x1=\"20\" y1=\"132\" x2=\"340\" y2=\"132\" stroke=\"#cfe0fb\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\"/>\n  <rect x=\"20\" y=\"142\" width=\"320\" height=\"68\" rx=\"14\" fill=\"#ffffff\" stroke=\"#cfe0fb\" stroke-width=\"1.5\"/>\n  <text x=\"32\" y=\"162\" font-size=\"14\" font-weight=\"800\" fill=\"#172033\">칠교판 = 7조각</text>\n  <text x=\"32\" y=\"180\" font-size=\"11.5\" font-weight=\"700\" fill=\"#172033\"><tspan fill=\"#be185d\">삼각형 5</tspan> · <tspan fill=\"#9a4a08\">네모 조각 1</tspan></text>\n  <text x=\"32\" y=\"196\" font-size=\"11.5\" font-weight=\"700\" fill=\"#172033\"><tspan fill=\"#0e7490\">비스듬한 네모 1</tspan></text>\n  <g stroke=\"#ffffff\" stroke-width=\"1.2\">\n    <polygon points=\"204,149 226,149 215,171\" fill=\"#ff8fab\"/>\n    <polygon points=\"232,149 254,149 243,171\" fill=\"#ff8fab\"/>\n    <polygon points=\"260,149 280,149 270,171\" fill=\"#f472b6\"/>\n    <polygon points=\"286,149 301,149 293,166\" fill=\"#ffb7cd\"/>\n    <polygon points=\"204,175 220,175 212,194\" fill=\"#ffb7cd\"/>\n    <rect x=\"226\" y=\"175\" width=\"18\" height=\"18\" rx=\"2\" fill=\"#ffd166\" stroke=\"#d99a2b\" stroke-width=\"1.2\"/>\n    <polygon points=\"252,194 261,175 282,175 273,194\" fill=\"#67c6e8\" stroke=\"#1f9dc4\" stroke-width=\"1.2\"/>\n  </g>\n</g>\n</svg>",
    "intro": "삼각 김밥은 삼각형, 창문은 사각형, 동전은 원이지요? 우리 주변에는 여러 가지 도형이 숨어 있어요. 도형을 알아보려면 '곧은 변이 몇 개인지, 꼭짓점이 몇 개인지'를 세어 보면 돼요.",
    "core": [
      "변은 도형을 둘러싸고 있는 곧은 선이고, 꼭짓점은 두 변이 만나는 뾰족한 점이에요. 도형의 이름과 생김새는 이 두 가지로 많이 구별해요.",
      "삼각형은 곧은 변이 3개, 꼭짓점이 3개예요. ‘삼’이 세 개라는 뜻이라서 이름에 삼각형이라고 붙였어요.",
      "사각형은 곧은 변이 4개, 꼭짓점이 4개예요. 네 변이 같은 반듯한 네모도 사각형의 한 종류예요.",
      "원은 동그랗고, 곧은 변도 없고 꼭짓점도 없어요. ‘동그란 변이 1개’가 아니에요.",
      "칠교판은 네모 판을 7조각으로 자른 것이에요. 큰 삼각형 2개, 중간 삼각형 1개, 작은 삼각형 2개로 삼각형이 모두 5개이고, 네모 조각 1개와 비스듬한 네모 1개가 있어요.",
      "칠교판 조각을 돌리거나 뒤집어 붙이면 배, 고양이, 사람 같은 여러 모양을 만들 수 있어요. 조각을 겹치지 않게 이어 붙이는 것이 중요해요.",
      "반듯한 네모 종이를 마주 보는 두 꼭짓점을 이어 한 번 자르면 삼각형 2개가 생겨요. 삼각형 하나의 변은 3개이니까 두 삼각형의 변을 각각 세면 3 + 3 = 6개가 돼요. (이은 선은 두 삼각형이 함께 쓰는 변이랍니다.)",
      "쌓기나무를 셀 때는 바닥에 놓인 나무부터 세고, 그 위에 올린 나무를 층별로 세어요. 바닥에 4개, 그 위에 2개면 모두 6개예요. 그림과 똑같이 쌓으려면 그림에 있는 쌓기나무를 빠짐없이 세면 돼요."
    ],
    "steps": [
      "도형을 보고 곧은 변이 몇 개인지 센다.",
      "두 변이 만나는 꼭짓점이 몇 개인지 센다.",
      "둥근 모양인지 곧은 변이 있는지 확인한다.",
      "도형을 자르면 몇 조각이 되는지 생각한다."
    ],
    "examples": [
      {
        "q": "삼각형의 변은 모두 몇 개일까요?",
        "steps": [
          "삼각형은 뾰족한 곳이 3개 있고, 곧은 선으로 둘러싸여 있어요.",
          "곧은 선을 하나씩 세면 3개예요."
        ],
        "a": "3개 (꼭짓점도 3개)"
      },
      {
        "q": "반듯한 네모 모양 종이를 마주 보는 꼭짓점을 이어 한 번 잘랐습니다. 생기는 두 도형은?",
        "steps": [
          "마주 보는 두 꼭짓점을 곧게 이은 선을 따라 잘라요.",
          "자르면 양쪽에 곧은 변 3개가 있는 도형이 하나씩 생겨요.",
          "그래서 삼각형 2개가 돼요."
        ],
        "a": "삼각형 2개"
      }
    ],
    "trap": "원은 ‘동그란 변이 1개’가 아니에요. 곧은 변도 꼭짓점도 없는 도형이에요. 반듯한 네모를 마주 보는 꼭짓점을 이어 자르면 사각형 2개가 아니라 삼각형 2개가 생겨요. 쌓기나무는 보이는 앞면만 세지 말고, 바닥에 놓인 나무와 위에 올린 나무를 하나씩 짚어 세어요. 위에 올린 나무를 빠뜨리기 쉬워요.",
    "keys": [
      "삼각형은 변 3개·꼭짓점 3개, 사각형은 변 4개·꼭짓점 4개예요.",
      "원은 곧은 변도 없고 꼭짓점도 없어요.",
      "칠교판은 7조각: 삼각형 5 + 네모 조각 1 + 비스듬한 네모 1"
    ]
  },
  "덧셈과 뺄셈": {
    "short": "덧셈과 뺄셈",
    "tag": "3단원",
    "child": "daon",
    "subject": "math",
    "grade": "초2",
    "diagramCap": "그림 3 · 46+27의 받아올림과 73-46의 받아내림. 10개를 한 봉지로 묶으면 받아올림, 한 봉지를 풀면 10개가 돼요.",
    "diagram": "<svg data-testid=\"concept-svg\" viewBox=\"0 0 360 344\" role=\"img\" aria-label=\"받아올림 덧셈 46 더하기 27은 73, 받아내림 뺄셈 73 빼기 46은 27. 받아올림은 낱개 10개를 한 봉지로 묶고, 받아내림은 한 봉지를 풀면 낱개 10개\" xmlns=\"http://www.w3.org/2000/svg\">\n<defs>\n  <marker id=\"arrowAdd\" markerWidth=\"7\" markerHeight=\"7\" refX=\"5\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#d97706\"/></marker>\n  <marker id=\"arrowSub\" markerWidth=\"7\" markerHeight=\"7\" refX=\"5\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#2563eb\"/></marker>\n</defs>\n<rect x=\"0\" y=\"0\" width=\"360\" height=\"344\" rx=\"18\" fill=\"#eef5ff\"/>\n<g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\">\n  <rect x=\"12\" y=\"8\" width=\"164\" height=\"204\" rx=\"14\" fill=\"#fff5e6\" stroke=\"#f0bd7a\" stroke-width=\"1.5\"/>\n  <text x=\"94\" y=\"29\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#9a4a08\">받아올림 덧셈</text>\n  <text x=\"72\" y=\"46\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5f6b84\">십</text>\n  <text x=\"124\" y=\"46\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5f6b84\">일</text>\n  <circle cx=\"72\" cy=\"62\" r=\"9\" fill=\"#fff4e0\" stroke=\"#d97706\" stroke-width=\"1.5\"/>\n  <text x=\"72\" y=\"67\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#b45309\">1</text>\n  <path d=\"M122,94 C122,78 104,68 83,65\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" marker-end=\"url(#arrowAdd)\"/>\n  <text x=\"72\" y=\"99\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"800\" fill=\"#172033\">4</text>\n  <text x=\"124\" y=\"99\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"800\" fill=\"#172033\">6</text>\n  <text x=\"38\" y=\"130\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#9a4a08\">+</text>\n  <text x=\"72\" y=\"130\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"800\" fill=\"#172033\">2</text>\n  <text x=\"124\" y=\"130\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"800\" fill=\"#172033\">7</text>\n  <line x1=\"34\" y1=\"140\" x2=\"154\" y2=\"140\" stroke=\"#94a3d8\" stroke-width=\"2\"/>\n  <text x=\"72\" y=\"170\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#147038\">7</text>\n  <text x=\"124\" y=\"170\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#147038\">3</text>\n  <text x=\"94\" y=\"188\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#5f6b84\">6+7=13 → 일의 자리에 3</text>\n  <text x=\"94\" y=\"203\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#5f6b84\">십의 자리로 1을 올려요</text>\n  <rect x=\"184\" y=\"8\" width=\"164\" height=\"204\" rx=\"14\" fill=\"#e6f0ff\" stroke=\"#6f9be6\" stroke-width=\"1.5\"/>\n  <text x=\"266\" y=\"29\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#1d4ed8\">받아내림 뺄셈</text>\n  <text x=\"244\" y=\"46\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5f6b84\">십</text>\n  <text x=\"296\" y=\"46\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5f6b84\">일</text>\n  <text x=\"266\" y=\"64\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#1d4ed8\">10 빌려와 → 13</text>\n  <line x1=\"232\" y1=\"85\" x2=\"254\" y2=\"104\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <text x=\"262\" y=\"96\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#2563eb\">6</text>\n  <path d=\"M250,86 C258,70 282,70 290,86\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#arrowSub)\"/>\n  <text x=\"244\" y=\"102\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"800\" fill=\"#172033\">7</text>\n  <text x=\"296\" y=\"102\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"800\" fill=\"#172033\">3</text>\n  <text x=\"210\" y=\"131\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#1d4ed8\">-</text>\n  <text x=\"244\" y=\"131\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"800\" fill=\"#172033\">4</text>\n  <text x=\"296\" y=\"131\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"800\" fill=\"#172033\">6</text>\n  <line x1=\"206\" y1=\"141\" x2=\"326\" y2=\"141\" stroke=\"#94a3d8\" stroke-width=\"2\"/>\n  <text x=\"244\" y=\"171\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#147038\">2</text>\n  <text x=\"296\" y=\"171\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#147038\">7</text>\n  <text x=\"266\" y=\"188\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#5f6b84\">3에서 6을 못 빼요 → 10 빌려와</text>\n  <text x=\"266\" y=\"203\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#5f6b84\">13-6=7, 십은 6-4=2</text>\n\n  <rect x=\"12\" y=\"220\" width=\"164\" height=\"116\" rx=\"14\" fill=\"#fff5e6\" stroke=\"#f0bd7a\" stroke-width=\"1.5\"/>\n  <text x=\"94\" y=\"240\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#9a4a08\">받아올림 — 10개를 묶어요</text>\n  <circle cx=\"26\" cy=\"262\" r=\"5\" fill=\"#ffd6e8\" stroke=\"#e56b9a\" stroke-width=\"1.5\"/><circle cx=\"39\" cy=\"262\" r=\"5\" fill=\"#ffd6e8\" stroke=\"#e56b9a\" stroke-width=\"1.5\"/><circle cx=\"52\" cy=\"262\" r=\"5\" fill=\"#ffd6e8\" stroke=\"#e56b9a\" stroke-width=\"1.5\"/><circle cx=\"65\" cy=\"262\" r=\"5\" fill=\"#ffd6e8\" stroke=\"#e56b9a\" stroke-width=\"1.5\"/><circle cx=\"78\" cy=\"262\" r=\"5\" fill=\"#ffd6e8\" stroke=\"#e56b9a\" stroke-width=\"1.5\"/>\n  <circle cx=\"26\" cy=\"276\" r=\"5\" fill=\"#ffd6e8\" stroke=\"#e56b9a\" stroke-width=\"1.5\"/><circle cx=\"39\" cy=\"276\" r=\"5\" fill=\"#ffd6e8\" stroke=\"#e56b9a\" stroke-width=\"1.5\"/><circle cx=\"52\" cy=\"276\" r=\"5\" fill=\"#ffd6e8\" stroke=\"#e56b9a\" stroke-width=\"1.5\"/><circle cx=\"65\" cy=\"276\" r=\"5\" fill=\"#ffd6e8\" stroke=\"#e56b9a\" stroke-width=\"1.5\"/><circle cx=\"78\" cy=\"276\" r=\"5\" fill=\"#ffd6e8\" stroke=\"#e56b9a\" stroke-width=\"1.5\"/>\n  <text x=\"52\" y=\"296\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#5f6b84\">낱개 10개</text>\n  <path d=\"M88,268 L108,268\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" marker-end=\"url(#arrowAdd)\"/>\n  <rect x=\"114\" y=\"248\" width=\"52\" height=\"44\" rx=\"10\" fill=\"#ffe0b3\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <path d=\"M114,261 H166\" stroke=\"#e56b9a\" stroke-width=\"3\"/>\n  <path d=\"M140,259 C134,251 124,253 129,259 C133,263 140,261 140,259 Z M140,259 C146,251 156,253 151,259 C147,263 140,261 140,259 Z\" fill=\"#f472b6\" stroke=\"#e56b9a\" stroke-width=\"1\"/>\n  <text x=\"140\" y=\"281\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#9a4a08\">1봉지</text>\n  <text x=\"94\" y=\"326\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#9a4a08\">10개를 한 봉지로 묶어요!</text>\n  <rect x=\"184\" y=\"220\" width=\"164\" height=\"116\" rx=\"14\" fill=\"#e6f0ff\" stroke=\"#6f9be6\" stroke-width=\"1.5\"/>\n  <text x=\"266\" y=\"240\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#1d4ed8\">받아내림 — 봉지를 풀어요</text>\n  <rect x=\"194\" y=\"248\" width=\"46\" height=\"44\" rx=\"10\" fill=\"#cfe2ff\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <path d=\"M194,261 H240\" stroke=\"#93b4e8\" stroke-width=\"3\"/>\n  <text x=\"217\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1d4ed8\">1봉지</text>\n  <path d=\"M244,268 L262,268\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#arrowSub)\"/>\n  <circle cx=\"271\" cy=\"262\" r=\"5\" fill=\"#cfe2ff\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><circle cx=\"284\" cy=\"262\" r=\"5\" fill=\"#cfe2ff\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><circle cx=\"297\" cy=\"262\" r=\"5\" fill=\"#cfe2ff\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><circle cx=\"310\" cy=\"262\" r=\"5\" fill=\"#cfe2ff\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><circle cx=\"323\" cy=\"262\" r=\"5\" fill=\"#cfe2ff\" stroke=\"#2563eb\" stroke-width=\"1.5\"/>\n  <circle cx=\"271\" cy=\"276\" r=\"5\" fill=\"#cfe2ff\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><circle cx=\"284\" cy=\"276\" r=\"5\" fill=\"#cfe2ff\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><circle cx=\"297\" cy=\"276\" r=\"5\" fill=\"#cfe2ff\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><circle cx=\"310\" cy=\"276\" r=\"5\" fill=\"#cfe2ff\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><circle cx=\"323\" cy=\"276\" r=\"5\" fill=\"#cfe2ff\" stroke=\"#2563eb\" stroke-width=\"1.5\"/>\n  <text x=\"297\" y=\"296\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#5f6b84\">낱개 10개</text>\n  <text x=\"266\" y=\"326\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#1d4ed8\">한 봉지를 풀면 10개!</text>\n</g>\n</svg>",
    "intro": "받아올림과 받아내림은 사탕 10개를 한 봉지에 담아 옮기는 것과 비슷해요. 일의 자리에서 10보다 크면 십의 자리로 한 봉지 옮겨 담고(받아올림), 모자라면 십의 자리에서 한 봉지를 풀어서 빌려와요(받아내림).",
    "core": [
      "덧셈과 뺄셈은 같은 자리끼리 계산해요. 일의 자리는 일의 자리, 십의 자리는 십의 자리끼리 더하거나 빼요.",
      "46 + 27을 할 때 일의 자리 6 + 7 = 13이에요. 13은 10과 3이라서 일의 자리에는 3을 쓰고, 10은 십의 자리로 1을 올려요(받아올림). 그리고 십의 자리 4 + 2 + 올린 1 = 7을 써서 73이 돼요.",
      "받아올림 덧셈은 가르기와 모으기로 계산하면 쉬워요. 6 + 7 = 13에서 7을 4와 3으로 가르고, 6 + 4 = 10으로 먼저 십을 만든 뒤 10 + 3 = 13으로 모아요. 46 + 27도 27을 4와 23으로 가르면 46 + 4 = 50, 50 + 23 = 73이에요.",
      "73 - 46을 할 때 일의 자리 3에서 6을 뺄 수 없어요. 그래서 십의 자리 7에서 10 하나를 빌려와 일의 자리를 13으로 만들고 13 - 6 = 7을 써요. 십의 자리는 하나 줄어 6이 되니까 6 - 4 = 2를 써서 27이 돼요.",
      "□가 있는 식은 사탕 그림에서 전체인지 부분인지 생각해요. 사탕이 □개 있었는데 친구에게 3개를 줬더니 8개가 남았다면, □는 처음의 전체라서 3개를 다시 더해 8 + 3 = 11이니까 □는 11이에요. 46 + □ = 73처럼 □가 부분이면 전체 73에서 아는 부분 46을 빼요. 73 - 46 = 27이고, 46 + 27 = 73으로 확인해요.",
      "□ - 27 = 35는 사탕이 □개 있었는데 친구에게 27개를 줬더니 35개가 남은 거예요. □는 처음의 전체라서 27개를 다시 더하면 35 + 27 = 62예요. 이때 □는 35보다 큰 수여야 해요. 64 - □ = 29는 64개에서 □개를 주고 29개가 남은 거라서 부분인 □개는 64 - 29 = 35예요.",
      "덧셈과 뺄셈은 서로 반대예요. 38 + 25 = 63이면 63 - 38 = 25, 63 - 25 = 38이에요. 하나를 알면 나머지도 알 수 있어요.",
      "식이 여러 개면 앞에서부터 차례대로 계산해요. 52 + 38 - 46이면 먼저 52 + 38 = 90을 구하고, 90 - 46 = 44를 구해요.",
      "이야기 문제는 일어난 순서대로 식을 만들어요. 버스에 48명이 있다가 17명이 내리면 -17, 9명이 타면 +9 해서 48 - 17 + 9 = 40명이에요."
    ],
    "steps": [
      "식을 세로로 쓸 때 일의 자리끼리, 십의 자리끼리 줄을 맞춰요.",
      "일의 자리부터 계산해요. 10이 넘으면 십의 자리로 1을 올리고, 빼지 못하면 십의 자리에서 1을 빌려와요.",
      "십의 자리에서 올린 수를 더하거나 빌려준 1을 빼는 것을 잊지 않아요.",
      "□가 있는 식은 그림에서 전체인지 부분인지 생각해요. 그림에서 전체를 구할 땐 더하고, 부분을 구할 땐 빼요.",
      "계산한 뒤 거꾸로 계산해서 답이 맞는지 확인해요."
    ],
    "examples": [
      {
        "q": "46 + □ = 73에서 □에 알맞은 수는?",
        "steps": [
          "46개에 □개를 더 받았더니 73개가 됐어요.",
          "부분인 □는 73 - 46 = 27이에요.",
          "46 + 27 = 73을 넣어 확인해요."
        ],
        "a": "□ = 73 − 46 = 27"
      },
      {
        "q": "□ − 27 = 35에서 □에 알맞은 수는?",
        "steps": [
          "사탕이 □개 있었는데 친구에게 27개를 줬더니 35개가 남았어요.",
          "전체인 □는 35 + 27 = 62예요.",
          "□에 62를 넣으면 62 - 27 = 35로 맞아요!"
        ],
        "a": "□ = 35 + 27 = 62"
      },
      {
        "q": "6 + 7을 가르기와 모으기로 계산하면?",
        "steps": [
          "7을 4와 3으로 가르면, 6에 4를 더해 10을 먼저 만들 수 있어요.",
          "6 + 4 = 10이고, 남은 3을 모으면 10 + 3 = 13이에요."
        ],
        "a": "6 + 4 = 10 → 10 + 3 = 13"
      }
    ],
    "trap": "□ - 27 = 35에서 35 - 27로 계산하면 안 돼요. '□를 옮기면 더하기로 바뀐다'고 외우지 말고, 그림에서 □가 전체인지 부분인지 먼저 봐요. □가 전체라서 35 + 27 = 62예요. 넣어서 확인해요(62 - 27 = 35). 받아올림·받아내림에서 올리거나 빌려준 1을 잊지 말고, 뺄셈은 순서를 바꿀 수 없어요(73 - 46과 46 - 73은 답이 달라요).",
    "keys": [
      "같은 자리끼리, 일의 자리부터 계산해요.",
      "10이 넘치면 십의 자리로 1을 올려요(받아올림).",
      "못 빼면 십의 자리에서 10을 빌려와요(받아내림)."
    ]
  },
  "길이 재기": {
    "short": "길이 재기",
    "tag": "4단원",
    "child": "daon",
    "subject": "math",
    "grade": "초2",
    "diagramCap": "그림 4 · 0cm에서 4cm 눈금까지 잰 연필 4cm.",
    "diagram": "<svg data-testid=\"concept-svg\" viewBox=\"0 0 360 178\" role=\"img\" aria-label=\"0cm에서 4cm 눈금까지 잰 연필 4cm\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect x=\"0\" y=\"0\" width=\"360\" height=\"178\" rx=\"18\" fill=\"#eef5ff\"/>\n<g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\">\n  <rect x=\"24\" y=\"58\" width=\"110\" height=\"22\" rx=\"8\" fill=\"#ffb84d\" stroke=\"#e59a2f\" stroke-width=\"2\"/>\n  <polygon points=\"134,58 152,69 134,80\" fill=\"#f3d2a2\" stroke=\"#c99a5b\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n  <text x=\"88\" y=\"46\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#b91c1c\">4cm</text>\n  <line x1=\"24\" y1=\"56\" x2=\"24\" y2=\"150\" stroke=\"#ef4444\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/>\n  <line x1=\"152\" y1=\"56\" x2=\"152\" y2=\"150\" stroke=\"#ef4444\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/>\n  <rect x=\"24\" y=\"96\" width=\"320\" height=\"46\" rx=\"8\" fill=\"#ffffff\" stroke=\"#7ea6e8\" stroke-width=\"2\"/>\n  <line x1=\"56\" y1=\"96\" x2=\"56\" y2=\"110\" stroke=\"#42598a\" stroke-width=\"1.5\"/>\n  <line x1=\"88\" y1=\"96\" x2=\"88\" y2=\"110\" stroke=\"#42598a\" stroke-width=\"1.5\"/>\n  <line x1=\"120\" y1=\"96\" x2=\"120\" y2=\"110\" stroke=\"#42598a\" stroke-width=\"1.5\"/>\n  <line x1=\"152\" y1=\"96\" x2=\"152\" y2=\"112\" stroke=\"#42598a\" stroke-width=\"1.5\"/>\n  <line x1=\"184\" y1=\"96\" x2=\"184\" y2=\"110\" stroke=\"#42598a\" stroke-width=\"1.5\"/>\n  <line x1=\"216\" y1=\"96\" x2=\"216\" y2=\"110\" stroke=\"#42598a\" stroke-width=\"1.5\"/>\n  <line x1=\"248\" y1=\"96\" x2=\"248\" y2=\"110\" stroke=\"#42598a\" stroke-width=\"1.5\"/>\n  <line x1=\"280\" y1=\"96\" x2=\"280\" y2=\"112\" stroke=\"#42598a\" stroke-width=\"1.5\"/>\n  <line x1=\"312\" y1=\"96\" x2=\"312\" y2=\"110\" stroke=\"#42598a\" stroke-width=\"1.5\"/>\n  <line x1=\"24\" y1=\"96\" x2=\"24\" y2=\"112\" stroke=\"#42598a\" stroke-width=\"2\"/>\n  <line x1=\"344\" y1=\"96\" x2=\"344\" y2=\"112\" stroke=\"#42598a\" stroke-width=\"2\"/>\n  <text x=\"24\" y=\"132\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#b91c1c\">0</text>\n  <text x=\"56\" y=\"130\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5f6b84\">1</text>\n  <text x=\"88\" y=\"130\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5f6b84\">2</text>\n  <text x=\"120\" y=\"130\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5f6b84\">3</text>\n  <text x=\"152\" y=\"132\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#b91c1c\">4</text>\n  <text x=\"184\" y=\"130\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5f6b84\">5</text>\n  <text x=\"216\" y=\"130\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5f6b84\">6</text>\n  <text x=\"248\" y=\"130\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5f6b84\">7</text>\n  <text x=\"280\" y=\"130\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5f6b84\">8</text>\n  <text x=\"312\" y=\"130\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5f6b84\">9</text>\n  <text x=\"344\" y=\"132\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#172033\">10</text>\n  <text x=\"180\" y=\"160\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#33405a\">0에서 시작해 <tspan fill=\"#b91c1c\" font-weight=\"800\">4cm</tspan> 눈금까지 → <tspan fill=\"#b91c1c\" font-weight=\"800\">4cm</tspan> (큰 눈금 1칸 = 1cm)</text>\n</g>\n</svg>",
    "intro": "자로 길이를 잴 때는 ‘0부터 출발!’이 제일 중요해요. 줄자로 키를 잴 때도 벽 바닥 0에서 시작하는 것과 같아요. 시작한 눈금과 끝난 눈금을 알면 길이를 정확히 구할 수 있어요.",
    "core": [
      "자에서 큰 눈금 한 칸이 1cm예요. 큰 눈금 10칸은 10cm이고, 100칸은 100cm예요.",
      "길이 = 끝나는 눈금 - 시작하는 눈금이에요. 0cm에서 시작해 6cm까지 왔으면 6 - 0 = 6cm예요.",
      "0cm가 아닌 곳에서 시작했을 때가 중요해요. 2cm 눈금에서 시작해 7cm 눈금까지 왔으면 7 - 2 = 5cm예요. 끝 눈금 7을 그대로 쓰면 안 돼요.",
      "두 길이를 겹치지 않게 이어 붙이면 길이를 더해요. 8cm와 5cm를 이어 붙이면 8 + 5 = 13cm예요. 반대로 잘라 내면 빼요. 12cm 끈에서 4cm를 잘라내면 12 - 4 = 8cm예요.",
      "이어 붙인 뒤 또 잘라내면 앞에서부터 순서대로 계산해요. 10cm와 7cm를 이어 붙여 17cm가 되고, 5cm를 잘라내면 17 - 5 = 12cm예요. 3cm 색연필 4자루를 이어 붙이면 3 + 3 + 3 + 3 = 12cm예요. (같은 수를 여러 번 더한 것을 6단원에서 3 × 4로 짧게 써요.)",
      "같은 길이를 잴 때 더 적게 놓아도 되는 지우개가 클립보다 길어요. 연필을 지우개로 재니 4개, 클립으로 재니 5개라면 지우개 1개가 클립 1개보다 길어서 지우개가 더 길어요.",
      "눈대중으로 짐작해서 말할 때는 몸과 주변 물건을 기억해요. 어린이 손가락 한 개 너비는 약 1cm, 한 뼘은 약 12cm예요.",
      "두 연필의 길이를 비교할 때도 각각 ‘끝 - 시작’으로 길이를 먼저 구한 뒤 비교해요. 3cm에서 11cm까지 온 연필 A는 11 - 3 = 8cm, 2cm에서 9cm까지 온 연필 B는 9 - 2 = 7cm라서 A가 더 길어요."
    ],
    "steps": [
      "물건의 한쪽 끝을 자의 0cm에 맞춰요. 0이 아니면 시작 눈금을 기억해요.",
      "다른 쪽 끝이 가리키는 끝 눈금을 읽어요.",
      "‘끝 눈금 - 시작 눈금’으로 길이를 구해요.",
      "이어 붙이면 더하고, 잘라내면 빼요.",
      "같은 길이를 다른 물건으로 쟀다면, 더 적게 놓아도 되는 물건이 더 긴 물건이에요."
    ],
    "examples": [
      {
        "q": "3cm 눈금에서 11cm 눈금까지 온 연필의 길이는?",
        "steps": [
          "시작 눈금은 3cm, 끝 눈금은 11cm예요.",
          "11 - 3 = 8cm예요."
        ],
        "a": "11 − 3 = 8cm"
      },
      {
        "q": "8cm 테이프와 5cm 테이프를 겹치지 않게 이어 붙이면?",
        "steps": [
          "이어 붙이면 길이가 길어지니까 더해요.",
          "8 + 5 = 13cm예요."
        ],
        "a": "8 + 5 = 13cm"
      }
    ],
    "trap": "0cm가 아닌 눈금에서 시작했으면 끝 눈금을 그대로 길이라고 하면 안 돼요. 시작 눈금을 꼭 빼요. ‘이어 붙이면 더하기, 잘라내면 빼기’를 반대로 하지 않도록 해요. 같은 길이를 잴 때 개수가 더 많다고 더 긴 물건이 아니라, 더 적게 놓아도 되는 물건이 더 긴 물건이에요.",
    "keys": [
      "길이 = 끝나는 눈금 - 시작하는 눈금",
      "0cm부터 시작하는 게 제일 쉬워요.",
      "이어 붙이면 더하기, 잘라내면 빼기"
    ]
  },
  "분류하기": {
    "short": "분류하기",
    "tag": "5단원",
    "child": "daon",
    "subject": "math",
    "grade": "초2",
    "diagramCap": "그림 5 · 섞인 과일을 색깔별로 나누어 표로 옮기면 빨강 3·노랑 2·주황 4, 모두 9개. 색깔로 나누고 모양으로 또 나누면 4가지!",
    "diagram": "<svg data-testid=\"concept-svg\" viewBox=\"0 0 360 396\" role=\"img\" aria-label=\"섞인 과일을 색깔별로 나누어 표로 옮기면 빨강 3, 노랑 2, 주황 4, 모두 9개. 색깔로 나누고 모양으로 또 나누면 모두 4가지가 되는 분류 표\" xmlns=\"http://www.w3.org/2000/svg\">\n<defs>\n  <marker id=\"arrowClassif\" markerWidth=\"7\" markerHeight=\"7\" refX=\"5\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#5f6b84\"/></marker>\n</defs>\n<rect x=\"0\" y=\"0\" width=\"360\" height=\"396\" rx=\"18\" fill=\"#eef8f3\"/>\n<g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\">\n  <text x=\"180\" y=\"22\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#1d4ed8\">① 섞인 과일을 색깔별로 나누어 표로!</text>\n  <rect x=\"10\" y=\"32\" width=\"114\" height=\"140\" rx=\"12\" fill=\"#ffffff\" stroke=\"#cfe0fb\" stroke-width=\"1.5\"/>\n  <text x=\"67\" y=\"50\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#5f6b84\">섞여 있는 과일</text>\n  <circle cx=\"36\" cy=\"84\" r=\"13\" fill=\"#ff6b6b\" stroke=\"#dc2626\" stroke-width=\"2\"/><line x1=\"36\" y1=\"71\" x2=\"37\" y2=\"67\" stroke=\"#7c4a03\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M37,68 q6,-4 10,1 q-6,4 -10,-1\" fill=\"#58c98a\" stroke=\"#2f9e64\" stroke-width=\"1.2\"/>\n  <path d=\"M72,65 C76.5,65 78.5,70 78.5,74 C78.5,77 84,81 84,86 C84,91 78.5,93 72,93 C65.5,93 60,91 60,86 C60,81 65.5,77 65.5,74 C65.5,70 67.5,65 72,65 Z\" fill=\"#ffd84d\" stroke=\"#d9a400\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"72\" y1=\"66\" x2=\"73\" y2=\"61\" stroke=\"#7c4a03\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M73,62 q5,-3 8,1 q-5,3 -8,-1\" fill=\"#58c98a\" stroke=\"#2f9e64\" stroke-width=\"1.1\"/>\n  <circle cx=\"104\" cy=\"84\" r=\"10.5\" fill=\"#ffa94d\" stroke=\"#e57a00\" stroke-width=\"2\"/><circle cx=\"104\" cy=\"76.0\" r=\"1.8\" fill=\"#8a4b00\"/>\n  <circle cx=\"28\" cy=\"112\" r=\"10.5\" fill=\"#ffa94d\" stroke=\"#e57a00\" stroke-width=\"2\"/><circle cx=\"28\" cy=\"104.0\" r=\"1.8\" fill=\"#8a4b00\"/>\n  <circle cx=\"60\" cy=\"108\" r=\"13\" fill=\"#ff6b6b\" stroke=\"#dc2626\" stroke-width=\"2\"/><line x1=\"60\" y1=\"95\" x2=\"61\" y2=\"91\" stroke=\"#7c4a03\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M61,92 q6,-4 10,1 q-6,4 -10,-1\" fill=\"#58c98a\" stroke=\"#2f9e64\" stroke-width=\"1.2\"/>\n  <path d=\"M94,104 C98.5,104 100.5,109 100.5,113 C100.5,116 106,120 106,125 C106,130 100.5,132 94,132 C87.5,132 82,130 82,125 C82,120 87.5,116 87.5,113 C87.5,109 89.5,104 94,104 Z\" fill=\"#ffd84d\" stroke=\"#d9a400\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"94\" y1=\"105\" x2=\"95\" y2=\"100\" stroke=\"#7c4a03\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M95,101 q5,-3 8,1 q-5,3 -8,-1\" fill=\"#58c98a\" stroke=\"#2f9e64\" stroke-width=\"1.1\"/>\n  <circle cx=\"36\" cy=\"144\" r=\"13\" fill=\"#ff6b6b\" stroke=\"#dc2626\" stroke-width=\"2\"/><line x1=\"36\" y1=\"131\" x2=\"37\" y2=\"127\" stroke=\"#7c4a03\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M37,128 q6,-4 10,1 q-6,4 -10,-1\" fill=\"#58c98a\" stroke=\"#2f9e64\" stroke-width=\"1.2\"/>\n  <circle cx=\"72\" cy=\"142\" r=\"10.5\" fill=\"#ffa94d\" stroke=\"#e57a00\" stroke-width=\"2\"/><circle cx=\"72\" cy=\"134.0\" r=\"1.8\" fill=\"#8a4b00\"/>\n  <circle cx=\"106\" cy=\"146\" r=\"10.5\" fill=\"#ffa94d\" stroke=\"#e57a00\" stroke-width=\"2\"/><circle cx=\"106\" cy=\"138.0\" r=\"1.8\" fill=\"#8a4b00\"/>\n  <path d=\"M128,102 L182,102\" fill=\"none\" stroke=\"#5f6b84\" stroke-width=\"2\" marker-end=\"url(#arrowClassif)\"/>\n  <text x=\"154\" y=\"88\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#5f6b84\">색깔별로</text>\n  <text x=\"154\" y=\"122\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#5f6b84\">나누면!</text>\n  <rect x=\"186\" y=\"36\" width=\"166\" height=\"26\" rx=\"8\" fill=\"#dff3e7\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <text x=\"232\" y=\"54\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#147038\">색깔</text>\n  <text x=\"306\" y=\"54\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#147038\">개수</text>\n  <rect x=\"186\" y=\"62\" width=\"166\" height=\"26\" rx=\"8\" fill=\"#ffffff\" stroke=\"#f3c0c0\" stroke-width=\"1.5\"/>\n  <circle cx=\"204\" cy=\"75\" r=\"7\" fill=\"#ff6b6b\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <text x=\"232\" y=\"80\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#b91c1c\">빨강</text>\n  <text x=\"306\" y=\"80\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#172033\">3개</text>\n  <rect x=\"186\" y=\"88\" width=\"166\" height=\"26\" rx=\"8\" fill=\"#ffffff\" stroke=\"#f0d98a\" stroke-width=\"1.5\"/>\n  <circle cx=\"204\" cy=\"101\" r=\"7\" fill=\"#ffd84d\" stroke=\"#d9a400\" stroke-width=\"1.5\"/>\n  <text x=\"232\" y=\"106\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#9a6a00\">노랑</text>\n  <text x=\"306\" y=\"106\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#172033\">2개</text>\n  <rect x=\"186\" y=\"114\" width=\"166\" height=\"26\" rx=\"8\" fill=\"#ffffff\" stroke=\"#f3c08a\" stroke-width=\"1.5\"/>\n  <circle cx=\"204\" cy=\"127\" r=\"7\" fill=\"#ffa94d\" stroke=\"#e57a00\" stroke-width=\"1.5\"/>\n  <text x=\"232\" y=\"132\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#9a4a08\">주황</text>\n  <text x=\"306\" y=\"132\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#172033\">4개</text>\n  <rect x=\"186\" y=\"140\" width=\"166\" height=\"28\" rx=\"8\" fill=\"#fff4e0\" stroke=\"#f2c98a\" stroke-width=\"1.5\"/>\n  <text x=\"232\" y=\"159\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#9a4a08\">모두</text>\n  <text x=\"306\" y=\"159\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#9a4a08\">3 + 2 + 4 = 9개</text>\n  <line x1=\"14\" y1=\"182\" x2=\"346\" y2=\"182\" stroke=\"#b7d9c8\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n  <g transform=\"translate(14,186) scale(0.94)\">\n<text x=\"180\" y=\"24\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#1d4ed8\">색깔로 나누고 → 모양으로 또 나누면</text>\n  <rect x=\"104\" y=\"40\" width=\"116\" height=\"32\" rx=\"8\" fill=\"#ffe1e1\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <rect x=\"220\" y=\"40\" width=\"116\" height=\"32\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <text x=\"162\" y=\"61\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#b91c1c\">빨강</text>\n  <text x=\"278\" y=\"61\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1d4ed8\">파랑</text>\n  <rect x=\"18\" y=\"72\" width=\"86\" height=\"56\" rx=\"8\" fill=\"#dff3e7\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <rect x=\"18\" y=\"128\" width=\"86\" height=\"56\" rx=\"8\" fill=\"#dff3e7\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <text x=\"61\" y=\"104\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#147038\">동그란 것</text>\n  <text x=\"61\" y=\"160\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#147038\">네모난 것</text>\n  <rect x=\"104\" y=\"72\" width=\"116\" height=\"56\" rx=\"8\" fill=\"#ffffff\" stroke=\"#f3c0c0\" stroke-width=\"1.5\"/>\n  <rect x=\"220\" y=\"72\" width=\"116\" height=\"56\" rx=\"8\" fill=\"#ffffff\" stroke=\"#b9d1f7\" stroke-width=\"1.5\"/>\n  <rect x=\"104\" y=\"128\" width=\"116\" height=\"56\" rx=\"8\" fill=\"#ffffff\" stroke=\"#f3c0c0\" stroke-width=\"1.5\"/>\n  <rect x=\"220\" y=\"128\" width=\"116\" height=\"56\" rx=\"8\" fill=\"#ffffff\" stroke=\"#b9d1f7\" stroke-width=\"1.5\"/>\n  <circle cx=\"162\" cy=\"100\" r=\"20\" fill=\"#ff8a8a\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n  <circle cx=\"278\" cy=\"100\" r=\"20\" fill=\"#7fb0ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n  <rect x=\"143\" y=\"138\" width=\"38\" height=\"38\" rx=\"5\" fill=\"#ff8a8a\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n  <rect x=\"259\" y=\"138\" width=\"38\" height=\"38\" rx=\"5\" fill=\"#7fb0ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n  <rect x=\"44\" y=\"192\" width=\"272\" height=\"24\" rx=\"12\" fill=\"#fff4e0\" stroke=\"#f2c98a\" stroke-width=\"1.5\"/>\n  <text x=\"180\" y=\"209\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#9a4a08\">2가지씩 2번 나누면 → 4가지!</text>\n  </g>\n</g>\n</svg>",
    "intro": "장난감을 정리할 때 ‘색깔별로 나누자’, ‘종류별로 나누자’라고 기준을 정하면 금방 찾을 수 있어요. 이렇게 기준을 정해 같은 것끼리 묶는 것을 분류라고 해요. 기준이 바뀌면 묶음도 바뀌어요.",
    "core": [
      "분류는 기준을 정해서 같은 것끼리 한데 묶는 것이에요. 기준은 종류(사과·배·귤), 색깔(빨강·파랑), 크기(큰 것·작은 것)처럼 여러 가지가 될 수 있어요.",
      "기준이 바뀌면 결과도 바뀌어요. 같은 과일이라도 ‘종류별’로 나누면 사과·배·귤로 나뉘고, ‘색깔별’로 나누면 빨강·노랑·주황처럼 다르게 나뉘어요. 그래서 문제를 풀기 전에 ‘어떤 기준인지’ 먼저 확인해요.",
      "표로 정리하면 하나도 빠뜨리지 않고 셀 수 있어요. 표에서 가장 많은 것은 수가 가장 큰 것, 가장 적은 것은 수가 가장 작은 것이에요. 모두 몇 개인지 구할 때는 각 수를 모두 더해요.",
      "전체에서 나눈 부분을 알면 나머지 부분을 구할 수 있어요. 전체 = 부분 + 부분이니까, 부분 하나 = 전체 - 다른 부분들이에요. 동물 8마리를 날 수 있는 것과 없는 것으로 나누었는데 날 수 있는 동물이 3마리라면 날 수 없는 동물은 8 - 3 = 5마리예요.",
      "과일 9개를 사과·배·귤로 나누었는데 사과 2개, 귤 5개라면 배는 9 - 2 - 5 = 2개예요. 두 가지를 빼면 나머지 한 가지가 나와요.",
      "차이를 구할 때는 큰 수에서 작은 수를 빼요. 연필 4개와 지우개 2개라면 연필이 4 - 2 = 2개 더 많아요.",
      "차례로 두 번 나눌 때는 첫 번째 기준으로 몇 가지인지, 두 번째 기준으로 각각 몇 가지씩 나뉘는지 세어 봐요. 큰 구슬·작은 구슬 2가지로 나눈 뒤, 큰 구슬도 빨강·파랑 2가지, 작은 구슬도 빨강·파랑 2가지로 나누면 앞의 2가지가 각각 2가지씩 나뉘어 모두 4가지(2+2)가 돼요.",
      "조사해서 모은 것도 표로 만들면 편해요. 빨강 4명, 파랑 6명, 노랑 3명이면 모두 4 + 6 + 3 = 13명이고, 가장 많은 색은 6명인 파랑, 가장 적은 색은 3명인 노랑이에요."
    ],
    "steps": [
      "무엇을 어떤 기준으로 나누는지 문제에서 찾아요.",
      "기준에 맞게 묶고, 묶음마다 몇 개인지 세요.",
      "표에 차례로 적고, 가장 많은 것·가장 적은 것·전체를 구해요.",
      "전체에서 빠진 부분이 있으면 ‘전체 - 다른 부분들’로 빼요.",
      "두 번 나누면 2가지씩 2번 → 2 + 2 = 4가지로 세요. (곱셈으로 세지 않아요.)"
    ],
    "examples": [
      {
        "q": "사과 3개, 배 2개, 귤 4개일 때 가장 많은 과일은?",
        "steps": [
          "표에서 수를 비교해요. 사과 3, 배 2, 귤 4예요.",
          "4가 가장 크니까 귤이 가장 많아요."
        ],
        "a": "귤 (4개)"
      },
      {
        "q": "사과 3개, 배 2개, 귤 4개는 모두 몇 개일까요?",
        "steps": [
          "전체를 구할 때는 각 수를 모두 더해요.",
          "3 + 2 + 4 = 9개예요."
        ],
        "a": "3 + 2 + 4 = 9개"
      }
    ],
    "trap": "기준이 바뀌면 묶음도 바뀌어요. 문제가 ‘종류별’인지 ‘색깔별’인지 먼저 확인해요. 가장 많은 것과 가장 적은 것을 바꿔 읽지 않도록 표에서 수를 하나씩 짝지어 확인해요. 전체에서 부분을 뺄 때는 빠뜨린 묶음이 없는지 꼭 세어 봐요.",
    "keys": [
      "분류는 기준을 정해 같은 것끼리 묶는 거예요.",
      "기준이 바뀌면 묶음도 바뀌어요.",
      "빠진 부분 = 전체 - 다른 부분들"
    ]
  },
  "곱셈": {
    "short": "곱셈",
    "tag": "6단원",
    "child": "daon",
    "subject": "math",
    "grade": "초2",
    "diagramCap": "그림 6 · 3개씩 4묶음은 3 × 4 = 12개.",
    "diagram": "<svg data-testid=\"concept-svg\" viewBox=\"0 0 360 220\" role=\"img\" aria-label=\"접시 네 개에 귤이 3개씩 놓여 있어 3 곱하기 4는 12\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect x=\"0\" y=\"0\" width=\"360\" height=\"220\" rx=\"18\" fill=\"#eef5ff\"/>\n<g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\">\n  <text x=\"180\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#9a4a08\">접시마다 귤이 3개씩!</text>\n  <ellipse cx=\"54\" cy=\"96\" rx=\"32\" ry=\"25\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2.5\"/>\n  <ellipse cx=\"138\" cy=\"96\" rx=\"32\" ry=\"25\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2.5\"/>\n  <ellipse cx=\"222\" cy=\"96\" rx=\"32\" ry=\"25\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2.5\"/>\n  <ellipse cx=\"306\" cy=\"96\" rx=\"32\" ry=\"25\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"2.5\"/>\n  <g fill=\"#ff8a65\" stroke=\"#e0533d\" stroke-width=\"1.5\">\n    <circle cx=\"42\" cy=\"94\" r=\"7.5\"/><circle cx=\"66\" cy=\"94\" r=\"7.5\"/><circle cx=\"54\" cy=\"104\" r=\"7.5\"/>\n    <circle cx=\"126\" cy=\"94\" r=\"7.5\"/><circle cx=\"150\" cy=\"94\" r=\"7.5\"/><circle cx=\"138\" cy=\"104\" r=\"7.5\"/>\n    <circle cx=\"210\" cy=\"94\" r=\"7.5\"/><circle cx=\"234\" cy=\"94\" r=\"7.5\"/><circle cx=\"222\" cy=\"104\" r=\"7.5\"/>\n    <circle cx=\"294\" cy=\"94\" r=\"7.5\"/><circle cx=\"318\" cy=\"94\" r=\"7.5\"/><circle cx=\"306\" cy=\"104\" r=\"7.5\"/>\n  </g>\n  <text x=\"54\" y=\"142\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">1묶음</text>\n  <text x=\"138\" y=\"142\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">2묶음</text>\n  <text x=\"222\" y=\"142\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">3묶음</text>\n  <text x=\"306\" y=\"142\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">4묶음</text>\n  <path d=\"M30,128 H330\" stroke=\"#94a3d8\" stroke-width=\"1.5\"/>\n  <path d=\"M30,123 V133 M330,123 V133\" stroke=\"#94a3d8\" stroke-width=\"1.5\"/>\n  <rect x=\"24\" y=\"160\" width=\"312\" height=\"46\" rx=\"14\" fill=\"#ffffff\" stroke=\"#cfe0fb\" stroke-width=\"1.5\"/>\n  <text x=\"180\" y=\"188\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#172033\"><tspan fill=\"#9a4a08\">3</tspan>개씩 <tspan fill=\"#1d4ed8\">4</tspan>묶음 = <tspan fill=\"#9a4a08\">3</tspan> × <tspan fill=\"#1d4ed8\">4</tspan> = <tspan fill=\"#147038\">12</tspan>개</text>\n</g>\n</svg>",
    "intro": "똑같은 수를 여러 번 더할 때 ‘+’를 여러 번 쓰는 대신 짧게 쓰는 방법이 곱셈이에요. 접시 4개에 귤이 3개씩 놓여 있을 때, 하나씩 세지 않고 3 × 4로 한 번에 셀 수 있어요!",
    "core": [
      "곱셈은 같은 수를 여러 번 더한 것이에요. 4 + 4 + 4는 4가 3번 더해진 것이라서 4 × 3으로 써요. 2 + 2 + 2 + 2 + 2는 2가 5번이라서 2 × 5예요.",
      "‘몇 개씩’과 ‘몇 묶음’을 찾으면 곱셈식이 돼요. 3개씩 4묶음은 3 × 4 = 12이고, 5개씩 3묶음은 5 × 3 = 15예요.",
      "‘몇의 몇 배’도 곱셈이에요. 3의 4배는 3을 4번 더한 것(3+3+3+3=12)과 같아서 3 × 4 = 12예요. 6 × 2는 6의 2배이고, 4개씩 3봉지는 4의 3배예요.",
      "곱셈식은 ‘몇 개씩’을 앞에, ‘몇 묶음’을 뒤에 쓰는 습관을 들여요. 그림처럼 접시마다 귤이 3개씩 있고 접시가 4개면 3개씩 4묶음이라서 3 × 4예요.",
      "두 곱셈의 크기를 비교할 때는 각각 계산해서 비교해요. 3개씩 4봉지는 3 × 4 = 12개, 2개씩 6봉지는 2 × 6 = 12개라서 둘 다 12개로 같아요.",
      "한 봉지에 3개씩 4봉지와 낱개 2개가 있으면 ‘3 × 4 = 12’를 먼저 구하고 낱개 2개를 더해서 12 + 2 = 14개예요.",
      "두 사람이 가진 수를 비교할 때도 각각 곱셈으로 구해서 빼요. 민지는 3개씩 4봉지라서 12개, 준기는 4개씩 2봉지라서 8개예요. 12 - 8 = 4개 더 많아요."
    ],
    "steps": [
      "같은 수가 몇 번 더해졌는지 찾아요. 그것이 ‘몇 개씩’이에요.",
      "그 묶음이 몇 개 있는지 세요. 그것이 ‘몇 묶음’이에요.",
      "‘몇 개씩 × 몇 묶음’으로 곱셈식을 써요.",
      "같은 수를 반복해서 더하거나 뛰어 세어 답을 구해요. (곱셈구구는 2학기에서 배우지만, 2학년 1학기에는 덧셈을 반복하거나 몇의 몇 배로 생각해서 답을 구할 수 있어요.)",
      "낱개가 더 있으면 곱셈을 먼저 하고 마지막에 더해요."
    ],
    "examples": [
      {
        "q": "4 + 4 + 4를 곱셈식으로 나타내면?",
        "steps": [
          "더해지는 수는 4로 같아요.",
          "4가 몇 번 더해졌는지 세면 3번이에요.",
          "그래서 4 × 3이에요."
        ],
        "a": "4 × 3 (4가 3개)"
      },
      {
        "q": "접시 3개에 귤이 4개씩 놓여 있으면 모두 몇 개?",
        "steps": [
          "한 접시에 4개씩, 접시가 3개예요.",
          "4개씩 3묶음이니까 4 × 3 = 12개예요."
        ],
        "a": "4 × 3 = 12개"
      }
    ],
    "trap": "보기에 5 × 2와 2 × 5가 둘 다 있으면, 문제가 ‘2가 5개’를 말하는지 ‘5가 2개’를 말하는지 읽고 2 × 5처럼 ‘몇 개씩’을 앞에 쓴 식을 골라요. ‘3개씩 4묶음’을 3 + 4로 계산하지 않도록 해요. ‘3의 4배’는 3 × 4이지 3 + 4가 아니에요.",
    "keys": [
      "곱셈은 같은 수를 여러 번 더한 것이에요.",
      "‘몇 개씩 × 몇 묶음’ 순서로 써요. (3개씩 4묶음 = 3 × 4)",
      "3의 4배는 3 + 3 + 3 + 3 = 3 × 4"
    ]
  },
  "단모음(a/e)": {
    "short": "단모음(a/e)",
    "tag": "영어 유형 · 초3 영어 준비",
    "child": "daon",
    "subject": "english",
    "grade": "초2",
    "diagramCap": "그림 7 · cat은 a /애/(입을 크게!), bed는 e /에/(입을 옆으로!) 소리가 나요.",
    "diagram": "<svg data-testid=\"concept-svg\" viewBox=\"0 0 360 220\" role=\"img\" aria-label=\"단모음 a는 입을 크게 벌린 애 소리 cat, e는 입을 옆으로 벌린 에 소리 bed 그림\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect x=\"0\" y=\"0\" width=\"360\" height=\"220\" rx=\"18\" fill=\"#eef5ff\"/>\n<g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\">\n  <rect x=\"12\" y=\"12\" width=\"164\" height=\"196\" rx=\"14\" fill=\"#fff7fb\" stroke=\"#f3b6d2\" stroke-width=\"1.5\"/>\n  <rect x=\"24\" y=\"22\" width=\"88\" height=\"28\" rx=\"14\" fill=\"#ffe4f0\"/>\n  <text x=\"68\" y=\"41\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#be185d\">a = /애/</text>\n  <circle cx=\"144\" cy=\"36\" r=\"16\" fill=\"#ffd7a8\" stroke=\"#e08b3c\" stroke-width=\"2\"/>\n  <circle cx=\"138\" cy=\"30\" r=\"1.9\" fill=\"#3b2a1a\"/><circle cx=\"150\" cy=\"30\" r=\"1.9\" fill=\"#3b2a1a\"/>\n  <ellipse cx=\"144\" cy=\"40\" rx=\"8\" ry=\"9\" fill=\"#7c2d12\"/><ellipse cx=\"144\" cy=\"44\" rx=\"4.5\" ry=\"3.5\" fill=\"#f472b6\"/>\n  <polygon points=\"64,74 60,46 84,58\" fill=\"#ffd7a8\" stroke=\"#e08b3c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n  <polygon points=\"112,74 116,46 92,58\" fill=\"#ffd7a8\" stroke=\"#e08b3c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n  <circle cx=\"88\" cy=\"92\" r=\"30\" fill=\"#ffd7a8\" stroke=\"#e08b3c\" stroke-width=\"2.5\"/>\n  <circle cx=\"78\" cy=\"88\" r=\"3.5\" fill=\"#3b2a1a\"/><circle cx=\"98\" cy=\"88\" r=\"3.5\" fill=\"#3b2a1a\"/>\n  <polygon points=\"88,97 84,93 92,93\" fill=\"#f472b6\"/>\n  <path d=\"M88,97 Q84,104 78,100 M88,97 Q92,104 98,100\" fill=\"none\" stroke=\"#7c4a03\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"M58,90 L74,92 M58,98 L74,98 M102,92 L118,90 M102,98 L118,98\" stroke=\"#7c4a03\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <circle cx=\"94\" cy=\"152\" r=\"12\" fill=\"#ffe4f0\" stroke=\"#f472b6\" stroke-width=\"1.5\"/>\n  <text x=\"70\" y=\"157\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"800\" fill=\"#172033\">c</text>\n  <text x=\"94\" y=\"158\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"800\" fill=\"#be185d\">a</text>\n  <text x=\"118\" y=\"157\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"800\" fill=\"#172033\">t</text>\n  <text x=\"94\" y=\"186\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#be185d\">cat · /캣/</text>\n  <rect x=\"184\" y=\"12\" width=\"164\" height=\"196\" rx=\"14\" fill=\"#f4f8ff\" stroke=\"#a9c8f5\" stroke-width=\"1.5\"/>\n  <rect x=\"196\" y=\"22\" width=\"88\" height=\"28\" rx=\"14\" fill=\"#dbeafe\"/>\n  <text x=\"240\" y=\"41\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1d4ed8\">e = /에/</text>\n  <circle cx=\"316\" cy=\"36\" r=\"16\" fill=\"#ffd7a8\" stroke=\"#e08b3c\" stroke-width=\"2\"/>\n  <circle cx=\"310\" cy=\"30\" r=\"1.9\" fill=\"#3b2a1a\"/><circle cx=\"322\" cy=\"30\" r=\"1.9\" fill=\"#3b2a1a\"/>\n  <rect x=\"307\" y=\"36\" width=\"18\" height=\"7\" rx=\"3.5\" fill=\"#7c2d12\"/><line x1=\"310\" y1=\"39.5\" x2=\"322\" y2=\"39.5\" stroke=\"#ffffff\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  <rect x=\"206\" y=\"62\" width=\"12\" height=\"58\" rx=\"4\" fill=\"#93b4e8\" stroke=\"#5b82c9\" stroke-width=\"2\"/>\n  <rect x=\"218\" y=\"98\" width=\"98\" height=\"22\" rx=\"6\" fill=\"#cfe2ff\" stroke=\"#5b82c9\" stroke-width=\"2\"/>\n  <rect x=\"224\" y=\"82\" width=\"32\" height=\"16\" rx=\"6\" fill=\"#ffffff\" stroke=\"#9db8e8\" stroke-width=\"1.5\"/>\n  <rect x=\"254\" y=\"80\" width=\"62\" height=\"28\" rx=\"6\" fill=\"#a7c7ff\" stroke=\"#5b82c9\" stroke-width=\"2\"/>\n  <rect x=\"226\" y=\"118\" width=\"7\" height=\"12\" rx=\"2\" fill=\"#5b82c9\"/>\n  <rect x=\"302\" y=\"118\" width=\"7\" height=\"12\" rx=\"2\" fill=\"#5b82c9\"/>\n  <circle cx=\"266\" cy=\"152\" r=\"12\" fill=\"#dbeafe\" stroke=\"#60a5fa\" stroke-width=\"1.5\"/>\n  <text x=\"242\" y=\"157\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"800\" fill=\"#172033\">b</text>\n  <text x=\"266\" y=\"158\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"800\" fill=\"#1d4ed8\">e</text>\n  <text x=\"290\" y=\"157\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"800\" fill=\"#172033\">d</text>\n  <text x=\"266\" y=\"186\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#1d4ed8\">bed · /베드/</text>\n</g>\n</svg>",
    "intro": "영어 단어는 글자마다 소리가 있어요. 가운데에 a가 있으면 입을 크게 벌리고 짧게 /애/, e가 있으면 입을 옆으로 벌리고 짧게 /에/ 소리를 내요. 고양이 cat은 ‘캣’, 침대 bed는 ‘베드’처럼 소리 내어 읽으면 훨씬 쉽게 구별할 수 있어요!",
    "core": [
      "단모음 a는 /애/ 소리예요. ‘자음 + a + 자음’ 모양이면 가운데 a를 짧게 /애/라고 읽어요. cat(캣), bag(백), map(맵), hat(핫), fan(팬)이 모두 그래요.",
      "단모음 e는 /에/ 소리예요. ‘자음 + e + 자음’ 모양이면 가운데 e를 짧게 /에/라고 읽어요. pen(펜), bed(베드), net(넷), red(레드), ten(텐), leg(레그)이 그래요.",
      "글자 모양만 보고 고르면 헷갈려요. 꼭 소리 내어 읽어 봐요. bag은 ‘백’이라서 /애/, bed는 ‘베드’라서 /에/예요.",
      "/애/ 소리가 나는 단어: cat, hat, bat, bag, map, cap, fan, pan, dad, jam, nap, rat, sad, tap, van이 있어요.",
      "/에/ 소리가 나는 단어: pen, ten, hen, bed, red, net, wet, web, leg, men, jet, pet이 있어요.",
      "‘나머지 셋과 다른 것’을 고를 때는 단어마다 가운데 글자가 a인지 e인지 표시해 보고, 셋은 같은 소리, 하나만 다른 소리인지 확인해요. 예를 들어 bag(애)·fan(애)·van(애)과 bed(에)가 있으면 bed가 달라요.",
      "두 단어의 소리가 같은지 다른지 물을 때도 두 단어를 각각 소리 내어 읽어요. cat과 map은 둘 다 /애/로 같고, pen과 hat은 /에/와 /애/로 달라요."
    ],
    "steps": [
      "단어를 천천히 소리 내어 읽어요.",
      "가운데 모음 글자가 a인지 e인지 찾아요.",
      "a면 /애/, e면 /에/ 소리를 떠올려요.",
      "여러 단어 중 다른 소리를 찾을 때는 셋은 같은 소리인지, 하나만 다른지 확인해요."
    ],
    "examples": [
      {
        "q": "cat, bag, map의 가운데 모음 소리는?",
        "steps": [
          "세 단어 모두 가운데 글자가 a예요.",
          "cat(캣), bag(백), map(맵) 모두 /애/ 소리예요."
        ],
        "a": "/애/ (a)"
      },
      {
        "q": "pen, bed, net의 가운데 모음 소리는?",
        "steps": [
          "세 단어 모두 가운데 글자가 e예요.",
          "pen(펜), bed(베드), net(넷) 모두 /에/ 소리예요."
        ],
        "a": "/에/ (e)"
      }
    ],
    "trap": "글자 모양만 보고 고르지 말고 꼭 소리 내어 읽어요. bag은 /애/, bed는 /에/예요. 단어 첫 글자 발음에 끌려서 e를 a로 착각하지 않도록 가운데 글자를 손가락으로 짚어 확인해요.",
    "keys": [
      "a는 입을 크게 벌려 /애/ — cat, bag, map",
      "e는 입을 옆으로 벌려 /에/ — pen, bed, net",
      "가운데 글자를 손가락으로 짚고 소리 내어 읽어요!"
    ]
  },
  "a/an": {
    "short": "a/an",
    "tag": "영어 유형 · 초3 영어 준비",
    "child": "daon",
    "subject": "english",
    "grade": "초2",
    "diagramCap": "그림 8 · 모음 소리로 시작하면 an apple, 자음 소리로 시작하면 a book.",
    "diagram": "<svg data-testid=\"concept-svg\" viewBox=\"0 0 360 220\" role=\"img\" aria-label=\"모음 소리로 시작하면 an apple, 자음 소리로 시작하면 a book\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect x=\"0\" y=\"0\" width=\"360\" height=\"220\" rx=\"18\" fill=\"#f3f0ff\"/>\n<g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\">\n  <circle cx=\"126\" cy=\"24\" r=\"13\" fill=\"#e0e7ff\" stroke=\"#818cf8\" stroke-width=\"1.5\"/><text x=\"126\" y=\"29\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#4338ca\">a</text>\n  <circle cx=\"153\" cy=\"24\" r=\"13\" fill=\"#e0e7ff\" stroke=\"#818cf8\" stroke-width=\"1.5\"/><text x=\"153\" y=\"29\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#4338ca\">e</text>\n  <circle cx=\"180\" cy=\"24\" r=\"13\" fill=\"#e0e7ff\" stroke=\"#818cf8\" stroke-width=\"1.5\"/><text x=\"180\" y=\"29\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#4338ca\">i</text>\n  <circle cx=\"207\" cy=\"24\" r=\"13\" fill=\"#e0e7ff\" stroke=\"#818cf8\" stroke-width=\"1.5\"/><text x=\"207\" y=\"29\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#4338ca\">o</text>\n  <circle cx=\"234\" cy=\"24\" r=\"13\" fill=\"#e0e7ff\" stroke=\"#818cf8\" stroke-width=\"1.5\"/><text x=\"234\" y=\"29\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#4338ca\">u</text>\n  <text x=\"180\" y=\"58\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#4338ca\">모음 소리로 시작하면 → an</text>\n  <rect x=\"12\" y=\"72\" width=\"164\" height=\"122\" rx=\"16\" fill=\"#fff7f8\" stroke=\"#f4b8c5\" stroke-width=\"1.5\"/>\n  <circle cx=\"94\" cy=\"106\" r=\"22\" fill=\"#ff6b6b\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n  <line x1=\"94\" y1=\"84\" x2=\"97\" y2=\"70\" stroke=\"#7c4a03\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  <path d=\"M97,72 Q112,64 116,76 Q104,82 97,72\" fill=\"#4ade80\" stroke=\"#16a34a\" stroke-width=\"1.5\"/>\n  <text x=\"94\" y=\"158\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#172033\"><tspan fill=\"#be123c\">an</tspan> apple</text>\n  <text x=\"94\" y=\"180\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#5f6b84\">apple은 /애/ 모음 소리!</text>\n  <rect x=\"184\" y=\"72\" width=\"164\" height=\"122\" rx=\"16\" fill=\"#f5f9ff\" stroke=\"#a9c8f5\" stroke-width=\"1.5\"/>\n  <rect x=\"238\" y=\"82\" width=\"56\" height=\"42\" rx=\"5\" fill=\"#60a5fa\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n  <line x1=\"266\" y1=\"83\" x2=\"266\" y2=\"123\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n  <rect x=\"272\" y=\"78\" width=\"10\" height=\"14\" rx=\"2\" fill=\"#fde68a\" stroke=\"#d97706\" stroke-width=\"1.2\"/>\n  <text x=\"266\" y=\"158\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#172033\"><tspan fill=\"#1d4ed8\">a</tspan> book</text>\n  <text x=\"266\" y=\"180\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#5f6b84\">book은 /브/ 자음 소리!</text>\n  <text x=\"180\" y=\"212\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#4338ca\">첫 글자가 아니라 첫소리로 정해요!</text>\n</g>\n</svg>",
    "intro": "영어에서 물건 하나를 말할 때 a 또는 an을 붙여요. 둘 다 ‘하나’라는 뜻이지만, 뒤에 오는 단어의 첫소리에 따라 a와 an 중 하나를 골라 써요. 소리 내어 읽어 보면 어느 쪽이 자연스러운지 금방 느낄 수 있어요! 사람이나 물건의 이름을 나타내는 말(book, apple 같은 것)을 ‘이름말’이라고 불러요.",
    "core": [
      "뒤에 오는 이름말의 첫소리가 자음 소리면 a를 써요. a book(책 한 권), a cat(고양이 한 마리), a dog(개 한 마리), a pen(펜 한 자루)이 그래요.",
      "뒤에 오는 이름말의 첫소리가 모음 소리면 an을 써요. an apple(사과 하나), an egg(달걀 하나), an orange(오렌지 하나), an umbrella(우산 하나)가 그래요.",
      "모음 글자 a, e, i, o, u로 시작해서 모음 소리로 나면 an을 써요. an elephant, an ant, an igloo, an octopus, an owl, an animal처럼 첫소리가 모음이면 an이에요.",
      "첫 글자가 아니라 첫소리로 정해요. ‘apple’은 a로 시작하니까 a를 쓸 것 같지만, 첫소리가 /애/ 모음 소리라서 an apple이에요.",
      "반대로 ‘book’은 첫소리가 /브/ 자음 소리라서 a book이에요. ‘puppy’도 /퍼/ 자음 소리라서 a puppy, ‘fish’도 /프/ 자음 소리라서 a fish예요.",
      "빈칸 문제에서 am, is, are는 ‘~이다’라고 말해 주는 말이라서 ‘하나’를 나타내는 자리에 들어가지 않아요. 물건 하나를 말할 때는 a/an을 골라야 해요.",
      "두 단어를 차례로 고르는 문제는 하나씩 따로 생각해요. ___ apple, ___ pen이면 apple은 an, pen은 a라서 ‘an, a’예요."
    ],
    "steps": [
      "빈칸 뒤에 오는 단어를 찾아요.",
      "그 단어의 첫소리를 소리 내어 읽어 봐요.",
      "첫소리가 모음(a·e·i·o·u 소리)이면 an, 자음이면 a를 써요.",
      "두 단어를 고를 때는 하나씩 차례로 정해요.",
      "am, is, are처럼 ‘~이다’라고 말해 주는 말이 보기 있으면 자리와 맞지 않으니 골라 내요."
    ],
    "examples": [
      {
        "q": "___ apple에 들어갈 말은?",
        "steps": [
          "뒤 단어 apple의 첫소리는 /애/ 모음 소리예요.",
          "모음 소리 앞에는 an을 써요.",
          "그래서 an apple이에요."
        ],
        "a": "an (모음 소리로 시작)"
      },
      {
        "q": "___ puppy와 ___ orange에 들어갈 말은?",
        "steps": [
          "puppy의 첫소리 /퍼/는 자음이라서 a puppy예요.",
          "orange의 첫소리 /오/는 모음이라서 an orange예요."
        ],
        "a": "a puppy / an orange"
      }
    ],
    "trap": "‘apple’은 a로 시작하니까 a를 쓴다고 생각하기 쉬운데, 모음 소리라서 an이에요. 첫 글자가 아니라 첫소리로 정해요. 보기에 am, is, are가 섞여 있어도 그것들은 ‘~이다’라고 말해 주는 말이라서 ‘하나’를 나타내는 빈칸에는 a/an만 들어가요.",
    "keys": [
      "첫 글자가 아니라 ‘첫소리’로 정해요.",
      "모음 소리 앞에는 an — an apple, an egg",
      "자음 소리 앞에는 a — a book, a cat"
    ]
  },
  "복수 -s": {
    "short": "복수 -s",
    "tag": "영어 유형 · 초3 영어 준비",
    "child": "daon",
    "subject": "english",
    "grade": "초2",
    "diagramCap": "그림 9 · 사과 한 개 apple, 여러 개 apples. -s / -es / -ies를 붙여요.",
    "diagram": "<svg data-testid=\"concept-svg\" viewBox=\"0 0 360 220\" role=\"img\" aria-label=\"사과 한 개 apple과 세 개 apples, 복수형 규칙 s, es, ies\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect x=\"0\" y=\"0\" width=\"360\" height=\"220\" rx=\"18\" fill=\"#eef5ff\"/>\n<g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\">\n  <rect x=\"12\" y=\"12\" width=\"164\" height=\"112\" rx=\"14\" fill=\"#ffffff\" stroke=\"#cfe0fb\" stroke-width=\"1.5\"/>\n  <text x=\"94\" y=\"34\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#5f6b84\">한 개</text>\n  <circle cx=\"94\" cy=\"76\" r=\"25\" fill=\"#ff6b6b\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n  <line x1=\"94\" y1=\"52\" x2=\"97\" y2=\"40\" stroke=\"#7c4a03\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  <path d=\"M97,42 Q110,34 114,46 Q103,52 97,42\" fill=\"#4ade80\" stroke=\"#16a34a\" stroke-width=\"1.5\"/>\n  <text x=\"94\" y=\"112\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#172033\">apple</text>\n  <rect x=\"184\" y=\"12\" width=\"164\" height=\"112\" rx=\"14\" fill=\"#f3f8ff\" stroke=\"#a9c8f5\" stroke-width=\"1.5\"/>\n  <text x=\"266\" y=\"34\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">여러 개</text>\n  <circle cx=\"240\" cy=\"74\" r=\"15\" fill=\"#ff6b6b\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <circle cx=\"292\" cy=\"74\" r=\"15\" fill=\"#ff6b6b\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <circle cx=\"266\" cy=\"94\" r=\"15\" fill=\"#ff6b6b\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <text x=\"266\" y=\"112\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#172033\">apple<tspan fill=\"#1d4ed8\">s</tspan></text>\n  <rect x=\"12\" y=\"134\" width=\"336\" height=\"78\" rx=\"14\" fill=\"#ffffff\" stroke=\"#cfe0fb\" stroke-width=\"1.5\"/>\n  <rect x=\"24\" y=\"143\" width=\"50\" height=\"20\" rx=\"10\" fill=\"#dbeafe\"/>\n  <text x=\"49\" y=\"157\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1d4ed8\">+ s</text>\n  <text x=\"84\" y=\"158\" font-size=\"13.5\" font-weight=\"700\" fill=\"#172033\">book → book<tspan fill=\"#1d4ed8\">s</tspan></text>\n  <rect x=\"24\" y=\"167\" width=\"50\" height=\"20\" rx=\"10\" fill=\"#dcfce7\"/>\n  <text x=\"49\" y=\"181\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#147038\">+ es</text>\n  <text x=\"84\" y=\"182\" font-size=\"12.5\" font-weight=\"700\" fill=\"#172033\">bus → bus<tspan fill=\"#147038\">es</tspan> · box → box<tspan fill=\"#147038\">es</tspan></text>\n  <rect x=\"24\" y=\"188\" width=\"54\" height=\"20\" rx=\"10\" fill=\"#ffedd5\"/>\n  <text x=\"51\" y=\"202\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#9a4a08\">y → ies</text>\n  <text x=\"84\" y=\"202\" font-size=\"12.5\" font-weight=\"700\" fill=\"#172033\">baby → bab<tspan fill=\"#9a4a08\">ies</tspan> <tspan fill=\"#5f6b84\" font-size=\"11\">(자음+y는 y를 i로!)</tspan></text>\n</g>\n</svg>",
    "intro": "사과 한 개는 apple, 사과 여러 개는 apples예요. 영어에서는 여러 개라는 걸 보여 주려고 이름말 끝을 바꿔요. 대부분은 -s를 붙이지만, 끝소리에 따라 -es나 -ies로 바꾸기도 해요!",
    "core": [
      "여러 개를 말할 때는 이름말 뒤에 -s를 붙이는 것이 기본이에요. book → books, cat → cats, dog → dogs, apple → apples, pen → pens, bag → bags, car → cars, hat → hats예요.",
      "s, x, ch, sh 소리로 끝나는 이름말은 뒤에 -es를 붙여요. bus → buses, box → boxes, watch → watches, class → classes, fox → foxes, dish → dishes가 그래요.",
      "왜 -es를 붙일까요? s, x, ch, sh처럼 바람이 새는 소리 뒤에 s만 붙이면 발음이 잘 안 들려서, e를 넣어 ‘즈’ 소리가 나게 해 주는 거예요.",
      "자음 + y로 끝나는 이름말은 y를 i로 바꾸고 -es를 붙여요. baby → babies, family → families처럼 ‘-ies’가 돼요.",
      "two, three처럼 ‘둘’, ‘셋’이 앞에 오면 여러 개라는 뜻이니까 이름말은 꼭 복수형으로 써요. two books, three apples, two boxes예요.",
      "모르는 단어가 나오면 끝소리부터 봐요. ‘box’는 x로 끝나니까 -es, ‘apple’은 그냥 e로 끝나니까 -s를 붙여요. 두 단어를 고를 때는 각각 따로 판단해요."
    ],
    "steps": [
      "이름말의 끝 글자와 끝소리를 확인해요.",
      "s, x, ch, sh 소리로 끝나면 -es를 붙여요.",
      "자음 + y로 끝나면 y를 i로 바꾸고 -es(-ies)를 붙여요.",
      "그 밖의 대부분은 -s를 붙여요.",
      "two, three 뒤에는 꼭 복수형을 써요."
    ],
    "examples": [
      {
        "q": "two ___ (book)",
        "steps": [
          "book은 s, x, ch, sh로 끝나지 않아요.",
          "대부분의 이름말처럼 -s를 붙여요.",
          "그래서 books예요."
        ],
        "a": "books"
      },
      {
        "q": "two ___ (box)",
        "steps": [
          "box는 x 소리로 끝나요.",
          "x로 끝나면 -es를 붙여요.",
          "그래서 boxes예요."
        ],
        "a": "boxes"
      }
    ],
    "trap": "‘bus’에 s가 이미 있다고 s만 붙이면 ‘buss’가 돼요. s, x, ch, sh로 끝나면 -es를 붙여요. ‘book’처럼 그냥 끝날 때는 -es가 아니라 -s만 붙여요(bookes는 틀려요). ‘-ies’는 자음 + y로 끝날 때만 나온다는 것도 기억해요.",
    "keys": [
      "대부분은 그냥 -s — book → books",
      "s·x·ch·sh 뒤에는 -es — bus → buses, box → boxes",
      "자음 + y는 y를 i로 바꿔 -ies — baby → babies"
    ]
  },
  "소유격(he/she/his/her)": {
    "short": "‘그의·그녀의’ 말(he/she/his/her)",
    "tag": "영어 유형 · 초3 영어 준비",
    "child": "daon",
    "subject": "english",
    "grade": "초2",
    "diagramCap": "그림 10 · 남자아이는 He·His, 여자아이는 She·Her.",
    "diagram": "<svg data-testid=\"concept-svg\" viewBox=\"0 0 360 252\" role=\"img\" aria-label=\"남자아이는 his bag, 여자아이는 her bag을 나타내는 ‘그의·그녀의’ 말 그림\" xmlns=\"http://www.w3.org/2000/svg\">\n<defs><marker id=\"arrowPossHis\" markerWidth=\"7\" markerHeight=\"7\" refX=\"5\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#1d4ed8\"/></marker><marker id=\"arrowPossHer\" markerWidth=\"7\" markerHeight=\"7\" refX=\"5\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#be185d\"/></marker></defs>\n<rect x=\"0\" y=\"0\" width=\"360\" height=\"252\" rx=\"18\" fill=\"#f3f0ff\"/>\n<g font-family=\"Pretendard, 'Apple SD Gothic Neo', sans-serif\">\n  <rect x=\"12\" y=\"12\" width=\"164\" height=\"228\" rx=\"14\" fill=\"#f5f9ff\" stroke=\"#b9d1f7\" stroke-width=\"1.5\"/>\n  <rect x=\"24\" y=\"22\" width=\"140\" height=\"26\" rx=\"13\" fill=\"#dbeafe\"/>\n  <text x=\"94\" y=\"39\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#1d4ed8\">남자아이 = He · His</text>\n  <path d=\"M36,92 Q36,62 60,62 Q84,62 84,92 Q76,78 60,76 Q44,78 36,92 Z\" fill=\"#4b3a2a\"/>\n  <circle cx=\"60\" cy=\"92\" r=\"23\" fill=\"#ffe0c2\" stroke=\"#d99a5b\" stroke-width=\"2\"/>\n  <circle cx=\"52\" cy=\"90\" r=\"3\" fill=\"#3b2a1a\"/><circle cx=\"68\" cy=\"90\" r=\"3\" fill=\"#3b2a1a\"/>\n  <path d=\"M54,100 Q60,106 66,100\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <rect x=\"40\" y=\"114\" width=\"40\" height=\"28\" rx=\"10\" fill=\"#93c5fd\" stroke=\"#3b82f6\" stroke-width=\"2\"/>\n  <line x1=\"84\" y1=\"98\" x2=\"108\" y2=\"98\" stroke=\"#1d4ed8\" stroke-width=\"2\" marker-end=\"url(#arrowPossHis)\"/>\n  <text x=\"96\" y=\"116\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#1d4ed8\">그의</text>\n  <rect x=\"114\" y=\"70\" width=\"50\" height=\"58\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#4f83e0\" stroke-width=\"2\"/>\n  <path d=\"M126,72 Q139,46 152,72\" fill=\"none\" stroke=\"#4f83e0\" stroke-width=\"3\"/>\n  <text x=\"139\" y=\"108\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#1d4ed8\">bag</text>\n  <text x=\"94\" y=\"158\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#1d4ed8\">his bag</text>\n  <text x=\"94\" y=\"182\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#5f6b84\">His name is Minho.</text>\n  <text x=\"94\" y=\"204\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#1d4ed8\">그의 이름은 민호야</text>\n  <rect x=\"184\" y=\"12\" width=\"164\" height=\"228\" rx=\"14\" fill=\"#fff7fb\" stroke=\"#f6b8d0\" stroke-width=\"1.5\"/>\n  <rect x=\"196\" y=\"22\" width=\"140\" height=\"26\" rx=\"13\" fill=\"#fce7f3\"/>\n  <text x=\"266\" y=\"39\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#be185d\">여자아이 = She · Her</text>\n  <circle cx=\"210\" cy=\"86\" r=\"9\" fill=\"#4b3a2a\"/><circle cx=\"254\" cy=\"86\" r=\"9\" fill=\"#4b3a2a\"/>\n  <path d=\"M208,92 Q208,62 232,62 Q256,62 256,92 Q248,78 232,76 Q216,78 208,92 Z\" fill=\"#4b3a2a\"/>\n  <circle cx=\"232\" cy=\"92\" r=\"23\" fill=\"#ffe0c2\" stroke=\"#d99a5b\" stroke-width=\"2\"/>\n  <circle cx=\"224\" cy=\"90\" r=\"3\" fill=\"#3b2a1a\"/><circle cx=\"240\" cy=\"90\" r=\"3\" fill=\"#3b2a1a\"/>\n  <path d=\"M226,100 Q232,106 238,100\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"M212,114 H252 L260,142 H204 Z\" fill=\"#f9a8d4\" stroke=\"#db2777\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n  <line x1=\"256\" y1=\"98\" x2=\"280\" y2=\"98\" stroke=\"#be185d\" stroke-width=\"2\" marker-end=\"url(#arrowPossHer)\"/>\n  <text x=\"269\" y=\"116\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#be185d\">그녀의</text>\n  <rect x=\"286\" y=\"70\" width=\"50\" height=\"58\" rx=\"10\" fill=\"#fdf2f8\" stroke=\"#f472b6\" stroke-width=\"2\"/>\n  <path d=\"M298,72 Q311,46 324,72\" fill=\"none\" stroke=\"#db2777\" stroke-width=\"3\"/>\n  <text x=\"311\" y=\"108\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#9d174d\">bag</text>\n  <text x=\"266\" y=\"158\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#be185d\">her bag</text>\n  <text x=\"266\" y=\"182\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#5f6b84\">Her name is Sujin.</text>\n  <text x=\"266\" y=\"204\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#be185d\">그녀의 이름은 수진이야</text>\n</g>\n</svg>",
    "intro": "‘내 가방’을 영어로 my bag이라고 하지요. 남자아이의 것은 his, 여자아이의 것은 her라고 해요. 누구의 것인지 가리키는 말, ‘그의·그녀의’ 자리를 배워요. ‘그는·그녀는’과 ‘그의·그녀의’를 구별해서 써요!",
    "core": [
      "남자아이는 ‘그는’이 He, ‘그의’가 His예요. He는 ‘그는·그녀는’ 자리에, His는 이름말 앞 ‘~의’ 자리에 써요. This is a boy. His name is Minho. (이것은 남자아이예요. 그의 이름은 민호예요.)",
      "여자아이는 ‘그녀는’이 She, ‘그녀의’가 Her예요. She는 ‘그는·그녀는’ 자리에, Her는 이름말 앞 ‘~의’ 자리에 써요. This is a girl. Her name is Sujin. (이것은 여자아이예요. 그녀의 이름은 수진이에요.)",
      "‘그는·그녀는’ 자리인지 이름말 앞인지 먼저 봐요. ___ is my brother처럼 ‘~은/는’이 들어갈 자리에는 He/She를, ___ name is Minho처럼 이름말(name, bag, bike, dog, cat) 앞에는 His/Her를 써요.",
      "이름으로 성별을 알 수 있어요. Minho, Jinu, Tom, Sam, Jun, Leo, Ben은 남자아이 이름이라서 He/His를, Mina, Sujin, Nari, Lily, Amy, Yuna, Sora는 여자아이 이름이라서 She/Her를 써요.",
      "brother(남자 형제), boy(남자아이), father(아버지)는 남자아이·남자 어른이라서 He/His이고, sister(여자 형제), girl(여자아이), mother(어머니)는 여자아이·여자 어른이라서 She/Her예요.",
      "이름이 뒤에 나와도 문장을 끝까지 읽고 누구를 말하는지 찾아요. ‘Mina is a girl. ___ bag is red.’라면 Mina가 여자아이니까 Her bag is red예요.",
      "두 칸을 차례로 고를 때는 첫 번째가 ‘그는·그녀는’ 자리인지 이름말 앞인지, 두 번째도 같은지 하나씩 확인해요. ___ is my sister. ___ name is Mina. → She, Her예요."
    ],
    "steps": [
      "문장에서 누구를 말하는지 찾아요(남자아이/여자아이, 이름, brother/sister).",
      "빈칸이 ‘그는·그녀는’ 자리(‘~은/는’)인지, 이름말 앞(‘~의’)인지 확인해요.",
      "‘그는·그녀는’ 자리면 He(남자)·She(여자), 이름말 앞이면 His(남자)·Her(여자)를 골라요.",
      "두 칸이면 첫 번째, 두 번째를 따로 따로 판단해요.",
      "문장을 완성해서 소리 내어 읽어 보고 자연스러운지 확인해요."
    ],
    "examples": [
      {
        "q": "This is a boy. ___ name is Minho. (이것은 남자아이예요. __의 이름은 민호예요.)",
        "steps": [
          "boy는 남자아이예요.",
          "name(이름)이라는 이름말 앞이니까 ‘그의’라는 뜻의 His를 써요.",
          "His name is Minho."
        ],
        "a": "His"
      },
      {
        "q": "This is a girl. ___ name is Sujin. (이것은 여자아이예요. __의 이름은 수진이에요.)",
        "steps": [
          "girl은 여자아이예요.",
          "name 앞이니까 ‘그녀의’라는 뜻의 Her를 써요.",
          "Her name is Sujin."
        ],
        "a": "Her"
      }
    ],
    "trap": "‘___ is my brother.’처럼 ‘그는·그녀는’ 자리에는 His가 아니라 He를 써요. ‘그의’면 His, ‘그는’이면 He예요. 여자아이에게는 His를 쓰지 않고 Her를 써요. 이름이 문장 뒤에 나와도 끝까지 읽고 성별을 확인해요.",
    "keys": [
      "‘그는·그녀는’ 자리에는 He / She",
      "‘그의·그녀의’ 자리(이름말 앞)에는 His / Her",
      "이름·brother·sister로 남자인지 여자인지 먼저 찾아요."
    ]
  }
};
