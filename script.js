const toggleBtn = document.querySelector("#theme-toggle");

// Restore saved theme (so it stays on every page)
if (localStorage.getItem("theme") === "evening") {
  document.body.classList.add("evening");
  toggleBtn.textContent = "Switch to Morning ☀️";
}

toggleBtn.addEventListener("click", function () {
  document.body.classList.toggle("evening");

  if (document.body.classList.contains("evening")) {
    toggleBtn.textContent = "Switch to Morning ☀️";
    localStorage.setItem("theme", "evening");
  } else {
    toggleBtn.textContent = "Switch to Evening 🌙";
    localStorage.setItem("theme", "morning");
  }
});
