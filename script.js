// ====== CONFIG ======
// Paste the Smart Attendance System repository URL here when it is available.
const REPO_URL = "";

// Mobile menu
const burger = document.getElementById("burger");
const links = document.getElementById("links");
burger.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
  burger.textContent = open ? "✕" : "☰";
});
links.addEventListener("click", () => {
  links.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
  burger.textContent = "☰";
});

// Repository button (disabled until REPO_URL is set)
const repoBtn = document.getElementById("repoBtn");
if (REPO_URL) {
  repoBtn.href = REPO_URL;
} else {
  repoBtn.removeAttribute("href");
  repoBtn.classList.add("off");
  repoBtn.setAttribute("aria-disabled", "true");
  repoBtn.textContent = "GitHub Repository · Coming Soon";
}

// Entrance animations
const items = document.querySelectorAll(".rv");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  items.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
} else {
  items.forEach((el) => el.classList.add("in"));
}

// Back to top
document.getElementById("toTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
