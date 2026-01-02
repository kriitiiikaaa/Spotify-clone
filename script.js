// songData
const cardData = [
  {
    songName: "1.mp3",
    thumbnail: "img1.jpg",
    title: "Dooron Dooron",
    artist: "Paresh Pahuja",
  },
  {
    songName: "kumari.mp3",
    thumbnail: "img3.jpg",
    title: "Kumari",
    artist: "Ujjan Shakya",
  },
  {
    songName: "Baatbaakiche.mp3",
    thumbnail: "img2.jpg",
    title: "Baat Baaki Che",
    artist: "Sumika Sardar",
  },

  {
    songName: "1.mp3",
    thumbnail: "img1.jpg",
    title: "Dooron Dooron",
    artist: "Paresh Pahuja",
  },
  {
    songName: "kumari.mp3",
    thumbnail: "img3.jpg",
    title: "Kumari",
    artist: "Ujjan Shakya",
  },
  {
    songName: "Baatbaakiche.mp3",
    thumbnail: "img2.jpg",
    title: "Baat Baaki Che",
    artist: "Sumika Sardar",
  },
  {
    songName: "1.mp3",
    thumbnail: "img1.jpg",
    title: "Dooron Dooron",
    artist: "Paresh Pahuja",
  },
  {
    songName: "kumari.mp3",
    thumbnail: "img3.jpg",
    title: "Kumari",
    artist: "Ujjan Shakya",
  },
  {
    songName: "Baatbaakiche.mp3",
    thumbnail: "img2.jpg",
    title: "Baat Baaki Che",
    artist: "Sumika Sardar",
  },
];
// Render song cards
const songsContainer = document.getElementById("songs");

cardData.forEach((song) => {
  const card = `
    <div class="music-card" data-song="${song.songName}">
      <img src="images/${song.thumbnail}" alt="${song.title}">
      <div class="music-play-btn">
        <i class="fa fa-play-circle"></i>
      </div>
      <div class="img-title">${song.title}</div>
      <div class="img-description">Artist Name: ${song.artist}</div>
    </div>
  `;
  songsContainer.insertAdjacentHTML("beforeend", card);
});

// Audio + state
const audio = new Audio();
let currentIndex = -1;
let isRepeating = false;

// Footer elements
const playBtn = document.getElementById("play");
const playIcon = playBtn.querySelector("i");
const backwardBtn = document.getElementById("backward");
const forwardBtn = document.getElementById("forward");
const repeatBtn = document.getElementById("repeat");

const progressBar = document.getElementById("progressBar");

const playerTitle = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");
const playerThumbnail = document.getElementById("playerThumbnail");

// Play song By index
function playSong(index) {
  const song = cardData[index];
  if (!song) return;

  currentIndex = index;
  audio.src = `./songs/${song.songName}`;
  audio.play();

  // Footer UI update
  playerTitle.textContent = song.title;
  playerArtist.textContent = `Artist Name: ${song.artist}`;
  playerThumbnail.src = `images/${song.thumbnail}`;

  playIcon.className = "player-btns fa-solid fa-pause";

  updateCardIcons();
}

// update card icons
function updateCardIcons() {
  document.querySelectorAll(".music-card i").forEach((icon, idx) => {
    icon.className =
      idx === currentIndex && !audio.paused
        ? "fa fa-pause-circle"
        : "fa fa-play-circle";
  });
}

// event delegation for song cards
songsContainer.addEventListener("click", (e) => {
  const card = e.target.closest(".music-card");
  if (!card) return;

  const songName = card.dataset.song;
  const index = cardData.findIndex((song) => song.songName === songName);

  if (index === currentIndex) {
    if (audio.paused) {
      audio.play();
      playIcon.className = "player-btns fa-solid fa-pause";
    } else {
      audio.pause();
      playIcon.className = "player-btns fa-solid fa-play";
    }
  } else {
    playSong(index);
  }

  updateCardIcons();
});

// footer play pause
playBtn.addEventListener("click", () => {
  if (currentIndex === -1) {
    playSong(0);
    return;
  }

  if (audio.paused) {
    audio.play();
    playIcon.className = "player-btns fa-solid fa-pause";
  } else {
    audio.pause();
    playIcon.className = "player-btns fa-solid fa-play";
  }

  updateCardIcons();
});

// next / previous
forwardBtn.addEventListener("click", () => {
  playSong((currentIndex + 1) % cardData.length);
});

backwardBtn.addEventListener("click", () => {
  playSong((currentIndex - 1 + cardData.length) % cardData.length);
});

// progress bar
audio.addEventListener("timeupdate", () => {
  progressBar.max = audio.duration || 0;
  progressBar.value = audio.currentTime || 0;
});

progressBar.addEventListener("input", () => {
  audio.currentTime = progressBar.value;
});

// repeat button
repeatBtn.addEventListener("click", () => {
  isRepeating = !isRepeating;
  audio.loop = isRepeating;
  repeatBtn.classList.toggle("active");
});

// auto next song
audio.addEventListener("ended", () => {
  if (!isRepeating) {
    forwardBtn.click();
  }
});
