// Each row has the room name, then the during and after photos.
const photoPairs = [
  [
    "Upstairs room 1",
    "Upstairs1stroomUnfinished.jpg",
    "Upstairs1stroomFinal.jpg",
  ],
  [
    "Upstairs room 1, second view",
    "Upstairs1stroomUnfinished2.jpg",
    "Upstairs1stroomFinal2.jpg",
  ],
  [
    "Upstairs room 2",
    "Upstairs2ndroomUnfinished.jpg",
    "Upstairs2ndroomFinal.jpg",
  ],
  [
    "Upstairs hallway",
    "UpstarisHallwayUnfinished.jpg",
    "UpstairsHallwayFinal.jpg",
  ],
  ["Room 1", "1stroomUnfinished.jpg", "1stroomFinal.jpg"],
  ["Room 2", "2ndroomUnfinished.jpg", "2ndroomFinal.jpg"],
];

const photoLinks = document.querySelectorAll(".remodel-comparison a");
const photoImages = Array.from(photoLinks, (link) => link.querySelector("img"));
const controls = document.querySelector(".remodel-controls");
const toggle = document.getElementById("remodel-toggle");
const position = document.getElementById("remodel-position");

let current = 0;
let timer = null;

// Swap the two photos, their full-size links, and the counter together.
function showPair(index) {
  current = (index + photoPairs.length) % photoPairs.length;
  const [room, during, after] = photoPairs[current];

  [during, after].forEach((filename, side) => {
    const path = `images/${filename}`;
    const stage = side === 0 ? "during" : "after";

    photoLinks[side].href = path;
    photoImages[side].src = path;
    photoImages[side].alt = `${room} ${stage} the remodel`;
  });

  position.textContent = `${current + 1} of ${photoPairs.length}`;
}

function pause() {
  window.clearInterval(timer);
  timer = null;
  toggle.textContent = "Play slideshow";
  position.setAttribute("aria-live", "polite");
}

// Move to the next pair now, then keep going every eight seconds.
function play() {
  toggle.textContent = "Pause slideshow";
  position.setAttribute("aria-live", "off");
  showPair(current + 1);
  timer = window.setInterval(() => showPair(current + 1), 8000);
}

document.getElementById("remodel-prev").addEventListener("click", () => {
  pause();
  showPair(current - 1);
});

document.getElementById("remodel-next").addEventListener("click", () => {
  pause();
  showPair(current + 1);
});

toggle.addEventListener("click", () => {
  if (timer === null) {
    play();
  } else {
    pause();
  }
});

controls.hidden = false;
