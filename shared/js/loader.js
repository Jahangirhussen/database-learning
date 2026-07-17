async function loadComponent(selector, path) {
  const el = document.querySelector(selector);
  if (!el) return;
  const res = await fetch(path);
  el.innerHTML = await res.text();
}

document.addEventListener("DOMContentLoaded", () => {
  const depth = document.body.dataset.depth || "0";
  const prefix = "../".repeat(Number(depth));
  loadComponent("#header", prefix + "shared/components/header.html");
  loadComponent("#footer", prefix + "shared/components/footer.html");
});
