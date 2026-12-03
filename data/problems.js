// The shared DOM runner uses this collection for interactive units.
const eventUnits = {
  "json": {
    "title": "JSON",
    "prefix": "DATA-J",
    "problems": [
      {
        "title": "축제 부스 정보 파일 고치기",
        "description": "부스 정보의 JSON 문법을 고쳐 콘솔에 “방송 체험”을 출력하세요.",
        "conditions": [
          "백틱 안의 JSON만 수정하세요. 속성 이름의 따옴표와 마지막 쉼표를 확인하세요."
        ],
        "starter": "const boothText = `{'name': \"방송 체험\", \"room\": \"2층\",}`;\nconst booth = JSON.parse(boothText);\nconsole.log(booth.name);",
        "setup": "",
        "html": "",
        "css": "",
        "pattern": "JSON\\.parse\\s*\\(",
        "dataExercise": {
          "entry": "",
          "scenarios": [
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"방송 체험\"])"
            }
          ]
        }
      },
      {
        "title": "우편번호의 앞자리 0 유지하기",
        "description": "우편번호 01234를 JSON에 저장하고, 해석한 값과 자료형을 출력하세요.",
        "conditions": [
          "빈칸에 JSON 값 하나를 적으세요. 콘솔에 “01234 string”이 한 줄로 나와야 합니다."
        ],
        "starter": "const addressText = '{\"postalCode\": ___}';\nconst address = JSON.parse(addressText);\nconsole.log(address.postalCode, typeof address.postalCode);",
        "setup": "",
        "html": "",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "",
          "scenarios": [
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"01234 string\"])"
            }
          ]
        }
      },
      {
        "title": "좌석 배치 설정을 JSON으로 만들기",
        "description": "좌석 배치 객체를 JSON 문자열로 바꾸세요.",
        "conditions": [
          "첫째 줄에 변환 결과를, 둘째 줄에 그 결과의 자료형을 출력하세요."
        ],
        "starter": "const seating = { rows: 4, seatsPerRow: 6, hasAisle: true };\n// 변환 결과와 자료형을 출력하세요.",
        "setup": "",
        "html": "",
        "css": "",
        "pattern": "JSON\\.stringify\\s*\\(",
        "dataExercise": {
          "entry": "",
          "scenarios": [
            {
              "verify": "logs.length === 2 && logs[1] === \"string\" && (() => { const value = JSON.parse(logs[0]); return value.rows === 4 && value.seatsPerRow === 6 && value.hasAisle === true && Object.keys(value).length === 3; })()"
            }
          ]
        }
      },
      {
        "title": "배송 안내 한 줄 만들기",
        "description": "배송 JSON에서 날짜와 장소를 읽어 “12월 7일 · 무인 보관함”을 출력하세요.",
        "conditions": [
          "문자열을 객체로 변환한 후 date와 place 속성을 사용하세요."
        ],
        "starter": "const deliveryText = '{\"date\":\"12월 7일\",\"place\":\"무인 보관함\"}';\n// 날짜와 장소를 출력하세요.",
        "setup": "",
        "html": "",
        "css": "",
        "pattern": "JSON\\.parse\\s*\\(",
        "dataExercise": {
          "entry": "",
          "scenarios": [
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"12월 7일 · 무인 보관함\"])"
            }
          ]
        }
      },
      {
        "title": "시간표에서 두 번째 과목 찾기",
        "description": "시간표 JSON에서 두 번째 수업의 과목명 “웹 프로그래밍”을 출력하세요.",
        "conditions": [
          "JSON을 해석한 뒤 lessons 배열에서 두 번째 항목의 subject를 읽으세요."
        ],
        "starter": "const timetableText = '{\"lessons\":[{\"subject\":\"영어\"},{\"subject\":\"웹 프로그래밍\"},{\"subject\":\"수학\"}]}';\nconst timetable = JSON.parse(timetableText);\nconsole.log(___);",
        "setup": "",
        "html": "",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "",
          "scenarios": [
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"웹 프로그래밍\"])"
            }
          ]
        }
      }
    ]
  },
  "storage": {
    "title": "localStorage",
    "prefix": "DATA-S",
    "problems": [
      {
        "title": "글자 크기 설정 저장하기",
        "description": "사용자가 새로 선택한 글자 크기 18을 저장하세요.",
        "conditions": [
          "font-size 키에 selectedSize를 저장하세요. 기존 font-size 값은 덮어쓰고 theme 값은 유지하세요."
        ],
        "starter": "const selectedSize = 18;\n// 새 글자 크기를 저장하세요.",
        "setup": "",
        "html": "",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "",
          "scenarios": [
            {
              "verify": "localStorage.getItem(\"font-size\") === \"18\" && localStorage.getItem(\"theme\") === \"dark\"",
              "storage": {
                "font-size": "14",
                "theme": "dark"
              }
            }
          ]
        }
      },
      {
        "title": "저장한 표시 언어 적용하기",
        "description": "저장된 표시 언어를 선택 상자에 반영하세요.",
        "conditions": [
          "language 키를 읽으세요. 저장 기록이 없으면 ko를 사용하고, 선택 상자의 value에 지정하세요."
        ],
        "starter": "const select = document.querySelector(\"#language\");\n// 저장한 언어를 적용하세요.",
        "setup": "",
        "html": "<label for=\"language\">표시 언어</label> <select id=\"language\"><option value=\"\" selected disabled>선택하세요</option><option value=\"ko\">한국어</option><option value=\"en\">영어</option></select>",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "",
          "scenarios": [
            {
              "verify": "$(\"#language\").value === \"en\"",
              "label": "영어 설정 있음",
              "storage": {
                "language": "en"
              }
            },
            {
              "verify": "$(\"#language\").value === \"ko\"",
              "label": "최초 방문",
              "storage": {}
            }
          ]
        }
      },
      {
        "title": "빈 별명과 저장 기록 없음 구분하기",
        "description": "별명 저장값에 따라 세 가지 안내를 출력하세요.",
        "conditions": [
          "nickname 키가 없으면 “설정 기록 없음”, 빈 문자열이면 “별명 미지정”을 출력하세요.",
          "값이 있으면 저장된 별명을 그대로 출력하세요."
        ],
        "starter": "const nickname = localStorage.getItem(\"nickname\");\n// 저장 상태에 따라 출력하세요.",
        "setup": "",
        "html": "",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "",
          "scenarios": [
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"설정 기록 없음\"])",
              "label": "기록 없음",
              "storage": {}
            },
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"별명 미지정\"])",
              "label": "빈 값 저장",
              "storage": {
                "nickname": ""
              }
            },
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"하늘\"])",
              "label": "별명 저장",
              "storage": {
                "nickname": "하늘"
              }
            }
          ]
        }
      },
      {
        "title": "마지막으로 본 공지만 초기화하기",
        "description": "저장소에서 최근 공지 기록을 지우세요.",
        "conditions": [
          "last-notice 키를 삭제하고, 화면 테마를 저장한 theme 키는 유지하세요."
        ],
        "starter": "// 여기에 코드를 작성하세요.",
        "setup": "",
        "html": "",
        "css": "",
        "pattern": "\\.removeItem\\s*\\(",
        "dataExercise": {
          "entry": "",
          "scenarios": [
            {
              "verify": "localStorage.getItem(\"last-notice\") === null && localStorage.getItem(\"theme\") === \"light\"",
              "storage": {
                "last-notice": "notice-38",
                "theme": "light"
              }
            }
          ]
        }
      },
      {
        "title": "검색 결과 표시 개수 늘리기",
        "description": "저장된 표시 개수에 3을 더해 출력하세요.",
        "conditions": [
          "page-size에서 읽은 값을 숫자로 바꿔 더하세요."
        ],
        "starter": "const savedSize = localStorage.getItem(\"page-size\");\n// 숫자로 바꾸어 3을 더한 값을 출력하세요.",
        "setup": "",
        "html": "",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "",
          "scenarios": [
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"15\"])",
              "label": "기존 표시 개수 12개",
              "storage": {
                "page-size": "12"
              }
            },
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"23\"])",
              "label": "기존 표시 개수 20개",
              "storage": {
                "page-size": "20"
              }
            }
          ]
        }
      },
      {
        "title": "지난번에 선택한 검색 필터 복원하기",
        "description": "저장된 정렬 방식과 “판매 중만 보기” 설정을 화면에 반영하세요.",
        "conditions": [
          "search-filters 키의 JSON을 객체로 변환하세요. sort는 선택 상자의 value에, inStock은 체크박스의 checked에 연결하세요."
        ],
        "starter": "const sortSelect = document.querySelector(\"#sort\");\nconst inStockCheck = document.querySelector(\"#in-stock\");\n// 저장한 설정을 화면에 반영하세요.",
        "setup": "",
        "html": "<label for=\"sort\">정렬</label> <select id=\"sort\"><option value=\"\" selected disabled>선택하세요</option><option value=\"new\">최신순</option><option value=\"price\">가격순</option></select> <label><input id=\"in-stock\" type=\"checkbox\"> 판매 중만 보기</label>",
        "css": "",
        "pattern": "JSON\\.parse\\s*\\(",
        "dataExercise": {
          "entry": "",
          "scenarios": [
            {
              "verify": "$(\"#sort\").value === \"price\" && $(\"#in-stock\").checked",
              "label": "가격순 · 판매 중만 보기",
              "storage": {
                "search-filters": "{\"sort\": \"price\", \"inStock\": true}"
              }
            },
            {
              "verify": "$(\"#sort\").value === \"new\" && !$(\"#in-stock\").checked",
              "label": "최신순 · 전체 보기",
              "storage": {
                "search-filters": "{\"sort\": \"new\", \"inStock\": false}"
              }
            }
          ]
        }
      }
    ]
  },
  "fetch": {
    "title": "fetch",
    "prefix": "DATA-F",
    "problems": [
      {
        "title": "안내 파일의 요청 주소 찾기",
        "description": "school/index.html에서 school/data/notices.json을 요청하세요.",
        "conditions": [
          "현재 HTML 파일 기준으로 data 폴더의 파일을 찾는 상대 경로를 작성하세요.",
          "실행과 채점에서 main()을 호출합니다."
        ],
        "starter": "async function main() {\n  const response = await fetch(\"___\");\n  console.log(response.status);\n}",
        "setup": "",
        "html": "",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "main",
          "scenarios": [
            {
              "verify": "JSON.stringify(requests) === JSON.stringify([\"/school/data/notices.json\"]) && JSON.stringify(logs) === JSON.stringify([\"200\"])",
              "routes": {
                "/school/data/notices.json": {
                  "body": []
                }
              }
            }
          ]
        }
      },
      {
        "title": "서버 응답 정보 확인하기",
        "description": "응답의 상태 코드와 성공 여부를 공백으로 구분해 한 줄에 출력하세요.",
        "conditions": [
          "response.status와 response.ok를 차례로 출력하세요. 예를 들어 정상 응답은 “200 true”입니다.",
          "실행과 채점에서 main()을 호출합니다."
        ],
        "starter": "async function main() {\n  const response = await fetch(\"./data/notices.json\");\n  // 상태 코드와 성공 여부를 출력하세요.\n}",
        "setup": "",
        "html": "",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "main",
          "scenarios": [
            {
              "verify": "JSON.stringify(requests) === JSON.stringify([\"/school/data/notices.json\"]) && JSON.stringify(logs) === JSON.stringify([\"200 true\"])",
              "label": "정상 응답",
              "routes": {
                "/school/data/notices.json": {
                  "body": []
                }
              }
            },
            {
              "verify": "JSON.stringify(requests) === JSON.stringify([\"/school/data/notices.json\"]) && JSON.stringify(logs) === JSON.stringify([\"404 false\"])",
              "label": "파일 없음",
              "routes": {
                "/school/data/notices.json": {
                  "status": 404
                }
              }
            }
          ]
        }
      },
      {
        "title": "오늘의 전시 정보 읽기",
        "description": "응답의 JSON 본문에서 전시 제목과 장소를 읽어 카드에 표시하세요.",
        "conditions": [
          "응답 본문을 await response.json()으로 읽은 뒤 title과 room 속성을 사용하세요.",
          "실행과 채점에서 main()을 호출합니다."
        ],
        "starter": "async function main() {\n  const response = await fetch(\"./exhibit.json\");\n  const exhibit = ___;\n  document.querySelector(\"#title\").textContent = ___;\n  document.querySelector(\"#room\").textContent = ___;\n}",
        "setup": "",
        "html": "<article><h2 id=\"title\"></h2><p id=\"room\"></p></article>",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "main",
          "scenarios": [
            {
              "verify": "JSON.stringify(requests) === JSON.stringify([\"/school/exhibit.json\"]) && $(\"#title\")?.textContent.trim() === \"빛의 기록\" && $(\"#room\")?.textContent.trim() === \"2층 전시실\"",
              "label": "첫 번째 전시",
              "routes": {
                "/school/exhibit.json": {
                  "body": {
                    "title": "빛의 기록",
                    "room": "2층 전시실"
                  }
                }
              }
            },
            {
              "verify": "JSON.stringify(requests) === JSON.stringify([\"/school/exhibit.json\"]) && $(\"#title\")?.textContent.trim() === \"도시의 소리\" && $(\"#room\")?.textContent.trim() === \"기획전시실\"",
              "label": "두 번째 전시",
              "routes": {
                "/school/exhibit.json": {
                  "body": {
                    "title": "도시의 소리",
                    "room": "기획전시실"
                  }
                }
              }
            }
          ]
        }
      },
      {
        "title": "검색어를 요청 주소에 넣기",
        "description": "검색어 “영상 편집”을 포함하는 주소로 자료 검색을 요청하세요.",
        "conditions": [
          "미리 변환된 encodedKeyword를 붙여서 ./search?q=로 시작하는 요청 주소를 만드세요.",
          "실행과 채점에서 main()을 호출합니다."
        ],
        "starter": "async function main() {\n  const keyword = \"영상 편집\";\n  const encodedKeyword = encodeURIComponent(keyword);\n  const url = ___;\n  const response = await fetch(url);\n  console.log(response.status);\n}",
        "setup": "",
        "html": "",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "main",
          "scenarios": [
            {
              "verify": "JSON.stringify(requests) === JSON.stringify([\"/school/search?q=%EC%98%81%EC%83%81%20%ED%8E%B8%EC%A7%91\"]) && JSON.stringify(logs) === JSON.stringify([\"200\"])",
              "routes": {
                "/school/search?q=%EC%98%81%EC%83%81%20%ED%8E%B8%EC%A7%91": {
                  "body": []
                }
              }
            }
          ]
        }
      },
      {
        "title": "공지 유무에 따라 표시하기",
        "description": "응답 배열에 공지가 없으면 안내를, 있으면 공지 개수를 화면에 표시하세요.",
        "conditions": [
          "빈 배열이면 “등록된 공지가 없습니다”, 항목이 있으면 “공지 N건”을 #status에 표시하세요.",
          "실행과 채점에서 main()을 호출합니다."
        ],
        "starter": "async function main() {\n  const response = await fetch(\"./data/notices.json\");\n  const notices = await response.json();\n  const status = document.querySelector(\"#status\");\n  // 공지 개수에 따라 안내를 표시하세요.\n}",
        "setup": "",
        "html": "<p id=\"status\" role=\"status\"></p>",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "main",
          "scenarios": [
            {
              "verify": "JSON.stringify(requests) === JSON.stringify([\"/school/data/notices.json\"]) && $(\"#status\")?.textContent.trim() === \"등록된 공지가 없습니다\"",
              "label": "공지 없음",
              "routes": {
                "/school/data/notices.json": {
                  "body": []
                }
              }
            },
            {
              "verify": "JSON.stringify(requests) === JSON.stringify([\"/school/data/notices.json\"]) && $(\"#status\")?.textContent.trim() === \"공지 2건\"",
              "label": "공지 2건",
              "routes": {
                "/school/data/notices.json": {
                  "body": [
                    {
                      "title": "점검"
                    },
                    {
                      "title": "휴관"
                    }
                  ]
                }
              }
            }
          ]
        }
      }
    ]
  },
  "async": {
    "title": "async/await",
    "prefix": "DATA-A",
    "problems": [
      {
        "title": "await를 사용할 수 있게 함수 고치기",
        "description": "공지 수를 조회하고 숫자 4를 출력하도록 함수를 고치세요.",
        "conditions": [
          "await가 들어 있는 함수의 선언부를 수정하세요.",
          "실행과 채점에서 main()을 호출합니다."
        ],
        "starter": "function main() {\n  const count = await getNoticeCount();\n  console.log(count);\n}",
        "setup": "function getNoticeCount() {\n  return Promise.resolve(4);\n}",
        "html": "",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "main",
          "scenarios": [
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"4\"])"
            }
          ]
        }
      },
      {
        "title": "예약 확인 결과 기다리기",
        "description": "예약 확인 함수의 결과를 받아 “예약 번호 R-204”를 출력하세요.",
        "conditions": [
          "Promise에서 실제 결과를 꺼내도록 함수 호출 줄을 수정하세요.",
          "실행과 채점에서 main()을 호출합니다."
        ],
        "starter": "async function main() {\n  const reservation = checkReservation();\n  console.log(`예약 번호 ${reservation.number}`);\n}",
        "setup": "async function checkReservation() {\n  return { number: \"R-204\" };\n}",
        "html": "",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "main",
          "scenarios": [
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"예약 번호 R-204\"])"
            }
          ]
        }
      },
      {
        "title": "await 앞뒤의 실행 순서 예측하기",
        "description": "제공 코드의 traceExample()을 호출한다고 생각하고 A, B, C가 출력되는 순서를 예측하세요.",
        "conditions": [
          "예측한 세 글자를 공백으로 구분해 console.log() 한 번으로 출력하세요."
        ],
        "starter": "console.log(\"___\");",
        "setup": "function traceExample() {\n  async function load() {\n    console.log(\"A\");\n    await Promise.resolve();\n    console.log(\"B\");\n  }\n\n  load();\n  console.log(\"C\");\n}",
        "html": "",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "",
          "scenarios": [
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"A C B\"])"
            }
          ]
        }
      },
      {
        "title": "비동기 함수가 반환한 숫자 얻기",
        "description": "제공된 비동기 함수에서 Promise와 그 안의 결과를 차례로 확인하세요.",
        "conditions": [
          "먼저 pending이 Promise인지 출력하세요. 다음 줄에는 Promise가 이행되었을 때 돌려주는 숫자를 출력하세요.",
          "실행과 채점에서 main()을 호출합니다."
        ],
        "starter": "async function main() {\n  const pending = getPendingCount();\n  console.log(pending instanceof Promise);\n  // 결과 숫자를 출력하세요.\n}",
        "setup": "async function getPendingCount() {\n  return 3;\n}",
        "html": "",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "main",
          "scenarios": [
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"true\", \"3\"])"
            }
          ]
        }
      },
      {
        "title": "신청 번호로 진행 상태 조회하기",
        "description": "신청 번호를 받은 다음 그 번호에 맞는 진행 상태를 조회하세요.",
        "conditions": [
          "두 빈칸을 채우고 결과를 콘솔에 표시하세요. 첫 함수의 결과를 두 번째 함수에 전달해야 합니다.",
          "실행과 채점에서 main()을 호출합니다."
        ],
        "starter": "async function main() {\n  const id = ___;\n  const progress = ___;\n  console.log(progress);\n}",
        "setup": "async function getApplicationId() {\n  return \"A-17\";\n}\n\nasync function getProgress(id) {\n  return id === \"A-17\" ? \"검토 중\" : \"신청을 찾을 수 없음\";\n}",
        "html": "",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "main",
          "scenarios": [
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"검토 중\"])"
            }
          ]
        }
      }
    ]
  },
  "errors": {
    "title": "오류와 예외 처리",
    "prefix": "DATA-E",
    "problems": [
      {
        "title": "손상된 설정에서 기본 테마 사용하기",
        "description": "화면 설정을 읽고 테마를 출력하세요. JSON 변환에 실패하면 light를 출력하세요.",
        "conditions": [
          "JSON.parse()를 try 안에서 실행하고, 예외가 발생했을 때 catch에서 기본 테마를 출력하세요."
        ],
        "starter": "const text = localStorage.getItem(\"display-settings\");\nconst settings = JSON.parse(text);\nconsole.log(settings.theme);",
        "setup": "",
        "html": "",
        "css": "",
        "pattern": "\\bcatch\\b",
        "dataExercise": {
          "entry": "",
          "scenarios": [
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"dark\"])",
              "label": "정상 설정",
              "storage": {
                "display-settings": "{\"theme\":\"dark\"}"
              }
            },
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"light\"])",
              "label": "손상된 설정",
              "storage": {
                "display-settings": "{\"theme\":}"
              }
            }
          ]
        }
      },
      {
        "title": "예외가 생긴 뒤 실행 순서 맞히기",
        "description": "제공 코드의 traceExample()을 호출한다고 생각하고 실제로 출력되는 단어의 순서를 예측하세요.",
        "conditions": [
          "실제로 실행되는 출력만 골라 공백으로 구분해 console.log() 한 번으로 출력하세요."
        ],
        "starter": "console.log(\"___\");",
        "setup": "function traceExample() {\n  try {\n    console.log(\"시작\");\n    JSON.parse(\"{\");\n    console.log(\"변환 완료\");\n  } catch (error) {\n    console.log(\"실패\");\n  }\n  console.log(\"마무리\");\n}",
        "html": "",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "",
          "scenarios": [
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"시작 실패 마무리\"])"
            }
          ]
        }
      },
      {
        "title": "예약 번호가 빠지면 예외 던지기",
        "description": "예약 정보에 번호가 있으면 그 번호를 출력하고, 번호가 빠졌으면 “예약 번호 없음”을 출력하세요.",
        "conditions": [
          "JSON 변환 직후 예약 번호를 검사하세요. 번호가 없으면 throw new Error(...)로 예외를 던져, 제공된 catch에서 메시지를 출력하도록 하세요."
        ],
        "starter": "const text = localStorage.getItem(\"reservation\");\ntry {\n  const reservation = JSON.parse(text);\n  // 예약 번호가 없으면 예외를 던지세요.\n  console.log(reservation.number);\n} catch (error) {\n  console.log(error.message);\n}",
        "setup": "",
        "html": "",
        "css": "",
        "pattern": "\\bthrow\\b",
        "dataExercise": {
          "entry": "",
          "scenarios": [
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"R-108\"])",
              "label": "예약 번호 있음",
              "storage": {
                "reservation": "{\"number\":\"R-108\"}"
              }
            },
            {
              "verify": "JSON.stringify(logs) === JSON.stringify([\"예약 번호 없음\"])",
              "label": "예약 번호 누락",
              "storage": {
                "reservation": "{\"room\":\"시청각실\"}"
              }
            }
          ]
        }
      },
      {
        "title": "성공과 실패 모두 진행 표시 닫기",
        "description": "파일 변환의 성공 여부와 관계없이 “처리 중” 표시를 숨기세요.",
        "conditions": [
          "제공된 try와 catch 뒤에 finally를 추가하고 #processing의 hidden을 true로 바꾸세요.",
          "실행과 채점에서 main()을 호출합니다."
        ],
        "starter": "async function main() {\n  const processing = document.querySelector(\"#processing\");\n  const status = document.querySelector(\"#status\");\n  processing.hidden = false;\n  try {\n    await convertFile();\n    status.textContent = \"변환 완료\";\n  } catch (error) {\n    status.textContent = \"변환 실패\";\n  }\n}",
        "setup": "async function convertFile() {\n  const response = await fetch(\"./convert.json\");\n  return response.json();\n}",
        "html": "<p id=\"processing\" hidden>처리 중</p>\n<p id=\"status\" role=\"status\"></p>",
        "css": "",
        "pattern": "\\bfinally\\b",
        "dataExercise": {
          "entry": "main",
          "scenarios": [
            {
              "verify": "$(\"#processing\").hidden && $(\"#status\")?.textContent.trim() === \"변환 완료\"",
              "label": "변환 성공",
              "routes": {
                "/school/convert.json": {
                  "body": {
                    "file": "report.pdf"
                  }
                }
              }
            },
            {
              "verify": "$(\"#processing\").hidden && $(\"#status\")?.textContent.trim() === \"변환 실패\"",
              "label": "변환 실패",
              "routes": {
                "/school/convert.json": null
              }
            }
          ]
        }
      },
      {
        "title": "공지 조회 실패 원인 구분하기",
        "description": "공지 조회 결과에 따라 화면에 정상 안내, HTTP 오류 안내, 네트워크 오류 안내를 표시하세요.",
        "conditions": [
          "성공하면 제공된 코드가 공지 개수를 표시합니다. HTTP 응답의 ok가 false면 “공지 파일을 찾을 수 없습니다”를 표시하고 return 하세요.",
          "요청이 거부되면 catch에서 “서버에 연결할 수 없습니다”를 표시하세요.",
          "실행과 채점에서 main()을 호출합니다."
        ],
        "starter": "async function main() {\n  const status = document.querySelector(\"#status\");\n  try {\n    const response = await fetch(\"./data/notices.json\");\n    // HTTP 오류를 확인하고 안내한 뒤 함수를 종료하세요.\n    const notices = await response.json();\n    status.textContent = `공지 ${notices.length}건`;\n  } catch (error) {\n    // 네트워크 오류 안내를 표시하세요.\n  }\n}",
        "setup": "",
        "html": "<p id=\"status\" role=\"status\"></p>",
        "css": "",
        "pattern": "",
        "dataExercise": {
          "entry": "main",
          "scenarios": [
            {
              "verify": "JSON.stringify(requests) === JSON.stringify([\"/school/data/notices.json\"]) && $(\"#status\")?.textContent.trim() === \"공지 2건\"",
              "label": "정상 응답",
              "routes": {
                "/school/data/notices.json": {
                  "body": [
                    {
                      "title": "공사"
                    },
                    {
                      "title": "휴관"
                    }
                  ]
                }
              }
            },
            {
              "verify": "JSON.stringify(requests) === JSON.stringify([\"/school/data/notices.json\"]) && $(\"#status\")?.textContent.trim() === \"공지 파일을 찾을 수 없습니다\"",
              "label": "HTTP 404",
              "routes": {
                "/school/data/notices.json": {
                  "status": 404,
                  "body": [
                    {
                      "title": "표시하면 안 되는 응답"
                    }
                  ]
                }
              }
            },
            {
              "verify": "JSON.stringify(requests) === JSON.stringify([\"/school/data/notices.json\"]) && $(\"#status\")?.textContent.trim() === \"서버에 연결할 수 없습니다\"",
              "label": "네트워크 실패",
              "routes": {
                "/school/data/notices.json": null
              }
            }
          ]
        }
      }
    ]
  }
};
