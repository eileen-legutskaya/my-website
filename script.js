const coffee = document.getElementById("coffee");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

let position = 0;
let intervalId = null;

startBtn.addEventListener("click", () => {
  if (intervalId === null) {
    intervalId = setInterval(() => {
      position += 2;
      coffee.style.transform = `translateX(${position}px)`;
    }, 20);
  }
});

stopBtn.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
});

resetBtn.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
  position = 0;
  coffee.style.transform = "translateX(0)";
});
