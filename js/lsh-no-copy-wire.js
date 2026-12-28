/* 🛡 Who js/lsh-no-copy.js protects in this course: tells lshNoCopy who is signed in, so a trainee gets the watermark
   and no copying, printing or screenshots of the course, and a trainer or admin doesn't.
   • The course (index.html): a trainee is state.traineeId set past the sign-in screen (their name is the watermark's);
     an admin (state.isAdmin, or an admin token), an admin previewing as a trainee (state.adminPreview, which includes
     🖥 Presenter view's trainer), the presenter's slides window and its live copy (?audience=1 / ?audience=mirror) and
     nobody signed in (the sign-in page) are unrestricted. Read again after every render() and once a second besides.
   • The Practice Lab (practice-lab/ and its case copies c/<slug>/) and the case documents (documents/): the course's
     session on this device, as the lab reads it: an unexpired admin token (lsh_admin_token, "a.…") is a trainer, an
     unexpired trainee token (lsh_auth_token, "t.…") a trainee, named by lsh_trainee-name. No course session (a local
     copy, the LSH Training Portal's copy) is unrestricted.
   • The course's own drag-and-drop exercises (the calendar, the email simulator, the intake and matching cards: an
     element marked draggable="true") still drag for a trainee: lsh-no-copy.js turns dragging off outside form fields,
     so this keeps it from cancelling a drag that starts on one of those. Dragging lesson text or pictures stays off.
   window.lshNoCopyWire: {roleNow(), sync()} (the checks read it). */
(function(){
"use strict";
if(!window.lshNoCopy) return;
var AUD = /^(1|mirror)$/.test(new URLSearchParams(location.search).get("audience") || "");
var TOKEN = /^[at]\.[^.]+\.\d{12,14}\.[A-Za-z0-9_-]{20,}$/;
function ls(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function token(k, kind){
  var stores = [function(){ return localStorage; }, function(){ return sessionStorage; }];
  for(var i = 0; i < stores.length; i++){
    try{ var v = stores[i]().getItem(k); if(v && TOKEN.test(v) && v[0] === kind && Number(v.split(".")[2]) > Date.now()) return v; }catch(e){}
  }
  return "";
}
function storedName(tok){
  try{ var n = JSON.parse(ls("lsh_trainee-name") || "null"); if(n) return String(n); }catch(e){}
  try{ return decodeURIComponent(tok.split(".")[1]).split("--")[0].replace(/-/g, " "); }catch(e){ return ""; }
}
function roleNow(){
  if(AUD) return null;
  if(typeof state === "object" && state){
    if(state.isAdmin || state.adminPreview || state.adminToken) return {role: "trainer"};
    if(!state.traineeId || state.view === "login") return null;
    var reg = state.regName && state.regName.last ? ((state.regName.first || "") + " " + state.regName.last).trim() : "";
    return {role: "trainee", name: state.traineeName || reg};
  }
  if(token("lsh_admin_token", "a")) return {role: "trainer"};
  var t = token("lsh_auth_token", "t");
  return t ? {role: "trainee", name: storedName(t)} : null;
}
var last = null;
function sync(){
  var u = roleNow(), sig = u ? u.role + "|" + (u.name || "") : "";
  if(sig === last) return;
  last = sig;
  lshNoCopy.setUser(u);
}
if(typeof window.render === "function"){
  var _render = window.render;
  window.render = function(){ var r = _render.apply(this, arguments); try{ sync(); }catch(e){} return r; };
}
// the course's own draggable cards keep dragging: the no-copy listener's preventDefault is a no-op for this one event
window.addEventListener("dragstart", function(e){
  var t = e.target;
  if(lshNoCopy.active && t && t.closest && t.closest('[draggable="true"]')) e.preventDefault = function(){};
}, true);
window.addEventListener("storage", function(){ try{ sync(); }catch(e){} });
setInterval(function(){ try{ sync(); }catch(e){} }, 1000);
sync();
window.lshNoCopyWire = {roleNow: roleNow, sync: sync};
})();
