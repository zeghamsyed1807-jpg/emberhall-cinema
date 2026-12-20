
document.addEventListener("DOMContentLoaded", () => {

  // SCROLL REVEAL

  const elements = document.querySelectorAll(
    ".movie-card, .experience-content, .experience-visual, .booking-banner-content, .section-heading, " +
    ".feedback-card, .about-block > div, .about-block > img, .about-stats > div, " +
    ".footer-brand, .footer-column, .footer-cta"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.12
    });

    elements.forEach(element => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  }

  // FLOATING EMBERS

  const particleContainer = document.getElementById("particles");

  if (particleContainer &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    for (let i = 0; i < 35; i++) {

      const particle = document.createElement("span");

      const size = Math.random() * 5 + 2;

      particle.style.cssText = `
        position:absolute;
        left:${Math.random() * 100}%;
        bottom:-20px;
        width:${size}px;
        height:${size}px;
        border-radius:50%;
        background:${Math.random() > .5 ? "#ff321f" : "#ffbd45"};
        box-shadow:0 0 12px currentColor;
        opacity:0;
        animation:particleFloat ${7 + Math.random() * 9}s linear infinite;
        animation-delay:${Math.random() * 10}s;
      `;

      particleContainer.appendChild(particle);
    }
  }

});
