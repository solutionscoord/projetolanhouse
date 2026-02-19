const albumData = {
  hatch: {
    title: "Álbum Hatch",
    photos: [
      { className: "hatch-1", caption: "Hatch Urban Sport" },
      { className: "hatch-2", caption: "Hatch Premium Line" },
      { className: "hatch-3", caption: "Hatch Compact Turbo" },
    ],
  },
  sedan: {
    title: "Álbum Sedan",
    photos: [
      { className: "sedan-real", caption: "Sedan Executive" },
      { className: "sedan-real-2", caption: "Sedan Hybrid Plus" },
      { className: "sedan-real-3", caption: "Sedan Sport Edition" },
    ],
  },
  suv: {
    title: "Álbum SUV",
    photos: [
      { className: "suv-1", caption: "SUV Adventure X" },
      { className: "suv-2", caption: "SUV Family Pro" },
      { className: "suv-3", caption: "SUV Off-Road Max" },
    ],
  },
};

const modal = document.getElementById("albumModal");
const modalTitle = document.getElementById("albumModalTitle");
const slide = document.getElementById("albumSlide");
const caption = document.getElementById("albumSlideCaption");
const counter = document.getElementById("albumCounter");
const prevBtn = document.getElementById("albumPrev");
const nextBtn = document.getElementById("albumNext");
const closeBtn = document.getElementById("albumClose");
const covers = document.querySelectorAll(".album-cover");

let currentAlbumKey = null;
let currentIndex = 0;

function renderSlide() {
  if (!currentAlbumKey) return;

  const album = albumData[currentAlbumKey];
  const currentPhoto = album.photos[currentIndex];

  slide.className = `album-slide ${currentPhoto.className}`;
  slide.setAttribute("aria-label", currentPhoto.caption);
  caption.textContent = currentPhoto.caption;
  counter.textContent = `${currentIndex + 1} / ${album.photos.length}`;
}

function openAlbum(albumKey) {
  if (!albumData[albumKey]) return;

  currentAlbumKey = albumKey;
  currentIndex = 0;
  modalTitle.textContent = albumData[albumKey].title;
  renderSlide();
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function closeAlbum() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  currentAlbumKey = null;
}

function nextSlide() {
  if (!currentAlbumKey) return;

  const total = albumData[currentAlbumKey].photos.length;
  currentIndex = (currentIndex + 1) % total;
  renderSlide();
}

function prevSlide() {
  if (!currentAlbumKey) return;

  const total = albumData[currentAlbumKey].photos.length;
  currentIndex = (currentIndex - 1 + total) % total;
  renderSlide();
}

covers.forEach((cover) => {
  const albumKey = cover.dataset.album;

  cover.addEventListener("click", () => {
    openAlbum(albumKey);
  });
});

prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener("click", nextSlide);
closeBtn.addEventListener("click", closeAlbum);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeAlbum();
  }
});

document.addEventListener("keydown", (event) => {
  if (modal.getAttribute("aria-hidden") === "true") return;

  if (event.key === "Escape") closeAlbum();
  if (event.key === "ArrowRight") nextSlide();
  if (event.key === "ArrowLeft") prevSlide();
});
