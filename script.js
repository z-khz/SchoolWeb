// Toggle card description text
document.querySelectorAll(".card img, .card h3").forEach(el => {
  el.addEventListener("click", () => {
    const info = el.closest(".card").querySelector(".card-info");
    if (info) info.classList.toggle("hidden");
  });
});
