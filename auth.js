/* EmberHall Cinema — Authentication (Supabase Auth)
   Load AFTER supabase-js CDN, before booking.js.
   Header: any element with [data-auth-btn] or text "SIGN IN" becomes
   user name + Logout when logged in. Booking pages: call
   EmberAuth.requireLogin() before buying. */
(function(){
'use strict';
var SB_URL='https://lwyitqezkncvyvdkpkjx.supabase.co';
var SB_KEY='sb_publishable_jdXk8VFWbm-IuBf2_-2Tqg_HWuMMDm5'; /* publishable = public */
/* ============================================================
   ADMIN BUTTON — navbar mein "ADMIN" button sirf admin login
   par dikhta hai; click karne se admin.html (admin panel)
   khul jata hai. Aam user ko ye button nahi dikhta.

   >>> Apni exact admin email yahan likho, maslan:
   >>> var ADMIN_EMAILS = ['tumhari@email.com'];
   Jab tak email nahi likhi, jis account ke name mein
   "zaigham" hoga (Zaigham Shah / Zaigham Syed) usi ko
   admin mana jayega.
   ============================================================ */
var ADMIN_EMAILS = [
  /* 'your-admin-email@example.com' */
];
var client=null, currentUser=null, listeners=[];

function sb(){
  if(window.__sbMock) return window.__sbMock; /* test hook */
  if(!client){
    if(!window.supabase||!window.supabase.createClient) return null;
    client=window.supabase.createClient(SB_URL,SB_KEY);
  }
  return client;
}
function displayName(u){
  if(!u) return '';
  var m=u.user_metadata||{};
  return m.full_name||m.name||(u.email?u.email.split('@')[0]:'User');
}
function notify(){ listeners.forEach(function(f){try{f(currentUser);}catch(e){}}); paintHeader(); }

function isAuthTrigger(el){
  if(!el||el.nodeType!==1)return false;
  if(el.closest&&el.closest('#emberAuthModal'))return false;
  if(el.hasAttribute&&el.hasAttribute('data-auth-btn'))return true;
  var t=(el.textContent||'').trim().toUpperCase().replace(/\s+/g,' ');
  return t==='SIGN IN'||t==='LOG IN'||t==='LOGIN'||t==='SIGN UP'||t==='CREATE ACCOUNT'||
    /^(SIGN IN|LOG IN|LOGIN)\b/.test(t)||el.getAttribute('data-auth-name')==='1';
}
function isAdmin(u){
  if(!u) return false;
  var email=(u.email||'').trim().toLowerCase();
  for(var i=0;i<ADMIN_EMAILS.length;i++){
    if(email && email===String(ADMIN_EMAILS[i]).trim().toLowerCase()) return true;
  }
  /* Email list khaali ho to name se pehchano: Zaigham Shah / Zaigham Syed */
  var m=u.user_metadata||{};
  var name=String(m.full_name||m.name||'').toLowerCase();
  return name.indexOf('zaigham')!==-1;
}
function paintAdminBtn(){
  var existing=document.getElementById('emberAdminBtn');
  if(!isAdmin(currentUser)){ if(existing)existing.remove(); return; }
  if(existing) return;
  if(!document.getElementById('emberAdminBtnStyle')){
    var st=document.createElement('style');
    st.id='emberAdminBtnStyle';
    st.textContent=
      '#emberAdminBtn{display:inline-flex;align-items:center;gap:6px;'+
      'padding:8px 16px;margin-left:14px;border-radius:999px;white-space:nowrap;'+
      'font:inherit;font-size:13px;font-weight:800;letter-spacing:.12em;'+
      'color:#1a0e00!important;text-decoration:none;'+
      'background:linear-gradient(92deg,#FFB300,#FF2E1F);'+
      'border:1px solid rgba(255,179,0,.7);'+
      'box-shadow:0 6px 22px -6px rgba(255,90,0,.75);'+
      'transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s ease}'+
      '#emberAdminBtn:hover{transform:translateY(-2px);'+
      'box-shadow:0 12px 30px -8px rgba(255,90,0,.9)}';
    document.head.appendChild(st);
  }
  var a=document.createElement('a');
  a.id='emberAdminBtn';
  a.href='admin.html';
  a.textContent='\u2699 ADMIN';
  a.title='Open admin panel';
  var nav=document.querySelector('#navigation')||
          document.querySelector('header nav')||
          document.querySelector('nav')||
          document.querySelector('header');
  if(!nav) return;
  var trigger=nav.querySelector('[data-auth-btn], #signInTrigger, .nav-auth-link');
  if(trigger) nav.insertBefore(a, trigger);
  else nav.appendChild(a);
}
function paintHeader(){
  paintAdminBtn();
  var btns=document.querySelectorAll('[data-auth-btn], a, button');
  btns.forEach(function(el){
    if(isAuthTrigger(el)||el.getAttribute('data-auth-name')){
      el.setAttribute('data-auth-name','1');
      el.textContent=currentUser?('👤 '+displayName(currentUser)+' · Logout'):'SIGN IN';
    }
  });
}
/* ---- kill old demo modal ---- */
function killOldDemo(root){
  root=root||document;
  var nodes=root.querySelectorAll?root.querySelectorAll('div,section,aside,dialog'):[]; 
  var killed=0;
  nodes.forEach(function(el){
    if(el.id==='emberAuthModal'||(el.closest&&el.closest('#emberAuthModal')))return;
    var t=el.textContent||'';
    if(/Demo only:\s*account access is not connected/i.test(t)){
      var target=el;
      for(var i=0;i<6&&target.parentElement&&target.parentElement!==document.body;i++){
        var p=target.parentElement;
        if((p.textContent||'').length>t.length+400)break;
        target=p;
      }
      target.style.setProperty('display','none','important');
      target.setAttribute('data-ember-old-demo','hidden');
      if(target.remove)try{target.remove();}catch(e){}
      killed++;
    }
  });
  return killed;
}
var demoObserver=null;
function watchOldDemo(){
  killOldDemo(document);
  if(demoObserver||typeof MutationObserver==='undefined')return;
  demoObserver=new MutationObserver(function(muts){
    var need=false;
    muts.forEach(function(m){m.addedNodes&&m.addedNodes.forEach(function(n){
      if(n.nodeType===1&&/Demo only/i.test(n.textContent||''))need=true;});});
    if(need)setTimeout(function(){killOldDemo(document);},0);
  });
  if(document.body)demoObserver.observe(document.body,{childList:true,subtree:true});
}
/* Capture-phase intercept: runs before site's own handlers */
function interceptClicks(){
  if(window.__eaIntercept)return; window.__eaIntercept=true;
  document.addEventListener('click',function(e){
    var el=e.target&&e.target.closest?e.target.closest('a,button,[data-auth-btn]'):null;
    if(!el||!isAuthTrigger(el))return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    killOldDemo(document);
    if(currentUser){logout();}
    else{
      var t=(el.textContent||'').toUpperCase();
      openModal(/SIGN UP|CREATE ACCOUNT/.test(t)?'signup':'login');
    }
  },true);
}

/* ---------- modal (EmberHall style) ---------- */
function ensureModal(){
  if(document.getElementById('emberAuthModal')) return;
  var d=document.createElement('div');
  d.id='emberAuthModal';
  d.innerHTML=
  '<style>'+
  '#emberAuthModal{position:fixed;inset:0;z-index:99999;display:none;place-items:center;background:rgba(7,5,16,.82);backdrop-filter:blur(6px);font-family:Inter,system-ui,sans-serif}'+
  '#emberAuthModal.open{display:grid}'+
  '.ea-card{width:min(420px,92vw);background:linear-gradient(165deg,#1c1338,#0d091e);border:1px solid rgba(255,179,0,.35);border-radius:20px;padding:28px;color:#fff;box-shadow:0 30px 80px rgba(0,0,0,.6)}'+
  '.ea-card h2{margin:0 0 4px;font-size:26px}.ea-card h2 span{color:#FFB300}'+
  '.ea-sub{color:#b9b3d6;font-size:14px;margin:0 0 18px}'+
  '.ea-card label{display:block;font-size:12px;letter-spacing:.08em;color:#b9b3d6;margin:12px 0 6px}'+
  '.ea-card input{width:100%;box-sizing:border-box;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:#070510;color:#fff;font-size:15px}'+
  '.ea-btn{width:100%;margin-top:18px;padding:13px;border:0;border-radius:12px;cursor:pointer;font-weight:800;font-size:15px;color:#fff;background:linear-gradient(92deg,#FFB300,#FF2E1F)}'+
  '.ea-link{background:none;border:0;color:#FFB300;cursor:pointer;font-weight:700;padding:0}'+
  '.ea-msg{display:none;margin-top:14px;padding:10px 12px;border-radius:10px;font-size:13px;background:rgba(255,46,31,.14);border:1px solid rgba(255,46,31,.45)}'+
  '.ea-msg.ok{background:rgba(46,204,113,.14);border-color:rgba(46,204,113,.5)}'+
  '.ea-x{float:right;background:none;border:0;color:#fff;font-size:20px;cursor:pointer}'+
  '</style>'+
  '<div class="ea-card"><button class="ea-x" id="eaClose">✕</button>'+
  '<h2>EMBER<span>HALL</span></h2><p class="ea-sub" id="eaSub">Sign in to book your seats</p>'+
  '<div id="eaNameWrap" style="display:none"><label>FULL NAME</label><input id="eaName" placeholder="Your name" autocomplete="name"></div>'+
  '<label>EMAIL</label><input id="eaEmail" type="email" placeholder="you@example.com" autocomplete="email">'+
  '<label>PASSWORD</label><input id="eaPass" type="password" placeholder="Minimum 6 characters" autocomplete="current-password">'+
  '<div class="ea-msg" id="eaMsg"></div>'+
  '<button class="ea-btn" id="eaSubmit">Sign In</button>'+
  '<p style="text-align:center;color:#b9b3d6;font-size:14px" id="eaSwitch"></p></div>';
  document.body.appendChild(d);
  var mode='login';
  window.__eaSetMode=function(m){
    mode=m;
    document.getElementById('eaNameWrap').style.display=m==='signup'?'block':'none';
    document.getElementById('eaSubmit').textContent=m==='signup'?'Create Account':'Sign In';
    document.getElementById('eaSub').textContent=m==='signup'?'Create your EmberHall account':'Sign in to book your seats';
    document.getElementById('eaSwitch').innerHTML=m==='signup'
      ?'Already have an account? <button class="ea-link" onclick="__eaSetMode(\'login\')">Sign in</button>'
      :'New here? <button class="ea-link" onclick="__eaSetMode(\'signup\')">Create account</button>';
    msg('');
  };
  function msg(t,ok){var e=document.getElementById('eaMsg');e.textContent=t;e.style.display=t?'block':'none';e.className='ea-msg'+(ok?' ok':'');}
  document.getElementById('eaClose').onclick=closeModal;
  d.addEventListener('click',function(e){if(e.target===d)closeModal();});
  document.getElementById('eaSubmit').onclick=function(){
    var email=document.getElementById('eaEmail').value.trim();
    var pass=document.getElementById('eaPass').value;
    var name=document.getElementById('eaName').value.trim();
    if(!email||pass.length<6){msg('Enter a valid email and a password of at least 6 characters.');return;}
    msg('Please wait…',true);
    var p=mode==='signup'?signup(email,pass,name):login(email,pass);
    p.then(function(r){
      if(r&&r.needsConfirm){msg('Account created! A confirmation link has been sent to your email — click it, then sign in.',true);return;}
      msg('Welcome to EmberHall! 🎬',true);
      setTimeout(closeModal,700);
      if(window.__eaAfterLogin){var f=window.__eaAfterLogin;window.__eaAfterLogin=null;f(currentUser);}
    }).catch(function(e){msg(friendly(e));});
  };
  window.__eaSetMode('login');
}
function friendly(e){
  var m=(e&&e.message)||String(e);
  if(/invalid login/i.test(m))return 'Incorrect email or password.';
  if(/already registered/i.test(m))return 'This email is already registered — please sign in.';
  if(/email not confirmed/i.test(m))return 'Please click the confirmation link in your email first.';
  return m;
}
function openModal(mode){killOldDemo(document);ensureModal();window.__eaSetMode(mode||'login');
  document.getElementById('emberAuthModal').classList.add('open');}
function closeModal(){var d=document.getElementById('emberAuthModal');if(d)d.classList.remove('open');}

/* ---------- auth actions ---------- */
function signup(email,password,name){
  var c=sb(); if(!c)return Promise.reject(new Error('The Supabase library did not load — please check your internet connection.'));
  return c.auth.signUp({email:email,password:password,
    options:{data:{full_name:name||email.split('@')[0]}}}).then(function(r){
    if(r.error)throw r.error;
    if(r.data&&r.data.user&&!r.data.session)return {needsConfirm:true,user:r.data.user};
    currentUser=r.data?r.data.user:null; notify();
    return {user:currentUser};
  });
}
function login(email,password){
  var c=sb(); if(!c)return Promise.reject(new Error('The Supabase library did not load — please check your internet connection.'));
  return c.auth.signInWithPassword({email:email,password:password}).then(function(r){
    if(r.error)throw r.error;
    currentUser=r.data?r.data.user:null; notify();
    return {user:currentUser};
  });
}
function logout(){
  var c=sb(); currentUser=null; notify();
  if(c&&c.auth.signOut)return c.auth.signOut();
  return Promise.resolve();
}
function init(){
  interceptClicks(); watchOldDemo();
  var c=sb(); paintHeader();
  if(!c)return Promise.resolve(null);
  return c.auth.getSession().then(function(r){
    currentUser=r.data&&r.data.session?r.data.session.user:null; notify();
    if(c.auth.onAuthStateChange)c.auth.onAuthStateChange(function(_e,session){
      currentUser=session?session.user:null; notify();});
    return currentUser;
  }).catch(function(){return null;});
}
/* Protect booking: resolves user, or opens login and resolves after login.
   Guest note: booking without account is intentionally NOT allowed;
   user must sign in so booking appears in admin panel with their name. */
function requireLogin(){
  if(currentUser)return Promise.resolve(currentUser);
  return init().then(function(u){
    if(u)return u;
    return new Promise(function(resolve){
      window.__eaAfterLogin=resolve; openModal('login');
    });
  });
}

window.EmberAuth={
  sb:sb, init:init, signup:signup, login:login, logout:logout,
  openModal:openModal, closeModal:closeModal, requireLogin:requireLogin,
  user:function(){return currentUser;},
  displayName:displayName, isAdmin:isAdmin, ADMIN_EMAILS:ADMIN_EMAILS,
  killOldDemo:killOldDemo,
  onChange:function(f){listeners.push(f); if(currentUser)f(currentUser);}
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
else init();
})();
