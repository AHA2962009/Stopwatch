let msec = 0, sec = 0, min = 0;
let timerId = null;

const minBox = document.getElementById("min");
const secBox = document.getElementById("sec");
const msecBox = document.getElementById("msec");

const pad = (n) => String(n).padStart(2, "0");

function showTime() {
    if (minBox) minBox.textContent = pad(min);
    if (secBox) secBox.textContent = pad(sec);
    if (msecBox) msecBox.textContent = pad(msec);
}

function tick() {
    msec++;
    if (msec === 100) { msec = 0; sec++; }
    if (sec === 60) { sec = 0; min++; }
    showTime();
}

function startTimer() {
    if (timerId) return;
    timerId = setInterval(tick, 10);
}

function stopTimer() {
    clearInterval(timerId);
    timerId = null;
}

function resetTimer() {
    stopTimer();
    min = sec = msec = 0;
    showTime();
}