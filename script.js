const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

const recipeForm = document.getElementById("recipeForm");
const formMessage = document.getElementById("formMessage");

if (recipeForm && formMessage) {
  recipeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = "Recipe submitted successfully.";
  });
}