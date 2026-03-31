let progress = 0;
let progressBar = document.getElementById("progress");
let text = document.getElementById("text");

const messages = [
  "Initializing scan...",
  "Analyzing subject...",
  "Checking performance...",
  "Completed!",
];

let i = 0;

let interval = setInterval(() => {
  progress += 1;
  progressBar.style.width = progress + "%";

  if (progress % 25 === 0 && i < messages.length) {
    text.innerText = messages[i];
    i++;
  }

  if (progress >= 100) {
    clearInterval(interval);
    document.getElementById("results").classList.remove("hidden");
    startCountdown();
  }
}, 40);

function startCountdown() {
  let count = 10;
  let countdownEl = document.getElementById("countdown");

  let countdown = setInterval(() => {
    countdownEl.innerText = "Software installing in: " + count;
    count--;

    if (count < 0) {
      clearInterval(countdown);
      document.getElementById("results").classList.add("hidden");
      document.getElementById("final").classList.remove("hidden");
      launchConfetti();
    }
  }, 800);
}


function launchConfetti() {
  const duration = 2000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0 }
    });

    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1 }
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}






