document.getElementById("year").textContent = new Date().getFullYear();
const manuBtn = document.querySelector(".manu-bar");
const navManu = document.querySelector(".side-bar");

manuBtn.addEventListener("click", () => {
  const isOpen = navManu.classList.toggle("open");
  manuBtn.classList.toggle("active", isOpen);
  manuBtn.setAttribute("aria-expanded", String(isOpen));
});

navManu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navManu.classList.remove("open");
    manuBtn.classList.remove("active");
    manuBtn.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("click", (e) => {
  if (!manuBtn.contains(e.target) && !navManu.contains(e.target)) {
    navManu.classList.remove("open");
    manuBtn.classList.remove("active");
    manuBtn.setAttribute("aria-expanded", "false");
  }
});