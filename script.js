const toggleBtn = document.getElementById("theme-toggle");
const htmlEl = document.documentElement;

toggleBtn.addEventListener("click", () => {
  const current = htmlEl.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  htmlEl.setAttribute("data-theme", next);
  toggleBtn.textContent = next === "dark" ? "☀️" : "🌙";
});

document.getElementById("year").textContent = new Date().getFullYear();
