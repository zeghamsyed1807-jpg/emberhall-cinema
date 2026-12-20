/* ==========================================================
   TRAILER BUTTON — har movie card par khud lag jata hai
   Har page mein lagao: <script src="trailer.js"></script>
   ========================================================== */
(function () {
  "use strict";

  var TRAILERS = {
    "dune": "Way9Dexny3w",
    "oppenheimer": "uYPbbksJxIg",
    "interstellar": "zSWdZVtXT7E",
    "spider-verse": "cqGjhVJWtEg",
    "top-gun-maverick": "giXco2jaZ_4",
    "guardians-vol3": "u3V5KDHRQvk"
  };

  function initialize() {
  var css = document.createElement("style");
  css.textContent = [
    ".trailer-btn{display:inline-flex;align-items:center;gap:7px;margin-top:9px;background:rgba(5,5,8,.72);color:#f5c518;border:1px solid rgba(245,197,24,.65);border-radius:999px;padding:8px 17px;font:inherit;font-size:12px;font-weight:800;letter-spacing:1.4px;cursor:pointer;backdrop-filter:blur(6px);transition:.25s}",
    ".trailer-btn:hover{background:#f5c518;color:#050508;transform:translateY(-2px)}",
    "#trailer-modal{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(3,3,6,.88);backdrop-filter:blur(10px);opacity:0;pointer-events:none;transition:opacity .3s ease}",
    "#trailer-modal.open{opacity:1;pointer-events:auto}",
    ".tm-box{width:min(920px,100%);background:#0b0b11;border:1px solid rgba(245,197,24,.35);border-radius:20px;overflow:hidden;box-shadow:0 34px 90px -20px rgba(0,0,0,.9),0 0 70px -28px rgba(245,197,24,.5);transform:translateY(14px) scale(.98);transition:transform .35s cubic-bezier(.22,1,.36,1)}",
    "#trailer-modal.open .tm-box{transform:none}",
    ".tm-head{display:flex;align-items:center;padding:14px 18px;color:#fff;font-weight:800;letter-spacing:.5px}",
    ".tm-close{margin-left:auto;background:none;border:0;color:#9a9aa5;font-size:21px;cursor:pointer}",
    ".tm-close:hover{color:#f5c518}",
    ".tm-frame{aspect-ratio:16/9;background:#000}",
    ".tm-frame iframe{width:100%;height:100%;border:0;display:block}"
  ].join("\n");
  document.head.appendChild(css);

  var modal = document.createElement("div");
  modal.id = "trailer-modal";
  modal.innerHTML =
    "<div class='tm-box'><div class='tm-head'><span class='tm-title'>TRAILER</span>" +
    "<button class='tm-close' aria-label='Band karo'>✕</button></div>" +
    "<div class='tm-frame'></div></div>";
  document.body.appendChild(modal);

  var frame = modal.querySelector(".tm-frame");
  var title = modal.querySelector(".tm-title");

  function openTrailer(name, youtubeId) {
    title.textContent = name.toUpperCase() + " — TRAILER";
    frame.innerHTML =
      "<iframe src='https://www.youtube-nocookie.com/embed/" + youtubeId +
      "?autoplay=1&rel=0' title='" + name.replace(/'/g, "&apos;") + " trailer' " +
      "allow='autoplay; encrypted-media; picture-in-picture; fullscreen' referrerpolicy='strict-origin-when-cross-origin'></iframe>";
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    modal.querySelector(".tm-close").focus();
  }
  function closeTrailer() {
    modal.classList.remove("open");
    frame.innerHTML = "";
    document.body.style.overflow = "";
  }
  modal.querySelector(".tm-close").addEventListener("click", closeTrailer);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeTrailer(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeTrailer(); });

  function addTrailerButtons() {
    document.querySelectorAll(".movie-card").forEach(function (card) {
      if (card.querySelector(".trailer-btn")) return;

      var link = card.querySelector("a[href*='movie_details.html?id=']");
      if (!link) return;

      var href = link.getAttribute("href");
      var match = href.match(/[?&]id=([^&#]+)/);
      var id = match ? decodeURIComponent(match[1]) : "";
      if (!TRAILERS[id]) return;

      var nameEl = card.querySelector(".movie-info h3, .movie-info h4, h3");
      var name = nameEl ? nameEl.textContent.trim() : "Movie";

      var btn = document.createElement("button");
      btn.className = "trailer-btn";
      btn.type = "button";
      btn.textContent = "▶ TRAILER";
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        openTrailer(name, TRAILERS[id]);
      });

      var overlay = card.querySelector(".poster-overlay");
      (overlay || card).appendChild(btn);
    });

    document.querySelectorAll(".catalog-card").forEach(function (card) {
      if (card.querySelector(".trailer-btn")) return;

      var href = card.getAttribute("href") || "";
      var match = href.match(/[?&]id=([^&#]+)/);
      var id = match ? decodeURIComponent(match[1]) : "";
      if (!TRAILERS[id]) return;

      var nameEl = card.querySelector("h3");
      var name = nameEl ? nameEl.textContent.trim() : "Movie";
      var btn = document.createElement("span");
      btn.className = "trailer-btn";
      btn.setAttribute("role", "button");
      btn.setAttribute("tabindex", "0");
      btn.textContent = "▶ TRAILER";

      function openFromCatalog(e) {
        e.preventDefault();
        e.stopPropagation();
        openTrailer(name, TRAILERS[id]);
      }

      btn.addEventListener("click", openFromCatalog);
      btn.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") openFromCatalog(e);
      });

      var details = card.querySelector(".details");
      (details || card).appendChild(btn);
    });
  }

  addTrailerButtons();

  if ("MutationObserver" in window) {
    var observer = new MutationObserver(addTrailerButtons);
    observer.observe(document.body, { childList: true, subtree: true });
  }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();