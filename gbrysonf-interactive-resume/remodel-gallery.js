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

const comparison = document.querySelector(".remodel-comparison");
const photoLinks = comparison.querySelectorAll("a");
const photoImages = Array.from(photoLinks, (link) => link.querySelector("img"));
const controls = document.querySelector(".remodel-controls");
const toggle = document.getElementById("remodel-toggle");
const position = document.getElementById("remodel-position");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let current = 0;
let timer = null;
let photoChange = 0;

// Load both photos before changing the pair viewers can see.
async function showPair(index) {
  current = (index + photoPairs.length) % photoPairs.length;
  const change = ++photoChange;
  const [room, during, after] = photoPairs[current];
  const paths = [during, after].map((filename) => `images/${filename}`);

  await Promise.allSettled(
    paths.map((path) => {
      const image = new Image();
      image.src = path;
      return image.decode();
    }),
  );

  if (change !== photoChange) return;

  paths.forEach((path, side) => {
    const stage = side === 0 ? "during" : "after";

    photoLinks[side].href = path;
    photoImages[side].src = path;
    photoImages[side].alt = `${room} ${stage} the remodel`;
  });

  position.textContent = `${current + 1} of ${photoPairs.length}`;

  if (!reducedMotion.matches) {
    comparison.animate([{ opacity: 0.45 }, { opacity: 1 }], {
      duration: 280,
      easing: "ease-out",
    });
  }
}

function pause() {
  window.clearInterval(timer);
  timer = null;
  toggle.textContent = "Play slideshow";
  position.setAttribute("aria-live", "polite");
}

// Show the next pair now, then move ahead every five seconds.
function play() {
  toggle.textContent = "Pause slideshow";
  position.setAttribute("aria-live", "off");
  showPair(current + 1);
  timer = window.setInterval(() => showPair(current + 1), 5000);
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
