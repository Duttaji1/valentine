let current = 1;
let transitioning = false;

function nextRoom() {
  startMusicOnce();   // ← ADD THIS LINE (FIRST LINE INSIDE FUNCTION)
  if (transitioning) return;
  transitioning = true;

  const currentRoom = document.getElementById(`room${current}`);
  currentRoom.classList.remove("active");

  

  setTimeout(() => {
    current++;
    const nextRoom = document.getElementById(`room${current}`);
    nextRoom.classList.add("active");
    transitioning = false;
  }, 1400); // slow, dreamy delay
}

function openEnvelope() {
  const letter = document.getElementById("letter");
  const envelope = document.getElementById("envelope");

  letter.classList.toggle("open");
  envelope.classList.toggle("opened");
}

document.getElementById("envelope").addEventListener("click", openEnvelope);

function openWindow() {
  const windowFrame = document.querySelector(".window-frame");
  windowFrame.classList.toggle("open");
}

const scroll = document.getElementById("scroll");


// TYPEWRITER EFFECT FOR SCROLL TEXT
const scrollTextContainer = document.querySelector(".scroll-text");
const scrollLines = scrollTextContainer ? Array.from(scrollTextContainer.querySelectorAll(".line")) : [];

function typeScrollLines() {
  if (!scrollTextContainer) return;

  scrollLines.forEach(line => line.style.opacity = 0); // hide all initially

  let currentLine = 0;

  function showNextLine() {
    if (currentLine >= scrollLines.length) return;

    const line = scrollLines[currentLine];
    line.style.opacity = 1;
    line.style.transition = "opacity 1s ease";

    currentLine++;
    setTimeout(showNextLine, 1200); // delay between lines
  }

  showNextLine();
}

if (scroll) {
  scroll.addEventListener("click", () => {
    const isOpening = !scroll.classList.contains("open");

    scroll.classList.toggle("open");

    if (isOpening) {
      typeScrollLines();
    }
  });
}

const bgMusic = document.getElementById("bg-music");
let musicStarted = false;

function startMusicOnce() {
  if (musicStarted || !bgMusic) return;

  bgMusic.volume = 0.25;
  bgMusic.play().catch(() => {});
  musicStarted = true;
}
