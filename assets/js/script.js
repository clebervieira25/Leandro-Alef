const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".site-nav a, .nav-cta");
const videoFrame = document.querySelector(".video-frame");
const video = videoFrame?.querySelector("video");
const playButton = videoFrame?.querySelector(".play-button");

if (window.lucide) {
  window.lucide.createIcons();
}

navToggle?.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("nav-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

playButton?.addEventListener("click", () => {
  video?.play();
});

video?.addEventListener("play", () => {
  videoFrame?.classList.add("is-playing");
});

video?.addEventListener("pause", () => {
  videoFrame?.classList.remove("is-playing");
});
