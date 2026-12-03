const modules = [
  { id:"variable", title:"변수", path:"variable/" },
  { id:"datatype", title:"자료형", path:"datatype/" },
  { id:"operator", title:"연산자", children:[
    { id:"operator-arithmetic", title:"산술 연산자", path:"operator/?category=arithmetic" },
    { id:"operator-assignment", title:"대입 연산자", path:"operator/?category=assignment" },
    { id:"operator-comparison", title:"비교 연산자", path:"operator/?category=comparison" },
    { id:"operator-equality", title:"일치 연산자", path:"operator/?category=equality" },
    { id:"operator-logical", title:"논리 연산자", path:"operator/?category=logical" },
    { id:"operator-increment", title:"증감 연산자", path:"operator/?category=increment" },
    { id:"operator-string", title:"문자열 연산자", path:"operator/?category=string" },
    { id:"operator-ternary", title:"삼항 연산자", path:"operator/?category=ternary" },
    { id:"operator-precedence", title:"연산자 우선순위", path:"operator/?category=precedence" }
  ]},
  { id:"condition", title:"조건문", children:[
    { id:"condition-if", title:"if문", path:"condition/?category=if" },
    { id:"condition-if-else", title:"if ~ else문", path:"condition/?category=if-else" },
    { id:"condition-else-if", title:"if ~ else if문", path:"condition/?category=else-if" },
    { id:"condition-nested", title:"중첩 조건문", path:"condition/?category=nested" },
    { id:"condition-switch", title:"switch문", path:"condition/?category=switch" },
    { id:"condition-truthy", title:"Truthy와 Falsy", path:"condition/?category=truthy" },
    { id:"condition-mixed", title:"조건문 종합", path:"condition/?category=mixed" }
  ]},
  { id: "loop", title: "반복문", children: [
  { id: "loop-for", title: "for문", path: "loop/?category=for" },
  { id: "loop-while", title: "while문", path: "loop/?category=while" },
  { id: "loop-do-while", title: "do...while문", path: "loop/?category=do-while" },
  { id: "loop-break-continue", title: "break · continue", path: "loop/?category=break-continue" },
  { id: "loop-nested", title: "중첩 반복문", path: "loop/?category=nested" }
] }
, { id: "loopbasic", title: "반복문 Basic", number: "05-2", children: [
  {"id": "loopbasic-for", "title": "for문", "path": "loop-basic/?category=for"},
  {"id": "loopbasic-while", "title": "while문", "path": "loop-basic/?category=while"},
  {"id": "loopbasic-do-while", "title": "do...while문", "path": "loop-basic/?category=do-while"},
  {"id": "loopbasic-break-continue", "title": "break · continue", "path": "loop-basic/?category=break-continue"},
  {"id": "loopbasic-nested", "title": "중첩 반복문", "path": "loop-basic/?category=nested"}
] }
, { id: "function", title: "함수", children: [
  { id: "function-parameters", title: "매개변수와 인수", path: "function/?category=parameters" },
  { id: "function-default", title: "기본값 매개변수", path: "function/?category=default" },
  { id: "function-return", title: "반환값과 return", path: "function/?category=return" },
  { id: "function-control", title: "조건문·반복문 활용", path: "function/?category=control" },
  { id: "function-scope", title: "지역변수와 전역변수", path: "function/?category=scope" },
  { id: "function-expression", title: "함수 표현식과 호이스팅", path: "function/?category=expression" },
  { id: "function-arrow", title: "화살표 함수 기초", path: "function/?category=arrow" }
] }
, {
  "id": "array",
  "title": "배열과 객체",
  "children": [
    {
      "id": "array-basic",
      "title": "배열의 기본",
      "path": "array/?category=basic"
    },
    {
      "id": "array-edit",
      "title": "배열 추가·삭제와 for 반복",
      "path": "array/?category=edit"
    },
    {
      "id": "array-object",
      "title": "객체와 배열 안의 객체",
      "path": "array/?category=object"
    },
    {
      "id": "array-callback",
      "title": "콜백 함수와 forEach()",
      "path": "array/?category=callback"
    },
    {
      "id": "array-transform",
      "title": "map()·filter() 기초",
      "path": "array/?category=transform"
    },
    {
      "id": "array-destructuring",
      "title": "구조 분해 할당",
      "path": "array/?category=destructuring"
    }
  ]
}, {
  id: "dom",
  number: "08",
  title: "DOM 선택과 변경",
  children: [
    { id: "dom-find", title: "HTML 요소 찾기", path: "dom/?category=find" },
    { id: "dom-content", title: "내용 바꾸기", path: "dom/?category=content" },
    { id: "dom-attribute", title: "HTML 속성 바꾸기", path: "dom/?category=attribute" },
    { id: "dom-style", title: "스타일 바꾸기", path: "dom/?category=style" },
    { id: "dom-class", title: "CSS 클래스 제어하기", path: "dom/?category=class" }
  ]
}
, {
  id: "events",
  number: "09",
  title: "사용자 입력과 이벤트 처리",
  children: [
    { id: "events-click", title: "클릭 이벤트와 핸들러", path: "events/?category=click" },
    { id: "events-input", title: "텍스트 입력과 input 이벤트", path: "events/?category=input" },
    { id: "events-target", title: "이벤트 객체와 event.target", path: "events/?category=target" },
    { id: "events-change", title: "체크박스·선택상자와 change", path: "events/?category=change" },
    { id: "events-submit", title: "폼 제출과 preventDefault()", path: "events/?category=submit" },
    { id: "events-validation", title: "입력값 검사하기", path: "events/?category=validation" }
  ]
}, {
  "id": "dynamic",
  "number": "10",
  "title": "동적 요소와 목록 관리",
  "children": [
    {
      "id": "dynamic-elements",
      "title": "요소 생성·추가·삭제",
      "path": "dynamic/?category=elements"
    },
    {
      "id": "dynamic-arrays",
      "title": "배열과 화면 연결",
      "path": "dynamic/?category=arrays"
    },
    {
      "id": "dynamic-delegation",
      "title": "이벤트 위임 기초와 종합 실습",
      "path": "dynamic/?category=delegation"
    }
  ]
}, {
  "id": "data",
  "number": "11",
  "title": "데이터 저장과 API 통신",
  "children": [
    {
      "id": "data-json",
      "title": "JSON",
      "path": "data/?category=json"
    },
    {
      "id": "data-storage",
      "title": "localStorage",
      "path": "data/?category=storage"
    },
    {
      "id": "data-fetch",
      "title": "fetch",
      "path": "data/?category=fetch"
    },
    {
      "id": "data-async",
      "title": "async/await",
      "path": "data/?category=async"
    },
    {
      "id": "data-errors",
      "title": "오류와 예외 처리",
      "path": "data/?category=errors"
    }
  ]
}
];
const menu=document.getElementById("moduleMenu"),frame=document.getElementById("practiceFrame"),teacherDialog=document.getElementById("teacherDialog"),studentDialog=document.getElementById("studentDialog");
let solutionBundle=null;
let teacherMode=false,studentNumber=sessionStorage.getItem("studentNumber")||"",activeModule=null;
const allModules=modules.flatMap(item=>item.children||[item]);
function sendSessionContext(){const target=location.origin==="null"?"*":location.origin;frame.contentWindow?.postMessage({type:"session-context",teacherMode,studentNumber,solutions:teacherMode?(solutionBundle?.units[activeModule?.id]||[]):[]},target);}
function updateTeacherUI(){document.getElementById("teacherLoginButton").hidden=teacherMode;document.getElementById("teacherStatus").hidden=!teacherMode;sendSessionContext();}
function openModule(module){activeModule=module;frame.src=module.path;frame.title=`${module.title} 문제 풀이`;document.querySelectorAll(".menu-button,.submenu-button").forEach(b=>b.classList.toggle("active",b.dataset.id===module.id));const parentId=module.id.split("-")[0];const parent=document.querySelector(`[data-target="submenu-${parentId}"]`);if(parent){parent.classList.add("open","active");document.getElementById(`submenu-${parentId}`).hidden=false;}history.replaceState(null,"",`#${module.id}`);}
modules.forEach((module,index)=>{
  if(!module.children){const b=document.createElement("button");b.type="button";b.className="menu-button";b.dataset.id=module.id;b.innerHTML=`<span class="menu-number">${module.number || String(index+1-(index>5?1:0)).padStart(2,"0")}</span><span>${module.title}</span>`;b.addEventListener("click",()=>openModule(module));menu.appendChild(b);return;}
  const wrap=document.createElement("div"),b=document.createElement("button"),sub=document.createElement("div");sub.id=`submenu-${module.id}`;sub.className="submenu";sub.hidden=true;b.type="button";b.className="menu-button parent-menu";b.dataset.target=sub.id;b.innerHTML=`<span class="menu-number">${module.number || String(index+1-(index>5?1:0)).padStart(2,"0")}</span><span>${module.title}</span><span class="chevron">⌄</span>`;b.addEventListener("click",()=>{sub.hidden=!sub.hidden;b.classList.toggle("open",!sub.hidden);});module.children.forEach((child,i)=>{const c=document.createElement("button");c.type="button";c.className="submenu-button";c.dataset.id=child.id;c.innerHTML=`<span>${i+1}</span>${child.title}`;c.addEventListener("click",()=>openModule(child));sub.appendChild(c);});wrap.append(b,sub);menu.appendChild(wrap);
});
// 문제은행은 기존 학습 단원 번호와 별도로 관리합니다.
const bankRound1 = {id:"bank-round1", title:"문제은행 1회차", path:"problem-bank/?category=round1"};
allModules.push(bankRound1);
const bankArea=document.getElementById("problemBankMenu");
const bankParent=document.createElement("button"), bankSub=document.createElement("div"), bankChild=document.createElement("button");
bankParent.type="button";bankParent.className="menu-button parent-menu";bankParent.dataset.target="submenu-bank";
bankParent.innerHTML='<span>문제은행</span><span class="chevron">⌄</span>';bankParent.setAttribute("aria-expanded","false");
bankSub.id="submenu-bank";bankSub.className="submenu";bankSub.hidden=true;
bankChild.type="button";bankChild.className="submenu-button";bankChild.dataset.id=bankRound1.id;bankChild.textContent="1회차";
bankParent.addEventListener("click",()=>{bankSub.hidden=!bankSub.hidden;bankParent.classList.toggle("open",!bankSub.hidden);bankParent.setAttribute("aria-expanded",String(!bankSub.hidden));});
bankChild.addEventListener("click",()=>{openModule(bankRound1);bankParent.setAttribute("aria-expanded","true");});
bankSub.appendChild(bankChild);
bankArea.append(bankParent,bankSub);
const bankRound2 = {id:"bank-round2", title:"문제은행 2회차", path:"problem-bank/round2/?category=round2"};
allModules.push(bankRound2);
const bankChild2=document.createElement("button");
bankChild2.type="button";bankChild2.className="submenu-button";bankChild2.dataset.id=bankRound2.id;bankChild2.textContent="2회차";
bankChild2.addEventListener("click",()=>{openModule(bankRound2);bankParent.setAttribute("aria-expanded","true");});
bankSub.appendChild(bankChild2);
const bankRound3 = {id:"bank-round3", title:"문제은행 3회차", path:"problem-bank/round3/?category=round3"};
allModules.push(bankRound3);
const bankChild3=document.createElement("button");
bankChild3.type="button";bankChild3.className="submenu-button";bankChild3.dataset.id=bankRound3.id;bankChild3.textContent="3회차";
bankChild3.addEventListener("click",()=>{openModule(bankRound3);bankParent.setAttribute("aria-expanded","true");});
bankSub.appendChild(bankChild3);
const bankRound4 = {id:"bank-round4", title:"문제은행 4회차", path:"problem-bank/round4/?category=round4"};
allModules.push(bankRound4);
const bankChild4=document.createElement("button");
bankChild4.type="button";bankChild4.className="submenu-button";bankChild4.dataset.id=bankRound4.id;bankChild4.textContent="4회차";
bankChild4.addEventListener("click",()=>{openModule(bankRound4);bankParent.setAttribute("aria-expanded","true");});
bankSub.appendChild(bankChild4);
const bankRound5 = {id:"bank-round5", title:"문제은행 5회차", path:"problem-bank/round5/?category=round5"};
allModules.push(bankRound5);
const bankChild5=document.createElement("button");
bankChild5.type="button";bankChild5.className="submenu-button";bankChild5.dataset.id=bankRound5.id;bankChild5.textContent="5회차";
bankChild5.addEventListener("click",()=>{openModule(bankRound5);bankParent.setAttribute("aria-expanded","true");});
bankSub.appendChild(bankChild5);
const requested=location.hash.slice(1),initialModule=allModules.find(m=>m.id===requested)||modules[0];frame.addEventListener("load",sendSessionContext);
function beginSession(){document.getElementById("studentNumberText").textContent=studentNumber;document.getElementById("studentBadge").hidden=false;openModule(activeModule||initialModule);}
document.getElementById("studentForm").addEventListener("submit",e=>{e.preventDefault();const value=document.getElementById("studentNumber").value.trim();if(!/^\d{4}$/.test(value)){document.getElementById("studentFeedback").textContent="학번을 숫자 4자리로 입력하세요.";return;}studentNumber=value;sessionStorage.setItem("studentNumber",value);studentDialog.close();beginSession();});
document.getElementById("studentNumber").addEventListener("input",e=>e.currentTarget.value=e.currentTarget.value.replace(/\D/g,""));
document.getElementById("teacherLoginButton").addEventListener("click",()=>{document.getElementById("teacherSolutionFile").value="";document.getElementById("loginFeedback").textContent="";teacherDialog.showModal();setTimeout(()=>document.getElementById("teacherSolutionFile").focus(),0);});
document.getElementById("dialogCloseButton").addEventListener("click",()=>teacherDialog.close());
document.getElementById("teacherForm").addEventListener("submit",async e=>{
  e.preventDefault();const feedback=document.getElementById("loginFeedback");const file=document.getElementById("teacherSolutionFile").files[0];
  if(!file){feedback.textContent="파일을 선택하세요.";return;}
  try{
    if(file.size>2000000)throw new Error("파일이 너무 큽니다.");
    const data=JSON.parse(await file.text());
    if(data.format!=="jsplayground-teacher-solutions"||data.version!==1||!data.units)throw new Error("지원하는 정답 파일 형식이 아닙니다.");
    const basicOnly=Object.keys(data.units).length>0 && Object.keys(data.units).every(id=>id.startsWith("loopbasic-"));
    const bankOnly=Object.keys(data.units).length>0 && Object.keys(data.units).every(id=>id.startsWith("bank-"));
    const domOnly=Object.keys(data.units).length>0 && Object.keys(data.units).every(id=>id.startsWith("dom-"));
    const required=allModules.filter(m=>domOnly?m.id.startsWith("dom-"):bankOnly?(m.id.startsWith("bank-") && Object.prototype.hasOwnProperty.call(data.units,m.id)):!m.id.startsWith("bank-") && !m.id.startsWith("dom-") && !m.id.startsWith("events-") && !m.id.startsWith("dynamic-") && !m.id.startsWith("data-") && (basicOnly?m.id.startsWith("loopbasic-"):!m.id.startsWith("loopbasic-")));
    for(const m of required){const entries=data.units[m.id];if(!Array.isArray(entries)||!entries.length||entries.some(x=>!x||typeof x.title!=="string"||typeof x.solution!=="string"))throw new Error("자료가 누락되었거나 파일 형식이 잘못되었습니다.");}
    for(const [id,entries] of Object.entries(data.units)){if(!Array.isArray(entries)||!entries.length||entries.some(x=>!x||typeof x.title!=="string"||typeof x.solution!=="string"))throw new Error("정답 자료 형식이 잘못되었습니다.");}
    solutionBundle={...data,units:{...(solutionBundle?.units||{}),...data.units}};teacherMode=true;teacherDialog.close();updateTeacherUI();
  }catch(error){feedback.textContent=error instanceof SyntaxError?"올바른 JSON 파일을 선택하세요.":error.message;}
});
document.getElementById("teacherLogoutButton").addEventListener("click",()=>{teacherMode=false;solutionBundle=null;sessionStorage.removeItem("teacherMode");updateTeacherUI();});
sessionStorage.removeItem("teacherMode");
updateTeacherUI();if(studentNumber)beginSession();else{studentDialog.showModal();setTimeout(()=>document.getElementById("studentNumber").focus(),0);}

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
menuToggle.addEventListener("click", () => {
  sidebar.hidden = !sidebar.hidden;
  menuToggle.closest(".layout").classList.toggle("menu-collapsed", sidebar.hidden);
  menuToggle.setAttribute("aria-expanded", String(!sidebar.hidden));
  menuToggle.textContent = sidebar.hidden ? "☰ 메뉴 펼치기" : "‹ 메뉴 접기";
});
