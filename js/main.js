// Ссылка на продажу билетов. Пока пусто: кнопки показывают «продажа скоро».
// Когда выберем билетный сервис, вписать сюда адрес (одна строка на весь сайт, RU и EN).
const TICKET_URL = "";

document.querySelectorAll("[data-ticket]").forEach((el) => {
  if (TICKET_URL) {
    el.href = TICKET_URL;
    el.target = "_blank";
    el.rel = "noopener";
  } else {
    el.removeAttribute("href");
    el.classList.add("is-soon");
    el.textContent = el.dataset.soon;
  }
});

// Выпадающие: меню разделов и выбор языка. Открыты одновременно не бывают.
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const langToggle = document.querySelector(".lang-current");
const langList = document.querySelector(".lang-list");

function setNav(open) {
  nav.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", open);
}
function setLang(open) {
  langList.hidden = !open;
  langToggle.setAttribute("aria-expanded", open);
}

navToggle.addEventListener("click", () => { setLang(false); setNav(!nav.classList.contains("open")); });
langToggle.addEventListener("click", () => { setNav(false); setLang(langList.hidden); });
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setNav(false)));

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (nav.classList.contains("open")) { setNav(false); navToggle.focus(); }
  if (!langList.hidden) { setLang(false); langToggle.focus(); }
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".nav, .nav-toggle")) setNav(false);
  if (!e.target.closest(".lang")) setLang(false);
});
