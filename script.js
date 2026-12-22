// ---- Settings ----
const PIN = "0106";
// Song file (keep it in the same folder as index.html)
const SONG = "The-1975.mp3";
// ------------------
const boxesEl=document.getElementById('boxes'),msg=document.getElementById('msg'),card=document.getElementById('card'),goBtn=document.getElementById('go');
let locked=false;const inputs=[];
for(let i=0;i<PIN.length;i++){
  const el=document.createElement('input');
  el.type='tel';el.inputMode='numeric';el.maxLength=1;el.autocomplete='off';el.setAttribute('aria-label','PIN digit '+(i+1));
  el.addEventListener('input',()=>{el.value=el.value.replace(/\D/g,'').slice(-1);if(el.value){if(i<inputs.length-1)inputs[i+1].focus();else tryUnlock();}});
  el.addEventListener('keydown',e=>{
    if(e.key==='Backspace'&&!el.value&&i>0){inputs[i-1].value='';inputs[i-1].focus();}
    else if(e.key==='ArrowLeft'&&i>0)inputs[i-1].focus();
    else if(e.key==='ArrowRight'&&i<inputs.length-1)inputs[i+1].focus();
    else if(e.key==='Enter')tryUnlock();});
  el.addEventListener('focus',()=>el.select());
  el.addEventListener('paste',e=>{e.preventDefault();const d=(e.clipboardData.getData('text')||'').replace(/\D/g,'').slice(0,inputs.length);d.split('').forEach((c,k)=>inputs[k].value=c);if(d.length===inputs.length)tryUnlock();else if(d.length)inputs[d.length].focus();});
  boxesEl.appendChild(el);inputs.push(el);
}
function tryUnlock(){
  if(locked)return;
  const entered=inputs.map(x=>x.value).join('');
  if(entered.length<PIN.length){msg.textContent='Enter all '+PIN.length+' digits';return;}
  if(entered===PIN){
    locked=true;card.classList.add('ok');
    document.getElementById('title').textContent='Unlocked ✨';msg.textContent='Welcome in…';
    inputs.forEach(x=>x.disabled=true);
    setTimeout(()=>{document.body.classList.add('app');show('surprise');window.scrollTo(0,0)},900);
  }else{
    card.classList.remove('shake');void card.offsetWidth;card.classList.add('shake');
    msg.textContent='Wrong PIN, try again';inputs.forEach(x=>x.value='');inputs[0].focus();
  }
}
goBtn.onclick=tryUnlock;inputs[0].focus();

function show(name){
  document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id==='s-'+name));
  if(name==='letter'){document.getElementById('closed').classList.remove('hide');document.getElementById('opened').classList.add('hide');}
  window.scrollTo(0,0);
}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));
document.getElementById('openEnv').onclick=()=>{document.getElementById('closed').classList.add('hide');document.getElementById('opened').classList.remove('hide');};
document.getElementById('closed').querySelector('svg').onclick=()=>document.getElementById('openEnv').click();

const disc=document.getElementById('disc'),audio=document.getElementById('audio'),song=document.getElementById('song');
if(SONG)audio.src=SONG;
disc.onclick=()=>{
  const on=!disc.classList.contains('playing');
  disc.classList.toggle('playing',on);
  if(SONG){on?audio.play().catch(()=>{}):audio.pause();song.textContent=on?'♫ Now playing: About You':'♫ About You';}
  else song.textContent='♫ About You (song file not added yet)';
};