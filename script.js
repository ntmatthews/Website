const searchInput = document.querySelector("#directory-search");
const contactCards = [...document.querySelectorAll(".contact-card")];
const policyCards = [...document.querySelectorAll(".policy-card")];
const emptyState = document.querySelector("#empty-state");

if (searchInput && emptyState) {
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    for (const card of [...contactCards, ...policyCards]) {
      const matches = `${card.textContent} ${card.dataset.search ?? ""}`.toLowerCase().includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    }

    emptyState.hidden = visibleCount > 0;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      searchInput.focus();
    }
  });
}

const greeting = document.querySelector("#greeting-translation");
const translations = [
  { text: "Welcome!", language: "en" },
  { text: "¡Bienvenidos!", language: "es" },
  { text: "Bienvenue !", language: "fr" },
  { text: "欢迎！", language: "zh-Hans" },
  { text: "أهلاً وسهلاً", language: "ar" },
  { text: "स्वागत है!", language: "hi" },
  { text: "Boas-vindas!", language: "pt" },
  { text: "ようこそ！", language: "ja" },
  { text: "Willkommen!", language: "de" },
  { text: "Добро пожаловать!", language: "ru" },
  { text: "Benvenuti!", language: "it" },
];

if (greeting && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let currentTranslation = 0;

  window.setInterval(() => {
    greeting.classList.add("is-changing");
    window.setTimeout(() => {
      currentTranslation = (currentTranslation + 1) % translations.length;
      const translation = translations[currentTranslation];
      greeting.textContent = translation.text;
      greeting.lang = translation.language;
      greeting.classList.remove("is-changing");
    }, 180);
  }, 2600);
}