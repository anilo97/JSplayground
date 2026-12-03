const units = typeof eventUnits === "undefined" ? domUnits : eventUnits;
const category = new URLSearchParams(location.search).get("category");
const unit = Object.hasOwn(units, category) ? units[category] : Object.values(units)[0];
const problems = unit.problems;
let teacherSolutions = [];
function teacherSolution(){return teacherSolutions[current]?.solution || "정답 파일을 불러오세요.";}
window.addEventListener("message", event => {
  if(event.source !== parent || event.origin !== location.origin || event.data?.type !== "session-context") return;
  const entries=event.data.solutions;
  teacherSolutions=event.data.teacherMode && Array.isArray(entries) && entries.length===problems.length && entries.every((x,i)=>x.title===problems[i].title && typeof x.solution==="string") ? entries : [];
  document.getElementById("solutionCode").textContent=teacherSolutions.length?teacherSolution():"";
  document.getElementById("solutionPanel").hidden=true;
  document.getElementById("showSolution").textContent="정답 보기";
});
let current = 0;
let studentNumber = '----';

const el = (id) => document.getElementById(id);

function lines() {
  el('lineNumbers').textContent = Array.from(
    {
      length: el('codeInput').value.split('\n').length,
    },
    (_, index) => index + 1
  ).join('\n');
}

function message(text, ok) {
  el('feedback').textContent = text;
  el('feedback').className = ok ? 'good' : 'bad';
}

function render() {
  const item = problems[current];

  el('practice').hidden = false;
  el('completion').hidden = true;

  el('unitTitle').textContent = unit.title;
  el('problemNumber').textContent = `문제 ${current + 1}`;
  const title = el('problemTitle');
  title.textContent = item.title;
  let description = el('description');
  if (!description) {
    description = document.createElement('p');
    description.id = 'description';
    description.className = 'description';
    title.after(description);
  }
  description.textContent = item.description ?? item.output;
  el('problemNumber').textContent += item.extra ? ' · 추가 실습' : '';
  el('providedHtml').textContent = item.html;
  el('providedSetup').textContent = item.setup;
  el('providedSetupBlock').hidden = !item.setup;
  el('providedCss').textContent = item.css;
  el('providedCssBlock').hidden = !item.css;
  if (item.dataExercise) renderDataScenarios(item);
  previewCode('', item);
  el('progressText').textContent = `${current + 1} / ${problems.length}`;

  el('progressBar').style.width = `${((current + 1) / problems.length) * 100}%`;

  el('conditionList').replaceChildren(
    ...item.conditions.map((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    })
  );

  
  const legacyOutput = el('expectedOutput');
  if (legacyOutput) legacyOutput.parentElement.hidden = true;
  el('codeInput').value = item.starter;

  el('solutionPanel').hidden = true;
  el('solutionCode').textContent = teacherSolution();
  el('showSolution').textContent = '정답 보기';

  el('teacherPrev').disabled = current === 0;
  el('teacherNext').disabled = current === problems.length - 1;

  message('', true);
  lines();
}

function makeCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = `${unit.prefix}-`;

  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }

  return code;
}

function complete() {
  el('practice').hidden = true;
  el('completion').hidden = false;

  el('progressText').textContent = `${problems.length} / ${problems.length}`;

  el('progressBar').style.width = '100%';
  el('completeTitle').textContent = `${unit.title} 완료`;
  el('completeStudent').textContent = studentNumber;
  el('completeCount').textContent = problems.length;

  el('completedAt').textContent = new Intl.DateTimeFormat('ko-KR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date());

  el('completionCode').textContent = makeCode();

  el('watermark').replaceChildren(
    ...Array.from({ length: 20 }, () => {
      const span = document.createElement('span');
      span.textContent = studentNumber;
      return span;
    })
  );

  scrollTo(0, 0);
}

async function submit() {
  const code = el('codeInput').value;

  if (!code.trim()) {
    return message('코드를 작성한 후 확인하세요.', false);
  }

  el('submitButton').disabled = true;
  const correct = await valid(code, problems[current]);
  el('submitButton').disabled = false;
  if (!correct) {
    return message(
      '미리보기 결과와 작성 조건을 확인하세요.',
      false
    );
  }

  message('정답입니다! 다음 문제로 이동합니다.', true);
  el('submitButton').disabled = true;

  setTimeout(() => {
    current++;
    el('submitButton').disabled = false;

    if (current === problems.length) {
      complete();
    } else {
      render();
    }
  }, 650);
}

el('submitButton').addEventListener('click', submit);

el('resetButton').addEventListener('click', (event) => {
  event.stopImmediatePropagation();
  if (el('submitButton').disabled) return;

  const item = problems[current];
  const editor = el('codeInput');
  editor.value = item.starter;
  editor.dispatchEvent(new Event('input', { bubbles: true }));
  previewCode('', item);
  message('이 문제의 코드를 처음 상태로 되돌렸습니다.', true);
}, true);

document.addEventListener('DOMContentLoaded', () => {
  const reset = el('resetButton');
  reset.setAttribute('aria-label', '현재 문제 답안 초기화');
  reset.title = '현재 문제의 답안을 시작 코드로 되돌립니다.';
});

el('restartButton').addEventListener('click', () => {
  location.reload();
});

el('codeInput').addEventListener('input', lines);

el('codeInput').addEventListener('scroll', () => {
  el('lineNumbers').scrollTop = el('codeInput').scrollTop;
});

el('codeInput').addEventListener('keydown', (event) => {
  if (event.key === 'Tab') {
    event.preventDefault();

    const start = event.currentTarget.selectionStart;

    event.currentTarget.setRangeText(
      '  ',
      start,
      event.currentTarget.selectionEnd,
      'end'
    );

    lines();
  }

  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    submit();
  }
});

window.addEventListener('message', (event) => {
  if (
    event.source !== parent || event.origin !== location.origin ||
    event.data?.type !== 'session-context'
  ) {
    return;
  }

  studentNumber = event.data.studentNumber || '----';

  el('learnerText').textContent = `학번 ${studentNumber}`;

  el('teacherBar').hidden = !event.data.teacherMode;

  if (!event.data.teacherMode) {
    el('solutionPanel').hidden = true;
  }
});

el('teacherPrev').addEventListener('click', () => {
  if (current > 0) {
    current--;
    render();
  }
});

el('teacherNext').addEventListener('click', () => {
  if (current < problems.length - 1) {
    current++;
    render();
  }
});

el('showSolution').addEventListener('click', () => {
  const show = el('solutionPanel').hidden;

  el('solutionPanel').hidden = !show;
  el('showSolution').textContent = show ? '정답 닫기' : '정답 보기';
});

el('copySolution').addEventListener('click', async () => {
  await navigator.clipboard.writeText(teacherSolution());

  el('copySolution').textContent = '복사됨';

  setTimeout(() => {
    el('copySolution').textContent = '복사';
  }, 1200);
});

// Run the exercise in its own opaque-origin document.
function createPreview(item, code, grade, runId) {
  const payload = JSON.stringify({
    code: item.setup + "\n" + code,
    verify: grade ? item.verify : "",
    eventExercise: Boolean(item.eventExercise),
    dataExercise: item.dataExercise,
    scenarioIndex: item.dataExercise ? Number(el("dataScenario").value) : 0,
    grade,
    execute: Boolean(code.trim() || grade),
    runId,
  }).replaceAll("<", "\\u003c");
  const imageSource = new URL("images/", location.href);
  const allowedImages = imageSource.protocol === "https:" || imageSource.protocol === "http:"
    ? imageSource.href
    : "file:";
  return `<!doctype html>
<html lang="ko">
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; img-src ${allowedImages}; form-action 'none'; base-uri 'none'">
<style>
  body { margin: 14px; color: #17223b; font: 15px/1.5 system-ui, sans-serif; }
  h2 { margin: 0 0 8px; font-size: 18px; }
  p, ul { margin: 5px 0; }
  button { font: inherit; padding: 4px 8px; }
  ${item.css}
</style>
<body>${item.dataExercise ? `<div id="data-exercise">${item.html}</div>` : item.html}
<script>(${(item.dataExercise ? runInDataPreview : runInPreview).toString()})(${payload});<\/script>
</body></html>`;
}

function runInPreview({ code, verify, runId, eventExercise }) {
  const send = (message) => parent.postMessage({ runId, ...message }, "*");
  const $ = (selector) => document.querySelector(selector);
  function checkToggle(buttonSelector, targetSelector, className, initial = false) {
    const button = $(buttonSelector);
    const target = $(targetSelector);
    if (!button || !target || target.classList.contains(className) !== initial) return false;
    button.click();
    const switched = target.classList.contains(className) !== initial;
    button.click();
    return switched && target.classList.contains(className) === initial;
  }

  function checkSteps(steps) {
    for (const step of steps) {
      if (step.values) {
        for (const [selector, value] of Object.entries(step.values)) {
          const field = $(selector);
          if (!field) return false;
          if (typeof value === "boolean") field.checked = value;
          else field.value = value;
        }
      }
      if (step.event) {
        const element = $(step.target);
        if (!element) return false;
        if (step.event === "click") {
          element.click();
        } else {
          const event = new Event(step.event, { bubbles: true, cancelable: step.event === "submit" });
          element.dispatchEvent(event);
          if (step.event === "submit" && !event.defaultPrevented) return false;
        }
      }
      for (const [selector, text] of Object.entries(step.expect ?? {})) {
        if ($(selector)?.textContent.trim() !== text) return false;
      }
    }
    return true;
  }

  if (eventExercise && !verify) {
    // Keep the preview in place even while a learner is still writing the handler.
    document.addEventListener("submit", (event) => event.preventDefault());
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (link) {
      event.preventDefault();
      send({ detail: "링크 주소 " + link.getAttribute("href") });
    } else if (event.target.matches("img")) {
      send({ detail: "대체 텍스트 " + event.target.alt });
    }
  });

  let correct = false;
  try {
    const logs = [];
    const exerciseConsole = Object.create(console, {
      log: { value: (...args) => logs.push(args.map(String).join(" ")) },
    });
    new Function("console", code)(exerciseConsole);
    if (verify) {
      const check = new Function("$", "checkToggle", "logs", "checkSteps", "return (" + verify + ");");
      correct = Boolean(check($, checkToggle, logs, checkSteps));
    }
    send({ correct, output: logs.length ? logs.join("\n") : null });
  } catch (error) {
    send({ correct, error: error.message });
  }
}

let activePreview;

function previewCode(code, item, grade = false) {
  activePreview?.finish(false);
  const host = el("previewHost");
  const status = el("previewStatus");
  const frame = document.createElement("iframe");
  frame.title = "문제 실행 미리보기";
  frame.setAttribute("sandbox", item.eventExercise ? "allow-scripts allow-forms" : "allow-scripts");
  frame.referrerPolicy = "no-referrer";
  const runId = Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-");
  status.textContent = code ? "실행 중…" : "";

  return new Promise((resolve) => {
    const finish = (correct) => {
      clearTimeout(timer);
      resolve(correct);
    };
    const timer = setTimeout(() => {
      if (activePreview?.runId === runId) status.textContent = "실행 결과를 받지 못했습니다.";
      finish(false);
    }, 2500);

    activePreview = {
      frame, runId, finish,
      receive(data) {
        if (typeof data.detail === "string") {
          status.textContent = data.detail;
          return;
        }
        if (typeof data.error === "string") status.textContent = "실행 오류 · " + data.error;
        else if (typeof data.output === "string") status.textContent = "출력 " + data.output;
        else if (code) status.textContent = "미리보기를 갱신했습니다.";
        finish(data.correct === true);
      },
    };
    frame.srcdoc = createPreview(item, code, grade, runId);
    host.replaceChildren(frame);
  });
}

window.addEventListener("message", (event) => {
  if (activePreview && event.origin === "null" &&
      event.source === activePreview.frame.contentWindow &&
      event.data?.runId === activePreview.runId) {
    activePreview.receive(event.data);
  }
});

async function valid(code, item) {
  const correct = await previewCode(code, item, true);
  if ((item.eventExercise || item.dataExercise) && problems[current] === item && el("codeInput").value === code) {
    previewCode(code, item);
  }
  if (!correct || !item.pattern) return correct;
  const withoutComments = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
  return new RegExp(item.pattern).test(withoutComments);
}

el("runButton").addEventListener("click", () => {
  if (!el("submitButton").disabled) previewCode(el("codeInput").value, problems[current]);
});

render();
