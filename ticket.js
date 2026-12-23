/* EmberHall Cinema — Ticket Receipt + QR
   Load AFTER qrcode CDN (https://cdn.jsdelivr.net/npm/qrcode@1.5.3/build/qrcode.min.js)
   and booking.js. Booking success par receipt card dikhta hai, PNG
   auto-download hota hai, aur receipt par QR code hota hai. QR scan
   karne se ticket.html khulta hai jahan seat map + seat numbers
   dikhte hain. */
(function(){
'use strict';
var SITE='https://emberhall-cinema.vercel.app';

function seatsOf(b){
  var raw=b.seat_labels||b.seats||'';
  if(Array.isArray(raw))return raw.map(String);
  var found=String(raw).toUpperCase().match(/\b[A-Z]\d{1,2}\b/g);
  return found||[];
}
function ticketUrl(b){
  var q=new URLSearchParams();
  if(b.id)q.set('id',b.id);
  q.set('movie',b.movie_title||b.movie||'');
  q.set('hall',b.hall||'Hall 1');
  q.set('showtime',b.showtime||'');
  q.set('seats',seatsOf(b).join(','));
  q.set('total',b.total||0);
  q.set('name',b.customer_name||'');
  q.set('payment',b.payment_method||b.payment||'');
  return SITE+'/ticket.html?'+q.toString();
}
function qrText(b){
  return b.id?ticketUrl(b):
    'EmberHall Ticket\nMovie: '+(b.movie_title||'')+'\nSeats: '+seatsOf(b).join(', ')+
    '\nTotal: PKR '+(b.total||0);
}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){
  return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function money(n){return 'PKR '+Number(n||0).toLocaleString('en-PK');}
function dateStr(b){
  var d=b.created_at?new Date(b.created_at):new Date();
  return isNaN(d)?'':d.toLocaleString('en-PK',{dateStyle:'medium',timeStyle:'short'});
}

/* QR ko canvas par banao (CDN wala QRCode; na ho to khaali canvas) */
function makeQrCanvas(text,size){
  var c=document.createElement('canvas'); c.width=size; c.height=size;
  if(window.QRCode&&window.QRCode.toCanvas){
    return new Promise(function(res){
      window.QRCode.toCanvas(c,text,{width:size,margin:1,
        color:{dark:'#0d091e',light:'#ffffff'}},function(){res(c);});
    });
  }
  var x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,size,size);
  x.fillStyle='#0d091e'; x.font='bold 14px sans-serif'; x.textAlign='center';
  x.fillText('QR',size/2,size/2);
  return Promise.resolve(c);
}

/* Receipt PNG pure canvas se draw karo */
function drawReceipt(b){
  return makeQrCanvas(qrText(b),300).then(function(qr){
    var W=900,H=1350;
    var c=document.createElement('canvas'); c.width=W; c.height=H;
    var x=c.getContext('2d');
    var g=x.createLinearGradient(0,0,W,H);
    g.addColorStop(0,'#1c1338'); g.addColorStop(1,'#0d091e');
    x.fillStyle=g; x.fillRect(0,0,W,H);
    var bar=x.createLinearGradient(0,0,W,0);
    bar.addColorStop(0,'#FFB300'); bar.addColorStop(1,'#FF2E1F');
    x.fillStyle=bar; x.fillRect(0,0,W,16);
    x.textAlign='center';
    x.fillStyle='#FFB300'; x.font='900 64px Arial';
    x.fillText('EMBERHALL',W/2,110);
    x.fillStyle='#b9b3d6'; x.font='28px Arial';
    x.fillText('CINEMA · TICKET RECEIPT',W/2,155);
    x.fillStyle='#fff'; x.font='900 52px Arial';
    x.fillText(String(b.movie_title||b.movie||'Movie').toUpperCase().slice(0,26),W/2,245);
    var rows=[
      ['Booking ID',b.id||'—'],
      ['Name',b.customer_name||'Guest'],
      ['Email',b.customer_email||'—'],
      ['Hall',b.hall||'Hall 1'],
      ['Showtime',b.showtime||'—'],
      ['Seats',seatsOf(b).join(', ')||String(b.seats||'—')],
      ['Payment',b.payment_method||b.payment||'Pay at Counter'],
      ['Date',dateStr(b)],
      ['TOTAL',money(b.total)]
    ];
    var y=330;
    rows.forEach(function(r,i){
      var last=i===rows.length-1;
      x.textAlign='left'; x.fillStyle='#b9b3d6'; x.font='30px Arial';
      x.fillText(r[0],90,y);
      x.textAlign='right'; x.fillStyle=last?'#FFB300':'#fff';
      x.font=(last?'900 40px':'700 32px')+' Arial';
      x.fillText(String(r[1]).slice(0,34),W-90,y);
      x.strokeStyle='rgba(255,255,255,.18)'; x.setLineDash([8,8]);
      x.beginPath(); x.moveTo(90,y+22); x.lineTo(W-90,y+22); x.stroke();
      x.setLineDash([]);
      y+=72;
    });
    /* QR white box */
    var qs=300,qx=(W-qs)/2,qy=y+10;
    x.fillStyle='#fff';
    x.beginPath();
    if(x.roundRect)x.roundRect(qx-18,qy-18,qs+36,qs+36,24);else x.rect(qx-18,qy-18,qs+36,qs+36);
    x.fill();
    x.drawImage(qr,qx,qy,qs,qs);
    x.textAlign='center'; x.fillStyle='#b9b3d6'; x.font='26px Arial';
    x.fillText('QR scan karo — seat map aur seat numbers dikhenge',W/2,qy+qs+70);
    return c;
  });
}

function downloadReceipt(b){
  return drawReceipt(b).then(function(c){
    return new Promise(function(res){
      function save(url){
        var a=document.createElement('a');
        a.href=url; a.download='emberhall-ticket-'+(b.id||'receipt')+'.png';
        document.body.appendChild(a); a.click(); a.remove(); res(true);
      }
      if(c.toBlob)c.toBlob(function(blob){
        save(blob?URL.createObjectURL(blob):c.toDataURL('image/png'));
      },'image/png');
      else save(c.toDataURL('image/png'));
    });
  });
}

/* Booking success ke baad receipt modal + auto-download */
function showReceipt(b){
  var old=document.getElementById('emberTicket'); if(old)old.remove();
  var d=document.createElement('div'); d.id='emberTicket';
  var seats=seatsOf(b).join(', ')||String(b.seats||'');
  d.innerHTML='<style>#emberTicket{position:fixed;inset:0;z-index:99998;display:grid;place-items:center;background:rgba(7,5,16,.88);font-family:Inter,system-ui,sans-serif;padding:16px;overflow:auto}'+
  '.et-card{width:min(460px,94vw);background:linear-gradient(165deg,#1c1338,#0d091e);border:1px solid rgba(255,179,0,.45);border-radius:20px;padding:26px;color:#fff;text-align:center}'+
  '.et-card h2{color:#FFB300;margin:4px 0}.et-row{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px dashed rgba(255,255,255,.18);font-size:15px;text-align:left}'+
  '.et-qr{background:#fff;border-radius:14px;padding:10px;display:inline-block;margin:14px 0 6px;line-height:0}'+
  '.et-btn{margin-top:12px;width:100%;padding:13px;border:0;border-radius:12px;font-weight:800;color:#fff;cursor:pointer;background:linear-gradient(92deg,#FFB300,#FF2E1F);font-size:15px}'+
  '.et-btn2{background:transparent;border:1px solid rgba(255,179,0,.6);color:#FFB300}'+
  '.et-note{color:#b9b3d6;font-size:13px;margin:4px 0 0}</style>'+
  '<div class="et-card"><div style="font-size:40px">🎟️</div><h2>Booking Confirmed!</h2>'+
  '<p class="et-note">Ticket ID: <b>'+esc(b.id||'')+'</b> · '+esc(dateStr(b))+'</p>'+
  '<div class="et-row"><span>Movie</span><b>'+esc(b.movie_title||b.movie||'')+'</b></div>'+
  '<div class="et-row"><span>Hall / Show</span><b>'+esc(b.hall||'Hall 1')+' · '+esc(b.showtime||'')+'</b></div>'+
  '<div class="et-row"><span>Seats</span><b>'+esc(seats)+'</b></div>'+
  '<div class="et-row"><span>Name</span><b>'+esc(b.customer_name||'')+'</b></div>'+
  '<div class="et-row"><span>Payment</span><b>'+esc(b.payment_method||b.payment||'Pay at Counter')+'</b></div>'+
  '<div class="et-row"><span>Total</span><b>'+money(b.total)+'</b></div>'+
  '<div class="et-qr" id="etQr"></div>'+
  '<p class="et-note">QR scan karo — seat map aur seat numbers khul jayenge.<br>Receipt PNG save ho raha hai…</p>'+
  '<button class="et-btn" id="etDownload">⬇ Download Receipt (PNG)</button>'+
  '<a class="et-btn et-btn2" style="display:block;text-decoration:none;box-sizing:border-box" href="'+esc(ticketUrl(b))+'" target="_blank" rel="noopener">View Ticket + Seat Map</a>'+
  '<button class="et-btn et-btn2" onclick="document.getElementById(\'emberTicket\').remove()">Done</button></div>';
  document.body.appendChild(d);
  makeQrCanvas(qrText(b),210).then(function(qr){
    var box=document.getElementById('etQr'); if(box)box.appendChild(qr);
  });
  var btn=document.getElementById('etDownload');
  if(btn)btn.addEventListener('click',function(){downloadReceipt(b);});
  /* auto-download receipt */
  downloadReceipt(b).catch(function(){});
  return d;
}

window.EmberTicket={showReceipt:showReceipt,downloadReceipt:downloadReceipt,
  drawReceipt:drawReceipt,ticketUrl:ticketUrl,qrText:qrText,seatsOf:seatsOf};
})();
