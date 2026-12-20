/* ==========================================================
   BAT ASSISTANT — Premium Batman Theme Chatbot
   Har page mein lagao: <script src="chatbot.js"></script>
   ========================================================== */
(function () {
  "use strict";

  /* ---------- Tayyar jawab: yahan apne hisaab se badlo ---------- */
  var REPLIES = [
    { words: ["showtime", "time", "timing", "kab"],
      reply: "Aaj ke showtimes: Dune: Part Two 7:00 PM, Interstellar 9:45 PM, Oppenheimer 4:00 PM. Konsi movie ki seats book karun?" },
    { words: ["price", "ticket", "kitne", "rate", "paisa"],
      reply: "Ticket prices: Platinum Rs. 1,600, Gold Rs. 1,100, Silver Rs. 700. Snacks alag se hain." },
    { words: ["seat", "book", "booking"],
      reply: "Seats book karne ke liye Movies page par movie chuno, phir SELECT YOUR SEATS dabao. 3D hall mein apni seat khud choose kar sakte ho." },
    { words: ["movie", "film", "konsi", "aaj"],
      reply: "Aaj ye movies chal rahi hain: Dune: Part Two, Oppenheimer, Interstellar, Spider-Verse, Top Gun: Maverick aur Guardians Vol. 3." },
    { words: ["batman", "gotham", "dark knight"],
      reply: "Gotham ki raat, aur cinema ki screen — dono andheray mein chamakte hain. Movie dekhni hai boss?" },
    { words: ["snack", "popcorn", "khana", "drink"],
      reply: "Snacks: Popcorn Rs. 450, Nachos Rs. 650, Drink Rs. 250, Squad Combo Rs. 1,200." },
    { words: ["salam", "hello", "hi", "hey"],
      reply: "Walaikum Assalam. Main Bat Assistant hun. Movie, showtime ya ticket — kya chahiye?" },
    { words: ["shukriya", "thanks", "thank"],
      reply: "Koi baat nahi boss. Gotham mehfooz hai, tum movie enjoy karo." }
  ];
  var FALLBACK = "Ye wala jawab mere paas nahi hai boss. Showtimes, ticket price ya seats ke baare mein pooch lo.";
  var QUICK = ["Showtimes", "Ticket price", "Seats book karo", "Aaj konsi movie hai?"];

  /* ---------- Batman theme design (CSS) ---------- */
  var css = document.createElement("style");
  css.textContent = [
    "#bat-chat-btn{position:fixed;right:22px;bottom:22px;z-index:9999;width:62px;height:62px;border:0;border-radius:50%;cursor:pointer;background:radial-gradient(circle at 50% 38%,#fff3b0,#f5c518 52%,#b8860b 88%);box-shadow:0 10px 36px -6px rgba(245,197,24,.7),0 0 44px -10px rgba(245,197,24,.55);font-size:27px;transition:transform .3s cubic-bezier(.22,1,.36,1)}",
    "#bat-chat-btn:hover{transform:translateY(-3px) scale(1.06)}",
    "#bat-chat-btn .dot{position:absolute;top:2px;right:2px;width:13px;height:13px;border-radius:50%;background:#e50914;border:2px solid #050508}",
    "#bat-chat{position:fixed;right:22px;bottom:98px;z-index:9999;width:min(372px,calc(100vw - 32px));height:min(545px,calc(100dvh - 132px));display:flex;flex-direction:column;background:rgba(8,8,13,.94);backdrop-filter:blur(18px);border:1px solid rgba(245,197,24,.35);border-radius:22px;overflow:hidden;box-shadow:0 30px 80px -20px rgba(0,0,0,.9),0 0 70px -28px rgba(245,197,24,.5);opacity:0;transform:translateY(18px) scale(.97);pointer-events:none;transition:opacity .35s ease,transform .35s cubic-bezier(.22,1,.36,1);font-family:Inter,system-ui,sans-serif}",
    "#bat-chat.open{opacity:1;transform:none;pointer-events:auto}",
    ".bc-head{display:flex;align-items:center;gap:11px;padding:15px 17px;background:linear-gradient(120deg,rgba(245,197,24,.14),rgba(245,197,24,.03));border-bottom:1px solid rgba(245,197,24,.18)}",
    ".bc-signal{width:40px;height:40px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-size:20px;background:radial-gradient(circle at 50% 45%,#fff3b0,#f5c518 58%,#8a6d00);box-shadow:0 0 26px rgba(245,197,24,.85)}",
    ".bc-name{color:#fff;font-weight:800;font-size:15px;letter-spacing:.4px}",
    ".bc-status{color:#f5c518;font-size:11.5px}",
    ".bc-close{margin-left:auto;background:none;border:0;color:#9a9aa5;font-size:19px;cursor:pointer}",
    ".bc-msgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:9px;background:radial-gradient(600px 300px at 80% -10%,rgba(245,197,24,.07),transparent 60%)}",
    ".bc-msg{max-width:84%;padding:10px 14px;font-size:13.5px;line-height:1.5;animation:bcIn .3s ease both}",
    "@keyframes bcIn{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}",
    ".bc-bot{align-self:flex-start;background:#1c1c26;color:#f2f2f7;border:1px solid rgba(255,255,255,.06);border-radius:16px 16px 16px 5px}",
    ".bc-me{align-self:flex-end;background:linear-gradient(120deg,#f5c518,#d9a400);color:#050508;font-weight:700;border-radius:16px 16px 5px 16px}",
    ".bc-typing{align-self:flex-start;background:#1c1c26;border-radius:16px 16px 16px 5px;padding:13px 16px;display:flex;gap:5px}",
    ".bc-typing i{width:7px;height:7px;border-radius:50%;background:#f5c518;animation:bcBlink 1s infinite}",
    ".bc-typing i:nth-child(2){animation-delay:.18s}.bc-typing i:nth-child(3){animation-delay:.36s}",
    "@keyframes bcBlink{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}",
    ".bc-quick{display:flex;gap:7px;flex-wrap:wrap;padding:0 16px 12px}",
    ".bc-chip{border:1px solid rgba(245,197,24,.55);color:#f5c518;background:rgba(245,197,24,.06);border-radius:999px;padding:6px 13px;font-size:12px;cursor:pointer;transition:.25s}",
    ".bc-chip:hover{background:#f5c518;color:#050508}",
    ".bc-form{display:flex;gap:9px;padding:13px;border-top:1px solid rgba(245,197,24,.16)}",
    ".bc-input{flex:1;background:#0b0b11;border:1px solid #2a2a35;border-radius:999px;padding:11px 16px;color:#fff;font:inherit;font-size:13.5px;outline:none}",
    ".bc-input:focus{border-color:#f5c518}",
    ".bc-send{width:43px;height:43px;border:0;border-radius:50%;flex:none;cursor:pointer;background:linear-gradient(120deg,#f5c518,#d9a400);color:#050508;font-size:17px;font-weight:800}",
    "@media(max-width:560px){#bat-chat{right:12px;left:12px;width:auto;bottom:94px}#bat-chat-btn{right:16px;bottom:16px}}"
  ].join("\n");
  document.head.appendChild(css);

  /* ---------- Chatbot ka dhacha (HTML) ---------- */
  var btn = document.createElement("button");
  btn.id = "bat-chat-btn";
  btn.innerHTML = "🦇<span class='dot'></span>";
  btn.setAttribute("aria-label", "Bat Assistant kholo");

  var box = document.createElement("div");
  box.id = "bat-chat";
  box.innerHTML =
    "<div class='bc-head'><div class='bc-signal'>🦇</div>" +
    "<div><div class='bc-name'>BAT ASSISTANT</div>" +
    "<div class='bc-status'>● Gotham se online hai</div></div>" +
    "<button class='bc-close' aria-label='Band karo'>✕</button></div>" +
    "<div class='bc-msgs'></div>" +
    "<div class='bc-quick'></div>" +
    "<form class='bc-form'><input class='bc-input' placeholder='Message likho...' autocomplete='off'>" +
    "<button class='bc-send' type='submit'>➤</button></form>";

  document.body.appendChild(btn);
  document.body.appendChild(box);

  var msgs = box.querySelector(".bc-msgs");
  var quick = box.querySelector(".bc-quick");
  var input = box.querySelector(".bc-input");
  var greeted = false;

  function addMsg(text, mine) {
    var d = document.createElement("div");
    d.className = "bc-msg " + (mine ? "bc-me" : "bc-bot");
    d.textContent = text;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function botReply(question) {
    var typing = document.createElement("div");
    typing.className = "bc-typing";
    typing.innerHTML = "<i></i><i></i><i></i>";
    msgs.appendChild(typing);
    msgs.scrollTop = msgs.scrollHeight;

    var q = question.toLowerCase();
    var answer = FALLBACK;
    for (var i = 0; i < REPLIES.length; i++) {
      for (var j = 0; j < REPLIES[i].words.length; j++) {
        if (q.indexOf(REPLIES[i].words[j]) !== -1) { answer = REPLIES[i].reply; break; }
      }
      if (answer !== FALLBACK) break;
    }
    setTimeout(function () {
      typing.remove();
      addMsg(answer, false);
    }, 750);
  }

  function ask(text) {
    if (!text.trim()) return;
    addMsg(text, true);
    botReply(text);
  }

  QUICK.forEach(function (label) {
    var chip = document.createElement("button");
    chip.className = "bc-chip";
    chip.textContent = label;
    chip.addEventListener("click", function () { ask(label); });
    quick.appendChild(chip);
  });

  btn.addEventListener("click", function () {
    box.classList.toggle("open");
    if (box.classList.contains("open")) {
      input.focus();
      if (!greeted) {
        greeted = true;
        setTimeout(function () {
          addMsg("Main Bat Assistant hun. Gotham ki raat mein movie, showtime ya ticket — kya chahiye boss?", false);
        }, 250);
      }
    }
  });
  box.querySelector(".bc-close").addEventListener("click", function () {
    box.classList.remove("open");
  });
  box.querySelector(".bc-form").addEventListener("submit", function (e) {
    e.preventDefault();
    ask(input.value);
    input.value = "";
  });
})();