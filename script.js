const interviews = [
  "Friend #1: Honestly... She's iconic. She's basically Dwight.",
  "Friend #2: 미감존나높다.",
  "Friend #3: 올데프 베일리 닮은 롱샷 김률의 여자친구"
];

let index = 0;

function nextInterview() {
  document.getElementById("interview").innerText = interviews[index];
  index = (index + 1) % interviews.length;
}

function correct() {
  document.getElementById("answer").innerText = "Correct. Unfortunately.";
}

function startParty() {
  window.scrollTo({
    top: window.innerHeight,
    behavior: "smooth"
  });
}

function confetti() {
  const emojis = ["🎉", "🎂", "✨", "🥳", "💛", "🍰", "🐭", "🐱"];

  for (let i = 0; i < 70; i++) {
    const piece = document.createElement("div");
    piece.classList.add("confetti");
    piece.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.animationDelay = Math.random() * 2 + "s";
    document.body.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 4000);
  }
}