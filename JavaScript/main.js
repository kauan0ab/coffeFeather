document.querySelectorAll(".menu a").forEach((link) => {
  link.addEventListener("click", () => {
    const toggle = document.getElementById("menuToggle");
    if (toggle) toggle.checked = false;
  });
});