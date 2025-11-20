// Effet compteur
const counters = document.querySelectorAll(".counter");

const speed = 200; // plus petit = plus rapide

const animateCounters = () => {
  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute("data-target");
      const count = +counter.innerText;
      const increment = target / speed;

      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  });
};

// Lancer les compteurs quand la section est visible
const statsSection = document.querySelector(".stats-section");
let started = false;
window.addEventListener("scroll", () => {
  const sectionTop = statsSection.getBoundingClientRect().top;
  if (sectionTop < window.innerHeight - 100 && !started) {
    animateCounters();
    started = true;
  }
});

// Changer la couleur de la navbar au scroll
window.addEventListener("scroll", () => {
  const nav = document.getElementById("mainNav");
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});
