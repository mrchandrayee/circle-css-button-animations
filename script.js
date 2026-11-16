// These button animations are CSS-driven.
// Add a small pressed-state response for touch and mouse users.
document.querySelectorAll(".circle-btn").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.add("is-pressed");
    window.setTimeout(() => button.classList.remove("is-pressed"), 180);
  });
});
