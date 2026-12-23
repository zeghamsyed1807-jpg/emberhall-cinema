/* ==========================================================
   EMBERHALL — Bat Assistant
   Premium cinema concierge for every EmberHall page.
   Add with: <script src="chatbot.js" defer></script>
   All visible copy is in English. The matcher also understands
   common Roman Urdu questions and always replies in English.
   ========================================================== */
(function () {
  "use strict";
  if (window.EmberChatbot) return;

  var MOVIES = [
    { id: "dune", title: "Dune: Part Two", genre: "Sci-Fi / Adventure", rating: "8.5", runtime: "166 min", note: "A huge desert epic with thunderous sound and sweeping visuals.", showtime: "7:00 PM" },
    { id: "oppenheimer", title: "Oppenheimer", genre: "Drama / History", rating: "8.3", runtime: "180 min", note: "A tense, powerful character drama about the creation of the atomic bomb.", showtime: "4:00 PM" },
    { id: "interstellar", title: "Interstellar", genre: "Sci-Fi / Drama", rating: "8.7", runtime: "169 min", note: "An emotional journey through space, time, gravity and family.", showtime: "9:45 PM" },
    { id: "spider-verse", title: "Spider-Man: Across the Spider-Verse", genre: "Animation / Action", rating: "8.6", runtime: "140 min", note: "A colourful animated adventure that is great for families and superhero fans.", showtime: "See the movie page for today's time" },
    { id: "top-gun-maverick", title: "Top Gun: Maverick", genre: "Action / Drama", rating: "8.2", runtime: "131 min", note: "High-speed jets, big emotion and some of the best flying scenes ever filmed.", showtime: "See the movie page for today's time" },
    { id: "guardians-vol3", title: "Guardians of the Galaxy Vol. 3", genre: "Adventure / Sci-Fi", rating: "7.9", runtime: "150 min", note: "Funny, heartfelt and packed with cosmic action and music.", showtime: "See the movie page for today's time" }
  ];

  function movieList() {
    return MOVIES.map(function (m) {
      return "• <strong>" + m.title + "</strong> — " + m.genre + " · ★ " + m.rating + " · " + m.runtime;
    }).join("<br>");
  }
  function movieReply(m) {
    return "<strong>" + m.title + "</strong><br>" + m.genre + " · ★ " + m.rating + " · " + m.runtime +
      "<br>" + m.note + "<br><span class=\"bc-dim\">Showtime: " + m.showtime + ". Please confirm the latest time on the film page before booking.</span>";
  }
  function movieAction(m) { return [{ label: "Open " + m.title.split(":")[0], href: "movie_details.html?id=" + m.id }, { label: "Book seats", href: "seat-selection.html" }]; }

  var A = {
    movies: [{ label: "Browse movies", href: "movies.html" }, { label: "Book seats", href: "seat-selection.html" }],
    book: [{ label: "Choose a film", href: "movies.html" }, { label: "Open 3D seats", href: "seat-selection.html" }],
    signin: [{ label: "Sign in", action: "signin" }, { label: "Browse movies", href: "movies.html" }],
    home: [{ label: "Home", href: "index.html" }, { label: "Browse movies", href: "movies.html" }]
  };

  /* Each intent: phrases are matched on word boundaries and scored.
     Longer, more specific phrases win over short generic words. */
  var INTENTS = [
    { id: "greeting", words: ["hello", "hi", "hey", "salam", "assalam", "assalamualaikum", "aoa", "good morning", "good evening", "good afternoon"],
      reply: "Welcome to <strong>EmberHall</strong>. I can help with films, showtimes, prices, seats, snacks, login, payment and your QR ticket. What would you like to do?", actions: A.movies },
    { id: "thanks", words: ["thanks", "thank you", "shukriya", "great", "awesome", "perfect", "nice", "good job"],
      reply: "You're welcome. Gotham is safe, the screen is glowing, and your seat is waiting. Enjoy the movie!", actions: A.book },
    { id: "bye", words: ["bye", "goodbye", "see you", "allah hafiz", "khuda hafiz"],
      reply: "See you at EmberHall. May your popcorn stay warm and your seat be perfectly centred.", actions: A.home },
    { id: "who", words: ["who are you", "your name", "batman", "gotham", "dark knight", "bat assistant", "tum kon", "kaun ho"],
      reply: "I am the <strong>Bat Assistant</strong>, EmberHall's cinema concierge. I do not fight crime between shows, but I can find your film, explain prices, guide your booking and rescue a lost QR ticket.", actions: A.movies },
    { id: "help", words: ["help", "madad", "problem", "issue", "masla", "not working", "error", "stuck", "support", "what can you do"],
      reply: "Tell me what is stuck and I will guide you. I can solve questions about:<br>• Films, ratings and showtimes<br>• Ticket and snack prices<br>• Booking and 3D seat selection<br>• Sign-in, sign-up and passwords<br>• Payment, QR receipts and refunds<br>• Location, hours, parking and family visits", actions: A.movies },

    { id: "dune", words: ["dune", "paul atreides", "arrakis"], reply: movieReply(MOVIES[0]), actions: movieAction(MOVIES[0]) },
    { id: "oppenheimer", words: ["oppenheimer", "atomic bomb", "nolan drama"], reply: movieReply(MOVIES[1]), actions: movieAction(MOVIES[1]) },
    { id: "interstellar", words: ["interstellar", "cooper", "gargantua", "space movie"], reply: movieReply(MOVIES[2]), actions: movieAction(MOVIES[2]) },
    { id: "spider", words: ["spider verse", "spiderverse", "spider man", "spiderman", "miles morales"], reply: movieReply(MOVIES[3]), actions: movieAction(MOVIES[3]) },
    { id: "topgun", words: ["top gun", "maverick", "tom cruise"], reply: movieReply(MOVIES[4]), actions: movieAction(MOVIES[4]) },
    { id: "guardians", words: ["guardians", "galaxy vol", "star lord", "rocket raccoon"], reply: movieReply(MOVIES[5]), actions: movieAction(MOVIES[5]) },

    { id: "movies", words: ["movies", "movie list", "films", "now showing", "what is showing", "which movie", "konsi movie", "konsi film", "aaj konsi", "available movies", "movie hai"],
      reply: "Now showing at EmberHall:<br>" + movieList() + "<br><span class=\"bc-dim\">Tap a poster on the website, or open the Movies page, to see details and showtimes.</span>", actions: A.movies },
    { id: "recommend", words: ["recommend", "suggest", "best movie", "best film", "what should i watch", "konsi dekhun", "achi movie", "top rated", "highest rated"],
      reply: "My first pick is <strong>Interstellar</strong> (★ 8.7) for emotion and spectacle. Choose <strong>Dune: Part Two</strong> for the biggest screen-and-sound experience, <strong>Spider-Verse</strong> for family fun, and <strong>Top Gun: Maverick</strong> for pure adrenaline.", actions: [{ label: "Open Interstellar", href: "movie_details.html?id=interstellar" }, { label: "Browse all films", href: "movies.html" }] },
    { id: "genre-action", words: ["action movie", "action film", "thriller", "adrenaline"],
      reply: "For action, start with <strong>Top Gun: Maverick</strong> (★ 8.2). <strong>Dune: Part Two</strong> and <strong>Guardians Vol. 3</strong> also deliver huge set pieces.", actions: A.movies },
    { id: "genre-scifi", words: ["sci fi", "science fiction", "space film", "future movie"],
      reply: "For sci-fi, <strong>Interstellar</strong> is the emotional masterpiece and <strong>Dune: Part Two</strong> is the grand epic. Both deserve the biggest screen you can get.", actions: A.movies },
    { id: "genre-family", words: ["family movie", "kids movie", "children", "bachon", "bachay", "family film", "animated", "animation"],
      reply: "<strong>Spider-Man: Across the Spider-Verse</strong> is the best family choice: bright, funny and exciting. <strong>Guardians Vol. 3</strong> is also fun for older children, with some emotional scenes.", actions: [{ label: "Open Spider-Verse", href: "movie_details.html?id=spider-verse" }, { label: "Browse movies", href: "movies.html" }] },
    { id: "genre-drama", words: ["drama", "emotional movie", "serious film", "history movie"],
      reply: "For drama, choose <strong>Oppenheimer</strong> for intensity and history, or <strong>Interstellar</strong> if you want emotion with a science-fiction story.", actions: A.movies },
    { id: "rating", words: ["rating", "ratings", "imdb", "stars", "score"],
      reply: "Current EmberHall ratings:<br>" + MOVIES.map(function (m) { return "• " + m.title + " — ★ " + m.rating; }).join("<br>"), actions: A.movies },
    { id: "runtime", words: ["runtime", "duration", "how long", "kitni lambi", "length of movie", "movie length"],
      reply: "Runtimes:<br>" + MOVIES.map(function (m) { return "• " + m.title + " — " + m.runtime; }).join("<br>") + "<br><span class=\"bc-dim\">Please arrive a little early for entry and snacks.</span>", actions: A.movies },

    { id: "showtimes", words: ["showtime", "showtimes", "timing", "timings", "movie time", "what time", "kab hai", "kab chalegi", "schedule", "shows today", "aaj ka show"],
      reply: "Today's headline showtimes:<br>• <strong>Oppenheimer</strong> — 4:00 PM<br>• <strong>Dune: Part Two</strong> — 7:00 PM<br>• <strong>Interstellar</strong> — 9:45 PM<br><span class=\"bc-dim\">Spider-Verse, Top Gun: Maverick and Guardians Vol. 3 times are shown on their film pages. Always confirm the latest time before booking, as schedules can change.</span>", actions: A.movies },
    { id: "prices", words: ["price", "prices", "ticket price", "ticket kitne", "kitne ka", "kitna hai", "rate", "rates", "cost", "paisa", "charges", "how much"],
      reply: "Ticket prices:<br>• <strong>Silver</strong> — PKR 700<br>• <strong>Gold</strong> — PKR 1,100<br>• <strong>Platinum</strong> — PKR 1,600<br><span class=\"bc-dim\">Snacks are added separately during booking. The total updates live as you select seats and snacks.</span>", actions: A.book },
    { id: "snacks", words: ["snack", "snacks", "popcorn", "drink", "combo", "khana", "food", "nachos", "beverage"],
      reply: "Snack menu:<br>• <strong>Classic Popcorn</strong> — PKR 500<br>• <strong>Chilled Drink</strong> — PKR 300<br>• <strong>Popcorn + Drink Combo</strong> — PKR 700<br><span class=\"bc-dim\">Choose quantities on the seat-selection page and they will be added to your total and receipt.</span>", actions: A.book },
    { id: "booking", words: ["book", "booking", "reserve", "ticket buy", "buy ticket", "seats book", "book karo", "ticket chahiye", "how to book"],
      reply: "Booking is easy:<br>1. Open <strong>Movies</strong> and tap a poster.<br>2. Choose your showtime.<br>3. Pick seats in the 3D auditorium.<br>4. Add snacks if you like.<br>5. Sign in, choose payment, and press <strong>CONFIRM BOOKING</strong>.<br>Your QR receipt will appear and can be saved as a PNG.", actions: A.book },
    { id: "seats", words: ["seat", "seats", "3d seat", "seat map", "choose seat", "best seat", "seat number", "auditorium"],
      reply: "The seat page shows a <strong>3D auditorium</strong>. Drag to look around, scroll or pinch to zoom, and tap the seats you want. Silver is PKR 700, Gold PKR 1,100 and Platinum PKR 1,600. For the classic cinema sweet spot, choose centre seats a little behind the middle rows.", actions: A.book },
    { id: "occupied", words: ["occupied", "seat taken", "seat unavailable", "grey seat", "already booked", "seat nahi mil"],
      reply: "Occupied seats are already taken and cannot be selected. Choose another glowing available seat, or try a different showtime if the centre is full. Refresh the page if a seat looks stuck after someone else books it.", actions: A.book },

    { id: "login", words: ["login", "log in", "sign in", "signin", "account access", "login nahi", "sign nahi"],
      reply: "Tap <strong>SIGN IN</strong> in the header, enter the email and password you registered with, and press Sign In. After login, the header shows your name. You must be signed in before confirming a booking, so your ticket is saved under your name.", actions: A.signin },
    { id: "signup", words: ["sign up", "signup", "create account", "register", "new account", "account banana", "account banao"],
      reply: "Tap <strong>SIGN IN</strong>, choose <strong>Create account</strong>, then enter your name, email and a password of at least 6 characters. Once created, you can sign in and book tickets under your own name.", actions: A.signin },
    { id: "password", words: ["forgot password", "password bhool", "reset password", "password reset", "wrong password", "password nahi"],
      reply: "First check Caps Lock and make sure you are using the same email you registered with. If the password is still not accepted, use the password-reset option on the sign-in screen if it is available, or contact EmberHall support with your account email. Never share your password with anyone, including support.", actions: A.signin },
    { id: "logout", words: ["logout", "log out", "sign out"],
      reply: "When you are signed in, your name appears in the header. Use the Logout option beside it, especially on a shared phone or computer.", actions: A.home },
    { id: "email-confirm", words: ["confirm email", "email confirmation", "verification email", "verify email", "email nahi aya", "confirmation link"],
      reply: "If a confirmation email is required, open the newest EmberHall/Supabase email and tap its confirmation link; it should return you to the EmberHall website. Check Spam/Promotions if it is missing, and wait a little before requesting another email so you do not hit the email limit.", actions: A.signin },

    { id: "payment", words: ["payment", "pay", "jazzcash", "easypaisa", "easy paisa", "card payment", "debit card", "credit card", "qr payment", "pay at counter", "payment method"],
      reply: "At checkout you can choose <strong>JazzCash, Easypaisa, Debit/Credit Card, QR Payment</strong> or <strong>Pay at Counter</strong>. Please note: online payment on this demo website is not connected to a real payment gateway yet, so no money is taken online. Pay at Counter is the safe option until real merchant payment is enabled.", actions: A.book },
    { id: "receipt", words: ["receipt", "qr code", "qr ticket", "ticket download", "download ticket", "save ticket", "receipt save", "ticket scan", "scan qr"],
      reply: "After booking, a receipt card appears with your film, showtime, seats, total and a <strong>QR code</strong>. The PNG receipt downloads automatically, and there is also a <strong>Download Receipt</strong> button. Scan the QR code with a phone camera to open your ticket and see the 3D seat map with your seat numbers highlighted.", actions: A.book },
    { id: "lost-ticket", words: ["lost ticket", "ticket kho", "receipt nahi", "booking id", "find my booking", "my booking", "meri booking"],
      reply: "Check your Downloads folder for the EmberHall PNG receipt, and keep the Ticket ID safe. If you still have the QR image, scan it to reopen the ticket. If the receipt is lost, contact EmberHall support with your account email, film, showtime and seat numbers so the booking can be found in the admin panel.", actions: A.signin },
    { id: "cancel", words: ["cancel", "cancellation", "refund", "money back", "ticket cancel", "booking cancel", "paisa wapas"],
      reply: "For a cancellation or refund, contact EmberHall support as early as possible with your Ticket ID, account email, film and showtime. Refund eligibility depends on how close the show is and whether payment was made at the counter or through a future online gateway. Do not share card or wallet PINs with anyone.", actions: A.home },
    { id: "change-booking", words: ["change booking", "change seat", "change showtime", "reschedule", "seat change", "time change"],
      reply: "Seat or showtime changes are handled by support/admin so the original seats can be released correctly. Send your Ticket ID, current seats and the new showtime you want. If the new seats cost more, the difference may need to be paid at the counter.", actions: A.home },

    { id: "location", words: ["location", "address", "where are you", "kahan hai", "cinema kahan", "directions", "map"],
      reply: "EmberHall's exact street address should be confirmed on the About page or with support before you travel, as this demo site does not publish a verified address here. Please arrive early for parking, entry and snacks.", actions: [{ label: "About EmberHall", href: "about.html" }, { label: "Browse movies", href: "movies.html" }] },
    { id: "hours", words: ["opening hours", "open time", "close time", "hours", "kab khulta", "kab band", "timings of cinema"],
      reply: "Showtimes run through the day and evening, with headline shows at 4:00 PM, 7:00 PM and 9:45 PM. For the box office and entry, arrive at least 20–30 minutes before your show. Confirm special holiday hours on the website or with support.", actions: A.movies },
    { id: "parking", words: ["parking", "park car", "bike parking", "car park"],
      reply: "Please use the cinema's marked customer parking where available and keep valuables out of sight. Arrive early on weekends and opening nights, as parking and entry queues fill quickly. Confirm bike/car arrangements with the venue if you are travelling in a group.", actions: [{ label: "About EmberHall", href: "about.html" }, { label: "Book seats", href: "seat-selection.html" }] },
    { id: "kids", words: ["kids", "children", "baby", "family", "bachay", "child ticket", "age limit", "minimum age"],
      reply: "Families are welcome. <strong>Spider-Verse</strong> is the friendliest choice for children. Please check each film's rating and runtime before booking, supervise children at all times, and choose aisle seats if little ones may need a break.", actions: [{ label: "Open Spider-Verse", href: "movie_details.html?id=spider-verse" }, { label: "Browse movies", href: "movies.html" }] },
    { id: "accessibility", words: ["wheelchair", "disabled", "accessibility", "accessible", "special needs"],
      reply: "For wheelchair access or any accessibility need, contact EmberHall before your show so staff can reserve suitable entry and seating. Tell support your film, showtime and how many people are coming.", actions: [{ label: "About EmberHall", href: "about.html" }, { label: "Browse movies", href: "movies.html" }] },
    { id: "group", words: ["group booking", "bulk booking", "school trip", "birthday", "private screening", "corporate"],
      reply: "For group, birthday, school or private screenings, contact EmberHall support with the date, film, expected guests and snack needs. Admin can then confirm hall availability and any group pricing before you book individual seats.", actions: A.movies },
    { id: "contact", words: ["contact", "phone number", "email address", "call you", "support email", "admin", "manager"],
      reply: "For account, booking or refund help, use the contact/feedback options on the About page and include your Ticket ID and account email. Never send your password, card PIN or wallet OTP to support.", actions: [{ label: "About / feedback", href: "about.html#feedback" }, { label: "Home", href: "index.html" }] },
    { id: "website-bug", words: ["website not loading", "page not loading", "blank page", "button not working", "site slow", "refresh", "cache", "poster click", "image not loading"],
      reply: "Try a hard refresh with <strong>Ctrl + Shift + R</strong> on a computer, or close and reopen the tab on a phone. Check your internet connection, then sign in again if needed. If a poster or button still fails, note the page name and what you tapped, and send it through About/feedback so it can be fixed.", actions: A.home },
    { id: "trailer", words: ["trailer", "watch trailer", "preview"],
      reply: "Open a film's poster to reach its detail page, where trailer and showtime options are presented when available. If a trailer does not start, check your connection and allow the browser to play embedded video.", actions: A.movies },
    { id: "offers", words: ["offer", "offers", "discount", "deal", "promo", "coupon", "student discount"],
      reply: "I do not have a verified live discount code to share right now, so please do not trust random coupon codes. The best value on the menu is the Popcorn + Drink Combo at PKR 700, and Silver seats start at PKR 700.", actions: A.book },
    { id: "language", words: ["urdu", "english", "language", "zuban"],
      reply: "I reply in English, but I also understand common Roman Urdu questions about films, prices, seats and booking.", actions: A.movies }
  ];

  var FALLBACK = {
    reply: "I could not match that to an EmberHall answer yet. Try asking about <strong>showtimes</strong>, <strong>ticket prices</strong>, <strong>booking seats</strong>, <strong>login</strong>, <strong>payment</strong>, <strong>snacks</strong>, or your <strong>QR receipt</strong>. You can ask in English or Roman Urdu, and I will reply in English.",
    actions: A.movies
  };
  var QUICK = ["Showtimes", "Ticket prices", "Book seats", "Snacks", "Login help", "QR receipt"];

  function normalise(text) {
    return " " + String(text || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim() + " ";
  }
  function replyFor(question) {
    var q = normalise(question), best = null, bestScore = 0;
    if ((q.indexOf(" price ") !== -1 || q.indexOf(" prices ") !== -1 || q.indexOf(" kitne ") !== -1) &&
        (q.indexOf(" snack ") !== -1 || q.indexOf(" snacks ") !== -1 || q.indexOf(" popcorn ") !== -1)) {
      return { reply: "Ticket prices: <strong>Silver</strong> PKR 700, <strong>Gold</strong> PKR 1,100 and <strong>Platinum</strong> PKR 1,600.<br>Snacks: <strong>Classic Popcorn</strong> PKR 500, <strong>Chilled Drink</strong> PKR 300 and <strong>Popcorn + Drink Combo</strong> PKR 700.", actions: A.book };
    }
    INTENTS.forEach(function (intent) {
      var score = 0;
      intent.words.forEach(function (word) {
        var w = normalise(word);
        if (q.indexOf(w) !== -1) score += Math.max(2, w.trim().split(" ").length * 3 + Math.min(4, w.trim().length / 5));
      });
      if (score > bestScore) { bestScore = score; best = intent; }
    });
    return best || FALLBACK;
  }

  /* ---------- Premium EmberHall + Bat-signal design ---------- */
  var css = document.createElement("style");
  css.textContent = [
    "#bat-chat-btn{position:fixed;right:22px;bottom:22px;z-index:100000;width:66px;height:66px;border:1px solid rgba(255,179,0,.75);border-radius:50%;cursor:pointer;color:#1a1000;background:radial-gradient(circle at 50% 34%,#fff6c9 0,#ffd34d 34%,#ffb300 58%,#ff2e1f 125%);box-shadow:0 16px 42px -10px rgba(255,46,31,.72),0 0 0 7px rgba(255,179,0,.08),0 0 54px -12px rgba(255,179,0,.9);display:flex;align-items:center;justify-content:center;transition:transform .32s cubic-bezier(.22,1,.36,1),box-shadow .32s ease}",
    "#bat-chat-btn:before{content:'';position:absolute;inset:-9px;border-radius:50%;border:1px solid rgba(255,179,0,.35);animation:bcPulse 2.6s ease-out infinite}",
    "#bat-chat-btn:hover{transform:translateY(-4px) scale(1.05);box-shadow:0 22px 52px -12px rgba(255,46,31,.82),0 0 0 9px rgba(255,179,0,.1),0 0 70px -12px rgba(255,179,0,1)}",
    "#bat-chat-btn svg{width:39px;height:39px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.28))}",
    "#bat-chat-btn .dot{position:absolute;top:1px;right:1px;width:14px;height:14px;border-radius:50%;background:#ff2e1f;border:2px solid #070510;box-shadow:0 0 14px rgba(255,46,31,.95)}",
    "@keyframes bcPulse{0%{transform:scale(.86);opacity:.85}70%,100%{transform:scale(1.18);opacity:0}}",
    "#bat-chat{position:fixed;right:22px;bottom:102px;z-index:100000;width:min(392px,calc(100vw - 28px));height:min(590px,calc(100dvh - 126px));display:flex;flex-direction:column;color:#fff;background:linear-gradient(160deg,rgba(28,16,52,.88),rgba(7,5,16,.94) 46%,rgba(35,7,18,.92));-webkit-backdrop-filter:blur(22px) saturate(145%);backdrop-filter:blur(22px) saturate(145%);border:1px solid rgba(255,179,0,.34);border-radius:26px;overflow:hidden;box-shadow:0 36px 95px -24px rgba(0,0,0,.96),0 0 80px -34px rgba(124,58,237,.95),inset 0 1px 0 rgba(255,255,255,.12);opacity:0;transform:translateY(22px) scale(.965);transform-origin:bottom right;pointer-events:none;transition:opacity .36s ease,transform .42s cubic-bezier(.22,1,.36,1);font-family:Inter,system-ui,-apple-system,Segoe UI,sans-serif}",
    "#bat-chat.open{opacity:1;transform:none;pointer-events:auto}",
    ".bc-head{position:relative;display:flex;align-items:center;gap:12px;padding:17px 18px 15px;background:radial-gradient(420px 150px at 12% -40%,rgba(255,179,0,.34),transparent 62%),linear-gradient(120deg,rgba(124,58,237,.28),rgba(255,46,31,.13) 58%,rgba(255,179,0,.1));border-bottom:1px solid rgba(255,179,0,.2)}",
    ".bc-head:after{content:'';position:absolute;left:18px;right:18px;bottom:-1px;height:1px;background:linear-gradient(90deg,transparent,rgba(255,179,0,.75),transparent)}",
    ".bc-signal{width:46px;height:46px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;color:#170d00;background:radial-gradient(circle at 50% 36%,#fff6c9,#ffd34d 42%,#ffb300 68%,#ff2e1f 130%);box-shadow:0 0 30px rgba(255,179,0,.72),inset 0 1px 0 rgba(255,255,255,.75)}",
    ".bc-signal svg{width:30px;height:30px}",
    ".bc-name{font-family:Orbitron,Inter,system-ui,sans-serif;color:#fff;font-weight:800;font-size:15px;letter-spacing:.12em}",
    ".bc-status{color:#ffd34d;font-size:12px;margin-top:3px;display:flex;align-items:center;gap:6px}",
    ".bc-status i{width:7px;height:7px;border-radius:50%;background:#39e58c;box-shadow:0 0 10px #39e58c;display:inline-block}",
    ".bc-close{margin-left:auto;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:#ddd6fe;font-size:17px;cursor:pointer;transition:.25s}",
    ".bc-close:hover{background:rgba(255,46,31,.2);color:#fff;transform:rotate(90deg)}",
    ".bc-msgs{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:17px 16px 10px;display:flex;flex-direction:column;gap:10px;background:radial-gradient(520px 280px at 88% -8%,rgba(124,58,237,.2),transparent 62%),radial-gradient(420px 240px at -10% 88%,rgba(255,46,31,.13),transparent 60%);scrollbar-width:thin;scrollbar-color:rgba(255,179,0,.45) transparent}",
    ".bc-msgs::-webkit-scrollbar{width:5px}.bc-msgs::-webkit-scrollbar-thumb{background:rgba(255,179,0,.4);border-radius:99px}",
    ".bc-msg{max-width:86%;padding:11px 14px;font-size:13.5px;line-height:1.55;overflow-wrap:anywhere;animation:bcIn .34s cubic-bezier(.22,1,.36,1) both}",
    ".bc-msg strong{color:#ffd34d}.bc-me strong{color:#3a1600}.bc-dim{color:#c4b5fd;font-size:12.5px}",
    "@keyframes bcIn{from{opacity:0;transform:translateY(9px) scale(.98)}to{opacity:1;transform:none}}",
    ".bc-bot{align-self:flex-start;background:linear-gradient(145deg,rgba(255,255,255,.1),rgba(255,255,255,.045));color:#f5f3ff;border:1px solid rgba(255,255,255,.1);border-radius:18px 18px 18px 6px;box-shadow:0 12px 28px -18px rgba(0,0,0,.9)}",
    ".bc-me{align-self:flex-end;background:linear-gradient(120deg,#ffb300,#ff2e1f);color:#fff7e6;font-weight:650;border-radius:18px 18px 6px 18px;box-shadow:0 14px 32px -16px rgba(255,46,31,.9)}",
    ".bc-actions{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}",
    ".bc-action{appearance:none;border:1px solid rgba(255,179,0,.62);background:rgba(255,179,0,.1);color:#ffd34d;border-radius:999px;padding:6px 11px;font:inherit;font-size:12px;font-weight:750;cursor:pointer;text-decoration:none;transition:.24s}",
    ".bc-action:hover{background:linear-gradient(120deg,#ffb300,#ff2e1f);color:#fff;transform:translateY(-1px)}",
    ".bc-typing{align-self:flex-start;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.09);border-radius:18px 18px 18px 6px;padding:14px 16px;display:flex;gap:5px}",
    ".bc-typing i{width:7px;height:7px;border-radius:50%;background:#ffb300;animation:bcBlink 1s infinite}",
    ".bc-typing i:nth-child(2){animation-delay:.18s}.bc-typing i:nth-child(3){animation-delay:.36s}",
    "@keyframes bcBlink{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-4px)}}",
    ".bc-quick{display:flex;gap:7px;flex-wrap:nowrap;overflow-x:auto;padding:8px 16px 12px;scrollbar-width:none}.bc-quick::-webkit-scrollbar{display:none}",
    ".bc-chip{flex:none;border:1px solid rgba(255,179,0,.5);color:#ffd34d;background:rgba(255,179,0,.07);border-radius:999px;padding:7px 12px;font:inherit;font-size:12px;font-weight:700;cursor:pointer;transition:.24s}",
    ".bc-chip:hover{background:linear-gradient(120deg,#ffb300,#ff2e1f);color:#fff;border-color:transparent;transform:translateY(-1px)}",
    ".bc-form{display:flex;gap:9px;padding:13px;background:rgba(7,5,16,.62);border-top:1px solid rgba(255,179,0,.16)}",
    ".bc-input{flex:1;min-width:0;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.13);border-radius:999px;padding:12px 16px;color:#fff;font:inherit;font-size:13.5px;outline:none;transition:.25s}",
    ".bc-input::placeholder{color:#a8a29e}.bc-input:focus{border-color:rgba(255,179,0,.85);box-shadow:0 0 0 4px rgba(255,179,0,.11)}",
    ".bc-send{width:45px;height:45px;border:0;border-radius:50%;flex:none;cursor:pointer;background:linear-gradient(130deg,#ffb300,#ff2e1f);color:#fff;font-size:17px;font-weight:900;box-shadow:0 12px 28px -12px rgba(255,46,31,.95);transition:.25s}",
    ".bc-send:hover{transform:translateY(-2px) rotate(-6deg)}",
    "@media(max-width:560px){#bat-chat{right:10px;left:10px;width:auto;bottom:92px;height:min(620px,calc(100dvh - 108px));border-radius:22px}#bat-chat-btn{right:16px;bottom:16px;width:60px;height:60px}.bc-msg{max-width:90%}}",
    "@media(prefers-reduced-motion:reduce){#bat-chat,#bat-chat-btn,.bc-msg{transition:none;animation:none}#bat-chat-btn:before{animation:none}}"
  ].join("\n");
  document.head.appendChild(css);

  var BAT = "<svg viewBox='0 0 64 34' aria-hidden='true'><path fill='currentColor' d='M32 8c2.2 2.8 4.4 4.2 7 4.6C41.6 9.4 45.2 6.8 50 6c-.7 2.1-.7 4.2.1 6.3C55.4 10.2 60 8.4 64 4.8c-.8 8.8-5.2 15.2-12.4 18.1-2.7 1.1-5.7 1.2-8.7.2-2.8 2.7-6.2 4.5-10.9 5.6-4.7-1.1-8.1-2.9-10.9-5.6-3 1-6 .9-8.7-.2C5.2 20 .8 13.6 0 4.8c4 3.6 8.6 5.4 13.9 7.5.8-2.1.8-4.2.1-6.3 4.8.8 8.4 3.4 11 6.6 2.6-.4 4.8-1.8 7-4.6z'/></svg>";

  var btn = document.createElement("button");
  btn.id = "bat-chat-btn";
  btn.type = "button";
  btn.innerHTML = BAT + "<span class='dot' aria-hidden='true'></span>";
  btn.setAttribute("aria-label", "Open Bat Assistant");
  btn.setAttribute("aria-expanded", "false");

  var box = document.createElement("section");
  box.id = "bat-chat";
  box.setAttribute("aria-label", "EmberHall Bat Assistant chat");
  box.innerHTML =
    "<div class='bc-head'><div class='bc-signal'>" + BAT + "</div>" +
    "<div><div class='bc-name'>BAT ASSISTANT</div>" +
    "<div class='bc-status'><i></i>Online · EmberHall concierge</div></div>" +
    "<button class='bc-close' type='button' aria-label='Close chat'>✕</button></div>" +
    "<div class='bc-msgs' aria-live='polite'></div>" +
    "<div class='bc-quick' aria-label='Quick questions'></div>" +
    "<form class='bc-form'><input class='bc-input' placeholder='Ask about films, seats, prices…' autocomplete='off' aria-label='Type your question'>" +
    "<button class='bc-send' type='submit' aria-label='Send message'>➤</button></form>";

  document.body.appendChild(btn);
  document.body.appendChild(box);

  var msgs = box.querySelector(".bc-msgs");
  var quick = box.querySelector(".bc-quick");
  var input = box.querySelector(".bc-input");
  var greeted = false;

  function scrollDown() { msgs.scrollTop = msgs.scrollHeight; }
  function addMsg(text, mine, actions) {
    var d = document.createElement("div");
    d.className = "bc-msg " + (mine ? "bc-me" : "bc-bot");
    if (mine) d.textContent = text; else d.innerHTML = text;
    if (!mine && actions && actions.length) {
      var row = document.createElement("div");
      row.className = "bc-actions";
      actions.forEach(function (a) {
        var el = document.createElement(a.href ? "a" : "button");
        el.className = "bc-action";
        el.textContent = a.label;
        if (a.href) el.href = a.href;
        else {
          el.type = "button";
          el.addEventListener("click", function () { runAction(a.action); });
        }
        row.appendChild(el);
      });
      d.appendChild(row);
    }
    msgs.appendChild(d);
    scrollDown();
    return d;
  }
  function runAction(action) {
    if (action !== "signin") return;
    closeChat();
    var trigger = document.querySelector("#signInTrigger,[data-auth-btn],.nav-auth-link");
    if (!trigger) {
      var candidates = document.querySelectorAll("a,button");
      for (var i = 0; i < candidates.length; i++) {
        if (/sign in|log in/i.test(candidates[i].textContent || "")) { trigger = candidates[i]; break; }
      }
    }
    if (trigger) trigger.click();
    else window.location.href = "index.html";
  }
  function botReply(question) {
    var typing = document.createElement("div");
    typing.className = "bc-typing";
    typing.setAttribute("aria-label", "Bat Assistant is typing");
    typing.innerHTML = "<i></i><i></i><i></i>";
    msgs.appendChild(typing);
    scrollDown();
    var answer = replyFor(question);
    window.setTimeout(function () {
      typing.remove();
      addMsg(answer.reply, false, answer.actions);
    }, 620);
  }
  function ask(text) {
    text = String(text || "").trim();
    if (!text) return;
    addMsg(text, true);
    botReply(text);
  }
  function openChat() {
    box.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
    var dot = btn.querySelector(".dot");
    if (dot) dot.remove();
    window.setTimeout(function () { input.focus(); }, 80);
    if (!greeted) {
      greeted = true;
      window.setTimeout(function () {
        addMsg("Welcome to <strong>EmberHall</strong>. I am your Bat Assistant — ask me about films, showtimes, ticket prices, 3D seats, snacks, login, payment or your QR receipt.", false, A.movies);
      }, 220);
    }
  }
  function closeChat() {
    box.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  }

  QUICK.forEach(function (label) {
    var chip = document.createElement("button");
    chip.type = "button";
    chip.className = "bc-chip";
    chip.textContent = label;
    chip.addEventListener("click", function () { ask(label); });
    quick.appendChild(chip);
  });

  btn.addEventListener("click", function () {
    if (box.classList.contains("open")) closeChat(); else openChat();
  });
  box.querySelector(".bc-close").addEventListener("click", closeChat);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && box.classList.contains("open")) closeChat();
  });
  box.querySelector(".bc-form").addEventListener("submit", function (e) {
    e.preventDefault();
    ask(input.value);
    input.value = "";
  });

  window.EmberChatbot = { ask: ask, open: openChat, close: closeChat, replyFor: replyFor, intents: INTENTS };
})();
