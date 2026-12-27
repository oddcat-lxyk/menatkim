{
const LANGS=['he','ru','en'],VIEWS=['home','check','methods','learn','quiz','help'],LN=['עברית','Русский','English'];
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const app=document.getElementById('app'),root=document.documentElement;
let mi_=0,li=0,ck=-1,view='home',film=null,size=Math.min(4,+(store.get('fs')??1)),font=Math.min(2,+(store.get('font')||0)),hc=store.get('contrast')=='1',q=fresh();
function fresh(){return{i:-1,ans:[],picked:null}}
const L=a=>a[li],T=k=>TXT[k][li];
const go=(v,l=li)=>'#'+LANGS[l]+(v=='home'?'':'-'+v);
const svg=(vb,inner)=>`<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
const tel=n=>`<span class="tel">${n}</span>`;
const icon={clock:()=>svg('-150 -150 300 300',Art.clock(40)),lock:()=>svg('-130 -135 260 270',Art.lock()),id:()=>svg('-155 -155 310 310',Art.id()),env:()=>svg('-150 -165 300 270',Art.env()),cell:()=>svg('-250 -250 500 500',Art.cell(`<rect x="-62" y="-70" width="124" height="124" rx="28" fill="${C.red}"/><path d="M0 -46 V14 M-26 -8 L0 18 L26 -8" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`))};
const wide=i=>svg('-250 -250 500 400',i);
const who=n=>`<image href="c-${n}.webp?v=20261227c" x="-250" y="-240" width="500" height="560" preserveAspectRatio="xMidYMin meet"/>`;
const pic={crook:()=>wide(who('hood')),bank:()=>wide(who('bank')),police:()=>wide(who('police')),tech:()=>wide(who('tech')),kid:()=>wide(who('kid')),gran:()=>wide(who('granw')),
 cell:()=>wide(g(0,-40,.72,Art.cell(`<rect x="-94" y="-150" width="188" height="70" rx="16" fill="${C.red}"/><rect x="-94" y="-60" width="188" height="70" rx="16" fill="${C.blue}"/><path d="M-74 -115 H74 M-74 -25 H40" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`,C.cream))),
 chart:()=>wide(`<rect x="-190" y="-190" width="380" height="270" rx="22" fill="#fff"/><path d="M-150 30 L-80 -20 L-20 0 L50 -90 L140 -150" fill="none" stroke="${C.gr}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 30"/><path d="M-150 40 L-60 46 L30 42 L150 48" stroke="${C.red}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="-60" y="80" width="120" height="50" fill="${C.grey}"/>`),
 env:()=>wide(g(0,-30,1.35,Art.env())),id:()=>wide(g(0,-50,1.35,Art.id(),-5)),
 heart:()=>wide(g(0,-40,.72,Art.cell(`<path d="M0 90 C-160 -20 -90 -140 0 -60 C90 -140 160 -20 0 90Z" transform="scale(.75)" fill="${C.red}"/>`,'#fff'))),
 car:()=>wide(who('hood')+g(-120,100,.6,Art.env(),-8))};
const mi={home:'M4 13 L16 3 L28 13 V28 H20 V19 H12 V28 H4Z',film:'M7 4 L27 16 L7 28Z',methods:'M16 3 L30 28 H2Z M16 12 V19 M16 23 V24',quiz:'M5 17 L13 25 L28 7',check:'M13 4 A9 9 0 1 0 13.1 4 M20 20 L28 28',learn:'M16 8 C12 5 6 5 3 6 V26 C6 25 12 25 16 28 C20 25 26 25 29 26 V6 C26 5 20 5 16 8 V28',help:'M16 3 L28 7 V16 C28 23 22 27 16 29 C10 27 4 23 4 16 V7Z M16 9 V17 M16 22 V22.1'};
const mico=k=>`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${mi[k]}" fill="${/quiz|methods|help|check|learn/.test(k)?'none':'currentColor'}" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
// line icons (32x32) for tiles and labels
const ln={hand:'M8 17 V9 M12.5 16 V5 M17 16 V4 M21.5 16 V7 M8 17 L5 14 C3 13 2 15 3 17 L8 25 C10 28 12 29 16 29 C22 29 26 26 26 20 V11 M21.5 16 V16',down:'M3 15 C8 7 24 7 29 15 L26 19 L21 17 V14 C18 13 14 13 11 14 V17 L6 19Z M16 20 V29 M12 25 L16 29 L20 25',call:'M7 4 L12 4 L14 11 L11 13 C12 17 15 20 19 21 L21 18 L28 20 V25 C28 27 27 28 25 28 C13 27 5 19 4 7 C4 5 5 4 7 4Z',screen:'M9 3 H23 V29 H9Z M13 25 H19 M12 10 H20 M12 15 H20',wave:'M3 14 V18 M8 9 V23 M13 4 V28 M18 10 V22 M23 6 V26 M28 13 V19',id:'M3 7 H29 V25 H3Z M10 12 A2.5 2.5 0 1 0 10.1 12 M6 21 C7 17 13 17 14 21 M18 13 H25 M18 18 H25',key:'M11 11 A6 6 0 1 0 11.1 11 M15 14 L27 5 M22 9 L26 14',save:'M7 4 L12 4 L14 11 L11 13 C12 17 15 20 19 21 L21 18 L28 20 V25 C28 27 27 28 25 28 C13 27 5 19 4 7 C4 5 5 4 7 4Z M23 3 V13 M18 8 H28',bell:'M16 4 C10 4 8 9 8 14 C8 20 5 22 5 24 H27 C27 22 24 20 24 14 C24 9 22 4 16 4Z M13 28 H19',mute:'M9 3 H23 V29 H9Z M3 27 L29 5',house:'M4 14 L16 4 L28 14 V28 H4Z M12 19 H20 M16 15 V23',talk:'M3 5 H20 V16 H10 L5 20 V16 H3Z M24 11 H29 V22 H27 V26 L22 22 H13 V20',quote:'M3 5 H29 V22 H14 L7 28 V22 H3Z M9 11 H23 M9 16 H19',eye:'M2 16 C8 6 24 6 30 16 C24 26 8 26 2 16Z M16 12 A4 4 0 1 0 16.1 12',ok:'M5 17 L13 25 L28 7',courier:'M2 8 H19 V22 H2Z M19 13 H25 L30 18 V22 H19 M8 22 A3 3 0 1 0 8.1 22 M24 22 A3 3 0 1 0 24.1 22',cut:'M5 5 L27 27 M27 5 L5 27',bankk:'M3 12 L16 4 L29 12Z M7 13 V24 M13 13 V24 M19 13 V24 M25 13 V24 M3 28 H29',pol:'M16 3 L28 7 V16 C28 23 22 27 16 29 C10 27 4 23 4 16 V7Z M11 16 L15 20 L22 12',tap:'M9 3 H23 V29 H9Z M16 10 V17 M16 22 V22.1',box:'M4 9 H28 V28 H4Z M4 9 L8 4 H24 L28 9 M12 15 H20',law:'M16 4 V28 M10 28 H22 M5 9 H27 M5 9 L2 19 H9 L6 9 M27 9 L23 19 H30 L27 9',next:'M10 4 L24 16 L10 28',money:'M2 8 H30 V24 H2Z M16 12 A4 4 0 1 0 16.1 12 M6 12 V12.1 M26 20 V20.1',down2:'M9 3 H23 V29 H9Z M16 9 V20 M12 16 L16 20 L20 16',link:'M13 19 L19 13 M14 9 L18 5 A6 6 0 0 1 27 14 L23 18 M18 23 L14 27 A6 6 0 0 1 5 18 L9 14',ask:'M10 11 C10 3 23 3 23 11 C23 16 16 16 16 21 M16 27 V27.1',stop:'M10 3 H22 L29 10 V22 L22 29 H10 L3 22 V10Z M16 9 V17 M16 22.5 V22.6',secret:'M9 14 V10 C9 2 23 2 23 10 V14 M5 14 H27 V29 H5Z M16 19 V24'};
const lico=(k,c='')=>`<svg class="lico ${c}" viewBox="0 0 32 32" aria-hidden="true"><path d="${ln[k]}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
// picture tile: big icon and a short title, the explanation opens on tap
const tile=(pic,h,p)=>`<li><details><summary>${pic}<h3>${h}</h3><span class="more">${lico('next')}</span></summary><p>${p}</p></details></li>`;
const SITE='https://oddcm.com/';
const langs=()=>LN.map((n,i)=>`<button data-lang="${i}" lang="${LANGS[i]}" aria-pressed="${i==li}">${n}</button>`).join('');
const fbtn=()=>`<button class="fb" data-font aria-haspopup="dialog"><span aria-hidden="true">${L(TXT.abc).slice(0,2)}</span>${T('font')}</button>`;
const head=()=>`<button class="skip" data-skip>${T('skip')}</button><header><div class="in"><a class="brand" href="${go('home')}">${svg('-300 -215 600 430',Art.phone())}${T('name')}</a><div class="set">
 ${langs()}${fbtn()}</div></div></header>
 <nav aria-label="${T('mainNav')}"><ul>${VIEWS.map(v=>`<li><a href="${go(v)}" ${v==view?'aria-current="page"':''}>${mico(v)}<span>${TXT.nav[v][li]}</span></a></li>`).join('')}</ul></nav>`;
const IG=['menatkim_','menatkim_ru','menatkim_en'];
const insta=()=>`<a class="ig" href="https://www.instagram.com/${IG[li]}/" target="_blank" rel="noopener"><svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3"><rect x="4" y="4" width="24" height="24" rx="7"/><circle cx="16" cy="16" r="5.5"/><circle cx="22.6" cy="9.4" r=".7"/></svg><span>${T('ig')}<b dir="ltr">@${IG[li]}</b></span></a>`;
const foot=()=>`<footer><div class="igw">${insta()}</div><details class="src"><summary>${T('srcH')}</summary><div class="in"><p>${T('srcP')}</p><ul>${TXT.src.map(([u,t])=>`<li><a href="${u}" target="_blank" rel="noopener">${L(t)}</a></li>`).join('')}</ul></div></details>
 <div class="credit"><a href="${SITE}" target="_blank" rel="noopener"><span>${T('built')}</span>${LOGO}<u dir="ltr">ODDCM.com</u></a></div></footer>`;
// the button that is always on screen, and the big menu it opens
const menu=()=>`<div class="dock"><button class="fab" data-menu aria-haspopup="dialog"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 7H24M4 14H24M4 21H24" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/></svg>${T('menu')}</button>${fbtn()}</div>
 <dialog id="menu" aria-labelledby="menuh"><div class="mtop"><h2 id="menuh">${T('menuH')}</h2><button data-close>${T('close')}</button></div>
 <ul class="tiles">${['home','check','help','film','learn','methods','quiz'].map(v=>`<li><a href="${v=='film'?'#film':go(v)}" ${v=='film'?'data-film':'data-nav'} ${v==view?'aria-current="page"':''}>${mico(v)}${v=='film'?T('watch'):TXT.nav[v][li]}</a></li>`).join('')}</ul>
 <h3>${T('lang')}</h3><div class="set">${langs()}</div>${insta()}</dialog>
 <dialog id="fontbox" aria-labelledby="fonth"><div class="mtop"><h2 id="fonth">${T('fontH')}</h2><button data-close>${T('close')}</button></div>
 <div class="fonts">${TXT.fonts.map((f,i)=>`<button data-setfont="${i}" aria-pressed="${i==font}"><b class="f${i}" aria-hidden="true">${T('abc')}</b>${L(f)}</button>`).join('')}</div>
 <h3 id="szh">${T('sizeH')}</h3><div class="sz" role="group" aria-labelledby="szh"><button data-step="-1"><b aria-hidden="true">−</b>${T('smaller')}</button><output class="dots" id="dots"></output><button data-step="1"><b aria-hidden="true">+</b>${T('bigger')}</button></div>
 <p class="q sample">${T('sample')}</p><div class="set"><button data-contrast aria-pressed="${hc}">${T('contrast')}</button></div></dialog>`;
const film_=()=>`<section class="band s" id="film"><div class="in film"><div id="vid">${video()}</div><div><h2>${T('watch')}</h2><p class="lead">${T('watchP')}</p><div class="set" role="group" aria-label="${T('filmLang')}">${LN.map((n,i)=>`<button data-filmlang="${i}" lang="${LANGS[i]}" aria-pressed="${i==(film??li)}">${n}</button>`).join('')}</div></div></div></section>`;
const card=(v,h,p,ic)=>`<li><a href="${go(v)}"><span class="ii">${ic}</span><div><strong>${h}</strong><p>${p}</p></div></a></li>`;
const home=()=>`
 <section class="hero"><div class="in"><div class="txt"><h1>${T('h1')}</h1><p class="lead">${T('lead')}</p></div><img src="p1.webp?v=20261227c" width="496" height="760" alt=""></div></section>
 <section class="band tasks"><div class="in"><h2>${T('nowQ')}</h2><ul class="go">${TXT.task.map(([a,b],i)=>`<li class="g${i}"><a href="${go(['check','help','learn'][i])}"><span class="gi">${i==2?mico('learn'):lico(['call','stop'][i])}</span><div><strong>${L(a)}</strong><p>${L(b)}</p></div><span class="arr">${lico('next')}</span></a></li>`).join('')}</ul></div></section>
 <section class="band y"><h2 class="sr">${T('stepsH')}</h2><ol class="in steps">${TXT.steps.map(([a,b],i)=>`<li><div class="sic">${lico(['hand','down','call'][i])}<b>${i+1}</b></div><h3>${L(a)}</h3><p>${L(b)}</p></li>`).join('')}</ol></section>
 ${film_()}
 <section class="band"><div class="in"><h2>${T('moreH')}</h2><ul class="mo">${['learn','methods','quiz'].map(v=>card(v,TXT.nav[v][li],L(TXT.more[v]),mico(v))).join('')}</ul></div></section>`;
// quick check: pick what they ask for, get one clear answer
const check=()=>{if(ck<0)return `<section class="band"><div class="in"><h1>${T('cH')}</h1><p class="lead">${T('cP')}</p><ul class="ck">${TXT.check.map(([k,h],i)=>`<li><button data-ck="${i}"><span class="ci">${lico(k)}</span>${L(h)}</button></li>`).join('')}</ul></div></section>`;
 const [k,h,f,d]=TXT.check[ck],pol=/courier|pol|ask|secret/.test(k);
 return `<section class="band"><div class="in"><div class="rs"><div class="top">${lico('stop')}<div><p>${L(h)}</p><h1 id="ckh" tabindex="-1">${T('cR')}</h1></div></div><div class="bod"><p class="fact">${L(f)}</p>
 <div class="todo"><h2>${lico('ok')}${T('doit')}</h2><p>${L(d)}</p></div><p class="sayit">${T('cSay')}<b>${L(TXT.say[{money:0,key:1,id:2,link:2,down2:2,secret:2,courier:0,pol:2,ask:2}[k]])}</b></p>
 <div class="acts">${pol?`<a class="btn pri" href="tel:100">${T('callNow')}: ${tel(100)}</a>`:`<a class="btn pri" href="${go('help')}" data-to="banks">${T('callNow')}: ${T('bankBtn')}</a>`}<a class="btn war" href="${go('help')}">${T('cGave')}</a><button class="alt" data-ck="-1">${T('cAgain')}</button></div></div></div></div></section>`};
const learn=()=>`<section class="band"><div class="in"><h1>${T('learnH')}</h1><p class="lead"><a class="btn big pri" href="#film" data-film>${lico('next','')}${T('watch')}</a></p><h2 style="margin-top:1.4em">${T('signsH')}</h2><p class="lead">${T('signsP')}</p><p class="tip">${T('tapH')}</p><ol class="tl five">${TXT.signs.map(([ic,a,b])=>tile(`<span class="ic">${icon[ic]()}</span>`,L(a),L(b))).join('')}</ol></div></section>
 <section class="band y"><div class="in"><h2>${T('trustH')}</h2><ul class="tl three3">${TXT.trust.map(([a,b],i)=>tile(`<span class="ic">${lico(['screen','wave','id'][i])}</span>`,L(a),L(b))).join('')}</ul></div></section>
 <section class="band b"><div class="in"><h2>${T('sayH')}</h2><ul class="say">${TXT.say.map(s=>`<li>${L(s)}</li>`).join('')}</ul></div></section>
 <section class="band"><div class="in"><h2>${T('prepH')}</h2><ul class="tl three3">${TXT.prep.map(([a,b],i)=>tile(`<span class="ic">${lico(['key','save','bell','mute','house','talk'][i])}</span>`,L(a),L(b))).join('')}</ul><ul class="mo">${['methods','quiz'].map(v=>card(v,TXT.nav[v][li],L(TXT.more[v]),mico(v))).join('')}</ul></div></section>`;
const video=()=>{const l=LANGS[film??li];return `<video controls playsinline preload="metadata" poster="film-${l}.jpg?v=20261227c" src="film-${l}.mp4?v=20261227c" aria-label="${T('watch')}"></video>`};
// one scam at a time: arrows, swipe, or pick a picture
// the whole scam fits one screen: fit() picks the lightest layout that does (3 and 4 = one part open at a time)
let lvl=0,part=0;
const parts=m=>[['say1','quote','say3',L(m.s)],['tru','eye','truth',L(m.w)],['do','ok','doit',L(m.d).replace(/\*\d{4}/g,tel)]];
const slide=(k=mi_)=>{const m=TXT.methods[k],acc=lvl>2;return `<article class="m"><div class="pic">${pic[m.p]()}</div><div class="mt"><h2 id="mh" tabindex="-1">${L(m.t)}</h2></div>${parts(m).map(([c,ic,h,t],i)=>{const on=!acc||i==part;return `<div class="mb ${c}${on?' on':''}"><h3>${acc?`<button data-part="${i}" aria-expanded="${on}">${lico(ic)}<span>${T(h)}</span></button>`:lico(ic)+T(h)}</h3>${on?`<p>${t}</p>`:''}</div>`}).join('')}</article>`};
const cnt=()=>`<span class="tel">${mi_+1} / ${TXT.methods.length}</span>`;
const methods=()=>`<section class="band y car"><div class="in"><h1>${T('mH')}</h1><div id="slide" data-swipe>${slide()}</div>
 <div class="cbar" role="group" aria-label="${TXT.nav.methods[li]}"><button data-go="-1">${lico('next','back')}<span>${T('prevM')}</span></button><button class="all" data-all aria-haspopup="dialog"><span>${T('pickM')}</span><b id="cnt" aria-live="polite">${cnt()}</b></button><button data-go="1"><span>${T('nextM')}</span>${lico('next')}</button></div></div></section>
 <dialog id="allbox" aria-labelledby="allh"><div class="mtop"><h2 id="allh">${T('pickM')}</h2><button data-close>${T('close')}</button></div><ul class="pick">${TXT.methods.map((m,i)=>`<li><button data-pick="${i}" aria-pressed="${i==mi_}"><span class="pic">${pic[m.p]()}</span>${L(m.t)}</button></li>`).join('')}</ul></dialog>`;
function fit(){const car=app.querySelector('.car');if(!car)return;const s=document.getElementById('slide'),dock=app.querySelector('.dock'),was=part;
 car.style.minHeight='';const room=innerHeight-dock.offsetHeight-(car.getBoundingClientRect().top+scrollY);
 for(lvl=0;lvl<5;lvl++){car.dataset.l=lvl;let ok=true;
  for(let k=0;ok&&k<TXT.methods.length;k++)for(part=0;ok&&part<(lvl>2?3:1);part++){s.innerHTML=slide(k);ok=car.offsetHeight<=room}
  if(ok)break}
 lvl=Math.min(lvl,4);part=was;s.innerHTML=slide();car.style.minHeight=Math.max(room,0)+'px'}
function show(i){const n=TXT.methods.length,dir=i>mi_?1:-1;mi_=(i+n)%n;part=0;const s=document.getElementById('slide');s.innerHTML=slide();document.getElementById('cnt').innerHTML=cnt();
 s.classList.remove('in1','in2');void s.offsetWidth;s.classList.add((dir>0)==(li>0)?'in1':'in2');
 app.querySelectorAll('[data-pick]').forEach((x,k)=>x.setAttribute('aria-pressed',k==mi_))}
const help=()=>`<section class="band r"><div class="in"><h1>${T('hH')}</h1><p class="lead">${T('hP')}</p><ul class="nums">${TXT.nums.map(([n,t])=>`<li><a href="tel:${n}"><b>${tel(n)}</b>${L(t)}</a></li>`).join('')}</ul></div></section>
 <section class="band"><h2 class="sr">${T('nowH')}</h2><ol class="in act">${TXT.hs.map(([a,b],i)=>`<li><span class="ai">${lico(['cut','bankk','pol','tap','box','law'][i])}</span><h3>${L(a)}</h3><p>${L(b).replace(/\*\d{4}/g,tel)}</p></li>`).join('')}</ol></section>
 <section class="band y" id="banks"><div class="in"><h2>${T('bankH')}</h2><p class="lead">${T('bankP')}</p><div class="banks">${TXT.banks.map(([n,p])=>`<a href="tel:${p}"><span>${L(n)}</span><b>${tel(p)}</b></a>`).join('')}</div></div></section>`;
const opts=c=>c.o||[TXT.scam,TXT.real];
function quiz(){
 const n=TXT.quiz.length;
 if(q.i<0)return `<section class="band y"><div class="in quiz"><h1>${T('qH')}</h1><p class="lead">${T('qP')}</p><button class="big btn pri" data-q="next" style="margin-top:24px">${T('start')}</button><div style="margin-top:30px">${svg('-300 -300 600 510',Art.phone(60,-6))}</div></div></section>`;
 if(q.i>=n){
  const ok=TXT.quiz.map((c,i)=>q.ans[i]===c.a),s=ok.filter(Boolean).length,ax=k=>[TXT.quiz.filter((c,i)=>c.k==k&&ok[i]).length,TXT.quiz.filter(c=>c.k==k).length],r=TXT.res.find(r=>s>=r[0]);
  const miss=[...new Set(TXT.quiz.filter((c,i)=>!ok[i]).map(c=>c.m))];
  return `<section class="band y"><div class="in quiz"><p class="score"><span class="tel">${s}<small> / ${n}</small></span></p><h1 tabindex="-1" id="qf">${L(r[1])}</h1><p class="lead">${L(r[2])}</p>
  ${[['know',0],['care',1]].map(([t,k])=>{const [a,b]=ax(k);return `<div class="axis"><p><span>${T(t)}</span><span dir="ltr">${a} / ${b}</span></p><div><i style="width:${a/b*100}%"></i></div></div>`}).join('')}
  ${miss.length?`<h2 style="margin-top:30px">${T('review')}</h2><div class="links">${miss.map(id=>id=='help'?`<a href="${go('help')}">${T('hH')}</a>`:`<a href="${go('methods')}" data-to="${id}">${L(TXT.methods.find(m=>m.id==id).t)}</a>`).join('')}</div>`:''}
  <div class="set" style="margin-top:26px"><button class="big" data-q="again">${T('again')}</button><a class="btn big pri" href="${go('home')}">${T('watch')}</a></div><p style="margin-top:20px">${T('note')}</p></div></section>`}
 const c=TXT.quiz[q.i],p=q.picked;
 return `<section class="band y"><div class="in quiz"><h1 class="qn">${T('question')} ${q.i+1} ${T('of')} ${n}</h1><div class="bar" aria-hidden="true">${TXT.quiz.map((c,i)=>`<i class="${i<q.ans.length?(q.ans[i]===c.a?'ok':'no'):i==q.i?'now':''}"></i>`).join('')}</div>
 <div id="qf" tabindex="-1">${c.ctx?`<p class="ctx">${L(c.ctx)}</p>`:''}${c.msg?`<div class="msg"><small>${L(c.from)}</small>${L(c.msg)}</div>`:''}</div>
 <div class="opts ${c.o?'':'two'}">${opts(c).map((o,i)=>`<button data-a="${i}" ${p!=null?'disabled':''} class="${p==null?'':i==c.a?'ok':i==p?'no':''}">${p==null?'':i==c.a?'<b aria-hidden="true">✓</b>':i==p?'<b aria-hidden="true">✗</b>':''}${c.kind=='pick'?`<span dir="ltr">${L(o)}</span>`:L(o)}</button>`).join('')}</div>
 <div aria-live="polite">${p==null?'':`<div class="exp" id="qe" tabindex="-1"><h2>${p==c.a?T('right'):T('wrong')}</h2><p>${L(c.e).replace(/\*\d{4}/g,tel)}</p><button class="big" data-q="next">${q.i==n-1?T('finish'):T('next')}</button></div>`}</div></div></section>`}
const pages={home,check,methods,learn,quiz,help};
function draw(){root.lang=LANGS[li];root.dir=li?'ltr':'rtl';root.dataset.view=view;document.title=(view=='home'?'':TXT.nav[view][li]+' · ')+T('name');app.innerHTML=head()+'<main id="main" tabindex="-1">'+pages[view]()+'</main>'+foot()+menu();look()}
function look(){root.dataset.size=size;root.dataset.font=font;if(hc)root.dataset.contrast='1';else delete root.dataset.contrast;
 app.querySelectorAll('[data-setfont]').forEach((x,i)=>x.setAttribute('aria-pressed',i==font));app.querySelector('[data-contrast]')?.setAttribute('aria-pressed',hc);
 const d=document.getElementById('dots');d.innerHTML=[0,1,2,3,4].map(i=>`<i class="${i<=size?'on':''}"></i>`).join('')+`<span class="sr">${size+1} / 5</span>`;app.querySelector('[data-step="-1"]').disabled=size==0;app.querySelector('[data-step="1"]').disabled=size==4;fit()}
function route(first){const m=/^#(he|ru|en)(?:-(check|methods|learn|quiz|help))?$/.exec(location.hash);
 if(m){const nv=m[2]||'home',nl=LANGS.indexOf(m[1]),ch=nv!=view;if(ch)ck=-1;li=nl;view=nv;store.set('lang',m[1]);draw();if(ch&&!pend){scrollTo(0,0);focusMain()}}
 else if(first){const s=LANGS.indexOf(store.get('lang'));li=s<0?0:s;draw()}
 if(pend){const id=pend;pend=null;document.getElementById(id)?.scrollIntoView()}}
let pend=null;
const focusMain=()=>document.getElementById('main').focus({preventScroll:true});
const toFilm=()=>{document.getElementById('film').scrollIntoView({behavior:'smooth'});app.querySelector('video').play().catch(()=>{})};
addEventListener('hashchange',()=>route());
app.addEventListener('click',ev=>{const b=ev.target.closest('button,a');if(!b)return;const d=b.dataset,box=document.getElementById('menu');
 if(d.lang!=null){film=null;const h=go(view,+d.lang);if(location.hash==h){li=+d.lang;draw()}else location.hash=h}
 else if('menu' in d)box.showModal();
 else if('font' in d)document.getElementById('fontbox').showModal();
 else if('close' in d)b.closest('dialog').close();
 else if('skip' in d){const m=document.getElementById('main');m.focus();m.scrollIntoView()}
 else if('nav' in d){box.close();if(b.hash==location.hash||(!location.hash&&view=='home'&&b.hash==go('home'))){ev.preventDefault();scrollTo(0,0);focusMain()}}
 else if(d.step){size=Math.max(0,Math.min(4,size+ +d.step));store.set('fs',size);look()}
 else if(d.setfont){font=+d.setfont;store.set('font',font);look()}
 else if('contrast' in d){hc=!hc;store.set('contrast',hc?1:0);look()}
 else if(d.filmlang!=null){film=+d.filmlang;document.getElementById('vid').innerHTML=video();app.querySelectorAll('[data-filmlang]').forEach((x,i)=>x.setAttribute('aria-pressed',i==film));app.querySelector('video').play().catch(()=>{})}
 else if('film' in d){ev.preventDefault();box.close();if(view=='home')toFilm();else{pend='film';location.hash=go('home')}}
 else if(d.ck){ck=+d.ck;draw();scrollTo(0,0);ck<0?focusMain():document.getElementById('ckh').focus({preventScroll:true})}
 else if(d.to=='banks'){ev.preventDefault();pend='banks';location.hash=go('help')}
 else if(d.to){ev.preventDefault();mi_=TXT.methods.findIndex(m=>m.id==d.to);location.hash=go('methods')}
 else if(d.go)show(mi_+ +d.go)
 else if('all' in d)document.getElementById('allbox').showModal();
 else if(d.part){part=+d.part;document.getElementById('slide').innerHTML=slide();app.querySelector(`[data-part="${part}"]`).focus({preventScroll:true})}
 else if(d.pick){b.closest('dialog').close();show(+d.pick);scrollTo(0,0);document.getElementById('mh').focus({preventScroll:true})}
 else if(d.a!=null){q.picked=+d.a;q.ans[q.i]=+d.a;draw();const x=document.getElementById('qe');x.focus({preventScroll:true});x.scrollIntoView({block:'nearest',behavior:'smooth'})}
 else if(d.q){if(d.q=='again')q=fresh();q.i++;q.picked=null;draw();scrollTo(0,app.querySelector('main').offsetTop);document.getElementById('qf')?.focus({preventScroll:true})}
});
app.addEventListener('click',ev=>{if(ev.target.tagName=='DIALOG')ev.target.close()});
// swipe between scams (follows the reading direction)
let sx=null,sy=0;
app.addEventListener('touchstart',e=>{sx=e.target.closest('[data-swipe]')?e.touches[0].clientX:null;sy=e.touches[0].clientY},{passive:true});
app.addEventListener('touchend',e=>{if(sx==null)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;sx=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)show(mi_+((dx<0)==(li>0)?1:-1))});
app.addEventListener('keydown',e=>{if(view=='methods'&&/^Arrow(Left|Right)$/.test(e.key)&&!e.target.closest('dialog'))show(mi_+((e.key=='ArrowRight')==(li>0)?1:-1))});
let rz;addEventListener('resize',()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(fit)});document.fonts?.ready.then(fit);document.fonts?.addEventListener('loadingdone',fit);
const boot=s=>{if(s&&s.q)q=s.q;route(true)};
window.claude?.hot?.snapshot?.(()=>({q}));
if(window.claude?.hot?.ready)window.claude.hot.ready(boot);else boot(window.claude?.hot?.data);
}
