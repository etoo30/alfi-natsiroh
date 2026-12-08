/* Edit these values to update Alfi's contact details or add a verified portrait. */
const portfolioConfig = {
  profilePhoto: "assets/profile.jpg",
  email: "alfinatsiroh14@gmail.com",
  whatsapp: "+62 895-3979-16619",
  whatsappDisplay: "+62 895-3979-16619",
  cvFile: "doc/CV_Alfi%20Natsiroh.pdf"
};

const root = document.documentElement;
const themeButton = document.querySelector(".theme-toggle");
const themeMedia = window.matchMedia("(prefers-color-scheme: dark)");
const themeStorageKey = "alfi-portfolio-theme";
function readSavedTheme() {
  try { return localStorage.getItem(themeStorageKey); } catch { return null; }
}
function saveTheme(theme) {
  try { localStorage.setItem(themeStorageKey, theme); } catch { /* Storage can be unavailable for local files. */ }
}
const savedTheme = readSavedTheme();

function applyTheme(theme) {
  root.classList.toggle("dark", theme === "dark");
  const icon = themeButton?.querySelector("i");
  if (icon) {
    icon.setAttribute("data-lucide", theme === "dark" ? "sun" : "moon");
    window.lucide?.createIcons();
  }
  themeButton?.setAttribute("aria-label", theme === "dark" ? "Gunakan tema terang" : "Gunakan tema gelap");
}

applyTheme(savedTheme || (themeMedia.matches ? "dark" : "light"));
themeButton?.addEventListener("click", () => {
  const nextTheme = root.classList.contains("dark") ? "light" : "dark";
  saveTheme(nextTheme);
  applyTheme(nextTheme);
});

themeMedia.addEventListener?.("change", (event) => {
  if (!readSavedTheme()) applyTheme(event.matches ? "dark" : "light");
});

const portraitSlot = document.querySelector("#portrait-slot");
if (portfolioConfig.profilePhoto && portraitSlot) {
  const portrait = document.createElement("img");
  portrait.src = portfolioConfig.profilePhoto;
  portrait.alt = "Foto profil Alfi Natsiroh";
  portrait.className = "portrait-photo";
  portrait.loading = "eager";
  portrait.decoding = "async";
  portrait.addEventListener("load", () => portraitSlot.classList.add("has-photo"), { once: true });
  portrait.addEventListener("error", () => portrait.remove(), { once: true });
  portraitSlot.prepend(portrait);
}

document.querySelectorAll("a[href^='mailto:']").forEach((link) => {
  link.href = `mailto:${portfolioConfig.email}`;
  const text = link.querySelector("strong");
  if (text) text.textContent = portfolioConfig.email;
});
document.querySelectorAll("a[href*='wa.me/']").forEach((link) => {
  const digits = portfolioConfig.whatsapp.replace(/\D/g, "");
  link.href = `https://wa.me/${digits}`;
  const text = link.querySelector("strong");
  if (text) text.textContent = portfolioConfig.whatsappDisplay;
});
document.querySelectorAll("a.cv-link").forEach((link) => {
  link.href = portfolioConfig.cvFile;
});

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
function closeMenu() {
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Buka menu");
  navLinks?.classList.remove("open");
}
menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Buka menu" : "Tutup menu");
  navLinks?.classList.toggle("open", !isOpen);
});
navLinks?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const header = document.querySelector(".site-header");
const progress = document.querySelector(".scroll-progress");
function updateScrollState() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progress) progress.style.width = `${percentage}%`;
  header?.classList.toggle("scrolled", window.scrollY > 12);
}
window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

const sections = [...document.querySelectorAll("main section[id]")];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll(".nav-links a").forEach((link) => {
      const active = link.getAttribute("href") === `#${entry.target.id}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-30% 0px -60% 0px", threshold: 0 });
sections.forEach((section) => sectionObserver.observe(section));

const monthNumber = { JAN: 1, FEB: 2, MAR: 3, APR: 4, MEI: 5, JUN: 6, JUL: 7, AGU: 8, SEP: 9, OKT: 10, NOV: 11, DES: 12 };
const timeline = document.querySelector(".timeline");
if (timeline) {
  const entries = [...timeline.querySelectorAll(".timeline-entry")];
  const endDate = (entry) => {
    const dateLabel = entry.querySelector(".timeline-date span")?.textContent || "";
    const year = Number(entry.querySelector(".timeline-date strong")?.textContent || 0);
    const month = dateLabel.split("—").at(-1)?.trim() || "JAN";
    return year * 100 + (monthNumber[month] || 0);
  };
  entries.sort((a, b) => endDate(b) - endDate(a)).forEach((entry) => timeline.append(entry));
}

document.querySelector("#year").textContent = new Date().getFullYear();
window.lucide?.createIcons();
