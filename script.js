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

const peerSearchInput = document.querySelector("#peer-search");
const peerEmptyState = document.querySelector("#peer-empty");

if (peerSearchInput && peerEmptyState) {
  peerSearchInput.addEventListener("input", () => {
    const query = peerSearchInput.value.trim().toLowerCase();
    const peerRows = [...document.querySelectorAll("#peer-list tr[data-peer]")];
    let visibleCount = 0;

    for (const row of peerRows) {
      const matches = row.textContent.toLowerCase().includes(query);
      row.hidden = !matches;
      if (matches) visibleCount += 1;
    }

    peerEmptyState.hidden = visibleCount > 0;
    peerEmptyState.textContent = peerRows.length > 0 && query
      ? "No peers match your search."
      : "No peers have been added yet.";
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      peerSearchInput.focus();
    }
  });
}
