
document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION

  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      navigation.classList.toggle("open");
      menuToggle.textContent =
        navigation.classList.contains("open") ? "✕" : "☰";
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuToggle.textContent = "☰";
      });
    });
  }

  // CINEMATIC LOADER

  const loader = document.getElementById("loader");

  if (loader) {
    window.addEventListener("load", () => {
      setTimeout(() => {
        loader.classList.add("loader-hidden");
        setTimeout(() => loader.remove(), 700);
      }, 600);
    });

    // Safety fallback
    setTimeout(() => {
      if (loader.isConnected) {
        loader.classList.add("loader-hidden");
        setTimeout(() => loader.remove(), 700);
      }
    }, 3500);
  }

  // CUSTOM CURSOR GLOW

  const glow = document.getElementById("cursorGlow");

  if (glow && window.matchMedia("(hover:hover)").matches) {
    document.addEventListener("mousemove", event => {
      glow.style.left = event.clientX + "px";
      glow.style.top = event.clientY + "px";
    });
  } else if (glow) {
    glow.remove();
  }

  // MOVIE CARD 3D TILT

  if (window.matchMedia("(hover:hover)").matches) {
    document.querySelectorAll(".movie-card").forEach(card => {

      card.addEventListener("mousemove", event => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 35;
        const rotateY = (x - centerX) / 35;

        card.style.transform =
          `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;

        card.style.setProperty("--mx", x + "px");
        card.style.setProperty("--my", y + "px");
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });

    });
  }

});
