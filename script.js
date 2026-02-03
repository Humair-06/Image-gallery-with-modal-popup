const images = document.querySelectorAll(".gallery img");
const modal = document.getElementById("modal");
const modalImage = document.getElementById("modalImage");
const closeBtn = document.getElementById("closeBtn");
const overlay = document.getElementById("overlay");


images.forEach(image => {
  image.addEventListener("click", () => {
    modal.style.display = "block";
    modalImage.src = image.src;
    modalImage.alt = image.alt;
    document.body.classList.add("modal-open");
  });
});


function closeModal() {
  modal.style.display = "none";
  modalImage.src = "";
  document.body.classList.remove("modal-open");
}

closeBtn.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);


document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.style.display === "block") {
    closeModal();
  }
});
