let timer;
let isRunning = false;
let totalTime = 0;
let remainingTime = 0;

const progress = document.getElementById("progress");
const startPauseBtn = document.getElementById("startPause");
const resetBtn = document.getElementById("reset");
const inputs = {
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};

function updateDisplay(time) {
  const hrs = Math.floor(time / 3600);
  const mins = Math.floor((time % 3600) / 60);
  const secs = time % 60;

  inputs.hours.value = hrs.toString().padStart(2, "0");
  inputs.minutes.value = mins.toString().padStart(2, "0");
  inputs.seconds.value = secs.toString().padStart(2, "0");
}

function updateCircle() {
  const circumference = 2 * Math.PI * 90; 
  const progressValue = (remainingTime / totalTime) * circumference;
  progress.style.strokeDashoffset = circumference - progressValue;
}

function startPauseTimer() {
  if (!isRunning) {
    totalTime =
      parseInt(inputs.hours.value) * 3600 +
      parseInt(inputs.minutes.value) * 60 +
      parseInt(inputs.seconds.value);

    if (remainingTime === 0) remainingTime = totalTime;

    if (remainingTime > 0) {
      isRunning = true;
      startPauseBtn.textContent = "Pause";
      timer = setInterval(() => {
        if (remainingTime > 0) {
          remainingTime--;
          updateDisplay(remainingTime);
          updateCircle();
        } else {
          clearInterval(timer);
          isRunning = false;
          startPauseBtn.textContent = "Start";
        }
      }, 1000);
    }
  } else {
    clearInterval(timer);
    isRunning = false;
    startPauseBtn.textContent = "Start";
  }
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  remainingTime = 0;
  startPauseBtn.textContent = "Start";
  progress.style.strokeDashoffset = 565;
  inputs.hours.value = "00";
  inputs.minutes.value = "00";
  inputs.seconds.value = "00";
}

function setPreset(mins) {
  resetTimer();
  inputs.hours.value = "00";
  inputs.minutes.value = mins.toString().padStart(2, "0");
  inputs.seconds.value = "00";
  totalTime = mins * 60;
  remainingTime = totalTime;
  updateCircle();
}

startPauseBtn.addEventListener("click", startPauseTimer);
resetBtn.addEventListener("click", resetTimer);
