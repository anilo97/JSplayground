const domUnits = {
  "find": {
    "title": "HTML 요소 찾기",
    "prefix": "DOM-F",
    "problems": [
      {
        "title": "자료실 제목 찾기",
        "html": "<h2 id=\"resource-title\">실습 자료실</h2>\n<p id=\"result\"></p>",
        "conditions": [
          "getElementById()로 제목을 찾는 줄의 빈칸을 채우세요. 결과를 표시하는 줄은 제공됩니다."
        ],
        "description": "자료실 제목이 들어 있는 제목 요소를 찾아, 그 글자를 아래 빈 결과 문단에 표시하세요. 제공된 코드에서 제목을 찾는 줄의 빈칸을 채우면 됩니다.",
        "expected": "실습 자료실",
        "output": "결과 문단에 자료실 제목인 “실습 자료실”을 표시하세요.",
        "starter": "const title = document.getElementById(\"___\");\nresult.textContent = title.textContent;",
        "setup": "const result = document.getElementById(\"result\");",
        "css": "",
        "verify": "$(\"#result\").textContent === $(\"#resource-title\").textContent",
        "extra": false,
        "pattern": "\\bgetElementById\\s*\\("
      },
      {
        "title": "첫 번째 대여 물품 찾기",
        "html": "<h2>대여 물품</h2>\n<ul><li class=\"gear\">키보드</li><li class=\"gear\">마우스</li><li class=\"gear\">헤드셋</li></ul>\n<p id=\"result\"></p>",
        "conditions": [
          "querySelector()에 클래스 선택자를 넣어 첫 물품을 찾고, 찾은 요소의 textContent를 result에 표시하세요."
        ],
        "description": "대여 물품 목록에서 gear 클래스가 붙은 첫 번째 항목을 찾으세요. 그 항목의 이름을 빈 결과 문단에 표시하세요.",
        "expected": "키보드",
        "output": "결과 문단에 첫 번째 대여 물품인 “키보드”를 표시하세요.",
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "const result = document.getElementById(\"result\");",
        "css": "",
        "verify": "$(\"#result\").textContent === $(\".gear\").textContent",
        "extra": false,
        "pattern": "\\bquerySelector\\s*\\("
      },
      {
        "title": "예약 가능 좌석 세기",
        "html": "<h2>좌석 현황</h2>\n<ul><li class=\"available\">A1 예약 가능</li><li>A2 예약 완료</li><li class=\"available\">A3 예약 가능</li></ul>\n<p id=\"result\"></p>",
        "conditions": [
          "querySelectorAll()로 available 클래스가 있는 좌석을 모두 찾고, 목록의 length를 result에 표시하세요."
        ],
        "description": "좌석 현황에서 available 클래스가 붙은 항목을 모두 찾으세요. 예약 가능한 좌석이 몇 개인지 세어 빈 결과 문단에 숫자로 표시하세요.",
        "expected": "2",
        "output": "결과 문단에 예약 가능 좌석 수인 “2”를 표시하세요.",
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "const result = document.getElementById(\"result\");",
        "css": "",
        "verify": "$(\"#result\").textContent === String(document.querySelectorAll(\".available\").length)",
        "extra": false,
        "pattern": "\\bquerySelectorAll\\s*\\("
      },
      {
        "title": "오늘 일정에서 첫 행사 찾기",
        "html": "<aside><p class=\"event\">연습 일정</p></aside>\n<main><p class=\"event\">작품 발표</p><p class=\"event\">상영회</p></main>\n<p id=\"result\"></p>",
        "conditions": [
          "querySelector()와 자손 선택자를 써서 main 안의 첫 번째 event 요소를 찾고, 그 내용을 result에 표시하세요."
        ],
        "description": "사이드바와 본문 모두에 event 클래스가 있습니다. 본문(main) 안의 첫 번째 행사만 찾아, 그 행사 이름을 빈 결과 문단에 표시하세요.",
        "expected": "작품 발표",
        "output": "결과 문단에 본문 첫 행사인 “작품 발표”를 표시하세요.",
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "const result = document.getElementById(\"result\");",
        "css": "",
        "verify": "$(\"#result\").textContent === $(\"main .event\").textContent",
        "extra": true,
        "pattern": "\\bquerySelector\\s*\\("
      }
    ]
  },
  "content": {
    "title": "내용 바꾸기",
    "prefix": "DOM-C",
    "problems": [
      {
        "title": "수령 장소 안내 수정하기",
        "html": "<h2>물품 수령</h2>\n<p id=\"pickup\">수령 장소는 1층 안내 데스크입니다.</p>",
        "conditions": [
          "이미 선택한 pickup의 textContent에 넣을 새 문장을 빈칸에 작성하세요."
        ],
        "description": "물품 수령 장소가 1층 안내 데스크에서 2층 행정실로 바뀌었습니다. 기존 안내 문단에 새 장소가 들어간 문장을 표시하세요.",
        "expected": "수령 장소는 2층 행정실입니다.",
        "output": "수령 장소 문단을 “수령 장소는 2층 행정실입니다.”로 바꾸세요.",
        "starter": "pickup.textContent = \"___\";",
        "setup": "const pickup = document.getElementById(\"pickup\");",
        "css": "",
        "verify": "$(\"#pickup\").textContent === \"수령 장소는 2층 행정실입니다.\"",
        "extra": false,
        "pattern": "\\.textContent\\s*="
      },
      {
        "title": "재고 수량 표시하기",
        "html": "<h2>USB 재고</h2>\n<p id=\"stock-message\">수량 확인 중</p>",
        "conditions": [
          "제공된 stock 변수와 textContent를 사용하세요. 숫자 3을 문구에 직접 적지 마세요."
        ],
        "description": "재고 안내 문단의 ‘수량 확인 중’을 실제 재고 안내로 바꾸세요. 제공된 stock 변수에서 USB 수량을 가져와 ‘남은 수량: 숫자개’ 형식으로 표시하세요.",
        "expected": "남은 수량: 3개",
        "output": "재고 안내 문단에 “남은 수량: 3개”를 표시하세요.",
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "const stock = 3;",
        "css": "",
        "verify": "$(\"#stock-message\").textContent === \"남은 수량: 3개\"",
        "extra": false,
        "pattern": "\\bstock\\b"
      },
      {
        "title": "제출 준비 목록 넣기",
        "html": "<h2>제출 준비물</h2>\n<div id=\"checklist\"></div>",
        "conditions": [
          "제공된 listMarkup 문자열을 checklist 요소의 innerHTML에 넣으세요."
        ],
        "description": "비어 있는 제출 준비물 영역에 글머리 목록을 넣으세요. 제공된 HTML 문자열을 사용해 신청서와 동의서가 각각 목록 항목으로 보이게 하세요.",
        "expected": "• 신청서\n• 동의서",
        "output": "안내 영역에 “신청서”, “동의서”가 들어간 글머리 목록을 표시하세요.",
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "const listMarkup = \"<ul><li>신청서</li><li>동의서</li></ul>\";",
        "css": "",
        "verify": "$(\"#checklist > ul > li:first-child\")?.textContent === \"신청서\" && $(\"#checklist > ul > li:last-child\")?.textContent === \"동의서\" && document.querySelectorAll(\"#checklist li\").length === 2",
        "extra": false,
        "pattern": "\\.innerHTML\\s*="
      },
      {
        "title": "휴관 날짜 강조하기",
        "html": "<h2>도서관 휴관 안내</h2>\n<p id=\"closure\">휴관 정보 확인 중</p>",
        "conditions": [
          "innerHTML을 써서 12월 9일만 <strong>으로 감싸세요. 문단 전체 문장도 맞춰 주세요."
        ],
        "description": "휴관 안내 문단에 새 휴관일을 알리는 문장을 넣으세요. 문장 중에서 날짜인 ‘12월 9일’ 부분만 강조하세요.",
        "expected": "휴관일은 12월 9일입니다.\n강조된 부분  12월 9일",
        "output": "문단을 “휴관일은 12월 9일입니다.”로 바꾸고 날짜 부분만 강조하세요.",
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "verify": "$(\"#closure\").textContent === \"휴관일은 12월 9일입니다.\" && $(\"#closure > strong\")?.textContent === \"12월 9일\"",
        "extra": true,
        "pattern": "\\.innerHTML\\s*="
      }
    ]
  },
  "attribute": {
    "title": "HTML 속성 바꾸기",
    "prefix": "DOM-A",
    "problems": [
      {
        "title": "강의실 배치도 바꾸기",
        "html": "<h2>강의실 배치</h2>\n<img id=\"map\" src=\"images/room-a.svg\" alt=\"강의실 배치도\" width=\"220\" height=\"86\">",
        "conditions": [
          "선택해 둔 roomMap의 src에 images/room-b.svg를 넣으세요."
        ],
        "description": "현재 화면에 A강의실 배치도가 표시됩니다. 같은 이미지 요소가 B강의실 배치도 파일을 불러오도록 이미지 주소를 바꾸세요.",
        "expected": "B강의실 배치도 이미지",
        "output": "A강의실 대신 B강의실 배치도를 표시하세요.",
        "starter": "roomMap.src = \"___\";",
        "setup": "const roomMap = document.getElementById(\"map\");",
        "css": "",
        "verify": "$(\"#map\").src === new URL(\"images/room-b.svg\", document.baseURI).href",
        "extra": false,
        "pattern": "\\.src\\s*="
      },
      {
        "title": "자료실 링크 수정하기",
        "html": "<h2>실습 자료</h2>\n<a id=\"download-link\" href=\"guide-v1.pdf\">안내서 열기</a>",
        "conditions": [
          "download-link 링크를 찾아 setAttribute()로 href를 변경하세요. 미리보기의 링크를 누르면 현재 주소를 확인할 수 있습니다."
        ],
        "description": "‘안내서 열기’ 링크가 이전 안내서를 가리키고 있습니다. 링크의 글자는 두고, 연결 주소를 최신 파일로 바꾸세요.",
        "expected": "링크 주소  guide-v2.pdf",
        "output": "안내서 링크의 주소를 guide-v2.pdf로 바꾸세요.",
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "verify": "$(\"#download-link\").href === new URL(\"guide-v2.pdf\", document.baseURI).href",
        "extra": false,
        "pattern": "\\.setAttribute\\s*\\("
      },
      {
        "title": "배치도의 대체 텍스트 수정하기",
        "html": "<h2>강의실 배치</h2>\n<img id=\"map\" src=\"images/room-b.svg\" alt=\"A강의실 배치도\" width=\"220\" height=\"86\">",
        "conditions": [
          "map 요소의 alt 속성을 바꾸세요. 미리보기에서 이미지를 눌러 현재 대체 텍스트를 확인할 수 있습니다."
        ],
        "description": "화면에는 B강의실 배치도가 보이지만 대체 텍스트에는 A강의실이라고 적혀 있습니다. 이미지의 대체 텍스트를 화면에 보이는 배치도에 맞게 바꾸세요.",
        "expected": "대체 텍스트  B강의실 배치도",
        "output": "이미지의 대체 텍스트를 “B강의실 배치도”로 수정하세요.",
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "verify": "$(\"#map\").getAttribute(\"alt\") === \"B강의실 배치도\"",
        "extra": false,
        "pattern": ""
      },
      {
        "title": "이번 주 시간표로 교체하기",
        "html": "<h2>시간표</h2>\n<img id=\"timetable\" src=\"images/week-old.svg\" alt=\"지난주 시간표\" width=\"220\" height=\"86\">",
        "conditions": [
          "timetable의 src를 images/week-new.svg로, alt는 “이번 주 시간표”로 바꾸세요."
        ],
        "description": "지난주 시간표를 이번 주 시간표로 교체하세요. 시간표 이미지 주소와 대체 텍스트를 모두 이번 주 내용에 맞게 바꾸세요.",
        "expected": "이번 주 시간표 이미지\n대체 텍스트  이번 주 시간표",
        "output": "이번 주 시간표 이미지를 표시하고 대체 텍스트도 함께 바꾸세요.",
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "verify": "$(\"#timetable\").src === new URL(\"images/week-new.svg\", document.baseURI).href && $(\"#timetable\").alt === \"이번 주 시간표\"",
        "extra": true,
        "pattern": ""
      }
    ]
  },
  "style": {
    "title": "스타일 바꾸기",
    "prefix": "DOM-S",
    "problems": [
      {
        "title": "마감된 좌석의 글자색 바꾸기",
        "html": "<h2>좌석 예약</h2>\n<p id=\"closed\">A2 예약 마감</p>\n<p>A3 예약 가능</p>",
        "conditions": [
          "선택해 둔 closed에 style.color로 글자색을 지정하세요."
        ],
        "description": "예약이 마감된 A2 좌석을 쉽게 알아볼 수 있도록 ‘A2 예약 마감’ 문단의 글자색을 바꾸세요.",
        "expected": "A2 예약 마감의 글자색  tomato",
        "output": "마감된 A2 좌석의 글자색을 tomato로 바꾸세요.",
        "starter": "closed.style.color = \"___\";",
        "setup": "const closed = document.getElementById(\"closed\");",
        "css": "",
        "verify": "getComputedStyle($(\"#closed\")).color === \"rgb(255, 99, 71)\"",
        "extra": false,
        "pattern": "\\.style\\.color\\s*="
      },
      {
        "title": "오늘 날짜에 배경색 넣기",
        "html": "<h2>운영 일정</h2>\n<p>12월 1일</p>\n<p id=\"today\">12월 2일 · 오늘</p>\n<p>12월 3일</p>",
        "conditions": [
          "today 요소를 찾아 style.backgroundColor로 배경색을 바꾸세요."
        ],
        "description": "운영 일정에서 오늘 날짜가 눈에 띄도록 today 요소의 배경색을 바꾸세요.",
        "expected": "오늘 날짜의 배경색  lightyellow",
        "output": "오늘 날짜 문단의 배경색을 lightyellow로 바꾸세요.",
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "verify": "getComputedStyle($(\"#today\")).backgroundColor === \"rgb(255, 255, 224)\"",
        "extra": false,
        "pattern": "\\.style\\.backgroundColor\\s*="
      },
      {
        "title": "발표 순서 번호 크게 표시하기",
        "html": "<h2>다음 발표</h2>\n<p>발표 순서 <span id=\"order-number\">3</span></p>",
        "conditions": [
          "order-number 요소를 찾아 style.fontSize를 사용하세요. 값에는 px 단위까지 적으세요."
        ],
        "description": "다음 발표의 순서가 눈에 잘 띄도록 발표 순서 문구에서 숫자 3만 크게 표시하세요.",
        "expected": "발표 순서 숫자 3의 글자 크기  28px",
        "output": "발표 순서 번호 3의 글자 크기를 28px로 바꾸세요.",
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "verify": "getComputedStyle($(\"#order-number\")).fontSize === \"28px\"",
        "extra": false,
        "pattern": "\\.style\\.fontSize\\s*="
      },
      {
        "title": "우선 처리할 주문 표시하기",
        "html": "<h2>주문 접수</h2>\n<p>주문 A101</p>\n<p class=\"priority\">주문 A102 · 우선 처리</p>",
        "conditions": [
          "querySelector()로 priority 클래스인 문단을 찾아 두 스타일을 적용하세요."
        ],
        "description": "주문 목록에서 우선 처리 표시가 있는 A102 주문을 찾으세요. 해당 문단의 글자색과 배경색을 모두 바꿔 다른 주문과 구분되게 하세요.",
        "expected": "A102 글자색  darkred\nA102 배경색  mistyrose",
        "output": "우선 주문의 글자색을 darkred로, 배경색을 mistyrose로 바꾸세요.",
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": "",
        "verify": "getComputedStyle($(\".priority\")).color === \"rgb(139, 0, 0)\" && getComputedStyle($(\".priority\")).backgroundColor === \"rgb(255, 228, 225)\"",
        "extra": true,
        "pattern": "\\bquerySelector\\s*\\("
      }
    ]
  },
  "class": {
    "title": "CSS 클래스 제어하기",
    "prefix": "DOM-L",
    "problems": [
      {
        "title": "배송 완료 배지 표시하기",
        "html": "<h2>배송 현황</h2>\n<p>주문 A101 <span id=\"badge\" class=\"badge\">배송 완료</span></p>",
        "conditions": [
          "선택해 둔 badge에 classList.add()로 delivered 클래스를 붙이세요. CSS에는 해당 클래스의 스타일이 준비되어 있습니다."
        ],
        "description": "배송 완료 배지에 완료 상태를 표시하세요. 제공된 CSS에서 초록색 배경을 적용하는 클래스를 배지에 추가하세요.",
        "expected": "‘배송 완료’ 배지에 초록색 배경",
        "output": "배송 완료 배지에 초록색 배경이 나타나게 하세요.",
        "starter": "badge.classList.add(\"___\");",
        "setup": "const badge = document.getElementById(\"badge\");",
        "css": ".badge { padding: 3px 8px; border-radius: 5px; background: #e2e8f0; } .delivered { background: #b5efcd; color: #19543a; }",
        "verify": "$(\"#badge\").classList.contains(\"delivered\") && $(\"#badge\").classList.contains(\"badge\")",
        "extra": false,
        "pattern": "\\.classList\\.add\\s*\\("
      },
      {
        "title": "만료된 혜택의 강조 해제하기",
        "html": "<h2>회원 혜택</h2>\n<p id=\"expired\" class=\"offer highlight\">이벤트 할인 · 기간 만료</p>",
        "conditions": [
          "expired 요소를 찾아 classList.remove()로 highlight 클래스만 떼세요."
        ],
        "description": "이벤트 기간이 끝난 혜택에서 노란색 강조를 해제하세요. 기존 혜택 상자의 테두리는 남아 있도록 강조 클래스만 제거하세요.",
        "expected": "혜택 상자의 노란색 배경 해제\n기존 테두리 유지",
        "output": "만료된 혜택의 노란색 강조를 해제하세요.",
        "starter": "// 여기에 JavaScript를 작성하세요.",
        "setup": "",
        "css": ".offer { padding: 8px; border: 1px solid #94a3b8; } .highlight { background: #fef3a5; }",
        "verify": "$(\"#expired\").classList.contains(\"offer\") && !$(\"#expired\").classList.contains(\"highlight\")",
        "extra": false,
        "pattern": "\\.classList\\.remove\\s*\\("
      },
      {
        "title": "선택한 좌석 강조하기",
        "html": "<h2>좌석 선택</h2>\n<button id=\"seat\" type=\"button\">A3 좌석</button>",
        "conditions": [
          "제공된 클릭 이벤트 안에서 classList.toggle()로 selected 클래스를 전환하세요."
        ],
        "description": "A3 좌석 버튼에 선택 기능을 추가하세요. 실행한 뒤 버튼을 한 번 누르면 선택 표시가 켜지고, 같은 버튼을 다시 누르면 꺼지게 하세요.",
        "expected": "첫 클릭  A3 좌석 선택 표시 켜짐\n다음 클릭  선택 표시 꺼짐",
        "output": "실행한 뒤 좌석 버튼을 누를 때마다 선택 표시가 켜지고 꺼지게 하세요.",
        "starter": "seat.addEventListener(\"click\", function () {\n  // 여기에 한 줄을 작성하세요.\n});",
        "setup": "const seat = document.getElementById(\"seat\");",
        "css": ".selected { background: #163e7b; color: white; }",
        "verify": "checkToggle(\"#seat\", \"#seat\", \"selected\")",
        "extra": false,
        "pattern": "\\.classList\\.toggle\\s*\\("
      },
      {
        "title": "공지의 상세 안내 열고 닫기",
        "html": "<h2>수령 안내</h2>\n<button id=\"details-button\" type=\"button\">상세 안내 열기·닫기</button>\n<p id=\"details\" class=\"is-hidden\">학생증을 지참해 주세요.</p>",
        "conditions": [
          "이벤트 안에서 details 문단을 찾고 is-hidden 클래스를 toggle() 하세요."
        ],
        "description": "수령 안내의 상세 문구는 처음에 숨겨져 있습니다. 상세 안내 버튼을 눌렀을 때 문구가 보이고, 한 번 더 눌렀을 때 다시 숨겨지게 하세요.",
        "expected": "첫 클릭  ‘학생증을 지참해 주세요.’ 표시\n다음 클릭  상세 문구 숨김",
        "output": "버튼을 한 번 누르면 상세 안내가 나오고, 한 번 더 누르면 숨겨지게 하세요.",
        "starter": "detailsButton.addEventListener(\"click\", function () {\n  // 상세 문단을 찾아 클래스를 전환하세요.\n});",
        "setup": "const detailsButton = document.getElementById(\"details-button\");",
        "css": ".is-hidden { display: none; }",
        "verify": "checkToggle(\"#details-button\", \"#details\", \"is-hidden\", true)",
        "extra": true,
        "pattern": "\\.classList\\.toggle\\s*\\("
      }
    ]
  }
};
