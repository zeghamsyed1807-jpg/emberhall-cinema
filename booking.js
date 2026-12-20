
document.addEventListener("DOMContentLoaded", () => {

  const rawBooking = sessionStorage.getItem("eh_booking");

  const movieTitle = document.getElementById("ticketMovie");

  if (!movieTitle) return;

  if (!rawBooking) {
    movieTitle.textContent = "NO BOOKING FOUND";

    document.getElementById("confirmMovie").textContent = "No booking";
    document.getElementById("confirmDate").textContent = "—";
    document.getElementById("confirmTime").textContent = "—";
    document.getElementById("confirmSeats").textContent = "—";
    document.getElementById("confirmTotal").textContent = "—";
    document.getElementById("confirmReference").textContent = "—";

    return;
  }

  let booking;

  try {
    booking = JSON.parse(rawBooking);
  } catch (error) {
    movieTitle.textContent = "INVALID BOOKING";
    return;
  }

  if (!booking || !booking.seats || !booking.movie) {
    movieTitle.textContent = "INVALID BOOKING";
    return;
  }

  const formatPrice = amount =>
    "PKR " + Number(amount).toLocaleString("en-PK");

  movieTitle.textContent = booking.movie.title;

  document.getElementById("confirmMovie").textContent =
    booking.movie.title;

  document.getElementById("confirmDate").textContent =
    booking.dateLabel || booking.date || "—";

  document.getElementById("confirmTime").textContent =
    booking.time;

  document.getElementById("confirmSeats").textContent =
    booking.seats.join(", ");

  document.getElementById("confirmSnacks").textContent =
    Array.isArray(booking.snacks) && booking.snacks.length
      ? booking.snacks.map(snack =>
        snack.name + " × " + snack.quantity
      ).join(", ")
      : "None";

  document.getElementById("confirmTotal").textContent =
    formatPrice(booking.total);

  document.getElementById("confirmPayment").textContent =
    booking.paymentMethod || "Pay at Counter";

  document.getElementById("confirmPaymentDetails").textContent =
    booking.paymentStatus || "Demo only - no payment processed";

  document.getElementById("confirmReference").textContent =
    booking.reference;

});
