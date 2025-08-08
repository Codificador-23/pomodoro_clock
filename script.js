const timeDisplay = document.getElementById('time');
const modeTitle = document.getElementById('mode-title');
const sessionLengthDisplay = document.getElementById('session-length');
const breakLengthDisplay = document.getElementById('break-length');
const sessionDecrBtn = document.getElementById('session-decr');
const sessionIncrBtn = document.getElementById('session-incr');
const breakDecrBtn = document.getElementById('break-decr');
const breakIncrBtn = document.getElementById('break-incr');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');

let sessionLen = 25;
let breakLen = 5;
let mode = "Session";
let isRunning = false;
let curMinutes = sessionLen;
let curSeconds = 0;
let interval = null;

function pad(n) {
  return n.toString().padStart(2, '0');
}

function renderTime() {
  timeDisplay.textContent = `${pad(curMinutes)}:${pad(curSeconds)}`;
  modeTitle.textContent = mode;
  sessionLengthDisplay.textContent = sessionLen;
  breakLengthDisplay.textContent = breakLen;
}

function updateControls() {
  sessionDecrBtn.disabled = isRunning || sessionLen === 0;
  sessionIncrBtn.disabled = isRunning;
  breakDecrBtn.disabled = isRunning || breakLen === 0;
  breakIncrBtn.disabled = isRunning;
  startBtn.disabled = isRunning || sessionLen === 0;
}

function renderAll() {
  renderTime();
  updateControls();
}

sessionDecrBtn.onclick = () => {
  if (sessionLen > 0) sessionLen--;
  if (mode === "Session" && !isRunning) {
    curMinutes = sessionLen;
    curSeconds = 0;
  }
  renderAll();
};
sessionIncrBtn.onclick = () => {
  sessionLen++;
  if (mode === "Session" && !isRunning) {
    curMinutes = sessionLen;
    curSeconds = 0;
  }
  renderAll();
};
breakDecrBtn.onclick = () => {
  if (breakLen > 0) breakLen--;
  if (mode === "Break" && !isRunning) {
    curMinutes = breakLen;
    curSeconds = 0;
  }
  renderAll();
};
breakIncrBtn.onclick = () => {
  breakLen++;
  if (mode === "Break" && !isRunning) {
    curMinutes = breakLen;
    curSeconds = 0;
  }
  renderAll();
};

startBtn.onclick = () => {
  if (isRunning || sessionLen === 0) return;
  isRunning = true;
  updateControls();
  if (curMinutes === 0 && curSeconds === 0) {
    curMinutes = mode === "Session" ? sessionLen : breakLen;
    curSeconds = 0;
  }
  interval = setInterval(() => {
    if (curSeconds === 0) {
      if (curMinutes === 0) {
        mode = mode === "Session" ? "Break" : "Session";
        curMinutes = mode === "Session" ? sessionLen : breakLen;
        curSeconds = 0;
        renderAll();
      } else {
        curMinutes--;
        curSeconds = 59;
      }
    } else {
      curSeconds--;
    }
    renderTime();
  }, 1000);
};

resetBtn.onclick = () => {
  if (interval) clearInterval(interval);
  isRunning = false;
  mode = "Session";
  curMinutes = sessionLen;
  curSeconds = 0;
  renderAll();
};

renderAll();
