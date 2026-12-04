const P=(p,a,b,pad=2)=>Array.from({length:b-a+1},(_,i)=>'../../photos/'+p+String(a+i).padStart(pad,'0')+'.jpg');
const D={
 photo:{title:'Photography',sub:'Portraits, events, BTS',hero:'portrait-new-01.jpg',cats:[
  {n:'All',c:132,cover:'o-m07.jpg',imgs:[...P('portrait-new-',1,12),...P('o-n',1,6),...P('landscape-new-',1,4),...P('transpecos-',1,6)]},
  {n:'Sadder Days',c:39,cover:'church-doorway.jpg',imgs:['../../photos/church-doorway.jpg','../../photos/church-aisle.jpg','../../photos/church-night-child.jpg','../../photos/church-white.jpg',...P('etwt-new-',1,6),...P('transpecos-',1,14)]},
  {n:'Outlander Magazine',c:43,cover:'o-n01.jpg',imgs:[...P('o-n',1,19),...P('outlander-new-',1,15)]},
  {n:'Portraits',c:43,cover:'portrait-new-01.jpg',imgs:P('portrait-new-',1,24)},
  {n:'Landscapes/Nature',c:7,cover:'landscape-new-01.jpg',imgs:P('landscape-new-',1,7)}]},
 writing:{title:'Writing',sub:'Reporting, poetry, essays, copy.',hero:'wr-1.jpg',items:[
  {t:'The Kale Soap',m:'Long form · Substack',i:'wr-19.jpg'},
  {t:'Entertainment social — SYFY, NBCUniversal',m:'Copy & social',i:'logo-syfy.jpg',w:0},
  {t:'Brand social — Deciens',m:'Copy & social',i:'logo-deciem.jpg',w:1},
  {t:'RTX Austin 2022 Announces Live Music Event with IllFonic',m:'Press',i:'logo-rtx.jpg',w:1},
  {t:'Sweater — The Venture Fund for Everyone',m:'Press',i:'logo-sweater.jpg',w:1},
  {t:'McFarlane Films, wiip, Rooster Teeth Studios… RAW10',m:'Press',i:'logo-mcfarlane.jpg',w:1},
  {t:'META Trademark Holder Files Lawsuit Against Meta Platforms',m:'Press',i:'logo-meta.jpg',w:0}]},
 dm:{title:'Digital Marketing',sub:'Social, creators, campaigns',hero:'dm/c06.jpg',items:[
  {t:'85M',m:'Chris Mula, Go To Work',i:'dm/c06.jpg'},{t:'15M',m:'Lijay',i:'dm/c07.jpg'},{t:'5.9M',m:'Syncsv',i:'dm/c12.jpg'},
  {i:'dm/c01.jpg'},{i:'dm/c02.jpg'},{i:'dm/c03.jpg'},{i:'dm/c04.jpg'},{i:'dm/c05.jpg'}]},
 dj:{title:'DJ',sub:'Sets and nights',hero:'dj-1.jpg',items:[{i:'dj-1.jpg'},{i:'dj-2.jpg'},{i:'dj-3.jpg'},{i:'dj-4.jpg'},{i:'dj-5.jpg'}]}
};
const IMG=f=>f.startsWith('../')?f:'../../photos/'+f;
const el=(h)=>{const d=document.createElement('div');d.innerHTML=h.trim();return d.firstChild};
// lightbox
const LB=el('<div class="lb"><button class="x">CLOSE</button><img><div class="n"></div></div>');document.body.appendChild(LB);
let L={a:[],i:0};
function lbShow(){LB.querySelector('img').src=L.a[L.i];LB.querySelector('.n').textContent=(L.i+1)+' / '+L.a.length}
function openLB(a,i){L={a,i};lbShow();LB.classList.add('on')}
LB.querySelector('.x').onclick=()=>LB.classList.remove('on');
let sx=0;LB.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
LB.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40){L.i=(L.i+(d<0?1:-1)+L.a.length)%L.a.length;lbShow()}});
LB.addEventListener('click',e=>{if(e.target.tagName==='IMG'){L.i=(L.i+1)%L.a.length;lbShow()}});
// view stack
const views=[];
function push(html,after){const v=el('<div class="view"></div>');v.appendChild(el('<button class="bk">&larr; Back</button>'));v.appendChild(html);document.querySelector('.app').appendChild(v);v.querySelector('.bk').onclick=pop;requestAnimationFrame(()=>requestAnimationFrame(()=>v.classList.add('on')));views.push(v);if(after)after(v)}
function pop(){const v=views.pop();if(!v)return;v.classList.remove('on');setTimeout(()=>v.remove(),340)}
function popAll(){while(views.length)pop()}
function gallery(cat){const w=el('<div><div class="vh"><h1 class="it">'+cat.n+'</h1><p>'+cat.imgs.length+' of '+cat.c+' photos in this preview</p></div><div class="g2"></div></div>');const g=w.querySelector('.g2');cat.imgs.forEach((s,i)=>{const b=el('<button class="cell"><img loading="lazy" src="'+s+'"></button>');b.onclick=()=>openLB(cat.imgs,i);g.appendChild(b)});return w}
function catList(){const w=el('<div><div class="vh"><h1 class="ab">PHOTOGRAPHY</h1><p>Portraits, events, BTS</p></div><div class="list"></div></div>');const l=w.querySelector('.list');D.photo.cats.forEach((c,i)=>{const b=el('<button class="row1"><b>0'+(i+1)+'</b><em>'+c.n+'</em><u>'+c.c+'</u><img src="../../photos/'+c.cover+'"></button>');b.onclick=()=>push(gallery(c));l.appendChild(b)});return w}
function catGrid(){const w=el('<div><div class="vh"><h1 class="ab">PHOTOGRAPHY</h1><p>Portraits, events, BTS</p></div><div class="g2"></div></div>');const g=w.querySelector('.g2');D.photo.cats.forEach(c=>{const b=el('<button class="t"><img src="../../photos/'+c.cover+'"><span>'+c.n+'</span></button>');b.onclick=()=>push(gallery(c));g.appendChild(b)});return w}
function itemsGrid(k){const d=D[k];const w=el('<div><div class="vh"><h1 class="ab">'+d.title.toUpperCase()+'</h1><p>'+d.sub+'</p></div><div class="g2"></div></div>');const g=w.querySelector('.g2');const all=d.items.map(x=>IMG(x.i));d.items.forEach((x,i)=>{const b=el('<button class="cell'+(x.w?' w':'')+'"><img loading="lazy" src="'+IMG(x.i)+'">'+(x.t?'<span class="cap2">'+x.t+(x.m?'<small>'+x.m+'</small>':'')+'</span>':'')+'</button>');b.onclick=()=>openLB(all,i);g.appendChild(b)});return w}
function section(k,mode){return k==='photo'?(mode==='grid'?catGrid():catList()):itemsGrid(k)}
