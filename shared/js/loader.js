async function loadComponent(selector, path, prefix) {
  const el = document.querySelector(selector);
  if (!el) return;
  const res = await fetch(path);
  el.innerHTML = await res.text();
  el.querySelectorAll("a[href^='/']").forEach((a) => {
    const href = a.getAttribute("href");
    a.setAttribute("href", prefix + href.slice(1));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const depth = document.body.dataset.depth || "0";
  const prefix = "../".repeat(Number(depth));
  loadComponent("#header", prefix + "shared/components/header.html", prefix);
  loadComponent("#footer", prefix + "shared/components/footer.html", prefix);
});
