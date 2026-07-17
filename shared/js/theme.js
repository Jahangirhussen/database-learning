document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "theme-toggle") {
    document.body.classList.toggle("light");
    localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
  }
});

if (localStorage.getItem("theme") === "light") {
  document.addEventListener("DOMContentLoaded", () => document.body.classList.add("light"));
}
