const cards = document.querySelectorAll(".service-card");
const restartBtn = document.getElementById("restartBtn");

cards.forEach((card, index) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(24px)";

  setTimeout(() => {
    card.style.transition = "0.7s ease";
    card.style.opacity = "1";
    card.style.transform = "translateY(0)";
  }, 250 * index);
});

restartBtn.addEventListener("click", () => {
  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(24px)";

    setTimeout(() => {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, 250 * index);
  });
});