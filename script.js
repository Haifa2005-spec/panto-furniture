
const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");

// Open and close the mobile menu
menuButton.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// Close the mobile menu after clicking a link
const mobileLinks = mobileMenu.querySelectorAll("a");

mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });
});

// Product buttons
const addButtons = document.querySelectorAll(".addButton");

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.textContent = "✓";
    button.disabled = true;
    button.setAttribute("aria-label", "Product added");
  });
});
