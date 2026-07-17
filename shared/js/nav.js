document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "nav-toggle") {
    const nav = document.getElementById("main-nav");
    if (nav) nav.classList.toggle("open");
  } else if (!e.target.closest("#main-nav") && !e.target.closest("#nav-toggle")) {
    const nav = document.getElementById("main-nav");
    if (nav) nav.classList.remove("open");
  }
});
