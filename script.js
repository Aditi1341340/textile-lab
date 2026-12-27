const cards = document.querySelectorAll(".card");
const filterButtons = document.querySelectorAll(".filter-btn");

const modal = document.getElementById("fabric-modal");
const closeModalBtn = document.getElementById("close-modal");
const modalImg = document.getElementById("modal-img");
const modalOrigin = document.getElementById("modal-origin");
const modalTitle = document.getElementById("modal-title");
const modalNotes = document.getElementById("modal-notes");
const modalDrape = document.getElementById("modal-drape");
const modalBreathability = document.getElementById("modal-breathability");
const modalWeight = document.getElementById("modal-weight");
const modalSustText = document.getElementById("modal-sust-text");
const modalSustBar = document.getElementById("modal-sust-bar");
const modalSilhouette = document.getElementById("modal-silhouette");

// Filter buttons
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;

    cards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      card.style.display =
        filter === "all" || categories.includes(filter) ? "flex" : "none";
    });
  });
});

// Open modal on card click
cards.forEach((card) => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img");
    modalImg.src = img.getAttribute("src");
    modalImg.alt = img.getAttribute("alt");
    modalOrigin.textContent = card.dataset.origin;
    modalTitle.textContent = card.dataset.name;
    modalNotes.textContent = card.dataset.notes;
    modalDrape.textContent = card.dataset.drape;
    modalBreathability.textContent = card.dataset.breathability;
    modalWeight.textContent = card.dataset.weight;
    modalSustText.textContent = `${card.dataset.sustainability} / 100`;
    modalSustBar.style.width = `${card.dataset.sustainability}%`;
    modalSilhouette.textContent = card.dataset.silhouette;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

// Close modal
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});