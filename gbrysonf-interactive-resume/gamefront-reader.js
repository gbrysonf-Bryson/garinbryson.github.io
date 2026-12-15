// These descriptions follow the order of the exported magazine pages.
const pageDescriptions = [
  "GAMEFRONT cover, The Survival Issue",
  "Beyond the Tunnels, a look at Metro 2033 and Metro: Last Light",
  "Beyond the Tunnels continued, featuring Metro Exodus",
  "The Art of Survival, featuring S.T.A.L.K.E.R. 2",
  "The Art of Survival continued, featuring Fallout 4 and The Last of Us",
  "Steam Deck OLED advertisement",
];

const magazine = document.getElementById("gamefront");
const controls = magazine.querySelector(".gamefront-controls");
const pageLink = magazine.querySelector(".gamefront-page a");
const pageImage = pageLink.querySelector("img");
const position = document.getElementById("gamefront-position");
let currentPage = 0;

// Change the preview and its full-size link together.
function turnPage(step) {
  const total = pageDescriptions.length;
  currentPage = (currentPage + step + total) % total;
  const page = currentPage + 1;
  const path = `images/gamefront/page-${page}.webp`;

  pageLink.href = path;
  pageImage.src = path;
  pageImage.alt = pageDescriptions[currentPage];
  position.textContent = `Page ${page} of ${total}`;
}

document
  .getElementById("gamefront-prev")
  .addEventListener("click", () => turnPage(-1));
document
  .getElementById("gamefront-next")
  .addEventListener("click", () => turnPage(1));
controls.hidden = false;
