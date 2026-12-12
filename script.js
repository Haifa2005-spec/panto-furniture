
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

// Update theme button icon
function updateThemeIcon() {
  const isDark = htmlElement.classList.contains("dark");

  themeButton.textContent = isDark ? "☀️" : "🌙";

  themeButton.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
  );
}

// Toggle between dark and light mode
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
