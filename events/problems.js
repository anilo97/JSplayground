const eventUnits = {
  "click": {
    "title": "클릭 이벤트와 핸들러",
    "prefix": "EV-K",
    "problems": [
      {
        "title": "수령 안내 보기",
        "description": "수령 안내 버튼을 누르면 “수령 장소는 2층 자료실입니다.”를 표시하세요.",
        "html": "<button id=\"action\" type=\"button\">수령 안내</button>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "제공 코드의 이벤트 이름 한 곳을 채우세요. 실행만 했을 때는 안내가 비어 있어야 합니다."
        ],
        "starter": "document.querySelector(\"#action\").addEventListener(\"___\", function () {\n  document.querySelector(\"#result\").textContent = \"수령 장소는 2층 자료실입니다.\";\n});",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"click\", \"target\": \"#action\", \"expect\": {\"#result\": \"수령 장소는 2층 자료실입니다.\"}}])",
        "pattern": "\\.addEventListener\\s*\\("
      },
      {
        "title": "점검 일정 보기",
        "description": "점검 일정 버튼을 누르면 “점검 시간은 금요일 16시입니다.”를 표시하세요.",
        "html": "<button id=\"action\" type=\"button\">점검 일정</button>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "빈칸에 제공된 showSchedule 함수를 연결하세요. 함수 이름 뒤에 괄호를 붙이지 않습니다."
        ],
        "starter": "document.querySelector(\"#action\").addEventListener(\"click\", ___);",
        "setup": "function showSchedule() {\n  document.querySelector(\"#result\").textContent = \"점검 시간은 금요일 16시입니다.\";\n}",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"click\", \"target\": \"#action\", \"expect\": {\"#result\": \"점검 시간은 금요일 16시입니다.\"}}])",
        "pattern": "\\.addEventListener\\s*\\("
      },
      {
        "title": "배송지 확인",
        "description": "배송지 확인 버튼을 누르면 아래에 “배송지를 확인했습니다.”가 나타나게 하세요.",
        "html": "<button id=\"action\" type=\"button\">배송지 확인</button>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "버튼에 click 이벤트를 등록하고 핸들러에서 #result의 textContent를 바꾸세요."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"click\", \"target\": \"#action\", \"expect\": {\"#result\": \"배송지를 확인했습니다.\"}}])",
        "pattern": "\\.addEventListener\\s*\\("
      },
      {
        "title": "페이지를 열자마자 바뀌는 문구 고치기",
        "description": "시작 코드는 실행 버튼만 눌러도 마감 문구를 표시합니다. 마감 안내 버튼을 눌렀을 때만 문구가 나오도록 고치세요.",
        "html": "<button id=\"action\" type=\"button\">마감 안내</button>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "showNotice 함수를 click 핸들러로 전달하는 줄을 수정하세요. 클릭 후 문구는 “오늘은 5시에 마감합니다.”입니다."
        ],
        "starter": "function showNotice() {\n  document.querySelector(\"#result\").textContent = \"오늘은 5시에 마감합니다.\";\n}\n\ndocument.querySelector(\"#action\").addEventListener(\"click\", showNotice());",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"click\", \"target\": \"#action\", \"expect\": {\"#result\": \"오늘은 5시에 마감합니다.\"}}])",
        "pattern": "\\.addEventListener\\s*\\("
      },
      {
        "title": "이용 안내 전환",
        "description": "두 버튼을 눌러 같은 안내 문단의 내용을 서로 다른 문구로 바꾸세요.",
        "html": "<button id=\"hours\" type=\"button\">이용 시간</button> <button id=\"supplies\" type=\"button\">준비물</button>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "이용 시간 버튼은 “이용 시간은 9시부터 17시까지입니다.”를 표시하세요.",
          "준비물 버튼은 “학생증을 지참해 주세요.”를 표시하세요."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": true,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"click\", \"target\": \"#hours\", \"expect\": {\"#result\": \"이용 시간은 9시부터 17시까지입니다.\"}}, {\"event\": \"click\", \"target\": \"#supplies\", \"expect\": {\"#result\": \"학생증을 지참해 주세요.\"}}, {\"event\": \"click\", \"target\": \"#hours\", \"expect\": {\"#result\": \"이용 시간은 9시부터 17시까지입니다.\"}}])",
        "pattern": "\\.addEventListener\\s*\\("
      }
    ]
  },
  "input": {
    "title": "텍스트 입력과 input 이벤트",
    "prefix": "EV-I",
    "problems": [
      {
        "title": "배송 메모 미리보기",
        "description": "배송 메모 입력창에 적은 내용을 아래 미리보기 문단에 즉시 표시하세요.",
        "html": "<p><label for=\"entry\">배송 메모</label> <input id=\"entry\" type=\"text\"></p>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "미리보기는 입력창의 현재 내용과 같아야 합니다. 다 지우면 문단도 비어야 합니다. 빈칸에 이벤트 이름을 넣으세요."
        ],
        "starter": "document.querySelector(\"#entry\").addEventListener(\"___\", function (event) {\n  document.querySelector(\"#result\").textContent = event.target.value;\n});",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"문 앞에 놓아 주세요.\"}, \"expect\": {\"#result\": \"문 앞에 놓아 주세요.\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"\"}, \"expect\": {\"#result\": \"\"}}])",
        "pattern": "\\.addEventListener\\s*\\("
      },
      {
        "title": "게시글 제목 글자 수",
        "description": "제목을 수정할 때마다 글자 수를 계산해 “현재 글자 수 / 30자” 형식으로 보여 주세요.",
        "html": "<p><label for=\"entry\">게시글 제목</label> <input id=\"entry\" type=\"text\"></p>\n<p id=\"result\" role=\"status\">0 / 30자</p>",
        "conditions": [
          "입력값의 length를 사용하세요. 예를 들어 “수업 안내”를 입력하면 “5 / 30자”입니다."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"0 / 30자\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"수업 안내\"}, \"expect\": {\"#result\": \"5 / 30자\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"수업\"}, \"expect\": {\"#result\": \"2 / 30자\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"\"}, \"expect\": {\"#result\": \"0 / 30자\"}}])",
        "pattern": "\\.addEventListener\\s*\\("
      },
      {
        "title": "후기 작성 상태",
        "description": "후기를 입력하면 “작성 중”, 입력란을 모두 비우면 “작성 전”을 표시하세요.",
        "html": "<p><label for=\"entry\">후기</label> <textarea id=\"entry\" rows=\"3\"></textarea></p>\n<p id=\"result\" role=\"status\">작성 전</p>",
        "conditions": [
          "textarea에 input 이벤트를 등록하고, 현재 값이 빈 문자열인지 검사하세요."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"작성 전\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"좋았습니다.\"}, \"expect\": {\"#result\": \"작성 중\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"\"}, \"expect\": {\"#result\": \"작성 전\"}}])",
        "pattern": "\\.addEventListener\\s*\\("
      },
      {
        "title": "검색어 안내",
        "description": "검색어를 입력할 때마다 “검색어: 노트북”처럼 현재 입력값을 표시하세요.",
        "html": "<p><label for=\"entry\">검색어</label> <input id=\"entry\" type=\"text\"></p>\n<p id=\"result\" role=\"status\">검색어를 입력해 주세요.</p>",
        "conditions": [
          "검색어를 모두 지우면 “검색어를 입력해 주세요.”로 돌아가야 합니다."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"검색어를 입력해 주세요.\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"노트북\"}, \"expect\": {\"#result\": \"검색어: 노트북\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"노트\"}, \"expect\": {\"#result\": \"검색어: 노트\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"\"}, \"expect\": {\"#result\": \"검색어를 입력해 주세요.\"}}])",
        "pattern": "\\.addEventListener\\s*\\("
      },
      {
        "title": "문의 내용 최소 분량 안내",
        "description": "문의 내용이 10자에 못 미치면 필요한 글자 수를 보여 주고, 10자 이상이면 분량 조건을 충족했다고 표시하세요.",
        "html": "<p><label for=\"entry\">문의 내용</label> <textarea id=\"entry\" rows=\"3\"></textarea></p>\n<p id=\"result\" role=\"status\">10자 더 입력해 주세요.</p>",
        "conditions": [
          "10자 미만은 “N자 더 입력해 주세요.”, 10자 이상은 “분량 조건을 충족했습니다.”를 표시하세요. 입력값의 length를 사용하세요."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": true,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"10자 더 입력해 주세요.\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"문의\"}, \"expect\": {\"#result\": \"8자 더 입력해 주세요.\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"123456789\"}, \"expect\": {\"#result\": \"1자 더 입력해 주세요.\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"1234567890\"}, \"expect\": {\"#result\": \"분량 조건을 충족했습니다.\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"12345678901\"}, \"expect\": {\"#result\": \"분량 조건을 충족했습니다.\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"\"}, \"expect\": {\"#result\": \"10자 더 입력해 주세요.\"}}])",
        "pattern": "\\.addEventListener\\s*\\("
      }
    ]
  },
  "target": {
    "title": "이벤트 객체와 event.target",
    "prefix": "EV-T",
    "problems": [
      {
        "title": "동아리 소개 문구 읽기",
        "description": "소개란에 입력한 글을 바로 아래에 그대로 표시하세요.",
        "html": "<p><label for=\"entry\">동아리 소개</label> <textarea id=\"entry\" rows=\"3\"></textarea></p>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "이벤트 객체에서 현재 입력값을 읽는 프로퍼티의 빈칸을 채우세요."
        ],
        "starter": "document.querySelector(\"#entry\").addEventListener(\"input\", function (event) {\n  document.querySelector(\"#result\").textContent = event.target.___;\n});",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"웹 개발 동아리\"}, \"expect\": {\"#result\": \"웹 개발 동아리\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"\"}, \"expect\": {\"#result\": \"\"}}])",
        "pattern": "\\.target\\.value\\b"
      },
      {
        "title": "수정한 항목 확인",
        "description": "기관명과 부서명 중 이번에 수정한 입력창의 ID를 결과 문단에 표시하세요.",
        "html": "<p><label for=\"first\">기관명</label> <input id=\"first\" type=\"text\"></p>\n<p><label for=\"second\">부서명</label> <input id=\"second\" type=\"text\"></p>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "두 입력창에 같은 update 함수가 등록되어 있습니다. 함수에서 event.target.id를 읽으세요."
        ],
        "starter": "function update(event) {\n  // 여기에 코드를 작성하세요.\n}\n\ndocument.querySelector(\"#first\").addEventListener(\"input\", update);\ndocument.querySelector(\"#second\").addEventListener(\"input\", update);",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"input\", \"target\": \"#first\", \"values\": {\"#first\": \"공공도서관\"}, \"expect\": {\"#result\": \"first\"}}, {\"event\": \"input\", \"target\": \"#second\", \"values\": {\"#second\": \"자료실\"}, \"expect\": {\"#result\": \"second\"}}, {\"event\": \"input\", \"target\": \"#first\", \"values\": {\"#first\": \"학교\"}, \"expect\": {\"#result\": \"first\"}}])",
        "pattern": "\\.target\\.id\\b"
      },
      {
        "title": "신청자·연락 담당자 이름 확인",
        "description": "두 입력창에 같은 함수를 연결하고, 가장 최근에 수정한 입력창의 이름을 아래에 표시하세요.",
        "html": "<p><label for=\"first\">신청자</label> <input id=\"first\" type=\"text\"></p>\n<p><label for=\"second\">연락 담당자</label> <input id=\"second\" type=\"text\"></p>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "같은 핸들러를 두 input 이벤트에 등록하고 event.target.value로 현재 값을 읽으세요."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"input\", \"target\": \"#first\", \"values\": {\"#first\": \"김하늘\"}, \"expect\": {\"#result\": \"김하늘\"}}, {\"event\": \"input\", \"target\": \"#second\", \"values\": {\"#second\": \"박다온\"}, \"expect\": {\"#result\": \"박다온\"}}, {\"event\": \"input\", \"target\": \"#first\", \"values\": {\"#first\": \"이서준\"}, \"expect\": {\"#result\": \"이서준\"}}])",
        "pattern": "\\.target\\.value\\b"
      },
      {
        "title": "상품명·검색 키워드 미리보기",
        "description": "검색 키워드를 입력해도 상품명만 나오는 코드를 고치세요.",
        "html": "<p><label for=\"first\">상품명</label> <input id=\"first\" type=\"text\"></p>\n<p><label for=\"second\">검색 키워드</label> <input id=\"second\" type=\"text\"></p>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "핸들러에서 이번에 수정한 입력창의 값을 읽도록 바꾸세요. 기존의 두 이벤트 등록 코드를 활용하세요."
        ],
        "starter": "function update(event) {\n  document.querySelector(\"#result\").textContent = document.querySelector(\"#first\").value;\n}\n\ndocument.querySelector(\"#first\").addEventListener(\"input\", update);\ndocument.querySelector(\"#second\").addEventListener(\"input\", update);",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"input\", \"target\": \"#first\", \"values\": {\"#first\": \"노트북\"}, \"expect\": {\"#result\": \"노트북\"}}, {\"event\": \"input\", \"target\": \"#second\", \"values\": {\"#second\": \"휴대용\"}, \"expect\": {\"#result\": \"휴대용\"}}, {\"event\": \"input\", \"target\": \"#second\", \"values\": {\"#second\": \"\"}, \"expect\": {\"#result\": \"\"}}])",
        "pattern": "\\.target\\.value\\b"
      },
      {
        "title": "공지 제목·본문 편집",
        "description": "제목을 수정하면 제목 미리보기만, 본문을 수정하면 본문 미리보기만 바뀌게 하세요.",
        "html": "<p><label for=\"first\">공지 제목</label> <input id=\"first\" type=\"text\"></p>\n<p><label for=\"second\">본문</label> <textarea id=\"second\" rows=\"3\"></textarea></p>\n<p id=\"title-preview\" role=\"status\">제목 미리보기</p>\n<p id=\"body-preview\" role=\"status\">본문 미리보기</p>",
        "conditions": [
          "두 요소에 같은 핸들러를 공유하세요. event.target.id로 출력 위치를 결정하고 event.target.value를 표시하세요."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": true,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#title-preview\": \"제목 미리보기\", \"#body-preview\": \"본문 미리보기\"}}, {\"event\": \"input\", \"target\": \"#first\", \"values\": {\"#first\": \"휴관 안내\"}, \"expect\": {\"#title-preview\": \"휴관 안내\", \"#body-preview\": \"본문 미리보기\"}}, {\"event\": \"input\", \"target\": \"#second\", \"values\": {\"#second\": \"금요일 휴관\"}, \"expect\": {\"#title-preview\": \"휴관 안내\", \"#body-preview\": \"금요일 휴관\"}}, {\"event\": \"input\", \"target\": \"#first\", \"values\": {\"#first\": \"운영 안내\"}, \"expect\": {\"#title-preview\": \"운영 안내\", \"#body-preview\": \"금요일 휴관\"}}])",
        "pattern": "\\.target\\.value\\b"
      }
    ]
  },
  "change": {
    "title": "체크박스·선택상자와 change",
    "prefix": "EV-C",
    "problems": [
      {
        "title": "알림 수신 설정",
        "description": "알림 체크박스를 체크하거나 해제하면, 현재 수신 상태를 아래에 표시하세요.",
        "html": "<p><label><input id=\"option\" type=\"checkbox\" value=\"yes\"> 알림 받기</label></p>\n<p id=\"result\" role=\"status\">알림 받지 않기</p>",
        "conditions": [
          "이벤트 이름의 빈칸을 채우세요. 상태에 따라 “알림 받기” 또는 “알림 받지 않기”를 표시합니다."
        ],
        "starter": "document.querySelector(\"#option\").addEventListener(\"___\", function (event) {\n  document.querySelector(\"#result\").textContent = event.target.checked ? \"알림 받기\" : \"알림 받지 않기\";\n});",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"알림 받지 않기\"}}, {\"event\": \"change\", \"target\": \"#option\", \"values\": {\"#option\": true}, \"expect\": {\"#result\": \"알림 받기\"}}, {\"event\": \"change\", \"target\": \"#option\", \"values\": {\"#option\": false}, \"expect\": {\"#result\": \"알림 받지 않기\"}}])",
        "pattern": "\\.addEventListener\\s*\\("
      },
      {
        "title": "수령 방법 선택",
        "description": "수령 방법을 바꾸면 선택에 맞는 안내를 표시하세요.",
        "html": "<p><label for=\"method\">수령 방법</label> <select id=\"method\"><option value=\"visit\">방문 수령</option><option value=\"delivery\">택배</option></select></p>\n<p id=\"result\" role=\"status\">안내 데스크에서 받아 가세요.</p>",
        "conditions": [
          "방문 수령이면 “안내 데스크에서 받아 가세요.”, 택배이면 “배송지를 확인해 주세요.”를 표시하세요."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"안내 데스크에서 받아 가세요.\"}}, {\"event\": \"change\", \"target\": \"#method\", \"values\": {\"#method\": \"delivery\"}, \"expect\": {\"#result\": \"배송지를 확인해 주세요.\"}}, {\"event\": \"change\", \"target\": \"#method\", \"values\": {\"#method\": \"visit\"}, \"expect\": {\"#result\": \"안내 데스크에서 받아 가세요.\"}}])",
        "pattern": "\\.addEventListener\\s*\\("
      },
      {
        "title": "상담 시간 선택",
        "description": "선택한 상담 시간을 표시하고, 다시 첫 안내 항목을 고르면 미선택 상태를 표시하세요.",
        "html": "<p><label for=\"time\">상담 시간</label> <select id=\"time\"><option value=\"\">시간을 선택하세요</option><option value=\"10:00\">오전 10시</option><option value=\"14:00\">오후 2시</option></select></p>\n<p id=\"result\" role=\"status\">시간을 선택해 주세요.</p>",
        "conditions": [
          "“상담 시간: 10:00”처럼 선택값을 표시하세요. 값이 빈 문자열이면 “시간을 선택해 주세요.”를 표시하세요."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"시간을 선택해 주세요.\"}}, {\"event\": \"change\", \"target\": \"#time\", \"values\": {\"#time\": \"10:00\"}, \"expect\": {\"#result\": \"상담 시간: 10:00\"}}, {\"event\": \"change\", \"target\": \"#time\", \"values\": {\"#time\": \"14:00\"}, \"expect\": {\"#result\": \"상담 시간: 14:00\"}}, {\"event\": \"change\", \"target\": \"#time\", \"values\": {\"#time\": \"\"}, \"expect\": {\"#result\": \"시간을 선택해 주세요.\"}}])",
        "pattern": "\\.addEventListener\\s*\\("
      },
      {
        "title": "포장 옵션 오류 고치기",
        "description": "포장 체크를 해제해도 “포장 요청”이 뜹니다. 현재 체크 상태에 맞게 표시하도록 고치세요.",
        "html": "<p><label><input id=\"option\" type=\"checkbox\" value=\"yes\"> 선물 포장</label></p>\n<p id=\"result\" role=\"status\">포장 안 함</p>",
        "conditions": [
          "체크하면 “포장 요청”, 해제하면 “포장 안 함”이어야 합니다."
        ],
        "starter": "document.querySelector(\"#option\").addEventListener(\"change\", function (event) {\n  document.querySelector(\"#result\").textContent = event.target.value ? \"포장 요청\" : \"포장 안 함\";\n});",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"포장 안 함\"}}, {\"event\": \"change\", \"target\": \"#option\", \"values\": {\"#option\": true}, \"expect\": {\"#result\": \"포장 요청\"}}, {\"event\": \"change\", \"target\": \"#option\", \"values\": {\"#option\": false}, \"expect\": {\"#result\": \"포장 안 함\"}}])",
        "pattern": "\\.checked\\b"
      },
      {
        "title": "교재 수령 안내",
        "description": "수령 방법이나 문자 알림을 바꿀 때마다 두 항목의 현재 상태를 한 문장으로 표시하세요.",
        "html": "<p><label for=\"method\">수령 방법</label> <select id=\"method\"><option value=\"visit\">방문 수령</option><option value=\"delivery\">택배</option></select></p><p><label><input id=\"sms\" type=\"checkbox\" value=\"yes\"> 문자 알림 받기</label></p>\n<p id=\"result\" role=\"status\">방문 수령 / 문자 안 받기</p>",
        "conditions": [
          "“방문 수령 / 문자 받기” 형식을 사용하세요. 수령 방법은 “방문 수령” 또는 “택배”, 알림은 “문자 받기” 또는 “문자 안 받기”입니다."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": true,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"방문 수령 / 문자 안 받기\"}}, {\"event\": \"change\", \"target\": \"#sms\", \"values\": {\"#sms\": true}, \"expect\": {\"#result\": \"방문 수령 / 문자 받기\"}}, {\"event\": \"change\", \"target\": \"#method\", \"values\": {\"#method\": \"delivery\"}, \"expect\": {\"#result\": \"택배 / 문자 받기\"}}, {\"event\": \"change\", \"target\": \"#sms\", \"values\": {\"#sms\": false}, \"expect\": {\"#result\": \"택배 / 문자 안 받기\"}}, {\"event\": \"change\", \"target\": \"#method\", \"values\": {\"#method\": \"visit\"}, \"expect\": {\"#result\": \"방문 수령 / 문자 안 받기\"}}])",
        "pattern": "\\.addEventListener\\s*\\("
      }
    ]
  },
  "submit": {
    "title": "폼 제출과 preventDefault()",
    "prefix": "EV-S",
    "problems": [
      {
        "title": "자료 검색 폼 연결",
        "description": "검색 확인 버튼을 누르면 그 순간 입력된 자료 제목을 보여 주세요.",
        "html": "<form id=\"form\" novalidate><p><label for=\"entry\">자료 제목</label> <input id=\"entry\" type=\"text\"></p><button id=\"send\" type=\"submit\">검색 확인</button></form>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "폼의 이벤트 이름 빈칸을 채우세요. 입력만 할 때는 결과가 비어 있어야 합니다."
        ],
        "starter": "document.querySelector(\"#form\").addEventListener(\"___\", function (event) {\n  event.preventDefault();\n  const keyword = document.querySelector(\"#entry\").value;\n  document.querySelector(\"#result\").textContent = `검색어: ${keyword}`;\n});",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"배열\"}, \"expect\": {\"#result\": \"\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#entry\": \"배열\"}, \"expect\": {\"#result\": \"검색어: 배열\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#entry\": \"함수\"}, \"expect\": {\"#result\": \"검색어: 함수\"}}])",
        "pattern": "\\.addEventListener\\s*\\(\\s*[\"\\x27]submit[\"\\x27]"
      },
      {
        "title": "기본 제출 동작 막기",
        "description": "신청 확인을 누르면 기본 폼 제출을 취소하고 “입력한 이름: 김하늘”처럼 결과를 같은 화면에 표시하세요.",
        "html": "<form id=\"form\" novalidate><p><label for=\"entry\">이름</label> <input id=\"entry\" type=\"text\"></p><button id=\"send\" type=\"submit\">신청 확인</button></form>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "제공된 submit 핸들러에 event.preventDefault()를 한 줄 추가하세요."
        ],
        "starter": "document.querySelector(\"#form\").addEventListener(\"submit\", function (event) {\n  // 이곳에 한 줄을 추가하세요.\n  const name = document.querySelector(\"#entry\").value;\n  document.querySelector(\"#result\").textContent = `입력한 이름: ${name}`;\n});",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#entry\": \"김하늘\"}, \"expect\": {\"#result\": \"입력한 이름: 김하늘\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#entry\": \"박다온\"}, \"expect\": {\"#result\": \"입력한 이름: 박다온\"}}])",
        "pattern": "\\.addEventListener\\s*\\(\\s*[\"\\x27]submit[\"\\x27]"
      },
      {
        "title": "신청 내용 미리보기",
        "description": "폼을 제출하면 신청자 이름과 현재 선택한 물품을 “이름 / 물품” 형식으로 표시하세요.",
        "html": "<form id=\"form\" novalidate><p><label for=\"entry\">신청자</label> <input id=\"entry\" type=\"text\"></p><p><label for=\"item\">신청 물품</label> <select id=\"item\"><option value=\"키보드\">키보드</option><option value=\"마우스\">마우스</option></select></p><button id=\"send\" type=\"submit\">신청 확인</button></form>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "submit 핸들러 안에서 기본 제출을 막고, 이름과 물품의 value를 읽으세요."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"김하늘\"}, \"expect\": {\"#result\": \"\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#entry\": \"김하늘\", \"#item\": \"마우스\"}, \"expect\": {\"#result\": \"김하늘 / 마우스\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#entry\": \"이서준\", \"#item\": \"키보드\"}, \"expect\": {\"#result\": \"이서준 / 키보드\"}}])",
        "pattern": "\\.addEventListener\\s*\\(\\s*[\"\\x27]submit[\"\\x27]"
      },
      {
        "title": "버튼과 Enter로 제출하기",
        "description": "신청 확인 버튼을 눌러도, 수신 주소 입력창에서 Enter를 눌러도 같은 확인 문구가 나오게 하세요.",
        "html": "<form id=\"form\" novalidate><p><label for=\"entry\">수신 주소</label> <input id=\"entry\" type=\"email\"></p><button id=\"send\" type=\"submit\">신청 확인</button></form>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "제공 코드를 버튼의 click 처리에서 폼의 submit 처리로 바꾸세요. 표시 형식은 “수신 주소: 입력값”입니다."
        ],
        "starter": "document.querySelector(\"#send\").addEventListener(\"click\", function (event) {\n  event.preventDefault();\n  const email = document.querySelector(\"#entry\").value;\n  document.querySelector(\"#result\").textContent = `수신 주소: ${email}`;\n});",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"student@example.com\"}, \"expect\": {\"#result\": \"\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#entry\": \"student@example.com\"}, \"expect\": {\"#result\": \"수신 주소: student@example.com\"}}, {\"event\": \"click\", \"target\": \"#send\", \"values\": {\"#entry\": \"hello@example.com\"}, \"expect\": {\"#result\": \"수신 주소: hello@example.com\"}}])",
        "pattern": "\\.addEventListener\\s*\\(\\s*[\"\\x27]submit[\"\\x27]"
      },
      {
        "title": "장비 대여 신청 요약",
        "description": "제출하는 순간의 이름, 장비, 동의 상태를 한 문장으로 보여 주세요. 입력 중에는 이전에 확인한 문구를 유지합니다.",
        "html": "<form id=\"form\" novalidate><p><label for=\"entry\">신청자</label> <input id=\"entry\" type=\"text\"></p><p><label for=\"item\">장비</label> <select id=\"item\"><option value=\"키보드\">키보드</option><option value=\"마우스\">마우스</option></select></p><p><label><input id=\"option\" type=\"checkbox\" value=\"yes\"> 반납 안내에 동의합니다.</label></p><button id=\"send\" type=\"submit\">신청 확인</button></form>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "“김하늘 / 키보드 / 동의” 형식으로 표시하세요. 체크가 해제되어 있으면 “미동의”라고 표시합니다."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": true,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#entry\": \"김하늘\", \"#item\": \"키보드\", \"#option\": true}, \"expect\": {\"#result\": \"김하늘 / 키보드 / 동의\"}}, {\"event\": \"input\", \"target\": \"#entry\", \"values\": {\"#entry\": \"박다온\"}, \"expect\": {\"#result\": \"김하늘 / 키보드 / 동의\"}}, {\"event\": \"change\", \"target\": \"#option\", \"values\": {\"#option\": false}, \"expect\": {\"#result\": \"김하늘 / 키보드 / 동의\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#item\": \"마우스\"}, \"expect\": {\"#result\": \"박다온 / 마우스 / 미동의\"}}])",
        "pattern": "\\.addEventListener\\s*\\(\\s*[\"\\x27]submit[\"\\x27]"
      }
    ]
  },
  "validation": {
    "title": "입력값 검사하기",
    "prefix": "EV-V",
    "problems": [
      {
        "title": "공백만 입력한 이름 검사",
        "description": "제출할 때 이름이 비어 있거나 공백만 있으면 오류를 표시하세요.",
        "html": "<form id=\"form\" novalidate><p><label for=\"entry\">이름</label> <input id=\"entry\" type=\"text\"></p><button id=\"send\" type=\"submit\">신청 확인</button></form>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "빈칸에 문자열 앞뒤 공백을 제거하는 메서드 이름을 넣으세요. 이름이 있으면 “입력 확인 완료”를 표시합니다."
        ],
        "starter": "document.querySelector(\"#form\").addEventListener(\"submit\", function (event) {\n  event.preventDefault();\n  const name = document.querySelector(\"#entry\").value.___();\n  document.querySelector(\"#result\").textContent = name === \"\" ? \"이름을 입력해 주세요.\" : \"입력 확인 완료\";\n});",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#entry\": \"\"}, \"expect\": {\"#result\": \"이름을 입력해 주세요.\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#entry\": \"   \"}, \"expect\": {\"#result\": \"이름을 입력해 주세요.\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#entry\": \"  김하늘  \"}, \"expect\": {\"#result\": \"입력 확인 완료\"}}])",
        "pattern": "\\.addEventListener\\s*\\(\\s*[\"\\x27]submit[\"\\x27]"
      },
      {
        "title": "미선택 항목 검사",
        "description": "수령 장소를 고르지 않고 제출하면 선택 안내를 표시하세요.",
        "html": "<form id=\"form\" novalidate><p><label for=\"place\">수령 장소</label> <select id=\"place\"><option value=\"\">수령 장소를 선택하세요</option><option value=\"office\">행정실</option><option value=\"library\">도서관</option></select></p><button id=\"send\" type=\"submit\">신청 확인</button></form>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "선택값이 빈 문자열이면 “수령 장소를 선택해 주세요.”, 값이 있으면 “입력 확인 완료”를 표시하세요."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#place\": \"\"}, \"expect\": {\"#result\": \"수령 장소를 선택해 주세요.\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#place\": \"office\"}, \"expect\": {\"#result\": \"입력 확인 완료\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#place\": \"library\"}, \"expect\": {\"#result\": \"입력 확인 완료\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#place\": \"\"}, \"expect\": {\"#result\": \"수령 장소를 선택해 주세요.\"}}])",
        "pattern": "\\.addEventListener\\s*\\(\\s*[\"\\x27]submit[\"\\x27]"
      },
      {
        "title": "동의 여부 검사",
        "description": "유의사항에 동의했는지 제출할 때 검사하세요.",
        "html": "<form id=\"form\" novalidate><p><label><input id=\"option\" type=\"checkbox\" value=\"yes\"> 이용 유의사항에 동의합니다.</label></p><button id=\"send\" type=\"submit\">신청 확인</button></form>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "동의하지 않으면 “유의사항에 동의해 주세요.”를 표시하고 return으로 함수를 끝내세요. 동의했으면 “입력 확인 완료”를 표시하세요."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#option\": false}, \"expect\": {\"#result\": \"유의사항에 동의해 주세요.\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#option\": true}, \"expect\": {\"#result\": \"입력 확인 완료\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#option\": false}, \"expect\": {\"#result\": \"유의사항에 동의해 주세요.\"}}])",
        "pattern": "\\breturn\\s*(?:;|})"
      },
      {
        "title": "비밀번호 확인",
        "description": "두 입력칸이 모두 채워졌는지 확인하고, 두 비밀번호가 같은지 검사하세요.",
        "html": "<form id=\"form\" novalidate><p><label for=\"password\">비밀번호</label> <input id=\"password\" type=\"password\"></p><p><label for=\"confirmation\">비밀번호 확인</label> <input id=\"confirmation\" type=\"password\"></p><button id=\"send\" type=\"submit\">일치 확인</button></form>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "하나라도 비면 “두 칸을 모두 입력해 주세요.”를 표시하세요. 두 칸이 채워졌으면 “비밀번호가 일치합니다.” 또는 “비밀번호가 일치하지 않습니다.”를 표시하세요."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": false,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#password\": \"\", \"#confirmation\": \"\"}, \"expect\": {\"#result\": \"두 칸을 모두 입력해 주세요.\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#password\": \"demo12\", \"#confirmation\": \"\"}, \"expect\": {\"#result\": \"두 칸을 모두 입력해 주세요.\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#password\": \"\", \"#confirmation\": \"demo12\"}, \"expect\": {\"#result\": \"두 칸을 모두 입력해 주세요.\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#password\": \"demo12\", \"#confirmation\": \"demo13\"}, \"expect\": {\"#result\": \"비밀번호가 일치하지 않습니다.\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#confirmation\": \"demo12\"}, \"expect\": {\"#result\": \"비밀번호가 일치합니다.\"}}])",
        "pattern": "\\.addEventListener\\s*\\(\\s*[\"\\x27]submit[\"\\x27]"
      },
      {
        "title": "교내 장비 대여 신청",
        "description": "이름, 장비, 이용수칙 동의를 순서대로 검사하고, 처음 발견한 오류만 보여 주세요.",
        "html": "<form id=\"form\" novalidate><p><label for=\"entry\">신청자</label> <input id=\"entry\" type=\"text\"></p><p><label for=\"item\">장비</label> <select id=\"item\"><option value=\"\">장비를 선택하세요</option><option value=\"키보드\">키보드</option><option value=\"마우스\">마우스</option></select></p><p><label><input id=\"option\" type=\"checkbox\" value=\"yes\"> 이용수칙에 동의합니다.</label></p><button id=\"send\" type=\"submit\">신청 확인</button></form>\n<p id=\"result\" role=\"status\"></p>",
        "conditions": [
          "오류 문구는 “이름을 입력해 주세요.”, “장비를 선택해 주세요.”, “이용수칙에 동의해 주세요.”입니다.",
          "모두 통과하면 “입력 확인 완료 · 이름 / 장비”를 표시하세요. 이름 앞뒤의 공백은 제거하세요."
        ],
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "extra": true,
        "eventExercise": true,
        "verify": "checkSteps([{\"expect\": {\"#result\": \"\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#entry\": \"   \", \"#item\": \"\", \"#option\": false}, \"expect\": {\"#result\": \"이름을 입력해 주세요.\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#entry\": \"  김하늘  \"}, \"expect\": {\"#result\": \"장비를 선택해 주세요.\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#item\": \"키보드\"}, \"expect\": {\"#result\": \"이용수칙에 동의해 주세요.\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#option\": true}, \"expect\": {\"#result\": \"입력 확인 완료 · 김하늘 / 키보드\"}}, {\"event\": \"submit\", \"target\": \"#form\", \"values\": {\"#entry\": \"박다온\", \"#item\": \"마우스\"}, \"expect\": {\"#result\": \"입력 확인 완료 · 박다온 / 마우스\"}}])",
        "pattern": "\\.addEventListener\\s*\\(\\s*[\"\\x27]submit[\"\\x27]"
      }
    ]
  }
};
