

let header = document.querySelector("#main-header");
let navbar = document.querySelector(".navbar");
let menuIcon = document.querySelector("#menu-icon");
let homeActive = document.querySelector(".home-active");

menuIcon.onclick = () => {
  navbar.classList.toggle("active");
}

window.onscroll = () => {
  navbar.classList.remove("active");
}

window.addEventListener('scroll', () => {
  if (window.scrollY > 0) {
    header.classList.add("bg-[var(--bg-color)]", "shadow-[0_0_4px_rgb(14_55_54/15%)]");
    header.querySelector(".logo").classList.add("text-[var(--text-color)]");
    menuIcon.querySelector("i").classList.add("text-[var(--text-color)]");
    homeActive.classList.remove("after:w-full");
  } else {
    header.classList.remove("bg-[var(--bg-color)]", "shadow-[0_0_4px_rgb(14_55_54/15%)]");
    header.querySelector(".logo").classList.remove("text-[var(--text-color)]");
    menuIcon.querySelector("i").classList.remove("text-[var(--text-color)]");
    homeActive.classList.add("after:w-full");
  }
});
