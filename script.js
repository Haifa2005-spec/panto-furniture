
const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");

// Mobile menu functionality
if (menuButton && mobileMenu) {
  menuButton.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.toggle("hidden");

    menuButton.setAttribute("aria-expanded", String(!isHidden));

    menuButton.setAttribute(
      "aria-label",
      isHidden ? "Open navigation menu" : "Close navigation menu"
    );

    menuButton.textContent = isHidden ? "☰" : "✕";
  });

  // Close menu after clicking a link
  const mobileLinks = mobileMenu.querySelectorAll("a");

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");

      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");

      menuButton.textContent = "☰";
    });
  });
}

// Product buttons functionality
const addButtons = document.querySelectorAll(".addButton");

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.textContent = "✓";
    button.disabled = true;

    button.classList.add(
      "opacity-60",
      "cursor-not-allowed"
    );

    button.setAttribute("aria-label", "Product added");
  });
});

// Dark Mode functionality
const themeButton = document.getElementById("themeButton");
const htmlElement = document.documentElement;

function updateThemeIcon() {
  if (!themeButton) return;

  const isDark = htmlElement.classList.contains("dark");

  themeButton.textContent = isDark ? "☀️" : "🌙";

  themeButton.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
  );
}

if (themeButton) {
  updateThemeIcon();

  themeButton.addEventListener("click", () => {
    htmlElement.classList.toggle("dark");

    const currentTheme = htmlElement.classList.contains("dark")
      ? "dark"
      : "light";

    localStorage.setItem("panto-theme", currentTheme);

    updateThemeIcon();
  });
}

// Product Search functionality
const productSearch = document.getElementById("productSearch");
const productCards = document.querySelectorAll(".productCard");
const searchMessage = document.getElementById("searchMessage");

if (productSearch && searchMessage) {
  productSearch.addEventListener("input", () => {
    const searchValue = productSearch.value.trim().toLowerCase();

    let visibleProducts = 0;

    productCards.forEach((card) => {
      const productName = card.textContent.toLowerCase();

      const matches = productName.includes(searchValue);

      card.classList.toggle("hidden", !matches);

      if (matches) {
        visibleProducts++;
      }
    });

    searchMessage.classList.toggle(
      "hidden",
      visibleProducts !== 0
    );
  });
}
