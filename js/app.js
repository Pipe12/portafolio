const year = (document.getElementById("year").textContent =
  new Date().getFullYear());

const links = document.querySelectorAll(".main-nav__link");
// solo las secciones que tienen enlace en el menú (#quote queda por fuera)
const sections = [...document.querySelectorAll("section[id]")].filter(
  (section) => document.querySelector(`.main-nav__link[href="#${section.id}"]`),
);
const firstHref = `#${sections[0].id}`;

// enlace que se marca estando arriba del todo; en la primera carga, ninguno
let topHref = null;

const getCurrentHref = () => {
  if (window.scrollY === 0) return topHref;

  // la última sección puede ser muy corta para llegar hasta el header
  const { scrollHeight } = document.documentElement;
  if (window.innerHeight + window.scrollY >= scrollHeight - 2) {
    return `#${sections[sections.length - 1].id}`;
  }

  // la última sección cuyo inicio ya llegó al borde inferior del header
  const offset =
    parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) ||
    document.querySelector(".header").offsetHeight;
  const passed = sections.filter(
    (section) => section.getBoundingClientRect().top <= offset + 2,
  );

  return passed.length ? `#${passed[passed.length - 1].id}` : null;
};

const updateActiveLink = () => {
  const currentHref = getCurrentHref();

  links.forEach((link) => {
    const isActive = link.getAttribute("href") === currentHref;
    link.classList.toggle("main-nav__link--active", isActive);
  });
};

// la primera sección ya está arriba, así que su clic casi no genera scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", () => {
    topHref = anchor.getAttribute("href") === firstHref ? firstHref : null;
    updateActiveLink();
  });
});

// popovertarget solo funciona en botones: los enlaces cierran el menú desde aquí
const menu = document.getElementById("main-menu");
const closeMenu = () => {
  if (menu.matches(":popover-open")) menu.hidePopover();
};
links.forEach((link) => link.addEventListener("click", closeMenu));
// evita que quede abierto al pasar a escritorio
window.matchMedia("(min-width: 891px)").addEventListener("change", closeMenu);

window.addEventListener("scroll", updateActiveLink, { passive: true });
window.addEventListener("resize", updateActiveLink);
updateActiveLink();
