
const movieDatabase = [
  {
    id: "dune",
    title: "DUNE: PART TWO",
    genre: "Sci-Fi",
    duration: "166 MIN",
    rating: "8.5",
    year: "2024",
    poster: "https://image.tmdb.org/t/p/w780/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against those who destroyed his family."
  },
  {
    id: "oppenheimer",
    title: "OPPENHEIMER",
    genre: "Drama",
    duration: "180 MIN",
    rating: "8.3",
    year: "2023",
    poster: "https://image.tmdb.org/t/p/w780/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
    description: "The story of J. Robert Oppenheimer and his role in the development of the atomic bomb."
  },
  {
    id: "interstellar",
    title: "INTERSTELLAR",
    genre: "Sci-Fi",
    duration: "169 MIN",
    rating: "8.7",
    year: "2014",
    poster: "https://image.tmdb.org/t/p/w780/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    description: "A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars."
  },
  {
    id: "joker",
    title: "JOKER",
    genre: "Thriller",
    duration: "122 MIN",
    rating: "8.3",
    year: "2019",
    poster: "https://image.tmdb.org/t/p/w780/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    description: "A troubled comedian descends into a world of chaos and transforms into a notorious figure."
  },
  {
    id: "batman",
    title: "THE BATMAN",
    genre: "Action",
    duration: "176 MIN",
    rating: "7.8",
    year: "2022",
    poster: "https://image.tmdb.org/t/p/w780/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    description: "Batman investigates corruption in Gotham City while pursuing a mysterious criminal."
  },
  {
    id: "tenet",
    title: "TENET",
    genre: "Action",
    duration: "150 MIN",
    rating: "7.3",
    year: "2020",
    poster: "https://image.tmdb.org/t/p/w780/k68nPLbIST6NP96JmTxmZijEvCA.jpg",
    description: "A secret agent enters a world of international espionage where time moves in unexpected directions."
  },
  {
    id: "prestige",
    title: "THE PRESTIGE",
    genre: "Thriller",
    duration: "130 MIN",
    rating: "8.5",
    year: "2006",
    poster: "https://image.tmdb.org/t/p/w780/Ag2B2KHKQPukjH7WutmgnnSNurZ.jpg",
    description: "Two rival magicians become obsessed with creating the ultimate illusion."
  },
  {
    id: "whiplash",
    title: "WHIPLASH",
    genre: "Drama",
    duration: "107 MIN",
    rating: "8.5",
    year: "2014",
    poster: "https://image.tmdb.org/t/p/w780/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    description: "A young drummer pushes himself to the limit under the demanding guidance of an instructor."
  },
  {
    id: "spider-verse",
    title: "SPIDER-MAN: ACROSS THE SPIDER-VERSE",
    genre: "Animation",
    duration: "140 MIN",
    rating: "8.6",
    year: "2023",
    poster: "https://image.tmdb.org/t/p/w780/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    description: "Miles Morales is drawn into a multiverse adventure alongside a new team of Spider-People."
  },
  {
    id: "top-gun-maverick",
    title: "TOP GUN: MAVERICK",
    genre: "Action",
    duration: "131 MIN",
    rating: "8.2",
    year: "2022",
    poster: "https://image.tmdb.org/t/p/w780/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
    description: "A veteran naval aviator returns to train a new generation of pilots for a demanding mission."
  },
  {
    id: "guardians-vol3",
    title: "GUARDIANS OF THE GALAXY VOL. 3",
    genre: "Adventure",
    duration: "150 MIN",
    rating: "7.9",
    year: "2023",
    poster: "https://image.tmdb.org/t/p/w780/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg",
    description: "The Guardians embark on a mission to protect one of their own and keep their found family together."
  },
  {
    id: "barbie",
    title: "BARBIE",
    genre: "Comedy",
    duration: "114 MIN",
    rating: "7.0",
    year: "2023",
    poster: "https://image.tmdb.org/t/p/w780/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
    description: "A journey beyond Barbieland leads Barbie and Ken to discover a world of new possibilities."
  },
  {
    id: "mad-max-fury-road",
    title: "MAD MAX: FURY ROAD",
    genre: "Action",
    duration: "120 MIN",
    rating: "8.1",
    year: "2015",
    poster: "https://image.tmdb.org/t/p/w780/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
    description: "In a harsh desert wasteland, Max joins Furiosa in a high-speed escape from a powerful warlord."
  },
  {
    id: "the-dark-knight",
    title: "THE DARK KNIGHT",
    genre: "Action",
    duration: "152 MIN",
    rating: "9.0",
    year: "2008",
    poster: "https://image.tmdb.org/t/p/w780/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description: "Batman faces a criminal mastermind whose attacks threaten to plunge Gotham into chaos."
  },
  {
    id: "the-wild-robot",
    title: "THE WILD ROBOT",
    genre: "Animation",
    duration: "102 MIN",
    rating: "8.2",
    year: "2024",
    poster: "https://image.tmdb.org/t/p/w780/wTnV3PCVW5O92JMrFvvrRcV39RU.jpg",
    description: "A robot stranded in the wilderness learns to adapt and care for an unexpected young companion."
  },
  {
    id: "everything-everywhere",
    title: "EVERYTHING EVERYWHERE ALL AT ONCE",
    genre: "Sci-Fi",
    duration: "140 MIN",
    rating: "7.8",
    year: "2022",
    poster: "https://image.tmdb.org/t/p/w780/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg",
    description: "An overwhelmed laundromat owner discovers she may be the key to saving the multiverse."
  }
];

const weeklyShowtimes = [
  ["11:30 AM", "02:45 PM", "06:00 PM", "09:15 PM"],
  ["12:15 PM", "03:30 PM", "06:45 PM", "10:00 PM"],
  ["10:45 AM", "02:00 PM", "05:15 PM", "08:30 PM"],
  ["11:00 AM", "02:15 PM", "05:30 PM", "08:45 PM"],
  ["12:00 PM", "03:15 PM", "06:30 PM", "09:45 PM"],
  ["10:30 AM", "01:45 PM", "05:00 PM", "08:15 PM"],
  ["11:45 AM", "03:00 PM", "06:15 PM", "09:30 PM"]
];

function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getDateLabel(date) {
  return new Intl.DateTimeFormat("en-PK", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

function getShowtimesForDate(movie, date) {
  const movieOffset = [...movie.id].reduce(
    (total, character) => total + character.charCodeAt(0),
    0
  ) % weeklyShowtimes.length;
  const times = weeklyShowtimes[
    (date.getDay() + movieOffset) % weeklyShowtimes.length
  ];

  if (getDateKey(date) !== getDateKey(new Date())) return times;

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  return times.filter(time => {
    const [clock, period] = time.split(" ");
    let [hour, minute] = clock.split(":").map(Number);
    if (period === "PM" && hour !== 12) hour += 12;
    if (period === "AM" && hour === 12) hour = 0;
    return hour * 60 + minute > currentMinutes;
  });
}

function openMovie(id, time) {
  const movie = movieDatabase.find(item => item.id === id);
  if (!movie) return;

  const today = new Date();
  sessionStorage.setItem("eh_movie", JSON.stringify(movie));
  sessionStorage.setItem("eh_time", time || "06:00 PM");
  sessionStorage.setItem("eh_date", getDateKey(today));
  sessionStorage.setItem("eh_date_label", getDateLabel(today));
  window.location.href = "movie_details.html";
}

document.addEventListener("DOMContentLoaded", () => {

  // MOVIE CATALOG

  const grid = document.getElementById("catalogGrid");

  if (grid) {
    const search = document.getElementById("movieSearch");
    const genre = document.getElementById("genreFilter");
    const empty = document.getElementById("emptyMessage");

    function renderMovies() {
      const query = search.value.trim().toLowerCase();
      const selectedGenre = genre.value;

      const filtered = movieDatabase.filter(movie => {
        const matchesName = movie.title.toLowerCase().includes(query);
        const matchesGenre =
          selectedGenre === "all" || movie.genre === selectedGenre;
        return matchesName && matchesGenre;
      });

      grid.innerHTML = filtered.map(movie => `
        <a class="catalog-card" href="movie_details.html?id=${encodeURIComponent(movie.id)}">
          <img src="${movie.poster}" alt="${movie.title}" loading="lazy">
          <div class="details">
            <h3>${movie.title}</h3>
            <p>${movie.genre} · ${movie.duration} · ★ ${movie.rating}</p>
            <span class="card-cta">OPEN MOVIE ↗</span>
          </div>
        </a>
      `).join("");

      empty.hidden = filtered.length !== 0;
    }

    search.addEventListener("input", renderMovies);
    genre.addEventListener("change", renderMovies);
    renderMovies();
  }

  // MOVIE DETAILS

  const detailTitle = document.getElementById("detailTitle");

  if (detailTitle) {
    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    let movie = movieDatabase.find(item => item.id === id);

    if (!movie) {
      try {
        movie = JSON.parse(sessionStorage.getItem("eh_movie"));
      } catch (_) {}
    }

    if (movie) {
      sessionStorage.setItem("eh_movie", JSON.stringify(movie));

      document.getElementById("detailTitle").textContent = movie.title;
      document.getElementById("detailPoster").src = movie.poster;
      document.getElementById("detailPoster").alt = movie.title;
      document.getElementById("detailMeta").textContent =
        `${movie.genre} · ${movie.year} · ${movie.duration}`;
      document.getElementById("detailDescription").textContent =
        movie.description;
      document.getElementById("detailRating").textContent =
        `★ ${movie.rating} / 10`;

      const datesContainer = document.getElementById("showDates");
      const timesContainer = document.getElementById("showtimes");
      const bookMovie = document.getElementById("bookMovie");
      const today = new Date();
      const availableDates = Array.from({ length: 7 }, (_, offset) =>
        new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset)
      );
      const storedDate = sessionStorage.getItem("eh_date");
      const activeDate = availableDates.find(
        date => getDateKey(date) === storedDate
      ) || availableDates[0];
      const savedTime = storedDate === getDateKey(activeDate)
        ? sessionStorage.getItem("eh_time")
        : null;
      const dateButtons = availableDates.map(date => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "date-option";
        button.dataset.date = getDateKey(date);
        button.setAttribute("aria-label", getDateLabel(date));

        const weekday = document.createElement("span");
        weekday.textContent = new Intl.DateTimeFormat("en-PK", {
          weekday: "short"
        }).format(date);
        const day = document.createElement("strong");
        day.textContent = String(date.getDate());
        const month = document.createElement("small");
        month.textContent = new Intl.DateTimeFormat("en-PK", {
          month: "short"
        }).format(date);
        button.append(weekday, day, month);
        datesContainer.appendChild(button);
        return button;
      });

      function selectDate(date, preferredTime) {
        const dateKey = getDateKey(date);
        dateButtons.forEach(button => {
          const selected = button.dataset.date === dateKey;
          button.classList.toggle("selected", selected);
          button.setAttribute("aria-pressed", String(selected));
        });

        sessionStorage.setItem("eh_date", dateKey);
        sessionStorage.setItem("eh_date_label", getDateLabel(date));

        const availableTimes = getShowtimesForDate(movie, date);
        timesContainer.replaceChildren();
        if (!availableTimes.length) {
          const noShows = document.createElement("p");
          noShows.className = "schedule-note";
          noShows.textContent =
            "No remaining sample shows today. Choose another date.";
          timesContainer.appendChild(noShows);
          sessionStorage.removeItem("eh_time");
          bookMovie.setAttribute("aria-disabled", "true");
          bookMovie.classList.add("is-disabled");
          return;
        }

        const selectedTime = availableTimes.includes(preferredTime)
          ? preferredTime
          : availableTimes[0];
        bookMovie.removeAttribute("aria-disabled");
        bookMovie.classList.remove("is-disabled");

        availableTimes.forEach(time => {
          const button = document.createElement("button");
          button.type = "button";
          button.dataset.time = time;
          button.textContent = time;
          button.classList.toggle("selected", time === selectedTime);
          button.setAttribute("aria-pressed", String(time === selectedTime));
          button.addEventListener("click", () => {
            timesContainer.querySelectorAll("button").forEach(item => {
              const selected = item === button;
              item.classList.toggle("selected", selected);
              item.setAttribute("aria-pressed", String(selected));
            });
            sessionStorage.setItem("eh_time", time);
          });
          timesContainer.appendChild(button);
        });

        sessionStorage.setItem("eh_time", selectedTime);
      }

      dateButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
          selectDate(availableDates[index], null);
        });
      });

      selectDate(activeDate, savedTime);

      bookMovie.addEventListener("click", event => {
        if (!sessionStorage.getItem("eh_time")) {
          event.preventDefault();
          return;
        }
        sessionStorage.setItem("eh_movie", JSON.stringify(movie));
      });

    } else {
      detailTitle.textContent = "MOVIE NOT FOUND";
      document.getElementById("detailDescription").textContent =
        "Please return to the movie collection and choose a movie.";
      document.getElementById("bookMovie").hidden = true;
    }
  }
});
