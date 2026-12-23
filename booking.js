/* EmberHall Cinema — Booking (Supabase)
   Load AFTER supabase-js CDN and auth.js.
   Usage on seat-selection page, when user confirms seats:
     EmberBooking.confirmBooking({
       movieTitle:'Interstellar', hall:'Hall 1',
       showtime:'2026-12-24 18:30', seats:['C5','C6'],
       pricePerSeat:850, phone:'03xx-xxxxxxx'
     }).then(showTicket).catch(showError);
   Login is required first (EmberAuth.requireLogin). Booking row is
   inserted into public.bookings, so admin panel shows it instantly
   on next load/Retry with customer name + email. */
(function(){
'use strict';

function bookingRow(user,opts){
  var seats=opts.seats||[];
  var count=Array.isArray(seats)?seats.length:(+seats||1);
  var labels=Array.isArray(seats)?seats.join(', '):String(seats||'');
  var total=opts.totalAmount!=null?+opts.totalAmount:(opts.total!=null?+opts.total:count*(+opts.pricePerSeat||850));
  var meta=(user&&user.user_metadata)||{};
  return {
    id:'bk_'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),
    user_id:user?user.id:null,
    customer_name:opts.customerName||meta.full_name||meta.name||
      (user&&user.email?user.email.split('@')[0]:'Guest'),
    customer_email:user?user.email:(opts.customerEmail||''),
    phone:opts.phone||'',
    movie_title:opts.movieTitle||opts.movie||'',
    hall:opts.hall||'Hall 1',
    showtime:opts.showtime||'',
    seats:count,            /* int — admin panel compatible */
    seat_labels:labels,     /* "C5, C6" */
    total:total,
    status:'confirmed',
    payment_method:opts.paymentMethod||opts.payment||'',
    snacks:opts.snacks||''
  };
}

function confirmBooking(opts){
  opts=opts||{};
  if(!window.EmberAuth)return Promise.reject(new Error('auth.js did not load.'));
  return window.EmberAuth.requireLogin().then(function(user){
    var c=window.EmberAuth.sb();
    if(!c)throw new Error('The Supabase library did not load — please check your internet connection.');
    var row=bookingRow(user,opts);
    function insert(rw){return c.from('bookings').insert(rw).select().single();}
    return insert(row).then(function(r){
      if(r.error&&/payment_method|snacks|column|schema cache/i.test(r.error.message||'')){
        /* columns not in the database yet — note payment/snacks in seat_labels and retry */
        var rw2=Object.assign({},row); delete rw2.payment_method; delete rw2.snacks;
        var note=[row.payment_method,row.snacks].filter(Boolean).join(' · ');
        if(note)rw2.seat_labels=(rw2.seat_labels||'')+' ('+note+')';
        return insert(rw2);
      }
      return r;
    }).then(function(r){
      if(r.error)throw r.error;
      var saved=(r.data)||row;
      showConfirmation(saved);
      return saved;
    });
  });
}

function showConfirmation(b){
  /* if ticket.js is loaded, show the QR receipt card with auto-download */
  if(window.EmberTicket&&window.EmberTicket.showReceipt){
    window.EmberTicket.showReceipt(b); return;
  }
  var old=document.getElementById('emberTicket'); if(old)old.remove();
  var d=document.createElement('div'); d.id='emberTicket';
  d.innerHTML='<style>#emberTicket{position:fixed;inset:0;z-index:99998;display:grid;place-items:center;background:rgba(7,5,16,.85);font-family:Inter,system-ui,sans-serif}'+
  '.et-card{width:min(440px,92vw);background:linear-gradient(165deg,#1c1338,#0d091e);border:1px solid rgba(255,179,0,.4);border-radius:20px;padding:28px;color:#fff;text-align:center}'+
  '.et-card h2{color:#FFB300;margin:6px 0}.et-row{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px dashed rgba(255,255,255,.18);font-size:15px}'+
  '.et-btn{margin-top:18px;width:100%;padding:13px;border:0;border-radius:12px;font-weight:800;color:#fff;cursor:pointer;background:linear-gradient(92deg,#FFB300,#FF2E1F)}</style>'+
  '<div class="et-card"><div style="font-size:44px">🎟️</div><h2>Booking Confirmed!</h2>'+
  '<p style="color:#b9b3d6">Ticket ID: <b>'+b.id+'</b></p>'+
  '<div class="et-row"><span>Movie</span><b>'+esc(b.movie_title)+'</b></div>'+
  '<div class="et-row"><span>Hall / Show</span><b>'+esc(b.hall)+' · '+esc(b.showtime)+'</b></div>'+
  '<div class="et-row"><span>Seats</span><b>'+esc(b.seat_labels||b.seats)+'</b></div>'+
  '<div class="et-row"><span>Name</span><b>'+esc(b.customer_name)+'</b></div>'+
  '<div class="et-row"><span>Total</span><b>PKR '+Number(b.total||0).toLocaleString()+'</b></div>'+
  '<button class="et-btn" onclick="document.getElementById(\'emberTicket\').remove()">Done</button></div>';
  document.body.appendChild(d);
}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){
  return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

/* My bookings for logged-in user (optional "My Tickets" page) */
function myBookings(){
  var u=window.EmberAuth&&window.EmberAuth.user();
  if(!u)return Promise.resolve([]);
  return window.EmberAuth.sb().from('bookings').select('*')
    .eq('user_id',u.id).order('created_at',{ascending:false})
    .then(function(r){if(r.error)throw r.error;return r.data||[];});
}

window.EmberBooking={confirmBooking:confirmBooking,myBookings:myBookings,
  bookingRow:bookingRow,showConfirmation:showConfirmation};
})();
