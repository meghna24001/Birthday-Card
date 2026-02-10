const namePage = document.getElementById("namePage");
const cover = document.getElementById("cover");
const card = document.getElementById("card");
const title = document.getElementById("title");
const line1 = document.getElementById("line1");
const line2 = document.getElementById("line2");
const line3 = document.getElementById("line3");
const from = document.getElementById("from");


function checkName() {
  const input = document.getElementById("nameInput").value.trim().toLowerCase();
  const error = document.getElementById("error");
  const inputSection = document.getElementById("inputSection");
  const welcomeSection = document.getElementById("welcomeSection");

  if (input === "kakali") {
    error.style.display = "none";

    // Fade out input section
    inputSection.style.opacity = "0";
    inputSection.style.transition = "opacity 1s";

    setTimeout(() => {
      inputSection.style.display = "none";
      welcomeSection.style.display = "block";
      welcomeSection.style.opacity = "0";

      // Fade in welcome message
      setTimeout(() => {
        welcomeSection.style.transition = "opacity 1s";
        welcomeSection.style.opacity = "1";
      }, 100);

      setTimeout(() => {
        welcomeSection.style.display = "none";
        const countdownSection = document.getElementById("countdownSection");
        const countNumber = document.getElementById("countNumber");
        countdownSection.style.display = "block";

        let count = 3;
        countNumber.innerText = count;

        const timer = setInterval(() => {
          count--;
          if (count > 0) {
            countNumber.innerText = count;
          } else {
            clearInterval(timer);

            namePage.classList.add("hidden");
            cover.classList.remove("hidden");
          }
        }, 1300);

      }, 2000);

    }, 1000);

  } else {
    error.style.display = "block";
  }
}

function typeWriter(element, text, speed, callback) {
  let i = 0;
  function typing() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    } else if (callback) {
      callback();
    }
  }
  typing();
}

const tapText= document.getElementById("tapText");
const music=document.getElementById("bgMusic");
tapText.addEventListener("click", () => {
  cover.classList.add("hidden");
  card.classList.remove("hidden");
  burstConfetti();
  document.querySelector(".hearts").style.display = "block";
  music.volume = 0.3;
  music.play();
  setInterval(createHeart, 700);

  // Start typing effect
  typeWriter(title, "Happy Birthday, Mom 🎂", 60, () => {
    typeWriter(line1,
      "Thank you for the love you give, the sacrifices you make, and the strength you show every single day for us.",
      40,
      () => {
        typeWriter(line2,
          "You are the reason we feel safe, supported, and loved no matter what happens in life. We may not always say it, but we notice everything you do for us.",
          40,
          () => {
            typeWriter(line3,
              "We are proud to be your children. We love you more than you will ever know ❤️",
              40,
              () => {
                typeWriter(from, "— With all our love, Your son & daughter 💫", 40, () => {
                  enableFinalTap();
                });
              }
            );
          }
        );
      }
    );
  });
});

const heartsContainer = document.querySelector(".hearts");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (6 + Math.random() * 6) + "s";
  heart.style.fontSize = (14 + Math.random() * 10) + "px";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 12000);
}

function burstConfetti() {
  const container = document.querySelector(".confetti-container");

  for (let i = 0; i < 80; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    const colors = [
      "#ff4d6d",
      "#ff85a1",
      "#ffd166",
      "#06d6a0",
      "#118ab2",
      "#f72585"
    ];

    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];

    confetti.style.animationDuration =
      (1.8 + Math.random() * 1.5) + "s";

    container.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 2500);
  }
}

function enableFinalTap() {
  const cardBox = document.querySelector(".card.open");
  const finalMsg = document.getElementById("finalMessage");

  cardBox.addEventListener("click", () => {
    // Fade out existing text
    title.classList.add("fade-out");
    line1.classList.add("fade-out");
    line2.classList.add("fade-out");
    line3.classList.add("fade-out");
    from.classList.add("fade-out");

    // After fade out, hide them and show final line
    setTimeout(() => {
      title.style.display = "none";
      line1.style.display = "none";
      line2.style.display = "none";
      line3.style.display = "none";
      from.style.display = "none";

      finalMsg.style.display = "block";
      finalMsg.classList.add("fade-in");
    }, 1000);
  }, { once: true });
}
