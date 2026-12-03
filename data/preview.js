function renderDataScenarios(item) {
  const container = document.getElementById("dataScenarioBlock");
  const select = document.getElementById("dataScenario");
  const scenarios = item.dataExercise.scenarios ?? [];
  container.hidden = scenarios.length < 2;
  document.getElementById("dataProvided").hidden = !(item.html || item.setup || item.css);
  document.getElementById("dataHtmlBlock").hidden = !item.html;
  select.onchange = () => {
    updateDataMockNote(scenarios[Number(select.value)]);
    if (!el("submitButton").disabled) previewCode("", item);
  };
  select.replaceChildren(...scenarios.map((scenario, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = scenario.label;
    return option;
  }));
  updateDataMockNote(scenarios[0]);
}

function updateDataMockNote(scenario) {
  const note = document.getElementById("dataMockNote");
  note.hidden = !scenario?.storage && !scenario?.routes;
  if (scenario?.storage) {
    note.textContent = "실행 시작 시 저장소 값 " + JSON.stringify(scenario.storage);
  } else if (scenario?.routes) {
    note.textContent = "실습용 응답을 사용합니다.";
  } else {
    note.textContent = "";
  }
}

async function runInDataPreview({ code, runId, dataExercise, scenarioIndex, grade, execute }) {
  if (!execute) {
    parent.postMessage({ runId, correct: false, output: null }, "*");
    return;
  }
  const root = document.querySelector("#data-exercise");
  const originalMarkup = root.innerHTML;
  const { entry, scenarios } = dataExercise;
  const cases = grade ? scenarios : [scenarios[scenarioIndex] ?? scenarios[0]];
  let output = null;
  try {
    const start = new Function("console", "localStorage", "fetch", code + (entry ? "\nreturn " + entry + "();" : ""));
    for (const scenario of cases) {
      root.innerHTML = originalMarkup;

      // Each run starts with its own practice data.
      const store = new Map(Object.entries(scenario.storage ?? {}));
      const storage = {
        getItem(key) { return store.get(String(key)) ?? null; },
        setItem(key, value) { store.set(String(key), String(value)); },
        removeItem(key) { store.delete(String(key)); },
        clear() { store.clear(); },
        key(index) { return Array.from(store.keys())[index] ?? null; },
        get length() { return store.size; },
      };

      const baseURL = "https://practice.example/school/index.html";
      const requests = [];
      const mockFetch = async (address) => {
        const url = new URL(address, baseURL);
        const route = url.pathname + url.search;
        requests.push(route);
        const reply = url.origin === new URL(baseURL).origin && Object.hasOwn(scenario.routes ?? {}, route)
          ? scenario.routes[route]
          : { status: 404 };

        if (reply === null) throw new TypeError("네트워크 연결 실패");
        const body = reply.text ?? (Object.hasOwn(reply, "body") ? JSON.stringify(reply.body) : null);
        return new Response(body, { status: reply.status ?? 200, headers: { "Content-Type": "application/json" } });
      };

      Object.defineProperty(window, "localStorage", { configurable: true, value: storage });
      window.fetch = mockFetch;
      const logs = [];
      const practiceConsole = Object.create(console, {
        log: { value: (...args) => logs.push(args.map(String).join(" ")) },
      });
      await start(practiceConsole, storage, mockFetch);
      output = logs.length ? logs.join("\n") : null;
      if (scenario.storage && !output && !grade) {
        output = "실행 후 저장소 값 " + JSON.stringify(Object.fromEntries(store));
      }

      if (grade) {
        const check = new Function("$", "logs", "localStorage", "requests", "return (" + scenario.verify + ");");
        if (!check((selector) => document.querySelector(selector), logs, storage, requests)) {
          parent.postMessage({ runId, correct: false, output }, "*");
          return;
        }
      }
    }
    if (!grade && output !== null) {
      const previewOutput = document.createElement("pre");
      previewOutput.id = "data-preview-output";
      previewOutput.style.whiteSpace = "pre-wrap";
      previewOutput.style.overflowWrap = "anywhere";
      previewOutput.textContent = output;
      root.append(previewOutput);
    }
    parent.postMessage({ runId, correct: grade, output: grade ? output : null }, "*");
  } catch (error) {
    parent.postMessage({ runId, correct: false, error: error.message }, "*");
  }
}
