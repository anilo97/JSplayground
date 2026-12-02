// Shared DOM exercise runner reads eventUnits.
const eventUnits = {
  "elements": {
    "title": "요소 생성·추가·삭제",
    "prefix": "DL-E",
    "problems": [
      {
        "title": "업무 안내 제목 추가",
        "description": "안내 영역 안에 “오늘의 업무”라는 새 제목을 표시하세요.",
        "conditions": [
          "createElement()로 h2를 만들고 textContent로 제목을 넣은 뒤, #panel에 append() 하세요."
        ],
        "html": "<section id=\"panel\"></section>",
        "starter": "const panel = document.querySelector(\"#panel\");\nconst title = document.createElement(\"___\");\n\n// 제목을 채우고 안내 영역에 붙이세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "JSON.stringify(Array.from(document.querySelectorAll(\"#panel > *\"), item => item.textContent.trim())) === JSON.stringify([\"오늘의 업무\"]) && !!$(\"#panel > h2\")",
        "pattern": "\\.createElement\\s*\\("
      },
      {
        "title": "자료 목록에 항목 추가",
        "description": "기존 “교실 배치도” 뒤에 “비상 연락망”을 추가하세요.",
        "conditions": [
          "새 li를 만들어 #list의 맨 뒤에 추가하세요."
        ],
        "html": "<ul id=\"list\"><li>교실 배치도</li></ul>",
        "starter": "const list = document.querySelector(\"#list\");\n\n// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"교실 배치도\", \"비상 연락망\"])",
        "pattern": "\\.createElement\\s*\\("
      },
      {
        "title": "새 자료를 목록 맨 앞에 추가",
        "description": "기존 자료보다 먼저 “최신 배포본”이 보이게 하세요.",
        "conditions": [
          "새 li를 만든 다음 prepend()로 #list의 맨 앞에 붙이세요."
        ],
        "html": "<ul id=\"list\"><li>이전 배포본</li><li>참고 자료</li></ul>",
        "starter": "const list = document.querySelector(\"#list\");\n\n// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"최신 배포본\", \"이전 배포본\", \"참고 자료\"])",
        "pattern": "\\.prepend\\s*\\("
      },
      {
        "title": "종료된 점검 공지만 삭제",
        "description": "“완료한 점검” 항목을 목록에서 삭제하세요. 다른 항목은 유지하세요.",
        "conditions": [
          "#expired 요소 자체를 remove()로 삭제하세요."
        ],
        "html": "<ul id=\"list\"><li>예정된 점검</li><li id=\"expired\">완료한 점검</li><li>정기 점검</li></ul>",
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "!$(\"#expired\") && JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"예정된 점검\", \"정기 점검\"])",
        "pattern": "\\.remove\\s*\\("
      },
      {
        "title": "알림 닫기 버튼 연결",
        "description": "닫기 버튼을 클릭하면 알림과 닫기 버튼이 함께 사라지게 하세요.",
        "conditions": [
          "닫기 버튼에 click 리스너를 등록하고, 클릭하면 버튼을 포함한 #notice를 remove()로 삭제하세요."
        ],
        "html": "<section id=\"notice\"><p>오늘 17시에 실습실을 점검합니다.</p><button id=\"close\" type=\"button\">닫기</button></section>\n<p id=\"help\">도움이 필요하면 안내 데스크로 오세요.</p>",
        "starter": "const closeButton = document.querySelector(\"#close\");\n\n// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "(() => { if (!(!!$(\"#notice\"))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#close\", \"values\": {}}])) return false; if (!(!$(\"#notice\") && !!$(\"#help\"))) return false; return true; })()",
        "pattern": "\\.remove\\s*\\("
      },
      {
        "title": "방문 기록 한 줄씩 추가",
        "description": "“방문 기록” 버튼을 누를 때마다 목록 끝에 “방문 확인”을 한 줄 추가하세요.",
        "conditions": [
          "click 핸들러 안에서 새 li를 생성해 #list에 붙이세요. 두 번 클릭하면 두 줄이 생겨야 합니다."
        ],
        "html": "<button id=\"add\" type=\"button\">방문 기록</button>\n<ul id=\"list\"></ul>",
        "starter": "const list = document.querySelector(\"#list\");\n\n// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "(() => { if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > *\"), item => item.textContent.trim())) === JSON.stringify([]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#add\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"방문 확인\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#add\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"방문 확인\", \"방문 확인\"]))) return false; return true; })()",
        "pattern": "\\.createElement\\s*\\("
      }
    ]
  },
  "arrays": {
    "title": "배열과 화면 연결",
    "prefix": "DL-A",
    "problems": [
      {
        "title": "예약 가능 공간 표시",
        "description": "rooms에 있는 공간 이름을 배열 순서대로 한 줄씩 표시하세요.",
        "conditions": [
          "배열을 반복하면서 값마다 새 li를 만들고 #list에 추가하세요."
        ],
        "html": "<ul id=\"list\"></ul>",
        "starter": "const rooms = [\"편집실\", \"녹음실\", \"회의실\"];\nconst list = document.querySelector(\"#list\");\n\n// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"편집실\", \"녹음실\", \"회의실\"])",
        "pattern": "\\.createElement\\s*\\("
      },
      {
        "title": "이름과 수량을 한 줄에 표시",
        "description": "stock의 각 물품을 “USB 허브 4개”와 같은 형식으로 표시하세요.",
        "conditions": [
          "객체의 name과 count를 읽어 li 하나의 textContent에 함께 넣으세요."
        ],
        "html": "<ul id=\"list\"></ul>",
        "starter": "const stock = [{\"name\": \"USB 허브\", \"count\": 4}, {\"name\": \"HDMI 케이블\", \"count\": 2}];\nconst list = document.querySelector(\"#list\");\n\n// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"USB 허브 4개\", \"HDMI 케이블 2개\"])",
        "pattern": "\\.createElement\\s*\\("
      },
      {
        "title": "다시 그려도 항목이 늘어나지 않게 하기",
        "description": "“새로 그리기” 버튼을 여러 번 눌러도 같은 두 항목만 보이도록 고치세요.",
        "conditions": [
          "renderList()의 첫 줄에서 replaceChildren()로 목록의 기존 자식을 비우세요."
        ],
        "html": "<button id=\"refresh\" type=\"button\">새로 그리기</button>\n<ul id=\"list\"></ul>",
        "starter": "const tasks = [\"영상 확인\", \"파일 제출\"];\nconst list = document.querySelector(\"#list\");\n\nfunction renderList() {\n  // 여기에 한 줄을 추가하세요.\n  for (const value of tasks) {\n    const item = document.createElement(\"li\");\n    item.textContent = value;\n    list.append(item);\n  }\n}\n\nrenderList();\ndocument.querySelector(\"#refresh\").addEventListener(\"click\", renderList);",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "(() => { if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"영상 확인\", \"파일 제출\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#refresh\", \"values\": {}}])) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#refresh\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"영상 확인\", \"파일 제출\"]))) return false; return true; })()",
        "pattern": "\\.replaceChildren\\s*\\("
      },
      {
        "title": "할 일 추가하고 목록 갱신",
        "description": "입력한 할 일의 앞뒤 공백을 제거한 다음 목록 맨 뒤에 추가하세요. 빈 값은 추가하지 마세요.",
        "conditions": [
          "추가 버튼의 리스너에서 입력값을 읽고 push()로 배열을 수정한 뒤 renderList()를 호출하세요."
        ],
        "html": "<label for=\"entry\">할 일</label> <input id=\"entry\">\n<button id=\"add\" type=\"button\">추가</button>\n<ul id=\"list\"></ul>",
        "starter": "const tasks = [\"영상 확인\", \"파일 제출\"];\nconst list = document.querySelector(\"#list\");\n\nfunction renderList() {\n  list.replaceChildren();\n  for (const value of tasks) {\n    const item = document.createElement(\"li\");\n    item.textContent = value;\n    list.append(item);\n  }\n}\n\nrenderList();\ndocument.querySelector(\"#add\").addEventListener(\"click\", function () {\n  // 배열을 바꾸고 목록을 다시 그리세요.\n});",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "(() => { if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"영상 확인\", \"파일 제출\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#add\", \"values\": {\"#entry\": \"   \"}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"영상 확인\", \"파일 제출\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#add\", \"values\": {\"#entry\": \"  자료 업로드  \"}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"영상 확인\", \"파일 제출\", \"자료 업로드\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#add\", \"values\": {\"#entry\": \"파일 공유\"}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"영상 확인\", \"파일 제출\", \"자료 업로드\", \"파일 공유\"]))) return false; return true; })()",
        "pattern": "\\.push\\s*\\("
      },
      {
        "title": "마지막 할 일 취소",
        "description": "“마지막 항목 취소” 버튼을 누를 때마다 마지막 항목 하나를 없애세요.",
        "conditions": [
          "pop()으로 배열을 수정한 뒤 renderList()를 호출하세요. 목록이 비어 있을 때도 오류 없이 동작해야 합니다."
        ],
        "html": "<button id=\"undo\" type=\"button\">마지막 항목 취소</button>\n<ul id=\"list\"></ul>",
        "starter": "const tasks = [\"영상 확인\", \"파일 제출\"];\nconst list = document.querySelector(\"#list\");\n\nfunction renderList() {\n  list.replaceChildren();\n  for (const value of tasks) {\n    const item = document.createElement(\"li\");\n    item.textContent = value;\n    list.append(item);\n  }\n}\n\nrenderList();\ndocument.querySelector(\"#undo\").addEventListener(\"click\", function () {\n  // 배열을 바꾸고 목록을 다시 그리세요.\n});",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "(() => { if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"영상 확인\", \"파일 제출\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#undo\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"영상 확인\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#undo\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > *\"), item => item.textContent.trim())) === JSON.stringify([]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#undo\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > *\"), item => item.textContent.trim())) === JSON.stringify([]))) return false; return true; })()",
        "pattern": "\\.pop\\s*\\("
      },
      {
        "title": "접수 대기열에서 첫 항목 처리",
        "description": "“첫 항목 처리” 버튼을 한 번 누를 때마다 맨 앞의 대기 항목을 없애세요.",
        "conditions": [
          "splice(0, 1)로 배열의 첫 항목을 삭제한 뒤 renderList()를 호출하세요."
        ],
        "html": "<button id=\"process\" type=\"button\">첫 항목 처리</button>\n<ul id=\"list\"></ul>",
        "starter": "const tasks = [\"영상 확인\", \"파일 제출\"];\nconst list = document.querySelector(\"#list\");\n\nfunction renderList() {\n  list.replaceChildren();\n  for (const value of tasks) {\n    const item = document.createElement(\"li\");\n    item.textContent = value;\n    list.append(item);\n  }\n}\n\nrenderList();\ndocument.querySelector(\"#process\").addEventListener(\"click\", function () {\n  // 배열을 바꾸고 목록을 다시 그리세요.\n});",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "(() => { if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"영상 확인\", \"파일 제출\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#process\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > li\"), item => item.textContent.trim())) === JSON.stringify([\"파일 제출\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#process\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > *\"), item => item.textContent.trim())) === JSON.stringify([]))) return false; return true; })()",
        "pattern": "\\.splice\\s*\\("
      }
    ]
  },
  "delegation": {
    "title": "이벤트 위임 기초와 종합 실습",
    "prefix": "DL-D",
    "problems": [
      {
        "title": "목록에 클릭 리스너 하나 연결",
        "description": "공간 이름 버튼을 누르면 누른 버튼의 이름을 아래에 표시하세요.",
        "conditions": [
          "빈칸에 리스너를 등록할 목록 변수와, 클릭한 요소를 가리키는 event의 속성을 채우세요."
        ],
        "html": "<ul id=\"list\"><li><button type=\"button\">촬영실</button></li><li><button type=\"button\">편집실</button></li></ul>\n<p id=\"status\" role=\"status\"></p>",
        "starter": "const list = document.querySelector(\"#list\");\nconst status = document.querySelector(\"#status\");\n\n___.addEventListener(\"click\", function (event) {\n  if (!event.target.matches(\"button\")) return;\n  status.textContent = event.___.textContent;\n});",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "(() => { if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#status\"), item => item.textContent.trim())) === JSON.stringify([\"\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#list li:first-child button\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#status\"), item => item.textContent.trim())) === JSON.stringify([\"촬영실\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#list li:last-child button\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#status\"), item => item.textContent.trim())) === JSON.stringify([\"편집실\"]))) return false; return true; })()",
        "pattern": "\\blist\\s*\\.addEventListener\\s*\\("
      },
      {
        "title": "클릭한 요소와 리스너가 붙은 요소 확인",
        "description": "버튼을 누르면 “BUTTON / UL”을 표시하세요.",
        "conditions": [
          "event.target과 event.currentTarget의 tagName을 각각 읽어, 코드를 채우세요."
        ],
        "html": "<ul id=\"list\"><li><button type=\"button\">촬영실</button></li><li><button type=\"button\">편집실</button></li></ul>\n<p id=\"status\" role=\"status\"></p>",
        "starter": "const list = document.querySelector(\"#list\");\nconst status = document.querySelector(\"#status\");\n\nlist.addEventListener(\"click\", function (event) {\n  if (!event.target.matches(\"button\")) return;\n  const targetTag = ___;\n  const listenerTag = ___;\n  status.textContent = targetTag + \" / \" + listenerTag;\n});",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "(() => { if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#status\"), item => item.textContent.trim())) === JSON.stringify([\"\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#list li:first-child button\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#status\"), item => item.textContent.trim())) === JSON.stringify([\"BUTTON / UL\"]))) return false; return true; })()",
        "pattern": "\\.currentTarget\\b"
      },
      {
        "title": "버튼 안의 글자를 눌러도 버튼 찾기",
        "description": "촬영실이나 편집실 버튼 안의 글자를 눌러도 해당 공간 이름을 표시하세요. 안내 문구를 눌러도 표시된 이름은 유지합니다.",
        "conditions": [
          "event.target.closest(\"button\")으로 버튼을 찾고, 찾은 버튼이 없으면 return 하세요."
        ],
        "html": "<ul id=\"list\"><li id=\"hint\">공간을 선택하세요.</li><li><button type=\"button\" data-room=\"A-101\"><span>촬영실</span></button></li><li><button type=\"button\" data-room=\"B-202\"><span>편집실</span></button></li></ul>\n<p id=\"status\" role=\"status\"></p>",
        "starter": "const list = document.querySelector(\"#list\");\nconst status = document.querySelector(\"#status\");\n\nlist.addEventListener(\"click\", function (event) {\n  const button = ___;\n  if (!button) return;\n  status.textContent = button.textContent;\n});",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "(() => { if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#status\"), item => item.textContent.trim())) === JSON.stringify([\"\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"button[data-room=\\\"A-101\\\"] span\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#status\"), item => item.textContent.trim())) === JSON.stringify([\"촬영실\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#hint\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#status\"), item => item.textContent.trim())) === JSON.stringify([\"촬영실\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"button[data-room=\\\"B-202\\\"]\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#status\"), item => item.textContent.trim())) === JSON.stringify([\"편집실\"]))) return false; return true; })()",
        "pattern": "\\.closest\\s*\\("
      },
      {
        "title": "버튼의 공간 코드 읽기",
        "description": "촬영실을 누르면 “A-101”, 편집실을 누르면 “B-202”를 표시하세요.",
        "conditions": [
          "찾은 버튼의 data-room 값을 dataset.room으로 읽으세요."
        ],
        "html": "<ul id=\"list\"><li id=\"hint\">공간을 선택하세요.</li><li><button type=\"button\" data-room=\"A-101\"><span>촬영실</span></button></li><li><button type=\"button\" data-room=\"B-202\"><span>편집실</span></button></li></ul>\n<p id=\"status\" role=\"status\"></p>",
        "starter": "const list = document.querySelector(\"#list\");\nconst status = document.querySelector(\"#status\");\n\nlist.addEventListener(\"click\", function (event) {\n  const button = event.target.closest(\"button\");\n  if (!button) return;\n  status.textContent = ___;\n});",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "(() => { if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#status\"), item => item.textContent.trim())) === JSON.stringify([\"\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"button[data-room=\\\"B-202\\\"] span\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#status\"), item => item.textContent.trim())) === JSON.stringify([\"B-202\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"button[data-room=\\\"A-101\\\"] span\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#status\"), item => item.textContent.trim())) === JSON.stringify([\"A-101\"]))) return false; return true; })()",
        "pattern": "\\.dataset\\b"
      },
      {
        "title": "목록 리스너로 항목 하나 삭제",
        "description": "삭제 버튼을 누르면 그 버튼이 들어 있는 목록 항목을 없애세요. 공간 이름을 눌렀을 때에는 항목이 유지되어야 합니다.",
        "conditions": [
          "#list에 click 리스너 하나를 등록하세요. 삭제 버튼부터 가장 가까운 li를 찾아 remove() 하세요."
        ],
        "html": "<ul id=\"list\"><li><span>촬영실</span> <button type=\"button\" class=\"delete-button\" data-index=\"0\"><span>삭제</span></button></li><li><span>편집실</span> <button type=\"button\" class=\"delete-button\" data-index=\"1\"><span>삭제</span></button></li></ul>",
        "starter": "const list = document.querySelector(\"#list\");\n\n// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "(() => { if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list li > span\"), item => item.textContent.trim())) === JSON.stringify([\"촬영실\", \"편집실\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#list li > span\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list li > span\"), item => item.textContent.trim())) === JSON.stringify([\"촬영실\", \"편집실\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#list li:last-child button span\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list li > span\"), item => item.textContent.trim())) === JSON.stringify([\"촬영실\"]))) return false; if (!(Boolean($(\"#list\").appendChild($(\"#list li\").cloneNode(true))))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#list li:last-child button span\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list li > span\"), item => item.textContent.trim())) === JSON.stringify([\"촬영실\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#list button span\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list > *\"), item => item.textContent.trim())) === JSON.stringify([]))) return false; return true; })()",
        "pattern": "\\blist\\s*\\.addEventListener\\s*\\("
      },
      {
        "title": "종합 실습 · 장비 목록 추가와 삭제",
        "description": "장비를 추가한 뒤 삭제 버튼을 누르면 선택한 장비 한 개가 없어지게 하세요. 같은 이름의 장비가 두 줄에 나와도 누른 줄만 삭제해야 합니다.",
        "conditions": [
          "추가 기능은 시작 코드에 있습니다. 목록의 클릭 핸들러에서 dataset.index를 숫자로 바꾸고, splice()로 배열에서 삭제한 뒤 renderList()를 호출하세요."
        ],
        "html": "<label for=\"entry\">장비 이름</label> <input id=\"entry\" type=\"text\"> <button id=\"add\" type=\"button\">추가</button>\n<ul id=\"list\"></ul>",
        "starter": "const equipment = [\"키보드\", \"마우스\"];\nconst list = document.querySelector(\"#list\");\n\nfunction renderList() {\n  list.replaceChildren();\n\n  equipment.forEach(function (name, index) {\n    const item = document.createElement(\"li\");\n    const label = document.createElement(\"span\");\n    label.textContent = name;\n\n    const button = document.createElement(\"button\");\n    button.type = \"button\";\n    button.classList.add(\"delete-button\");\n    button.dataset.index = String(index);\n\n    const buttonLabel = document.createElement(\"span\");\n    buttonLabel.textContent = \"삭제\";\n    button.append(buttonLabel);\n    item.append(label, \" \", button);\n    list.append(item);\n  });\n}\n\nrenderList();\n\ndocument.querySelector(\"#add\").addEventListener(\"click\", function () {\n  const input = document.querySelector(\"#entry\");\n  const name = input.value.trim();\n  if (!name) return;\n\n  equipment.push(name);\n  input.value = \"\";\n  renderList();\n});\n\nlist.addEventListener(\"click\", function (event) {\n  const button = event.target.closest(\".delete-button\");\n  if (!button) return;\n\n  // 버튼의 인덱스를 읽고, 배열과 화면을 갱신하세요.\n});",
        "setup": "",
        "css": "",
        "extra": true,
        "eventExercise": true,
        "verify": "(() => { if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list li > span\"), item => item.textContent.trim())) === JSON.stringify([\"키보드\", \"마우스\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#add\", \"values\": {\"#entry\": \"키보드\"}}])) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#add\", \"values\": {\"#entry\": \"헤드셋\"}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list li > span\"), item => item.textContent.trim())) === JSON.stringify([\"키보드\", \"마우스\", \"키보드\", \"헤드셋\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#list li:nth-child(3) > span\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list li > span\"), item => item.textContent.trim())) === JSON.stringify([\"키보드\", \"마우스\", \"키보드\", \"헤드셋\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#list li:nth-child(3) button span\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list li > span\"), item => item.textContent.trim())) === JSON.stringify([\"키보드\", \"마우스\", \"헤드셋\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#list li:first-child button span\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list li > span\"), item => item.textContent.trim())) === JSON.stringify([\"마우스\", \"헤드셋\"]))) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#add\", \"values\": {\"#entry\": \"웹캠\"}}])) return false; if (!checkSteps([{\"event\": \"click\", \"target\": \"#list li:last-child button span\", \"values\": {}}])) return false; if (!(JSON.stringify(Array.from(document.querySelectorAll(\"#list li > span\"), item => item.textContent.trim())) === JSON.stringify([\"마우스\", \"헤드셋\"]))) return false; return true; })()",
        "pattern": "\\.splice\\s*\\("
      }
    ]
  }
};
