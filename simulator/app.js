const samples=[
 {a:'بِسْمِ ٱللَّهِ',t:'Bismillah',e:'In the name of Allah',r:'Sample · 1'},
 {a:'ٱلْحَمْدُ لِلَّهِ',t:'Al-hamdu lillah',e:'All praise belongs to Allah',r:'Sample · 2'},
 {a:'ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',t:'Ar-Rahman ar-Rahim',e:'The Most Compassionate, the Most Merciful',r:'Sample · 3'}
];
let i=0,playing=false,mode=3,repeat=0,volume=7,hideTimer;
const q=s=>document.querySelector(s), arabic=q('#arabic'),translit=q('#translit'),translation=q('#translation'),ref=q('#ref'),overlay=q('#overlay');
function render(){const v=samples[i];arabic.textContent=v.a;translit.textContent=v.t;translation.textContent=v.e;ref.textContent=v.r;arabic.classList.toggle('hidden',mode===4);translit.classList.toggle('hidden',![2,3].includes(mode));translation.classList.toggle('hidden',![1,3,4].includes(mode));}
function show(text,speak=false){overlay.textContent=text;overlay.hidden=false;clearTimeout(hideTimer);hideTimer=setTimeout(()=>overlay.hidden=true,2400);if(speak&&'speechSynthesis'in window){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(text.replace(/\n/g,' ')));}}
function help(){show('HELP\nSpace — Play/Pause\n← / → — Previous/Next\nA — Text mode\nR — Repeat\n↑ / ↓ — Volume\nM — Main menu',true)}
function next(){i=(i+1)%samples.length;render();show('Next āyah');}
function prev(){i=(i-1+samples.length)%samples.length;render();show('Previous āyah');}
document.addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();playing=!playing;show(playing?'Playing':'Paused',true)} else if(e.key==='ArrowRight')next(); else if(e.key==='ArrowLeft')prev(); else if(e.key.toLowerCase()==='a'){mode=(mode+1)%5;const names=['Arabic','Arabic + translation','Arabic + transliteration','Arabic + transliteration + translation','Translation'];render();show('TEXT MODE\n'+names[mode],true)} else if(e.key.toLowerCase()==='r'){repeat=(repeat+1)%5;show('REPEAT\n'+['Off','Current āyah','3 times','5 times','Continuous'][repeat],true)} else if(e.key.toLowerCase()==='h')help(); else if(e.key==='ArrowUp'){volume=Math.min(10,volume+1);show('VOLUME\n'+ '█'.repeat(volume)+'░'.repeat(10-volume)+'\n'+volume+' / 10',true)} else if(e.key==='ArrowDown'){volume=Math.max(0,volume-1);show('VOLUME\n'+ '█'.repeat(volume)+'░'.repeat(10-volume)+'\n'+volume+' / 10',true)} else if(e.key.toLowerCase()==='m'){show('SELECT SURAH\n34  Saba\n35  Fatir\n▶ 36  Ya-Sin\n37  As-Saffat\n38  Sad',true)}});render();
