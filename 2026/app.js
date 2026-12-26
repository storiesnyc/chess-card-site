'use strict';
const $=id=>document.getElementById(id);
const dialog=document.querySelector('dialog');
function menu(show){
 $('toc').hidden=!show;
 $('menu').setAttribute('aria-expanded',show);
 $('menu').querySelector('span').textContent=show?'−':'+';
}
$('menu').onclick=()=>menu($('toc').hidden);
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('toc').hidden){menu(false);$('menu').focus()}
 if(dialog.open&&['ArrowLeft','ArrowRight'].includes(e.key))jump(e.key==='ArrowLeft'?-1:1);
});
document.querySelectorAll('.sketch button').forEach(b=>{
 const img=b.querySelector('img'),original=img.src;
 b.onclick=()=>{
  const on=b.getAttribute('aria-pressed')==='false';
  b.setAttribute('aria-pressed',on);
  img.src=on?'assets/cards/'+b.dataset.id+'.webp':original;
  img.alt=on?'Finished card':'Original sketch';
 };
});
document.querySelectorAll('video').forEach(v=>v.onplay=()=>document.querySelectorAll('video').forEach(o=>{if(o!==v)o.pause()}));

// Only relative bands are shipped. The state selector is also the keyboard interface.
const colors=['#dedfd9','#b6d9c6','#80bba3','#50997f','#28735d','#10503e','#05291f'];
const levels=['No recorded orders','Very low','Low','Moderate','High','Very high','Highest'];
const states=Object.entries(regions);
function paths(partners){
 return states.map(([code,[name,level,path]])=>'<path data-code="'+code+'" fill="'+(partners?(['NY','FL'].includes(code)?colors[4]:colors[0]):colors[level])+'" d="'+path+'"><title>'+name+(partners?'':' — '+levels[level])+'</title></path>').join('');
}
$('east').innerHTML=paths(true)+[[921,269,'New York City'],[825,554,'Bradenton']].map(([x,y,label])=>'<g transform="translate('+x+' '+y+')"><circle r="7" fill="#f6ce62" stroke="#103a30" stroke-width="3"/><rect x="-141" y="-15" width="128" height="30" fill="#103a30"/><text x="-77" y="5" text-anchor="middle" fill="white">'+label+'</text></g>').join('');
$('map').innerHTML=paths(false);
states.sort((a,b)=>a[1][0].localeCompare(b[1][0])).forEach(([code,[name]])=>$('states').add(new Option(name,code)));
function highlight(code){
 $('states').value=code;
 $('level').textContent=levels[regions[code][1]]+(regions[code][1]?' order volume':'');
 document.querySelectorAll('#map path').forEach(p=>p.classList.toggle('selected',p.dataset.code===code));
 const selected=$('map').querySelector('.selected');
 const dc=$('map').querySelector('[data-code=DC]');
 if(selected!==dc&&selected.nextElementSibling!==dc)$('map').insertBefore(selected,dc);
}
$('states').onchange=()=>highlight($('states').value);
$('map').onpointerover=$('map').onclick=e=>{if(e.target.dataset.code)highlight(e.target.dataset.code)};
highlight('NY');

const key='ctc:2026:collection:v1',ids=cards.map((_,i)=>i+1);
let collection=new Set(),persistent=true,limit=12,current,returnFocus;
try{collection=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(i=>ids.includes(i)))}catch{persistent=false}
const number=i=>i>80?'H0'+(i-80):String(i).padStart(2,'0')+'/64';
const kind=i=>i>80?'Halloween · '+cards[i-1][1]:i>72?'1/1 Monochrome':i>64?'Secret Rare':cards[i-1][1];
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'');
function grid(){
 const query=normalize($('query').value.trim()).replace(/^#/,'');
 const match=ids.filter(i=>[true,i<=64,i>64&&i<=72,i>72&&i<=80,i>80,collection.has(i)][$('filter').selectedIndex]&&
 (!query||normalize(cards[i-1][0]).includes(query)||[number(i).split('/')[0].toLowerCase(),String(i),number(i).toLowerCase()].includes(query)));
 $('progress').textContent=collection.size+' / 84 collected'+(persistent?'':' · This session only');
 $('grid').innerHTML=match.slice(0,limit).map(i=>'<a href="#card-'+i+'" class="card"><img loading="lazy" alt="" src="assets/cards/'+i+'.webp"><small>'+number(i)+(collection.has(i)?' ✓':'')+'</small>'+cards[i-1][0]+'</a>').join('')||'<span>No matching cards.</span>';
 $('more').hidden=match.length<=limit;
 return match.length;
}
// analytics.js defines ctcTrack and ctcSearch; without it, or without consent, nothing is sent.
const rarity=i=>i>80?'Halloween':i>72?'Monochrome':i>64?'Secret Rare':i>51?'Rare':i>32?'Uncommon':'Common';
const cardInfo=i=>({card_name:cards[i-1][0],card_number:number(i).replace(/^0/,''),card_category:cards[i-1][1],card_rarity:rarity(i)});
$('query').oninput=()=>{limit=12;const n=grid();window.ctcSearch?.($('query').value,n)};
$('filter').onchange=()=>{
 limit=12;grid();
 const group=['All','Base set','Secret Rare','Monochrome','Halloween'][$('filter').selectedIndex];
 if(group)window.ctcTrack?.('rarity_filter',{rarity:group});
};
$('more').onclick=()=>{const start=limit;limit+=12;grid();$('grid').children[start]?.focus({preventScroll:true})};
grid();
const groups=[36,41,44,52,55,59,61,64].map((id,k)=>[id,k+65,k+73]).concat([[83,84]]);
function saved(){
 $('save').setAttribute('aria-pressed',collection.has(current));
 $('save').textContent=collection.has(current)?'✓ Collected':'Mark as collected';
}
$('save').onclick=()=>{
 if(collection.has(current))collection.delete(current);else collection.add(current);
 try{localStorage.setItem(key,JSON.stringify([...collection]));persistent=true}catch{persistent=false}
 saved();grid();
 window.ctcTrack?.('checklist_update',{checklist_action:collection.has(current)?'added':'removed',...cardInfo(current),checklist_total:collection.size});
};
function showCard(i){
 current=i;
 window.ctcTrack?.('card_view',cardInfo(i));
 const [name,,desc]=cards[i-1];
 $('name').textContent=name;
 $('num').textContent=number(i)+' / '+kind(i);
 $('big').src='assets/cards/'+i+'.webp';
 $('big').alt=name+', '+kind(i);
 $('desc').textContent=desc;
 $('variants').innerHTML=(groups.find(g=>g.includes(i))||[]).filter(x=>x!==i).map(x=>'<a href="#card-'+x+'">'+number(x)+' '+kind(x)+'</a>').join('');
 saved();
 if(!dialog.open){returnFocus=document.activeElement;dialog.showModal()}
 dialog.scrollTop=0;
}
function route(){
 const i=Number(location.hash.match(/^#card-(\d+)$/)?.[1]);
 if(ids.includes(i))showCard(i);
 else if(dialog.open){
  dialog.close();
  if(!returnFocus?.isConnected)returnFocus=document.querySelector('#grid a')||$('query');
  returnFocus?.focus({preventScroll:true});
 }
}
function jump(n){
 const i=(current-1+n+84)%84+1;
 history.replaceState(history.state,'','#card-'+i);
 showCard(i);
}
$('prev').onclick=()=>jump(-1);
$('nextCard').onclick=()=>jump(1);
function closeCard(){
 if(history.state?.reportCard)history.back();
 else {history.replaceState(null,'',location.pathname+location.search);route()}
}
$('close').onclick=closeCard;
dialog.oncancel=e=>{e.preventDefault();closeCard()};
dialog.onclick=e=>{
 if(e.target!==dialog)return;
 const r=dialog.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeCard();
};
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#card-"]');
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 if(dialog.open){history.replaceState(history.state,'',a.hash);$('close').focus()}
 else history.pushState({reportCard:true},'',a.hash);
 route();
});
window.addEventListener('hashchange',route);
route();
document.querySelectorAll('.copy').forEach(b=>{
 const label=b.textContent;
 b.onclick=async()=>{
  const base=location.protocol==='file:'?'https://chesstradingcard.com/2026/':location.origin+location.pathname.replace(/index\.html$/,'');
  const url=base+(dialog.open?'#card-'+current:'');
  try{await navigator.clipboard.writeText(url);b.textContent='Copied ✓';setTimeout(()=>b.textContent=label,1600)}
  catch{window.prompt('Copy this link',url)}
 };
});
