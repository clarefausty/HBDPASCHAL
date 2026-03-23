function goToNextPage() {
  window.location.href = "countdown.html";
}

// COUNTDOWN LOGIC
if (window.location.pathname.includes("countdown.html")) {
  let number = 1;
  const countdownEl = document.getElementById("countdown");
  const navButtons = document.getElementById("navButtons");

  function runCountdown() {
    countdownEl.textContent = number;

    setTimeout(() => {
      countdownEl.classList.add("hidden");

      setTimeout(() => {
        number++;

        if (number <= 7) {
          countdownEl.textContent = number;
          countdownEl.classList.remove("hidden");
          runCountdown();
        } else {
          countdownEl.style.display = "none";
          navButtons.classList.remove("hidden-buttons");
        }

      }, 800);
    }, 1000);
  }

  runCountdown();
}

// NAVIGATION
function goBack() {
  window.location.href = "index.html";
}

function goNext() {
  window.location.href = "page1.html";
}


function goToPage(page) {
  window.location.href = page;
}

function openLetter() {
  const letter = document.getElementById("letterMessage");
  letter.style.display = "block";

  setTimeout(() => {
    letter.style.opacity = "1";
  }, 100);
}

// WISH PAGE LOGIC
if (window.location.pathname.includes("wish.html")) {
  const message = document.getElementById("wishMessage");

  setTimeout(() => {
    message.style.opacity = "1";
  }, 4000); // appears after 4 seconds
}

document.addEventListener("click", () => {
  const music = document.getElementById("bgMusic");
  if (music) {
    music.play();
  }
});



function blowCandle() {
  const candle = document.getElementById("candle");
  const message = document.getElementById("wishMessage");

  candle.classList.add("candle-out");

  // Change emoji to blown candle
  candle.textContent = "🕯️💨";

  // Show wish message after blowing
  setTimeout(() => {
    message.style.opacity = "1";
  }, 1000);
}



function popBalloon(element, message) {
  const messageBox = document.getElementById("balloonMessage");

  element.classList.add("popped");

  setTimeout(() => {
    element.style.display = "none";
  }, 300);

  messageBox.textContent = message;
}

function restart() {
  window.location.href = "index.html";
}