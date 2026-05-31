const revealElements = document.querySelectorAll(
    ".modalidade-card, .beneficio-card, .plano-card, .cta-container"
);

const revealOnScroll = () => {

    const triggerBottom =
        window.innerHeight * 0.85;

    revealElements.forEach((element) => {

        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < triggerBottom) {
            element.classList.add("active");
        }

    });

};

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});

const menuBtn =
    document.querySelector(".menu-mobile-btn");

const navbar =
    document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

});

const heroGlow =
  document.querySelector(".hero-glow");

window.addEventListener("mousemove", (e) => {

  const x =
    (window.innerWidth / 2 - e.clientX) / 40;

  const y =
    (window.innerHeight / 2 - e.clientY) / 40;

  heroGlow.style.transform =
    `translate(${x}px, ${y}px)`;

});

