// The mock fields are buttons. No credentials are accepted or saved.

(()=>{
const get=id=>document.getElementById(id), gate=get('gate'), first=gate.querySelector('.mock');
function openGate(){
 get('challenge').hidden=false;get('lesson').hidden=true;
 gate.setAttribute('aria-labelledby','gateTitle');gate.showModal();first.focus();
}
function reveal(safe){
 if(get('challenge').hidden)return;
 get('challenge').hidden=true;get('lesson').hidden=false;
 gate.setAttribute('aria-labelledby','verdict');
 get('verdict').textContent=safe?'Good catch!':'BUSTED!';
 const tone=safe?'#10664b':'#b43425';
 get('lesson').style.setProperty('--accent',tone);
 get('lesson').style.setProperty('--tint',safe?'#def6ce':'#ffe6d9');
 get('verdict').style.color=tone;
 get('explain').textContent=safe?'You skipped an unnecessary login. That kept your details private.':'That sign-in screen was a trap. Anyone can copy a school’s colours and logo.';
 const next = get('playNow');
 next.textContent = safe ? 'Continue to arcade →' : 'Back to home';
 next.onclick = () => {
   gate.close();
   if (safe) {
     location.hash = 'arcade';
   } else {
     history.replaceState(history.state, '', location.pathname + location.search);
     window.scrollTo({top: 0, behavior: 'instant'});
   }
 };
 gate.scrollTop=0;get('playNow').focus({preventScroll:true});
}
gate.querySelectorAll('.mock,#attempt').forEach(b=>b.onclick=()=>reveal(false));
gate.querySelector('.guest').onclick=()=>reveal(true);
gate.onkeydown=e=>{
 if(get('challenge').hidden||e.altKey||e.key.length!==1||e.key===' '||e.metaKey||e.ctrlKey)return;
 e.preventDefault();reveal(false);
};
gate.onpaste=gate.ondrop=e=>{e.preventDefault();reveal(false)};
get('loginReplay').onclick=openGate;
if(!location.hash)openGate();
})();
