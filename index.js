let state = {
    count: 0,
    mode: "normal",
    currentScreen: "counter",
    history: [],
    historyIndex: -1
};

const viewEl = document.getElementById("view");

const render = () => {
    const modeClass = state.mode === "normal" ? "view-normal" : "view-alternate";
    let screenHTML = "";

    if (state.currentScreen === "counter") {
        screenHTML = `
            <div class="view-box ${modeClass}">
                <div>Count: <strong>${state.count}</strong></div>
                <div>Mode: <strong>${state.mode}</strong></div>

                <div class="controls" style="margin-top:20px;">
                    <button id="increment">+1</button>
                    <button id="decrement">-1</button>
                    <button id="toggleMode">Toggle Mode</button>
                    <button id="reset">Reset</button>
                </div>

                <p style="margin-top:15px; font-size:14px;">(Counter Screen)</p>
            </div>
        `;
    }

    if (state.currentScreen === "settings") {
        screenHTML = `
            <div class="view-box ${modeClass}">
                <h2>Settings</h2>
                <p>Toggle color mode:</p>
                <button id="toggleMode">Toggle Mode</button>
                <p style="margin-top:10px;">(Settings Screen)</p>
            </div>
        `;
    }

    if (state.currentScreen === "about") {
        screenHTML = `
            <div class="view-box ${modeClass}">
                <h2>About This App</h2>
                <p>This is a Vanilla JS State Machine project.</p>
                <p>You are learning real state management.</p>
                <p style="margin-top:10px;">(About Screen)</p>
            </div>
        `;
    }

    viewEl.innerHTML = screenHTML;
    bindScreenButtons();
};

const setState = (update) => {
    const newState = { ...state, ...update };
    const snapshot = JSON.parse(JSON.stringify(newState));
    const trimmedHistory = state.history.slice(0, state.historyIndex + 1);

    state = {
        ...newState,
        history: [...trimmedHistory, snapshot],
        historyIndex: trimmedHistory.length
    };

    render();
};

const undo = () => {
    if (state.historyIndex <= 0) return;
    const newIndex = state.historyIndex - 1;
    const previous = state.history[newIndex];

    state = {
        ...previous,
        history: state.history,
        historyIndex: newIndex
    };

    render();
};

const redo = () => {
    if (state.historyIndex >= state.history.length - 1) return;
    const newIndex = state.historyIndex + 1;
    const next = state.history[newIndex];

    state = {
        ...next,
        history: state.history,
        historyIndex: newIndex
    };

    render();
};

const increment = () => setState({ count: state.count + 1 });
const decrement = () => setState({ count: state.count - 1 });
const toggleMode = () => setState({ mode: state.mode === "normal" ? "alternate" : "normal" });
const reset = () => setState({ count: 0, mode: "normal" });

const bindScreenButtons = () => {
    if (state.currentScreen === "counter") {
        document.getElementById("increment")?.addEventListener("click", increment);
        document.getElementById("decrement")?.addEventListener("click", decrement);
        document.getElementById("toggleMode")?.addEventListener("click", toggleMode);
        document.getElementById("reset")?.addEventListener("click", reset);
    }
    if (state.currentScreen === "settings") {
        document.getElementById("toggleMode")?.addEventListener("click", toggleMode);
    }
};

document.querySelectorAll("[data-screen]").forEach(btn => {
    btn.addEventListener("click", () => {
        setState({ currentScreen: btn.dataset.screen });
    });
});

document.getElementById("undo").addEventListener("click", undo);
document.getElementById("redo").addEventListener("click", redo);

state.history = [JSON.parse(JSON.stringify(state))];
state.historyIndex = 0;

render();
