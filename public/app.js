{
/* ================= constants ================= */
const CATS={top:'Tops',dress:'Dresses',bottom:'Bottoms',outer:'Outerwear',shoes:'Shoes',bag:'Bags',acc:'Accessories'};
const ONE={top:'Top',dress:'Dress',bottom:'Bottom',outer:'Outerwear',shoes:'Shoes',bag:'Bag',acc:'Accessory'};
const STAT={available:'Available',dirty:'In laundry',unavailable:'Unavailable',repair:'Under repair'};
const SLOTS=[{k:'outer',label:'Outerwear',cats:['outer'],opt:1},{k:'top',label:'Top or dress',cats:['top','dress']},{k:'bottom',label:'Bottom',cats:['bottom']},{k:'shoes',label:'Shoes',cats:['shoes']},{k:'bag',label:'Bag',cats:['bag'],opt:1},{k:'acc',label:'Accessory',cats:['acc'],opt:1}];
const P={top:'M30 18L42 13Q50 22 58 13L70 18L89 34L79 45L70 38L70 86L30 86L30 38L21 45L11 34Z',outer:'M30 15L44 11L50 30L56 11L70 15L86 30L90 80L80 82L72 46L72 90L28 90L28 46L20 82L10 80L14 30Z',dress:'M38 8L45 8Q50 15 55 8L62 8L64 33L58 40L82 91L18 91L42 40L36 33Z',bottom:'M28 8L72 8L77 91L56 91L50 34L44 91L23 91Z',skirt:'M33 18L67 18L85 80L15 80Z',shoes:'M12 60L12 40L29 40Q35 54 52 56L82 62Q91 64 91 72L91 77L12 77Z',bag:'M22 40L78 40L85 88L15 88Z',acc:'M14 66Q50 76 86 66L86 61Q72 59 67 57Q65 28 50 28Q35 28 33 57Q28 59 14 61Z'};
const AES=['Minimal','Classic','Preppy','Streetwear','Romantic','Edgy','Boho','Sporty','Avant-garde','Vintage'];
const FIT=['Relaxed','Tailored','Oversized','Fitted','Mixed'];
const FORM=['Casual','Smart casual','Business','Dressy'];
const QUICK=['Work day','Date night','Weekend errands','Dinner with friends','Rainy commute','Interview'];
/* brand catalog: Name|alias,alias */
const BRANDS=`Zara|zara home;H&M|hm,h and m,hennes;Uniqlo|uni qlo;Mango|mng;COS|cos stores;& Other Stories|other stories,and other stories;Arket;Massimo Dutti|massimo;Bershka;Pull&Bear|pull and bear,pull bear;Stradivarius|stradi;Gap|the gap;Banana Republic|br;Old Navy;J.Crew|jcrew,j crew;Madewell;Everlane;Aritzia|wilfred,babaton,tna;Reformation|ref;Levi's|levis,levi strauss;Wrangler;Lee;Dr. Martens|doc martens,docs,dr martens;Converse|chuck taylor;Vans;Nike|air jordan,jordan;Adidas|addidas,adidas originals;New Balance|nb;Puma;Reebok;Asics;Salomon;On|on running;Hoka|hoka one one;Birkenstock|birks;Crocs;UGG|ugg australia;Steve Madden|steve maden;Sam Edelman;Coach;Kate Spade;Michael Kors|mk;Tory Burch;Marc Jacobs;Ralph Lauren|polo ralph lauren,polo;Tommy Hilfiger|tommy;Calvin Klein|ck;Lacoste;Fred Perry;Carhartt|carhartt wip;Dickies;Patagonia;The North Face|north face,tnf;Arc'teryx|arcteryx;Columbia;L.L.Bean|llbean,ll bean;Barbour;Burberry;Gucci;Prada;Miu Miu;Louis Vuitton|lv;Chanel;Dior|christian dior;Saint Laurent|ysl,yves saint laurent;Balenciaga;Bottega Veneta|bottega;Loewe;Celine|céline;Fendi;Givenchy;Valentino;Versace;Hermès|hermes;Jacquemus;Ganni;Acne Studios|acne;Toteme|totême;The Row;Khaite;Sandro;Maje;Ba&sh|bash,ba and sh;Isabel Marant;A.P.C.|apc;Ami Paris|ami;Our Legacy;Stüssy|stussy;Supreme;Kith;Fear of God|essentials,fog;Off-White|off white;Stone Island;Comme des Garçons|cdg,comme des garcons;Issey Miyake|pleats please;Maison Margiela|margiela,mm6;Jil Sander;Max Mara|maxmara;Ted Baker;AllSaints|all saints;Reiss;Whistles;Free People|fp;Anthropologie|anthro;Urban Outfitters|uo;Princess Polly;Shein;ASOS|asos design;Topshop;Boohoo;PrettyLittleThing|plt;Fashion Nova;Skims;Lululemon|lulu;Alo Yoga|alo;Abercrombie & Fitch|abercrombie,a&f,af;Hollister;American Eagle|ae,aerie;Brandy Melville|brandy;Lands' End|lands end;Eileen Fisher;Theory;Vince;Sézane|sezane;Rouje;Doen|dôen;Agolde;Citizens of Humanity|coh;Mother|mother denim;Frame|frame denim;Re/Done|redone,re done;Ray-Ban|rayban,ray ban;Mejuri;Pandora;Swarovski;Telfar;Polène|polene;JW Anderson|jw;Nanushka;Cult Gaia;Rag & Bone|rag and bone;Proenza Schouler|proenza;Staud;Rixo;Simone Rocha;Molly Goddard;Wales Bonner;Bode;Kenzo;Moncler;Canada Goose;Veja;Common Projects;Golden Goose|ggdb;Onitsuka Tiger|onitsuka;Clarks;Timberland|timbs;Red Wing|redwing;Blundstone|blunnies;Loake;Church's|churchs;G.H. Bass|bass weejuns;Sperry`.split(';').map(s=>{const [n,a]=s.split('|');return {n,a:(a||'').split(',').filter(Boolean)}});
const SAMPLE=[['Boxy tee','top','T-shirt','#f2efe8','ivory','solid','boxy','minimal, basic','any','COS'],['Merino crewneck','top','Sweater','#651f32','oxblood','solid','regular','classic, cozy','cold','Uniqlo'],['Poplin shirt','top','Button-down','#e7ecf3','pale blue','stripe','relaxed','preppy, crisp','any','Arket'],['Ribbed tank','top','Tank','#171717','black','solid','fitted','minimal, layering','warm','Zara'],['Pleated trousers','bottom','Trousers','#2b2b2e','charcoal','solid','wide-leg','tailored, polished','any','Massimo Dutti'],['Straight jeans','bottom','Jeans','#7d9cc0','mid wash','solid','straight','casual, classic','any',"Levi's"],['Satin midi skirt','bottom','Skirt','#dfe797','citron','solid','bias cut','romantic, going out','warm','& Other Stories'],['Slip dress','dress','Midi dress','#1d1d1f','black','solid','bias cut','evening, minimal','warm','Reformation'],['Knit polo dress','dress','Knit dress','#b9bbc1','silver grey','solid','fitted','preppy, cozy','cold','Mango'],['Wool coat','outer','Coat','#c19a6b','camel','solid','oversized','classic, polished','cold','Toteme'],['Leather jacket','outer','Jacket','#1a1a1a','black','solid','cropped','edgy, cool','any','AllSaints'],['White sneakers','shoes','Sneakers','#f4f4f2','white','solid','low-top','casual, clean','any','Veja'],['Loafers','shoes','Loafers','#3a1d14','espresso','solid','classic','preppy, polished','any','G.H. Bass'],['Chelsea boots','shoes','Boots','#141414','black','solid','ankle','edgy, rainy day','cold','Blundstone'],['Shoulder bag','bag','Shoulder bag','#651f32','oxblood','solid','baguette','polished, going out','any','Polène'],['Silver hoops','acc','Earrings','#c9ccd2','silver','solid','','minimal, everyday','any','Mejuri']];

/* ================= helpers ================= */
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const hexOk=h=>/^#[0-9a-f]{6}$/i.test(h||'');
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const today=()=>ymd(new Date());
const pd=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const fmt=(s,o)=>pd(s).toLocaleDateString(undefined,o||{weekday:'short',month:'short',day:'numeric'});
const addDays=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ymd(d)};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const safeImg=u=>typeof u==='string'&&/^(\/api\/uploads\/[A-Za-z0-9_-]+$|data:image\/|blob:)/.test(u);
function shade(h,f){const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=f<0?0:255,a=Math.abs(f);r=Math.round((t-r)*a+r);g=Math.round((t-g)*a+g);b=Math.round((t-b)*a+b);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
function art(it){
 if(!it) return '';
 if(safeImg(it.photo)) return `<img src="${esc(it.photo)}" alt="${esc(it.name)}" loading="lazy">`;
 const k=it.cat==='bottom'&&/skirt/i.test((it.name||'')+(it.sub||''))?'skirt':it.cat;const d=P[k]||P.top;const c=hexOk(it.color)?it.color:'#b9bbc1';const s=shade(c,-.45);
 return `<svg viewBox="0 0 100 100" role="img" aria-label="${esc(it.name)}"><ellipse cx="50" cy="95" rx="32" ry="3.5" fill="#00000020"/>${k==='bag'?`<path d="M35 40Q35 17 50 17Q65 17 65 40" fill="none" stroke="${s}" stroke-width="5"/>`:''}<path d="${d}" fill="${c}"/><path d="${d}" fill="url(#sh)" stroke="${s}" stroke-width="2" stroke-linejoin="round"/>${k==='outer'?`<path d="M50 30L50 90" stroke="${s}" stroke-width="2"/>`:''}</svg>`}
const strip=list=>`<div class="strip">${list.filter(Boolean).map(x=>`<div class="art">${art(x)}</div>`).join('')}</div>`;

/* ================= state & storage ================= */
const S={items:[],looks:[],entries:[],plans:[],inspos:[],prefs:{},me:null};
const ARR={item:'items',look:'looks',entry:'entries',plan:'plans',inspo:'inspos'};
let mode='local',acct=null,cfg={ai:false,persistent:true};
/* Server API. Every state-changing call carries the x-forme header the server requires. */
async function API(path,opt={}){const {json,...o}=opt;o.credentials='same-origin';o.headers={'x-forme':'1',...(o.headers||{})};
 if(json!==undefined){o.body=JSON.stringify(json);o.headers['Content-Type']='application/json'}
 const r=await fetch('/api'+path,o);let d=null;try{d=await r.json()}catch{}
 if(!r.ok){const e=new Error(d?.error||'Something went wrong. Try again.');e.status=r.status;e.field=d?.field;if(r.status===401&&mode==='db')signedOut();throw e}return d}
const aiOn=()=>mode==='db'&&cfg.ai;
const aiMissing=()=>mode!=='db'?'Create an account or log in to use the AI stylist.':'The AI stylist isn\'t set up on this server yet.';
function loadLocal(){try{const v=JSON.parse(localStorage.getItem('forme.v2')||'{}');for(const k in S)if(v[k])S[k]=v[k]}catch{}}
function saveLocal(){try{localStorage.setItem('forme.v2',JSON.stringify(S))}catch{toast('This device is out of space. Try fewer photos.')}}
async function put(o){
 if(o.kind==='prefs'){S.prefs=o}else if(o.kind==='me'){S.me=o}else{const a=S[ARR[o.kind]];const i=a.findIndex(x=>x.id===o.id);i<0?a.push(o):a[i]=o}
 if(mode==='db'){try{await API('/docs/'+encodeURIComponent(o.id),{method:'PUT',json:o})}catch(e){toast(e.status===409?e.message:'Could not save. Check your connection and try again.')}}else saveLocal();
 render()}
async function del(o){
 const a=S[ARR[o.kind]];const i=a.findIndex(x=>x.id===o.id);if(i>=0)a.splice(i,1);
 if(mode==='db'){try{await API('/docs/'+encodeURIComponent(o.id),{method:'DELETE'})}catch{}}else saveLocal();
 render()}
const byId=id=>S.items.find(x=>x.id===id);
const live=it=>it&&!it.archived;
const avail=it=>live(it)&&(it.status||'available')==='available';
let W={};
function wearStats(){W={};for(const e of S.entries)for(const p of e.pieces||[]){const w=W[p.id]||(W[p.id]={n:0,last:''});w.n++;if(e.date>w.last)w.last=e.date}}
const snap=it=>({id:it.id,name:it.name,cat:it.cat,color:it.color,photo:it.photo||null});

/* ================= routing ================= */
const TABS=['today','closet','atelier','diary','profile'];
let rt=0;
function slide(box,el,ind){if(!el||!ind||!box.getClientRects().length)return;ind.style.width=el.offsetWidth+'px';ind.style.transform=`translateX(${el.offsetLeft}px)`}
function moveInd(){slide($('nav'),$('nav').querySelector('[aria-current]'),$('ind'))}
function stagger(sec){sec.querySelectorAll('.grid,.redis,.looks,.week,.ib,.stats,.pg').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--i',Math.min(i,14))))}
function enter(sec){sec.classList.remove('in');void sec.offsetWidth;stagger(sec);sec.classList.add('in');clearTimeout(rt);rt=setTimeout(()=>sec.classList.remove('in'),1500)}
let curTab=null;const RM=matchMedia('(prefers-reduced-motion: reduce)');
const canVT=()=>typeof document.startViewTransition==='function'&&!RM.matches;
function vt(dir,fn){if(!canVT())return fn(),false;const r=document.documentElement;r.dataset.dir=dir;r.classList.add('vt');try{const t=document.startViewTransition(fn);t.finished.finally(()=>r.classList.remove('vt'))}catch{r.classList.remove('vt');fn();return false}return true}
function route(){if(!$('ov').hidden)closeSheet();const t=TABS.includes(location.hash.slice(1))?location.hash.slice(1):'today';
 const apply=anim=>{TABS.forEach(x=>{$('v-'+x).hidden=x!==t;x===t?$('t-'+x).setAttribute('aria-current','page'):$('t-'+x).removeAttribute('aria-current')});scrollTo(0,0);moveInd();if(anim)enter($('v-'+t));if(t==='atelier')seg(aview,true)};
 const prev=curTab;curTab=t;
 if(prev&&prev!==t&&$('pre')===null&&vt(TABS.indexOf(t)>TABS.indexOf(prev)?'fwd':'back',()=>apply(false)))return;
 apply(true)}
new ResizeObserver(()=>{moveInd();slide($('seg'),$('seg').querySelector('[aria-pressed=true]'),$('seg').querySelector('i'))}).observe(document.body);
addEventListener('hashchange',route);

/* ================= haptics ================= */
const HP={tap:8,select:14,success:[12,70,20],warn:[30,50,30]};
let hapOn=true;try{hapOn=localStorage.getItem('forme.haptics')!=='off'}catch{}
const canVibe=typeof navigator.vibrate==='function';
const isIOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let hsw=null;
if(isIOS){hsw=document.createElement('label');hsw.setAttribute('aria-hidden','true');hsw.style.cssText='position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;overflow:hidden;left:-9px;top:0';const c=document.createElement('input');c.type='checkbox';c.setAttribute('switch','');c.tabIndex=-1;hsw.appendChild(c);document.body.appendChild(hsw)}
function haptic(kind){if(!hapOn)return;const p=HP[kind]||HP.tap;
 if(canVibe){try{navigator.vibrate(p)}catch{}}
 else if(hsw){try{hsw.click();if(Array.isArray(p))setTimeout(()=>hsw.click(),p[1]||60)}catch{}}}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 if(t.closest('.fav,.lock,.pk,.stars button,[data-cday]'))haptic('select');
 else if(t.closest('nav a,.seg button,.chip,.arr,.wd,.ri,.it .open,.btn,.me,.drop,.ib button,#tundo'))haptic('tap')},true);
/* ================= toast & sheet ================= */
let undoFn=null,tt=0;
function toast(m,undo){haptic(/could not|couldn't|isn't|add |pick |out of space|too empty|needs a moment/i.test(m)?'warn':'success');$('tmsg').textContent=m;undoFn=undo||null;$('tundo').hidden=!undo;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,undo?6000:2600)}
$('tundo').addEventListener('click',()=>{undoFn&&undoFn();$('toast').hidden=true});
let lastFocus=null;
let shT=0;
function openSheet(html){clearTimeout(shT);const sh=$('sheet');sh.classList.remove('out');sh.style.animation='none';void sh.offsetWidth;sh.style.animation='';lastFocus=document.activeElement;sh.innerHTML=html;$('ov').hidden=false;const f=$('sheet').querySelector('input:not([type=hidden]):not([type=file]),select,textarea,button');f&&f.focus()}
function closeSheet(){const sh=$('sheet');sh.classList.add('out');clearTimeout(shT);shT=setTimeout(()=>{$('ov').hidden=true;sh.classList.remove('out');sh.innerHTML=''},200);lastFocus&&lastFocus.focus&&lastFocus.focus()}
$('ov').addEventListener('click',e=>{if(e.target===$('ov'))closeSheet()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('ov').hidden)closeSheet()});
function confirmSheet(title,msg,ok,fn){openSheet(`<h3>${esc(title)}</h3><p>${esc(msg)}</p><div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn s" id="cx">Cancel</button><button class="btn o" id="cok">${esc(ok)}</button></div>`);$('cx').onclick=closeSheet;$('cok').onclick=()=>{closeSheet();fn()}}

/* ================= AI ================= */
function prefsText(){const p=S.prefs||{};return `Style profile (always respect): aesthetics ${(p.aes||[]).join(', ')||'not set'}; fit ${(p.fit||[]).join(', ')||'not set'}; usual formality ${p.form||'not set'}; loves colors ${p.col||'not set'}; avoid ${p.avoid||'nothing stated'}.`}
const desc=it=>`${it.id} | ${ONE[it.cat]}${it.sub?' / '+it.sub:''} | ${it.name} | ${it.cname||it.color}${it.pattern&&it.pattern!=='solid'?' '+it.pattern:''} | ${(it.style||[]).join(', ')} | season ${it.season||'any'}${it.fav?' | favorite':''}`;
const b64=blob=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(blob)});
async function ask(prompt,opts={}){if(!aiOn())return null;
 try{const images=[];for(const b of opts.images||[])images.push({mime:b.type||'image/jpeg',data:await b64(b)});
  return (await API('/ai/'+opts.task,{method:'POST',json:{prompt,images}})).result}
 catch(e){if([422,429,503].includes(e.status))toast(e.message);return null}}

/* ================= TODAY ================= */
function renderToday(){
 const t=today();$('tdate').textContent=new Date().toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'});
 const logged=S.entries.filter(e=>e.date===t),plan=S.plans.find(p=>p.date===t);
 let h;
 if(!S.items.length) h=`<p class="note" style="margin:0 0 4px">Get started</p><h3 style="font-size:30px;margin-bottom:10px">Digitize your closet.</h3><p style="margin:0 0 16px">Scan a few pieces and FORME starts styling you from what you already own.</p><div class="row"><button class="btn p" data-go="scan">Scan a piece</button><button class="btn" data-go="sample">Explore with a sample closet</button></div>`;
 else if(logged.length) h=`<p class="note" style="margin:0 0 4px">Logged today</p><h3 style="font-size:30px">${esc(logged[0].name||'Today\'s outfit')}</h3>${strip(logged[0].pieces)}<div class="row" style="margin-top:12px"><a class="btn" href="#diary">Open diary</a></div>`;
 else if(plan) h=`<p class="note" style="margin:0 0 4px">Planned for today</p><h3 style="font-size:30px">${esc(plan.name||'Today\'s look')}</h3>${strip(plan.pieces.map(byId))}<div class="row" style="margin-top:12px"><button class="btn p" data-logplan="${esc(plan.id)}">Log as worn</button><button class="btn" data-openplan="${esc(plan.id)}">Change it</button></div>`;
 else h=`<p class="note" style="margin:0 0 4px">Nothing planned yet</p><h3 style="font-size:30px;margin-bottom:12px">Where are you headed?</h3><form id="tform" class="row"><input type="text" id="tq" placeholder="Office, then dinner downtown" aria-label="Where are you headed today" style="flex:1 1 200px"><button class="btn p">Style me</button></form><div class="row" style="margin-top:12px"><a class="btn" href="#atelier">Build it myself</a><button class="btn" data-go="log">Log what I'm wearing</button></div>`;
 $('tstate').innerHTML=h;
 const f=$('tform');if(f)f.onsubmit=e=>{e.preventDefault();$('prompt').value=$('tq').value.trim()||'An easy, put-together look for today';location.hash='atelier';generate()};
 const m=t.slice(0,7),days=new Set(S.entries.filter(e=>e.date.startsWith(m)).map(e=>e.date)).size;
 $('tstats').innerHTML=[[S.items.filter(live).length,'pieces in closet'],[S.looks.length,'saved looks'],[days,'days logged this month']].map(([n,l])=>`<div class="stat"><b>${n}</b><span>${l}</span></div>`).join('')+`<p class="note" style="grid-column:1/-1;margin:0">${logged.length?'Today is logged. Nice.':'Today isn\'t logged yet.'}</p>`;
 const re=S.items.filter(avail).sort((a,b)=>((W[a.id]?.n||0)-(W[b.id]?.n||0))||((W[a.id]?.last||'').localeCompare(W[b.id]?.last||''))||((a.at||0)-(b.at||0))).slice(0,4);
 $('tredis').innerHTML=re.length?`<div class="redis">${re.map(x=>`<button class="ri" data-styleit="${esc(x.id)}"><div class="art">${art(x)}</div><b style="font-size:14px">${esc(x.name)}</b><span class="note">${W[x.id]?'Last worn '+esc(fmt(W[x.id].last,{month:'short',day:'numeric'})):'Never worn'}</span></button>`).join('')}</div>`:'<p class="note">Your rediscoveries show up here once you add pieces.</p>';
 $('tweek').innerHTML=Array.from({length:7},(_,i)=>{const d=addDays(t,i),p=S.plans.find(x=>x.date===d),e=S.entries.find(x=>x.date===d);const first=e?e.pieces[0]:p?byId(p.pieces.find(id=>byId(id))):null;
  return `<button class="wd ${i?'':'t'}" data-day="${d}"><span>${esc(fmt(d,{weekday:'short'}))}</span><b>${pd(d).getDate()}</b>${first?`<div class="art">${art(first)}</div>`:'<span class="note">Open</span>'}</button>`}).join('');
}

/* ================= CLOSET ================= */
const F={cat:'all'};
function fillSelect(id,label,vals){const el=$(id),cur=el.value;el.innerHTML=`<option value="">${label}</option>`+vals.map(v=>`<option>${esc(v)}</option>`).join('');el.value=vals.includes(cur)?cur:''}
function renderCloset(){
 const all=S.items;
 fillSelect('fbrand','All brands',[...new Set(all.map(x=>x.brand).filter(Boolean))].sort());
 fillSelect('fcolor','All colors',[...new Set(all.map(x=>(x.cname||'').toLowerCase()).filter(Boolean))].sort());
 $('cats').innerHTML=[['all','All'],...Object.entries(CATS)].map(([k,l])=>`<button class="chip" data-cat="${k}" aria-pressed="${F.cat===k}">${l} <span class="note">${k==='all'?all.filter(live).length:all.filter(x=>live(x)&&x.cat===k).length}</span></button>`).join('');
 const q=$('q').value.trim().toLowerCase(),br=$('fbrand').value,co=$('fcolor').value,se=$('fseason').value,st=$('fstatus').value,so=$('fsort').value;
 let list=all.filter(x=>(st==='archived'?x.archived:!x.archived)&&(F.cat==='all'||x.cat===F.cat)&&(!br||x.brand===br)&&(!co||(x.cname||'').toLowerCase()===co)&&(!se||(x.season||'any')===se)&&(!st||st==='archived'||(st==='fav'?x.fav:(x.status||'available')===st))&&(!q||[x.name,x.brand,x.cname,x.sub,x.pattern,x.material,...(x.style||[])].join(' ').toLowerCase().includes(q)));
 const n=x=>W[x.id]?.n||0,l=x=>W[x.id]?.last||'';
 list.sort(so==='name'?(a,b)=>a.name.localeCompare(b.name):so==='most'?(a,b)=>n(b)-n(a):so==='least'?(a,b)=>n(a)-n(b):so==='last'?(a,b)=>l(b).localeCompare(l(a)):(a,b)=>(b.at||0)-(a.at||0));
 const lv=all.filter(live).length;
 $('ccount').textContent=lv?`${lv} piece${lv>1?'s':''}${all.some(x=>x.sample)?' · includes sample pieces':''}`:'';
 $('closet').innerHTML=!all.length?`<div class="empty"><h3>Rediscover your wardrobe.</h3><p class="sub" style="margin:0 auto 14px">Photograph a piece on a plain background. FORME cuts it out and fills in the details.</p><div class="row" style="justify-content:center"><button class="btn p" data-go="scan">Scan a piece</button><button class="btn" data-go="sample">Explore with a sample closet</button></div></div>`
 :list.length?`<div class="grid">${list.map(x=>{const s=x.status||'available';return `<div class="it"><button class="open" data-edit="${esc(x.id)}"><div class="art">${art(x)}</div><b>${esc(x.name)}</b><small>${esc(x.brand||ONE[x.cat])}${x.cname?' · '+esc(x.cname):''}</small><small>${n(x)?`Worn ${n(x)}×`:'Not worn yet'}</small></button>${s!=='available'?`<span class="badge ${s==='unavailable'?'x':''}">${STAT[s]}</span>`:x.archived?'<span class="badge x">Archived</span>':''}<button class="fav" data-fav="${esc(x.id)}" aria-pressed="${!!x.fav}" aria-label="Favorite ${esc(x.name)}"><svg viewBox="0 0 24 24"><use href="#i-heart"/></svg></button></div>`}).join('')}</div>`
 :'<p class="sub">Nothing matches these filters.</p>'}
['q','fbrand','fcolor','fseason','fstatus','fsort'].forEach(i=>$(i).addEventListener('input',renderCloset));

/* ---------- photo processing ---------- */
function cutout(cv){
 const w=cv.width,h=cv.height,ctx=cv.getContext('2d',{willReadFrequently:true}),img=ctx.getImageData(0,0,w,h),p=img.data;
 const rs=[],gs=[],bs=[],add=(x,y)=>{const i=(y*w+x)*4;rs.push(p[i]);gs.push(p[i+1]);bs.push(p[i+2])};
 for(let x=0;x<w;x+=3){add(x,0);add(x,h-1)}for(let y=0;y<h;y+=3){add(0,y);add(w-1,y)}
 const med=a=>a.sort((m,n)=>m-n)[a.length>>1],R=med(rs),G=med(gs),B=med(bs),T=52*52;
 const dist=i=>{const r=p[i]-R,g=p[i+1]-G,b=p[i+2]-B;return r*r+g*g+b*b};
 const bg=new Uint8Array(w*h),st=[];
 const push=k=>{if(!bg[k]&&dist(k*4)<T){bg[k]=1;st.push(k)}};
 for(let x=0;x<w;x++){push(x);push((h-1)*w+x)}for(let y=0;y<h;y++){push(y*w);push(y*w+w-1)}
 while(st.length){const k=st.pop(),x=k%w,y=(k-x)/w;if(x>0)push(k-1);if(x<w-1)push(k+1);if(y>0)push(k-w);if(y<h-1)push(k+w)}
 let c=0;for(let k=0;k<w*h;k++)if(bg[k])c++;const f=c/(w*h);if(f<.08||f>.93)return null;
 for(let k=0;k<w*h;k++){if(bg[k])p[k*4+3]=0;else{const x=k%w;if((x>0&&bg[k-1])||(x<w-1&&bg[k+1])||(k>=w&&bg[k-w])||(k<w*h-w&&bg[k+w]))p[k*4+3]=150}}
 const o=document.createElement('canvas');o.width=w;o.height=h;o.getContext('2d').putImageData(img,0,0);return o}
function toCanvas(bm,max){const k=Math.min(1,max/Math.max(bm.width,bm.height));const c=document.createElement('canvas');c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);return c}
const blobOf=(c,t,q)=>new Promise(r=>c.toBlob(r,t,q));
async function storeImg(blob,canvas,type){
 if(mode==='db'){try{return (await API('/uploads',{method:'POST',headers:{'Content-Type':blob.type},body:blob})).url}catch{}}
 const s=toCanvas(canvas,360);return s.toDataURL(type==='image/png'?'image/webp':'image/jpeg',.8)}

/* ---------- brand combobox ---------- */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9& ]/g,'').trim();
function lev1(a,b){if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++}else{if(++e>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}}return e+(a.length-i)+(b.length-j)<=1}
function brandMatches(q){
 const n=norm(q);let recent=[];try{recent=JSON.parse(localStorage.getItem('forme.recentBrands')||'[]')}catch{}
 const mine=[...new Set(S.items.map(x=>x.brand).filter(Boolean))];
 const pool=[...BRANDS,...mine.filter(m=>!BRANDS.some(b=>b.n===m)).map(m=>({n:m,a:[]}))];
 if(!n)return [...new Set([...recent,...mine])].slice(0,6).map(x=>({n:x,why:'Recent'}));
 const out=[];for(const b of pool){const nm=norm(b.n);let s=0,why='';
  if(nm.startsWith(n))s=100;else if(nm.split(' ').some(w=>w.startsWith(n)))s=80;else if(b.a.some(a=>norm(a).startsWith(n))){s=70;why='Also known as '+b.a.find(a=>norm(a).startsWith(n))}else if(n.length>=4&&lev1(n,nm.slice(0,n.length)))s=40;else if(n.length>=4&&nm.includes(n))s=30;
  if(s){if(recent.includes(b.n))s+=15;out.push({n:b.n,s,why})}}
 return out.sort((a,b)=>b.s-a.s||a.n.length-b.n.length).slice(0,7)}
function brandCombo(input){
 const lb=document.createElement('ul');lb.className='lb';lb.id='blb';lb.setAttribute('role','listbox');lb.hidden=true;input.parentNode.appendChild(lb);
 input.setAttribute('role','combobox');input.setAttribute('aria-controls','blb');input.setAttribute('aria-autocomplete','list');input.setAttribute('aria-expanded','false');
 let opts=[],act=-1;
 const show=()=>{const v=input.value.trim();opts=brandMatches(v);if(v&&!opts.some(o=>norm(o.n)===norm(v)))opts.push({n:v,why:'Add as custom brand'});opts.push({n:'Vintage / unbranded',why:''},{n:'Unknown',why:''});act=-1;
  lb.innerHTML=opts.map((o,i)=>`<li role="option" id="bo${i}" data-i="${i}" aria-selected="false"><span>${esc(o.n)}</span><small>${esc(o.why)}</small></li>`).join('');lb.hidden=false;input.setAttribute('aria-expanded','true')};
 const hide=()=>{lb.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant')};
 const choose=i=>{const o=opts[i];if(!o)return;input.value=o.n==='Unknown'?'':o.n;hide();input.dataset.unknown=o.n==='Unknown'?'1':''};
 const mark=()=>{[...lb.children].forEach((li,i)=>li.setAttribute('aria-selected',i===act));if(act>=0){input.setAttribute('aria-activedescendant','bo'+act);lb.children[act].scrollIntoView({block:'nearest'})}};
 input.addEventListener('input',show);input.addEventListener('focus',show);input.addEventListener('blur',()=>setTimeout(hide,150));
 input.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='ArrowDown'){act=Math.min(opts.length-1,act+1);mark();e.preventDefault()}else if(e.key==='ArrowUp'){act=Math.max(0,act-1);mark();e.preventDefault()}else if(e.key==='Enter'&&act>=0){choose(act);e.preventDefault()}else if(e.key==='Escape'){hide();e.stopPropagation()}});
 lb.addEventListener('mousedown',e=>{const li=e.target.closest('li');if(li){e.preventDefault();choose(+li.dataset.i)}});
}
function rememberBrand(b){if(!b||b==='Vintage / unbranded')return;try{const r=JSON.parse(localStorage.getItem('forme.recentBrands')||'[]').filter(x=>x!==b);r.unshift(b);localStorage.setItem('forme.recentBrands',JSON.stringify(r.slice(0,8)))}catch{}}

/* ---------- item sheet ---------- */
let IS=null; // {item, origBlob, origCv, cutBlob, cutCv, origUrl, cutUrl, useCut}
const FIELDS=['name','cat','sub','color','cname','pattern','cut','style','season','occasion','material'];
function itemSheet(it){
 IS={item:it||null,useCut:true};
 const v=it||{};const o=(k,l,sel)=>`<option value="${k}" ${sel===k?'selected':''}>${l}</option>`;
 openSheet(`<form id="iform"><h3>${it?'Edit piece':'Scan a piece'}</h3>
 <div class="ph2"><figure><div class="art" id="pv1">${it?art(it):'<span class="note" style="padding:10px;text-align:center">No photo yet</span>'}</div><figcaption id="pc1">${it&&safeImg(it.photo)?'Current photo':'Photo'}</figcaption></figure><figure><div class="art" id="pv2"></div><figcaption id="pc2"></figcaption></figure></div>
 <div class="row" style="margin-top:10px"><button type="button" class="btn p" id="snap">${it?.photo?'Retake or replace':'Take or choose photo'}</button><label class="row" style="margin:0" id="cutl" hidden><input type="checkbox" id="usecut" checked style="width:22px;height:22px"> Use cutout</label></div>
 <p class="note" id="scanst" style="margin:8px 0 0">${aiOn()?'FORME suggests the details. Anything uncertain is marked for you to check.':'Add a photo, then fill in the details.'}</p>
 <div id="f-name"><label for="i-name">Name</label><input type="text" id="i-name" value="${esc(v.name||'')}" placeholder="Merino crewneck"></div>
 <div class="g2"><div id="f-cat"><label for="i-cat">Category</label><select id="i-cat">${Object.keys(CATS).map(k=>o(k,ONE[k],v.cat||'top')).join('')}</select></div><div id="f-sub"><label for="i-sub">Subcategory</label><input type="text" id="i-sub" value="${esc(v.sub||'')}" placeholder="Sweater"></div></div>
 <div class="g2"><div id="f-color"><label for="i-color">Main color</label><input type="color" id="i-color" value="${hexOk(v.color)?v.color:'#651f32'}" style="width:100%;height:44px;border:1.5px solid var(--line);border-radius:12px;background:var(--card);padding:2px"></div><div id="f-cname"><label for="i-cname">Color name</label><input type="text" id="i-cname" value="${esc(v.cname||'')}" placeholder="oxblood"></div></div>
 <div class="g2"><div id="f-pattern"><label for="i-pattern">Pattern</label><input type="text" id="i-pattern" value="${esc(v.pattern||'')}" placeholder="solid, stripe, plaid"></div><div id="f-cut"><label for="i-cut">Cut</label><input type="text" id="i-cut" value="${esc(v.cut||'')}" placeholder="relaxed, cropped"></div></div>
 <div id="f-style"><label for="i-style">Style (comma separated)</label><input type="text" id="i-style" value="${esc((v.style||[]).join(', '))}" placeholder="minimal, polished"></div>
 <div class="g3"><div id="f-season"><label for="i-season">Season</label><select id="i-season">${o('','Not sure',v.season||'')}${o('any','All-season',v.season)}${o('warm','Warm',v.season)}${o('cold','Cold',v.season)}</select></div><div id="f-occasion"><label for="i-occasion">Occasion</label><input type="text" id="i-occasion" value="${esc(v.occasion||'')}" placeholder="work"></div><div id="f-material"><label for="i-material">Material</label><input type="text" id="i-material" value="${esc(v.material||'')}" placeholder="wool"></div></div>
 <div class="combo"><label for="i-brand">Brand</label><input type="text" id="i-brand" value="${esc(v.brand||'')}" placeholder="Start typing, e.g. zar" autocomplete="off"></div>
 <div class="g3"><div><label for="i-size">Size</label><input type="text" id="i-size" value="${esc(v.size||'')}" placeholder="M / 38"></div><div><label for="i-price">Price paid</label><input type="number" id="i-price" min="0" step="0.01" inputmode="decimal" value="${esc(v.price??'')}" placeholder="optional"></div><div><label for="i-bought">Bought</label><input type="date" id="i-bought" value="${esc(v.bought||'')}"></div></div>
 <div class="g2"><div><label for="i-status">Availability</label><select id="i-status">${Object.entries(STAT).map(([k,l])=>o(k,l,v.status||'available')).join('')}</select></div><div><label>&nbsp;</label><label class="row" style="margin:0"><input type="checkbox" id="i-fav" ${v.fav?'checked':''} style="width:22px;height:22px"> Favorite</label><label class="row" style="margin:6px 0 0"><input type="checkbox" id="i-arch" ${v.archived?'checked':''} style="width:22px;height:22px"> Archived</label></div></div>
 ${it&&W[it.id]?`<p class="note">Worn ${W[it.id].n}× · last on ${esc(fmt(W[it.id].last))}</p>`:''}
 <div class="row sp" style="margin-top:18px">${it?'<button type="button" class="btn o" id="idel">Delete</button>':'<span></span>'}<div class="row"><button type="button" class="btn s" id="icancel">Cancel</button><button class="btn p" id="isave">Save</button></div></div></form>`);
 brandCombo($('i-brand'));
 $('snap').onclick=()=>{$('photo').value='';$('photo').click()};
 $('usecut').onchange=e=>{IS.useCut=e.target.checked};
 $('icancel').onclick=closeSheet;
 if(it)$('idel').onclick=()=>{closeSheet();confirmSheet('Delete this piece?',`${it.name} will be removed from your closet. Diary entries keep their record of it.`,'Delete',()=>{del(it);toast('Deleted '+it.name,()=>put(it))})};
 $('iform').onsubmit=saveItem;
 if((v.unsure||[]).length)flag(v.unsure);
}
function flag(list){FIELDS.forEach(f=>{const el=$('f-'+f);el&&el.classList.toggle('chk',list.includes(f))})}
$('photo').addEventListener('change',async e=>{const file=e.target.files[0];if(!file||!IS)return;
 $('scanst').innerHTML='<span class="spin"></span> Processing photo…';
 try{const bm=await createImageBitmap(file);const oc=toCanvas(bm,900);IS.origCv=oc;IS.origBlob=await blobOf(oc,'image/jpeg',.86);IS.origUrl=URL.createObjectURL(IS.origBlob);
  const cc=cutout(toCanvas(bm,900));IS.cutCv=cc;IS.cutBlob=cc?await blobOf(cc,'image/png'):null;IS.cutUrl=IS.cutBlob?URL.createObjectURL(IS.cutBlob):null;
  $('pv1').innerHTML=`<img src="${IS.origUrl}" alt="Original photo">`;$('pc1').textContent='Original';
  if(IS.cutUrl){$('pv2').innerHTML=`<img src="${IS.cutUrl}" alt="Cutout">`;$('pc2').textContent='Cutout';$('cutl').hidden=false;$('usecut').checked=true;IS.useCut=true}
  else{$('pv2').innerHTML='<span class="note" style="padding:10px;text-align:center">Background kept</span>';$('pc2').textContent='Cutout works best on a plain background';$('cutl').hidden=true;IS.useCut=false}
 }catch{$('scanst').textContent='Could not read that photo. Try another, or fill in the details by hand.';return}
 if(!(aiOn())){$('scanst').textContent='Photo added. Fill in the details below.';return}
 $('scanst').innerHTML='<span class="spin"></span> Reading the garment…';
 const r=await ask(`You catalog clothing for a wardrobe app. Look at this photo of ONE garment or accessory.
Return only JSON with these keys:
{"name":"2-4 word item name without color or brand","cat":"one of top, dress, bottom, outer, shoes, bag, acc","sub":"subcategory such as Sweater, Jeans, Loafers","color":"dominant color as #rrggbb","cname":"1-2 word color name","pattern":"solid, stripe, plaid, floral, print, etc.","cut":"short fit/cut description","style":["2-4 style words"],"season":"any, warm, cold, or null if not inferable","occasion":"short occasion or null if not inferable","material":"likely material or null if not reasonably inferable","unsure":["keys you are not confident about"]}
Never guess the brand. Use null rather than guessing season, occasion or material.`,{task:'tag',images:[IS.origBlob]});
 if(!r||typeof r!=='object'){$('scanst').textContent='Could not read this one automatically. Retake the photo or fill it in below.';return}
 const set=(id,v)=>{if(v!=null&&v!=='')$(id).value=String(v)};
 set('i-name',r.name);if(CATS[r.cat])$('i-cat').value=r.cat;if(hexOk(r.color))$('i-color').value=r.color;set('i-cname',r.cname);set('i-sub',r.sub);set('i-pattern',r.pattern);set('i-cut',r.cut);
 if(Array.isArray(r.style))$('i-style').value=r.style.map(String).join(', ');if(['any','warm','cold'].includes(r.season))$('i-season').value=r.season;set('i-occasion',r.occasion);set('i-material',r.material);
 IS.unsure=Array.isArray(r.unsure)?r.unsure.filter(x=>FIELDS.includes(x)):[];if(r.material&&!IS.unsure.includes('material'))IS.unsure.push('material');flag(IS.unsure);
 $('scanst').textContent=IS.unsure.length?'Done. Check the marked fields.':'Done. Everything is editable.'});
async function saveItem(e){e.preventDefault();const b=$('isave');b.disabled=true;b.innerHTML='<span class="spin"></span> Saving';
 const old=IS.item||{};let photo=old.photo||null,orig=old.orig||null;
 if(IS.origBlob){orig=await storeImg(IS.origBlob,IS.origCv,'image/jpeg');photo=IS.useCut&&IS.cutBlob?await storeImg(IS.cutBlob,IS.cutCv,'image/png'):orig}
 const g=id=>$(id).value.trim();const brand=g('i-brand');rememberBrand(brand);
 const unsure=(IS.unsure||old.unsure||[]).filter(f=>{const el=$('f-'+f);return el&&el.classList.contains('chk')&&!IS.touched?.[f]});
 const it={...old,kind:'item',id:old.id||'i'+uid(),name:g('i-name')||'Untitled piece',cat:$('i-cat').value,sub:g('i-sub'),color:$('i-color').value,cname:g('i-cname'),pattern:g('i-pattern'),cut:g('i-cut'),style:g('i-style').split(',').map(s=>s.trim()).filter(Boolean),season:$('i-season').value,occasion:g('i-occasion'),material:g('i-material'),brand,size:g('i-size'),price:$('i-price').value===''?null:+$('i-price').value,bought:$('i-bought').value,status:$('i-status').value,fav:$('i-fav').checked,archived:$('i-arch').checked,photo,orig,unsure:[],at:old.at||Date.now()};
 void unsure;closeSheet();await put(it);toast(IS.item?'Saved':'Added to your closet')}

/* ================= ATELIER ================= */
const sel={},locks={};let cvSource='manual',cvWhy=null,anim={};
const cands=(s,strict)=>S.items.filter(x=>s.cats.includes(x.cat)&&(strict?avail(x):live(x)));
function slotOpts(s){const c=cands(s).map(x=>x.id);return s.opt?[null,...c]:c}
const isDress=()=>byId(sel.top)?.cat==='dress';
function fillSel(){SLOTS.forEach(s=>{const o=slotOpts(s);if(!o.includes(sel[s.k]??null))sel[s.k]=s.opt?null:(o.find(id=>avail(byId(id)))??o[0]??null)})}
function current(){return SLOTS.filter(s=>!(s.k==='bottom'&&isDress())).map(s=>byId(sel[s.k])).filter(Boolean)}
function renderCanvas(){
 fillSel();
 if(!S.items.filter(live).length){$('screen').innerHTML=`<div class="empty" style="border:0"><h3>Your canvas is empty.</h3><p class="note">Add pieces to your closet to start building looks.</p><div class="row" style="justify-content:center"><button class="btn p" data-go="scan">Scan a piece</button><button class="btn" data-go="sample">Explore with a sample closet</button></div></div>`;return}
 $('screen').innerHTML=SLOTS.map(s=>{
  if(s.k==='bottom'&&isDress())return '';
  const o=slotOpts(s),it=byId(sel[s.k]),dis=o.length<2?'disabled':'';
  const st=it&&(it.status||'available')!=='available'?` · <span style="color:var(--acc)">${STAT[it.status]}</span>`:'';
  const body=it?`<div class="art">${art(it)}</div><div><small>${esc(s.label)}${st}</small><b>${esc(it.name)}</b><button class="lock" data-lock="${s.k}" aria-pressed="${!!locks[s.k]}"><svg viewBox="0 0 24 24"><use href="#i-lock"/></svg>${locks[s.k]?'Locked':'Lock'}</button></div>`:`<div>${s.opt?'Add '+esc(s.label.toLowerCase()):'No '+esc(s.label.toLowerCase())+' in your closet'}</div>`;
  return `<div class="slot"><button class="arr" data-step="${s.k}" data-d="-1" aria-label="Previous ${esc(s.label)}" ${dis}>‹</button><div class="piece ${it?'':'none'} ${anim[s.k]||''}">${body}</div><button class="arr" data-step="${s.k}" data-d="1" aria-label="Next ${esc(s.label)}" ${dis}>›</button></div>`}).join('');
 anim={};$('cvsrc').textContent=cvSource==='ai'?'Styled by AI':'Manual';
 $('cvname').textContent=$('lookname').value.trim()||'Untitled look';
 $('why').innerHTML=cvWhy?`<div class="why ${cvWhy.lim?'lim':''}"><p class="lbl" style="margin:0">${cvWhy.lim?'A note from the stylist':'Why it works'}</p><p style="margin:4px 0 0">${esc(cvWhy.text)}</p></div>`:'';
}
function step(k,d){const s=SLOTS.find(x=>x.k===k),o=slotOpts(s);if(!o.length)return;const i=o.indexOf(sel[k]??null);sel[k]=o[(i+d+o.length)%o.length];anim[k]=d>0?'sr':'sl';renderCanvas()}
function shuffle(){SLOTS.forEach(s=>{if(locks[s.k])return;anim[s.k]='sr';const c=cands(s,1).map(x=>x.id);if(!c.length){if(s.opt)sel[s.k]=null;return}sel[s.k]=s.opt&&Math.random()<.5?null:pick(c)});cvSource='manual';cvWhy=null;renderCanvas()}
function load(ids,name,src,why){SLOTS.forEach(s=>{if(!locks[s.k]){sel[s.k]=null;anim[s.k]='sr'}});ids.map(byId).filter(Boolean).forEach(it=>{const s=SLOTS.find(s=>s.cats.includes(it.cat));if(s&&!locks[s.k])sel[s.k]=it.id});if(name!=null)$('lookname').value=name;cvSource=src||'manual';cvWhy=why?{text:why}:null;renderCanvas()}
async function generate(){
 const av=S.items.filter(avail);
 if(av.length<3){cvWhy={lim:1,text:'There aren\'t enough available pieces to build a full outfit. Add more to your closet, or mark pieces back as available.'};renderCanvas();return}
 const locked=SLOTS.filter(s=>locks[s.k]&&sel[s.k]).map(s=>sel[s.k]);
 const recent=new Set(S.entries.filter(e=>e.date>=addDays(today(),-7)).flatMap(e=>e.pieces.map(p=>p.id)));
 const b=$('gen');b.disabled=true;$('genstat').innerHTML='<span class="spin"></span> Styling…';
 const r=await ask(`You are FORME's personal stylist: confident, warm, editorial, concise. Build ONE outfit using only the user's available wardrobe below.
Request: ${$('prompt').value.trim()||'A put-together everyday look'}
Date: ${new Date().toDateString()}
${prefsText()}
Must include these locked piece ids: ${locked.join(', ')||'none'}
Worn in the last 7 days (prefer other pieces unless requested): ${[...recent].join(', ')||'none'}
Wardrobe (id | type / subcategory | name | color pattern | style | season):
${av.map(desc).join('\n')}
Rules: every id must come from the list; one dress OR one top plus one bottom; shoes if any exist; outerwear when weather or formality suits; optionally one bag and one accessory; harmonize colors; follow the style profile. If the wardrobe cannot reasonably satisfy the request, say so honestly instead of inventing clothes.
Return only JSON: {"ok":true,"name":"2-4 word look name","ids":["..."],"why":"two short sentences on why it works"} or {"ok":false,"reason":"one sentence on what's missing and what to add"}`,{task:'style'});
 b.disabled=false;b.textContent='Style me again';$('genstat').textContent='';
 if(r&&r.ok===false){cvWhy={lim:1,text:String(r.reason||'Your closet doesn\'t have what this request needs yet.')};renderCanvas();return}
 let ids=Array.isArray(r?.ids)?r.ids.filter(id=>avail(byId(id))):[];
 if(ids.length){locked.forEach(id=>{if(!ids.includes(id))ids.push(id)});load(ids,String(r.name||''),'ai',String(r.why||''));haptic('success');return}
 shuffle();cvWhy={lim:1,text:aiOn()?'The stylist couldn\'t answer just now, so this is a shuffle of your available pieces. Try again in a moment.':aiMissing()+' Here\'s a shuffle of your available pieces.'};renderCanvas()}
function saveLook(){const c=current();if(!c.length){toast('Add pieces to the canvas first');return}
 const name=$('lookname').value.trim()||'Look '+(S.looks.length+1);
 put({kind:'look',id:'l'+uid(),name,pieces:c.map(x=>x.id),source:cvSource,why:cvWhy&&!cvWhy.lim?cvWhy.text:'',at:Date.now()});toast('Saved to your lookbook')}
function logEntry(date,pieces,extra){const e={kind:'entry',id:'e'+uid(),date,pieces:pieces.map(snap),name:'',occasion:'',notes:'',rating:0,photo:null,source:'manual',at:Date.now(),...extra};return put(e).then(()=>e)}
async function wearToday(){const c=current();if(!c.length){toast('Add pieces to the canvas first');return}
 const e=await logEntry(today(),c,{name:$('lookname').value.trim(),source:cvSource});toast('Logged as today\'s outfit',()=>del(e))}
function planSheet(ids,name,plan){
 openSheet(`<form id="pform"><h3>${plan?'Change plan':'Plan this look'}</h3>${strip(ids.map(byId))}<label for="p-date">Date</label><input type="date" id="p-date" value="${esc(plan?.date||addDays(today(),1))}" required><label for="p-name">Name</label><input type="text" id="p-name" value="${esc(name||'')}" placeholder="Monday meeting"><div class="row sp" style="margin-top:16px">${plan?'<button type="button" class="btn o" id="pdel">Remove plan</button>':'<span></span>'}<div class="row"><button type="button" class="btn s" id="pc">Cancel</button><button class="btn p">Save plan</button></div></div></form>`);
 $('pc').onclick=closeSheet;if(plan)$('pdel').onclick=()=>{closeSheet();del(plan);toast('Plan removed',()=>put(plan))};
 $('pform').onsubmit=e=>{e.preventDefault();const d=$('p-date').value;if(!d)return;closeSheet();put({kind:'plan',id:plan?.id||'p'+uid(),date:d,pieces:ids,name:$('p-name').value.trim(),at:Date.now()});toast('Planned for '+fmt(d))}}
let aview='canvas';
const SEGS=['canvas','inspo','book'];
function seg(v,quiet){if(!quiet&&v!==aview&&vt(SEGS.indexOf(v)>SEGS.indexOf(aview)?'fwd':'back',()=>seg(v,true)))return;aview=v;['canvas','inspo','book'].forEach(x=>{$('sg-'+x).setAttribute('aria-pressed',v===x);const p=$('a-'+x);const was=p.hidden;p.hidden=v!==x;if(was&&!p.hidden&&!quiet){p.style.animation='none';void p.offsetWidth;p.style.animation='up .5s var(--ease) both'}});slide($('seg'),$('sg-'+v),$('seg').querySelector('i'))}
['canvas','inspo','book'].forEach(x=>$('sg-'+x).onclick=()=>seg(x));
function renderBook(){const L=[...S.looks].sort((a,b)=>b.at-a.at);
 $('book').innerHTML=L.length?`<div class="looks">${L.map(l=>{const its=l.pieces.map(byId).filter(Boolean);return `<div class="card" style="padding:14px">${strip(its)}<h3 style="margin-top:6px">${esc(l.name)}</h3><p class="note" style="margin:0 0 6px">${l.source==='ai'?'Styled by AI':'Built by you'} · ${esc(new Date(l.at).toLocaleDateString(undefined,{month:'short',day:'numeric'}))}${its.length<l.pieces.length?' · some pieces were removed':''}</p>${l.why?`<p style="margin:0 0 8px">${esc(l.why)}</p>`:''}<div class="row"><button class="btn p" data-lopen="${esc(l.id)}">Open</button><button class="btn c" data-lwear="${esc(l.id)}">Wear today</button><button class="btn s" data-lplan="${esc(l.id)}">Plan</button><button class="btn s" data-ldel="${esc(l.id)}">Delete</button></div></div>`}).join('')}</div>`
 :'<div class="empty"><h3>Your lookbook is empty.</h3><p class="note">Save looks from the canvas to curate them here.</p></div>'}
$('book').addEventListener('click',async e=>{const g=a=>e.target.closest('[data-'+a+']')?.dataset[a];let id;const L=id=>S.looks.find(l=>l.id===id);
 if(id=g('lopen')){const l=L(id);SLOTS.forEach(s=>locks[s.k]=false);load(l.pieces,l.name,l.source,l.why);seg('canvas')}
 if(id=g('lwear')){const l=L(id);const ps=l.pieces.map(byId).filter(Boolean);const en=await logEntry(today(),ps,{name:l.name,source:l.source,lookId:l.id});toast('Logged as today\'s outfit',()=>del(en))}
 if(id=g('lplan')){const l=L(id);planSheet(l.pieces,l.name)}
 if(id=g('ldel')){const l=L(id);del(l);toast('Look deleted',()=>put(l))}});
$('quick').innerHTML=QUICK.map(q=>`<button class="chip" data-q="${esc(q)}">${esc(q)}</button>`).join('');
$('quick').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b){$('prompt').value=b.dataset.q;$('prompt').focus()}});
$('gen').onclick=generate;$('shuffle').onclick=shuffle;
$('clear').onclick=()=>{SLOTS.forEach(s=>{locks[s.k]=false;sel[s.k]=null});$('lookname').value='';cvSource='manual';cvWhy=null;SLOTS.forEach(s=>{if(!s.opt)sel[s.k]=undefined});renderCanvas()};
$('savelook').onclick=saveLook;$('weartoday').onclick=wearToday;
$('planbtn').onclick=()=>{const c=current();if(!c.length){toast('Add pieces to the canvas first');return}planSheet(c.map(x=>x.id),$('lookname').value.trim())};
$('lookname').addEventListener('input',()=>$('cvname').textContent=$('lookname').value.trim()||'Untitled look');

/* ================= DIARY ================= */
let cm=new Date();cm.setDate(1);let selD=today();
function renderDiary(){
 const y=cm.getFullYear(),m=cm.getMonth();$('mtitle').textContent=cm.toLocaleDateString(undefined,{month:'long',year:'numeric'});
 const first=new Date(y,m,1),start=new Date(y,m,1-first.getDay()),t=today();
 const hd=Array.from({length:7},(_,i)=>new Date(2024,0,7+i).toLocaleDateString(undefined,{weekday:'narrow'}));
 let h=hd.map(d=>`<div class="h">${d}</div>`).join('');
 for(let i=0;i<42;i++){const d=new Date(start);d.setDate(start.getDate()+i);const s=ymd(d);if(i>=35&&d.getMonth()!==m)break;
  const es=S.entries.filter(e=>e.date===s),pl=S.plans.filter(p=>p.date===s);
  const dots=es.slice(0,2).flatMap(e=>e.pieces.slice(0,3)).map(p=>`<i style="background:${hexOk(p.color)?p.color:'#b9bbc1'}"></i>`).join('');
  h+=`<button class="day ${d.getMonth()!==m?'o':''} ${s===t?'t':''}" data-cday="${s}" aria-pressed="${s===selD}" aria-label="${esc(fmt(s,{weekday:'long',month:'long',day:'numeric'}))}${es.length?', '+es.length+' logged':''}${pl.length?', planned':''}"><b>${d.getDate()}</b><span class="dots">${dots}${pl.length&&!es.length?'<em>Plan</em>':''}</span></button>`}
 $('cal').innerHTML=h;
 const es=S.entries.filter(e=>e.date===selD),pl=S.plans.filter(p=>p.date===selD);
 $('dayp').innerHTML=`<div class="row sp"><h3 style="margin:0">${esc(fmt(selD,{weekday:'long',month:'long',day:'numeric'}))}</h3><button class="btn s" data-go="log">Log for this day</button></div>`+
  pl.map(p=>`<div class="entry"><p class="lbl" style="margin:0">Planned${p.name?' · '+esc(p.name):''}</p>${strip(p.pieces.map(byId))}<div class="row"><button class="btn p" data-logplan="${esc(p.id)}">Log as worn</button><button class="btn s" data-openplan="${esc(p.id)}">Change</button></div></div>`).join('')+
  (es.length?es.map(entryHtml).join(''):`<p class="note">${pl.length?'':'Nothing logged or planned for this day.'}</p>`);
 const H=[...S.entries].sort((a,b)=>b.date.localeCompare(a.date)||b.at-a.at).slice(0,30);
 $('hist').innerHTML=H.length?H.map(entryHtml).join(''):'<p class="note">Logged outfits show up here, newest first.</p>'}
function entryHtml(e){return `<div class="entry"><div class="row sp"><b>${esc(fmt(e.date))}${e.name?' · '+esc(e.name):''}</b><span class="rate" aria-label="${e.rating||0} of 5">${'★'.repeat(e.rating||0)}</span></div><p class="note" style="margin:0">${e.source==='ai'?'Styled by AI':'Built by you'}${e.occasion?' · '+esc(e.occasion):''}</p>${strip(e.pieces)}${safeImg(e.photo)?`<img class="ph" src="${esc(e.photo)}" alt="Outfit photo">`:''}${e.notes?`<p style="margin:6px 0">${esc(e.notes)}</p>`:''}<div class="row"><button class="btn s" data-eedit="${esc(e.id)}">Edit</button><button class="btn s" data-edel="${esc(e.id)}">Delete</button></div></div>`}
$('mprev').onclick=()=>{cm.setMonth(cm.getMonth()-1);renderDiary()};$('mnext').onclick=()=>{cm.setMonth(cm.getMonth()+1);renderDiary()};
let LS=null;
function logSheet(entry,date,preset){
 const e=entry||{date:date||selD,pieces:(preset?.pieces||[]).map(id=>byId(id)).filter(Boolean).map(snap),name:preset?.name||'',source:preset?.source||'manual',rating:0};
 LS={entry,picked:new Set(e.pieces.map(p=>p.id)),snaps:Object.fromEntries(e.pieces.map(p=>[p.id,p])),rating:e.rating||0,photoBlob:null,photoCv:null};
 const items=S.items.filter(x=>live(x)||LS.picked.has(x.id));
 const extra=e.pieces.filter(p=>!byId(p.id));
 openSheet(`<form id="lform"><h3>${entry?'Edit outfit':'Log an outfit'}</h3>
 <div class="g2"><div><label for="l-date">Date</label><input type="date" id="l-date" value="${esc(e.date)}" required></div><div><label for="l-look">From a saved look</label><select id="l-look"><option value="">Pick pieces below</option>${S.looks.map(l=>`<option value="${esc(l.id)}">${esc(l.name)}</option>`).join('')}</select></div></div>
 <label>Pieces worn</label><div class="pickg" id="l-pick">${items.map(x=>`<button type="button" class="pk" data-pk="${esc(x.id)}" aria-pressed="${LS.picked.has(x.id)}"><div class="art">${art(x)}</div>${esc(x.name)}</button>`).join('')}${extra.map(p=>`<button type="button" class="pk" data-pk="${esc(p.id)}" aria-pressed="true"><div class="art">${art(p)}</div>${esc(p.name)} (removed)</button>`).join('')}</div>
 <div class="g2"><div><label for="l-name">Name</label><input type="text" id="l-name" value="${esc(e.name||'')}" placeholder="optional"></div><div><label for="l-occ">Occasion</label><input type="text" id="l-occ" value="${esc(e.occasion||'')}" placeholder="work, dinner"></div></div>
 <label>How did it feel?</label><div class="stars" id="l-stars">${[1,2,3,4,5].map(n=>`<button type="button" data-st="${n}" aria-label="${n} star${n>1?'s':''}" aria-pressed="${n<=LS.rating}">★</button>`).join('')}</div>
 <label for="l-notes">Notes</label><textarea id="l-notes" placeholder="Got compliments on the coat.">${esc(e.notes||'')}</textarea>
 <div class="g2"><div><label for="l-src">Created by</label><select id="l-src"><option value="manual" ${e.source!=='ai'?'selected':''}>Me</option><option value="ai" ${e.source==='ai'?'selected':''}>AI stylist</option></select></div><div><label>Outfit photo</label><button type="button" class="btn s" id="l-ph" style="width:100%">${safeImg(e.photo)?'Replace photo':'Add photo'}</button><input type="file" id="l-file" accept="image/*" hidden></div></div>
 <p class="note" id="l-phs">${safeImg(e.photo)?'Photo attached.':''}</p>
 <div class="row" style="justify-content:flex-end;margin-top:14px"><button type="button" class="btn s" id="lc">Cancel</button><button class="btn p" id="lsave">${entry?'Save':'Log it'}</button></div></form>`);
 $('lc').onclick=closeSheet;
 $('l-pick').onclick=ev=>{const b=ev.target.closest('[data-pk]');if(!b)return;const id=b.dataset.pk;LS.picked.has(id)?LS.picked.delete(id):LS.picked.add(id);b.setAttribute('aria-pressed',LS.picked.has(id))};
 $('l-look').onchange=ev=>{const l=S.looks.find(x=>x.id===ev.target.value);if(!l)return;LS.picked=new Set(l.pieces.filter(id=>byId(id)));[...$('l-pick').children].forEach(b=>b.setAttribute('aria-pressed',LS.picked.has(b.dataset.pk)));if(!$('l-name').value)$('l-name').value=l.name;$('l-src').value=l.source==='ai'?'ai':'manual';LS.lookId=l.id};
 $('l-stars').onclick=ev=>{const b=ev.target.closest('[data-st]');if(!b)return;const n=+b.dataset.st;LS.rating=LS.rating===n?0:n;[...$('l-stars').children].forEach((x,i)=>x.setAttribute('aria-pressed',i<LS.rating))};
 $('l-ph').onclick=()=>$('l-file').click();
 $('l-file').onchange=async ev=>{const f=ev.target.files[0];if(!f)return;try{const bm=await createImageBitmap(f);LS.photoCv=toCanvas(bm,1100);LS.photoBlob=await blobOf(LS.photoCv,'image/jpeg',.85);$('l-phs').textContent='Photo ready.'}catch{$('l-phs').textContent='Could not read that photo.'}};
 $('lform').onsubmit=async ev=>{ev.preventDefault();if(!LS.picked.size){toast('Pick at least one piece');return}
  const b=$('lsave');b.disabled=true;let photo=entry?.photo||null;if(LS.photoBlob)photo=await storeImg(LS.photoBlob,LS.photoCv,'image/jpeg');
  const pieces=[...LS.picked].map(id=>byId(id)?snap(byId(id)):LS.snaps[id]).filter(Boolean);
  const o={...(entry||{}),kind:'entry',id:entry?.id||'e'+uid(),date:$('l-date').value,pieces,name:$('l-name').value.trim(),occasion:$('l-occ').value.trim(),notes:$('l-notes').value.trim(),rating:LS.rating,source:$('l-src').value,photo,lookId:LS.lookId||entry?.lookId||null,at:entry?.at||Date.now()};
  closeSheet();selD=o.date;cm=pd(o.date);cm.setDate(1);await put(o);
  if(preset?.planId){const p=S.plans.find(x=>x.id===preset.planId);if(p)del(p)}
  toast(entry?'Saved':'Logged for '+fmt(o.date))}}
$('logbtn').onclick=()=>logSheet(null,selD);

/* ================= PROFILE ================= */
let PF={};
function chipSet(id,arr,multi,key){const cur=PF[key];$(id).innerHTML=arr.map(a=>`<button type="button" class="chip" aria-pressed="${multi?(cur||[]).includes(a):cur===a}">${esc(a)}</button>`).join('');[...$(id).children].forEach((b,i)=>b.onclick=()=>{const a=arr[i];if(multi){const s=new Set(PF[key]||[]);s.has(a)?s.delete(a):s.add(a);PF[key]=[...s]}else PF[key]=PF[key]===a?'':a;chipSet(id,arr,multi,key)})}
function renderPrefs(){PF={aes:[...(S.prefs.aes||[])],fit:[...(S.prefs.fit||[])],form:S.prefs.form||''};chipSet('paes',AES,1,'aes');chipSet('pfit',FIT,1,'fit');chipSet('pform',FORM,0,'form');$('pcol').value=S.prefs.col||'';$('pavoid').value=S.prefs.avoid||''}
$('psave').onclick=()=>{put({kind:'prefs',id:'prefs',...PF,col:$('pcol').value.trim(),avoid:$('pavoid').value.trim(),at:Date.now()});toast('Preferences saved')};
$('preset').onclick=()=>confirmSheet('Reset preferences?','Your style profile will be cleared. Your closet and diary stay as they are.','Reset',()=>{put({kind:'prefs',id:'prefs',at:Date.now()});renderPrefs()});
function renderInsights(){
 const L=S.items.filter(live),ent=S.entries.length;
 const priced=L.filter(x=>x.price!=null&&x.price!=='');const val=priced.reduce((a,x)=>a+(+x.price||0),0);
 const money=v=>v.toLocaleString(undefined,{maximumFractionDigits:2});
 const most=[...L].filter(x=>W[x.id]).sort((a,b)=>W[b.id].n-W[a.id].n).slice(0,3);
 const never=L.filter(x=>!W[x.id]).length;
 const cats=Object.keys(CATS).map(k=>[CATS[k],L.filter(x=>x.cat===k).length]).filter(c=>c[1]);const mx=Math.max(1,...cats.map(c=>c[1]));
 const cpw=priced.filter(x=>W[x.id]).map(x=>[x,(+x.price||0)/W[x.id].n]).sort((a,b)=>a[1]-b[1]);
 $('ins').innerHTML=`<p class="lbl">Wardrobe insights</p>${!L.length?'<p class="note">Insights appear once you add pieces and log outfits.</p>':`
 <div class="g3" style="margin-bottom:14px"><div><div class="big">${L.length}</div><span class="note">pieces</span></div><div><div class="big">${S.looks.length}</div><span class="note">saved looks</span></div><div><div class="big">${ent}</div><span class="note">outfits logged</span></div></div>
 <div class="bars">${cats.map(([l,n])=>`<div class="bar"><span>${esc(l)}</span><div><i style="width:${n/mx*100}%"></i></div><span>${n}</span></div>`).join('')}</div>
 <p style="margin:14px 0 4px"><b>Most worn:</b> ${most.length?most.map(x=>`${esc(x.name)} (${W[x.id].n}×)`).join(', '):'log outfits to see this'}</p>
 <p style="margin:0 0 4px"><b>Never logged:</b> ${never} of ${L.length} pieces</p>
 <p style="margin:0 0 4px"><b>Wardrobe value:</b> ${priced.length?money(val):'add prices to see this'}${priced.length&&priced.length<L.length?` <span class="note">(${L.length-priced.length} pieces without a price aren't counted)</span>`:''}</p>
 ${cpw.length?`<p style="margin:0"><b>Best cost per wear:</b> ${esc(cpw[0][0].name)} at ${money(cpw[0][1])}</p>`:''}
 <p class="note" style="margin:10px 0 0">Wear counts come only from outfits logged in your diary.</p>`}`}
$('export').onclick=()=>{if(mode==='db'){location.href='/api/export';return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({exported:new Date().toString(),...S},null,2)],{type:'application/json'}));a.download='forme-export-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
$('wipe').onclick=()=>confirmSheet('Delete all closet data?','This removes every piece, look, plan, inspo, diary entry and preference. Your account and profile stay. It can\'t be undone. Export first if you want a copy.','Delete everything',async()=>{
 if(mode==='db'){try{await API('/data',{method:'DELETE'})}catch(e){toast(e.message);return}}
 for(const k of ['items','looks','entries','plans','inspos'])S[k]=[];S.prefs={};if(mode!=='db')saveLocal();render();renderPrefs();toast('All closet data deleted')});
$('signout').onclick=async()=>{try{await API('/auth/logout',{method:'POST'})}catch{}signedOut();toast('Signed out')};
$('delacct').onclick=()=>confirmSheet('Delete your account?','This permanently deletes your FORME account, profile, photos and every record in it. It can\'t be undone. Export first if you want a copy.','Delete account',async()=>{try{await API('/account',{method:'DELETE'})}catch(e){toast(e.message);return}signedOut();toast('Account deleted')});

/* ================= INSPO ================= */
let IN=null;
function mapHtml(r){return `<p class="lbl" style="margin:0">The read</p><p style="margin:2px 0 8px">${esc(r.read)}</p><div class="map">${r.picks.map(p=>{const it=byId(p.id);return it?`<div class="mp"><div class="art">${art(it)}</div><div><b>${esc(it.name)}</b><div class="note">for the ${esc(p.for)}</div></div></div>`:''}).join('')}</div>${r.missing.length?`<p class="lbl" style="margin:10px 0 6px">Not in your closet yet</p><div class="miss">${r.missing.map(m=>`<span>${esc(m)}</span>`).join('')}</div>`:''}${r.tip?`<p class="note" style="margin:12px 0 0">Tip: ${esc(r.tip)}</p>`:''}`}
function setRes(h){const c=$('ires');c.innerHTML=h;c.style.animation='none';void c.offsetWidth;c.style.animation='up .5s var(--ease) both'}
async function inspoFile(f){if(!f)return;
 try{const bm=await createImageBitmap(f);const cv=toCanvas(bm,1000);const blob=await blobOf(cv,'image/jpeg',.86);IN={blob,cv,url:URL.createObjectURL(blob)}}catch{toast('Could not read that picture');return}
 $('idrop').innerHTML=`<img src="${IN.url}" alt="Your inspiration photo">`;
 setRes(`<p class="lbl">Inspo loaded</p><h3>Let's make it yours.</h3><p style="margin:0 0 14px">The stylist will rebuild this look with pieces from your closet.</p><div class="row"><button class="btn p" id="irec">Recreate with my closet</button><button class="btn s" id="inew">Choose another</button></div>`);
 $('irec').onclick=recreate;$('inew').onclick=()=>$('ifile').click()}
async function recreate(){
 const pool=S.items.filter(live);
 if(pool.length<2){setRes(`<p class="lbl">Almost there</p><h3>Your closet is too empty.</h3><p>Add a few pieces first so there's something to recreate this with.</p><button class="btn p" data-go="scan">Scan a piece</button>`);return}
 if(!(aiOn())){setRes(`<p class="lbl">Stylist unavailable</p><h3>Needs the AI stylist.</h3><p style="margin:0">${esc(aiMissing())}</p>`);return}
 setRes(`<p class="lbl">Working</p><h3><span class="spin"></span> Reading the look…</h3><p class="note" style="margin:0">Matching silhouettes, colors and mood to your closet.</p>`);
 const r=await ask(`You are FORME's stylist. The image is a fashion inspiration photo. Recreate the outfit as closely as possible using ONLY the user's wardrobe below. Focus on the clothes; never describe the person's body or identity.
${prefsText()} (matching the inspiration matters more than the profile here)
Wardrobe (id | type / subcategory | name | color pattern | style | season):
${pool.map(x=>desc(x)+((x.status||'available')!=='available'?' | currently '+STAT[x.status].toLowerCase():'')).join('\n')}
Rules: ids only from the list; one dress OR one top plus one bottom; at most one outerwear, one pair of shoes, one bag, one accessory. Only pick a piece if it is a reasonable stand-in. If nothing fits, return empty picks.
Return only JSON: {"name":"2-4 word look name","read":"one sentence on the inspiration look: silhouette, palette, mood","picks":[{"id":"wardrobe id","for":"the inspiration piece it stands in for, e.g. oversized grey blazer"}],"missing":["up to 3 short inspiration pieces with no good match"],"tip":"one styling tip to get closer to the inspiration"}`,{task:'inspo',images:[IN.blob]});
 if(!r||typeof r!=='object'){setRes(`<p class="lbl">Try again</p><h3>Couldn't read that one.</h3><p>The stylist didn't answer. Try again, or use a clearer photo of the outfit.</p><button class="btn p" id="irec">Try again</button>`);$('irec').onclick=recreate;return}
 const picks=(Array.isArray(r.picks)?r.picks:[]).filter(p=>p&&live(byId(p.id))).map(p=>({id:p.id,for:String(p.for||'look')}));
 IN.result={name:String(r.name||'Inspo look'),read:String(r.read||''),picks,missing:(Array.isArray(r.missing)?r.missing:[]).map(String).slice(0,3),tip:String(r.tip||'')};
 const R=IN.result;
 setRes(`<p class="lbl">Recreated from your closet</p><h3 style="font-size:28px">${esc(R.name)}</h3>${picks.length?'':'<p>Nothing in your closet is a close match yet.</p>'}${mapHtml(R)}<div class="row" style="margin-top:16px">${picks.length?'<button class="btn p" id="icv">Open on canvas</button>':''}<button class="btn c" id="isv">Save to inspo board</button><button class="btn s" id="inew">Try another</button></div>`);
 if(picks.length)$('icv').onclick=()=>{SLOTS.forEach(s=>locks[s.k]=false);load(picks.map(p=>p.id),R.name,'ai',R.read);seg('canvas')};
 $('isv').onclick=saveInspo;$('inew').onclick=()=>$('ifile').click()}
async function saveInspo(){const b=$('isv');b.disabled=true;b.innerHTML='<span class="spin"></span> Saving';
 const photo=await storeImg(IN.blob,IN.cv,'image/jpeg');await put({kind:'inspo',id:'n'+uid(),photo,...IN.result,at:Date.now()});b.textContent='Saved';toast('Saved to your inspo board')}
function renderInspo(){const L=[...S.inspos].sort((a,b)=>b.at-a.at);
 $('iboard').innerHTML=L.length?`<div class="ib">${L.map((n,i)=>`<button data-iopen="${esc(n.id)}" style="--i:${Math.min(i,14)}">${safeImg(n.photo)?`<img src="${esc(n.photo)}" alt="" loading="lazy">`:''}<span>${esc(n.name)}</span></button>`).join('')}</div>`:'<p class="note">Saved inspiration shows up here.</p>'}
function inspoSheet(id){const n=S.inspos.find(x=>x.id===id);if(!n)return;
 openSheet(`<div class="g2" style="align-items:start"><div>${safeImg(n.photo)?`<img src="${esc(n.photo)}" alt="Inspiration photo" style="width:100%;border-radius:20px">`:''}</div><div><h3>${esc(n.name)}</h3>${mapHtml({...n,picks:n.picks||[],missing:n.missing||[]})}</div></div><div class="row sp" style="margin-top:16px"><button class="btn o" id="ndel">Delete</button><div class="row"><button class="btn s" id="nc">Close</button>${(n.picks||[]).some(p=>byId(p.id))?'<button class="btn p" id="ncv">Open on canvas</button>':''}</div></div>`);
 $('nc').onclick=closeSheet;$('ndel').onclick=()=>{closeSheet();del(n);toast('Inspo deleted',()=>put(n))};
 const cv=$('ncv');if(cv)cv.onclick=()=>{closeSheet();SLOTS.forEach(s=>locks[s.k]=false);load(n.picks.map(p=>p.id),n.name,'ai',n.read);seg('canvas')}}
$('idrop').onclick=()=>$('ifile').click();
$('idrop').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('ifile').click()}};
$('ifile').onchange=e=>{inspoFile(e.target.files[0]);e.target.value=''};
['dragenter','dragover'].forEach(t=>$('idrop').addEventListener(t,e=>{e.preventDefault();$('idrop').classList.add('over')}));
['dragleave','drop'].forEach(t=>$('idrop').addEventListener(t,e=>{e.preventDefault();$('idrop').classList.remove('over')}));
$('idrop').addEventListener('drop',e=>inspoFile(e.dataTransfer.files[0]));

/* ================= ACCOUNT / SIGN UP ================= */
let WS=null;
const initials=n=>(n||'').trim().split(/\s+/).map(w=>w[0]||'').slice(0,2).join('').toUpperCase()||'F';
const avHtml=(m,cls,url)=>`<div class="av ${cls||''}">${url?`<img src="${url}" alt="">`:m&&safeImg(m.avatar)?`<img src="${esc(m.avatar)}" alt="">`:esc(initials(m?.name))}</div>`;
const acctNote=()=>'Your account keeps your closet safe and in sync on every device. Exploring first keeps things in this browser only.';
const cleanHandle=h=>String(h||'').trim().replace(/^@/,'').toLowerCase();
const handleOk=h=>/^[a-z0-9._]{3,20}$/.test(h);
function renderAccount(){const me=S.me;
 $('mebtn').innerHTML=me&&safeImg(me.avatar)?`<img src="${esc(me.avatar)}" alt="">`:me?`<span style="display:grid;place-items:center;height:100%;font-weight:700">${esc(initials(me.name))}</span>`:'<svg viewBox="0 0 24 24" style="width:22px;margin:9px"><use href="#i-profile"/></svg>';
 if(me)$('tdate').textContent+=' · Hi, '+me.name.split(' ')[0];
 $('pcard').innerHTML=me?`${avHtml(me)}<div><h3 style="font-size:30px;margin:0">${esc(me.name)}</h3><p class="note" style="margin:2px 0 8px">@${esc(me.handle)}${me.pron?' · '+esc(me.pron):''} · Member since ${esc(new Date(me.since).toLocaleDateString(undefined,{month:'long',year:'numeric'}))}</p>${me.bio?`<p style="margin:0 0 10px">${esc(me.bio)}</p>`:''}<button class="btn p" data-go="editme">Edit profile</button></div>`
 :`${avHtml(null)}<div><h3 style="font-size:26px;margin:0">Join FORME</h3><p class="note" style="margin:2px 0 10px">Create your account to keep your closet, looks and diary under your own profile.</p><div class="row"><button class="btn p" data-go="signup">Create your account</button><button class="btn s" data-go="login">Log in</button></div></div>`}
function showWelcome(step){if(S.me&&!step)return;if(!WS)WS={step:1,name:'',handle:'',pron:'',bio:'',aes:[],fit:[],form:'',sample:!S.items.length};if(step)WS.step=step;$('wel').hidden=false;document.body.style.overflow='hidden';wStep()}
function hideWelcome(){if($('wel').hidden)return;$('wel').hidden=true;document.body.style.overflow='';requestAnimationFrame(moveInd)}
function wChips(id,arr,key,multi){$(id).innerHTML=arr.map(a=>`<button type="button" class="chip" aria-pressed="${multi?WS[key].includes(a):WS[key]===a}">${esc(a)}</button>`).join('');[...$(id).children].forEach((b,i)=>b.onclick=()=>{const a=arr[i];if(multi){WS[key]=WS[key].includes(a)?WS[key].filter(x=>x!==a):[...WS[key],a]}else WS[key]=WS[key]===a?'':a;wChips(id,arr,key,multi)})}
function avFields(cur){return `<div class="avpick"><span id="avp">${avHtml(cur,'s',WS.avUrl)}</span><div><button type="button" class="btn s" id="avb">${WS.avUrl||cur?.avatar?'Change photo':'Add a photo'}</button><input type="file" id="avf" accept="image/*" hidden><p class="note" style="margin:4px 0 0">Optional</p></div></div>`}
function bindAv(cur){$('avb').onclick=()=>$('avf').click();$('avf').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const bm=await createImageBitmap(f);const s=Math.min(bm.width,bm.height),c=document.createElement('canvas');c.width=c.height=400;c.getContext('2d').drawImage(bm,(bm.width-s)/2,(bm.height-s)/2,s,s,0,0,400,400);WS.avCv=c;WS.avBlob=await blobOf(c,'image/jpeg',.88);WS.avUrl=URL.createObjectURL(WS.avBlob);$('avp').innerHTML=avHtml(cur,'s',WS.avUrl)}catch{toast('Could not read that photo')}}}
function idFields(v){return `<label for="w-name">Your name</label><input type="text" id="w-name" value="${esc(v.name||'')}" autocomplete="name" placeholder="Alex Rivera" required>
 <label for="w-handle">Username</label><input type="text" id="w-handle" value="${esc(v.handle?'@'+v.handle:'')}" autocomplete="username" placeholder="@alexdresses" autocapitalize="none" spellcheck="false"><p class="note" id="w-herr" style="margin:4px 0 0">3–20 letters, numbers, dots or underscores.</p>
 <div class="g2"><div><label for="w-pron">Pronouns</label><input type="text" id="w-pron" value="${esc(v.pron||'')}" placeholder="optional"></div><div><label for="w-bio">Style in a line</label><input type="text" id="w-bio" value="${esc(v.bio||'')}" maxlength="80" placeholder="optional"></div></div>`}
function credFields(v){return `<label for="w-email">Email</label><input type="email" id="w-email" value="${esc(v.email||'')}" autocomplete="email" placeholder="you@example.com" required>
 <label for="w-pass">Password</label><input type="password" id="w-pass" autocomplete="new-password" minlength="8" placeholder="At least 8 characters" required>`}
function readCred(){const email=$('w-email').value.trim(),password=$('w-pass').value;
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){haptic('warn');$('w-email').focus();toast('Enter a valid email address');return null}
 if(password.length<8){haptic('warn');$('w-pass').focus();toast('Passwords need at least 8 characters');return null}
 return {email,password}}
function loginSheet(){openSheet(`<form id="lgform"><h3>Log in</h3><label for="lg-email">Email</label><input type="email" id="lg-email" autocomplete="email" required><label for="lg-pass">Password</label><input type="password" id="lg-pass" autocomplete="current-password" required><p class="note" id="lg-err" style="margin:8px 0 0" role="alert"></p><div class="row sp" style="margin-top:18px"><button type="button" class="btn s" id="lg-new">Create an account</button><button class="btn p" id="lg-go">Log in</button></div></form>`);
 $('lg-email').focus();$('lg-new').onclick=()=>{closeSheet();showWelcome(2)};
 $('lgform').onsubmit=async e=>{e.preventDefault();const b=$('lg-go');b.disabled=true;b.innerHTML='<span class="spin"></span>';
  try{const r=await API('/auth/login',{method:'POST',json:{email:$('lg-email').value.trim(),password:$('lg-pass').value}});acct=r.user;await loadRemote();closeSheet();toast('Welcome back'+(S.me?', '+S.me.name.split(' ')[0]:''))}
  catch(err){$('lg-err').textContent=err.message;$('lg-err').style.color='var(--acc)';haptic('warn');b.disabled=false;b.textContent='Log in'}}}
async function loadRemote(){const d=await API('/data');acct=d.user;mode='db';const N={items:[],looks:[],entries:[],plans:[],inspos:[],prefs:{},me:null};
 for(const v of d.docs){if(v.kind==='prefs')N.prefs=v;else if(v.kind==='me')N.me=v;else if(ARR[v.kind])N[ARR[v.kind]].push(v)}
 Object.assign(S,N);if(!S.me)await put({kind:'me',id:'me',name:acct.handle,handle:acct.handle,since:Date.now()});render();renderPrefs();hideWelcome()}
function signedOut(){mode='local';acct=null;for(const k of ['items','looks','entries','plans','inspos'])S[k]=[];S.prefs={};S.me=null;loadLocal();render();renderPrefs();showWelcome()}
function readId(){const name=$('w-name').value.trim(),handle=cleanHandle($('w-handle').value);
 if(!name){$('w-name').focus();toast('Add your name');return null}
 if(!handleOk(handle)){$('w-herr').textContent='Usernames are 3–20 letters, numbers, dots or underscores.';$('w-herr').style.color='var(--acc)';haptic('warn');$('w-handle').focus();return null}
 return {name,handle,pron:$('w-pron').value.trim(),bio:$('w-bio').value.trim()}}
function wStep(){const b=$('wbox');b.style.animation='none';void b.offsetWidth;b.style.animation='';const st=WS.step;
 const dots=`<div class="steps" aria-label="Step ${st} of 3">${[1,2,3].map(i=>`<i class="${i<=st?'on':''}"></i>`).join('')}</div>`;
 if(st===1){b.innerHTML=`<img class="logo" src="logo.png" alt="FORME"><p style="text-align:center;font-weight:700;margin:0 0 4px">Personal style, digitized.</p><p class="note" style="text-align:center;margin:0 0 18px">Catalog your clothes, build looks from inspo, and let your AI stylist dress you from what you already own.</p>${dots}<div style="display:grid;gap:10px"><button class="btn p" id="w-go">Create your account</button><button class="btn" id="w-login">Log in</button><button class="btn s" id="w-skip">Explore first</button></div><p class="note" style="text-align:center;margin:14px 0 0">${acctNote()}</p>`;
  $('w-go').onclick=()=>{WS.step=2;wStep()};$('w-login').onclick=()=>{hideWelcome();WS=null;loginSheet()};$('w-skip').onclick=()=>{hideWelcome();WS=null}}
 if(st===2){b.innerHTML=`${dots}<h3 style="font-size:28px">Create your account</h3><p class="note" style="margin:0 0 8px">Already have one? <a href="#" id="w-tologin">Log in</a></p>${credFields(WS)}${avFields(null)}${idFields(WS)}<div class="row sp" style="margin-top:18px"><button class="btn s" id="w-back">Back</button><button class="btn p" id="w-next">Continue</button></div>`;
  bindAv(null);$('w-back').onclick=()=>{WS.step=1;wStep()};$('w-tologin').onclick=e=>{e.preventDefault();hideWelcome();WS=null;loginSheet()};
  $('w-next').onclick=()=>{const c=readCred();if(!c)return;const v=readId();if(!v)return;Object.assign(WS,c,v);WS.step=3;wStep()};$('w-name').focus()}
 if(st===3){b.innerHTML=`${dots}<h3 style="font-size:28px">Your style, ${esc(WS.name.split(' ')[0])}</h3><p class="note" style="margin:0 0 4px">The stylist uses this every time. Change it whenever.</p><label>Aesthetics you love</label><div class="chips w" id="w-aes"></div><label>Fit</label><div class="chips w" id="w-fit"></div><label>Usual formality</label><div class="chips w" id="w-form"></div>${S.items.length?'':'<label class="row" style="margin-top:12px"><input type="checkbox" id="w-sample" '+(WS.sample?'checked':'')+' style="width:22px;height:22px"> Start with a sample closet to explore</label>'}<div class="row sp" style="margin-top:18px"><button class="btn s" id="w-back">Back</button><button class="btn p" id="w-done">Enter FORME</button></div>`;
  wChips('w-aes',AES,'aes',1);wChips('w-fit',FIT,'fit',1);wChips('w-form',FORM,'form',0);
  if($('w-sample'))$('w-sample').onchange=e=>WS.sample=e.target.checked;
  $('w-back').onclick=()=>{WS.step=2;wStep()};$('w-done').onclick=wFinish}}
async function wFinish(){const b=$('w-done');b.disabled=true;b.innerHTML='<span class="spin"></span> Setting up';
 try{const r=await API('/auth/signup',{method:'POST',json:{email:WS.email,password:WS.password,handle:WS.handle}});acct=r.user}
 catch(e){WS.password='';WS.err=e;WS.step=2;wStep();toast(e.message);return}
 WS.password='';
 const local=[...S.items,...S.looks,...S.entries,...S.plans,...S.inspos];mode='db';
 if(local.length){try{await API('/docs/import',{method:'POST',json:{docs:local}})}catch{}}
 const me={kind:'me',id:'me',name:WS.name,handle:WS.handle,pron:WS.pron,bio:WS.bio,avatar:null,since:Date.now()};
 if(WS.avBlob)me.avatar=await storeImg(WS.avBlob,WS.avCv,'image/jpeg');
 await put(me);
 if(WS.aes.length||WS.fit.length||WS.form)await put({...S.prefs,kind:'prefs',id:'prefs',aes:WS.aes,fit:WS.fit,form:WS.form,at:Date.now()});
 renderPrefs();const smp=WS.sample&&!S.items.length;WS=null;hideWelcome();location.hash='today';
 if(smp)await loadSample();toast('Welcome to FORME, '+me.name.split(' ')[0])}
function editMe(){const me=S.me;if(!me)return showWelcome(2);WS={};
 openSheet(`<form id="mform"><h3>Edit profile</h3>${avFields(me)}${idFields(me)}<div class="row" style="justify-content:flex-end;margin-top:18px"><button type="button" class="btn s" id="mc">Cancel</button><button class="btn p" id="ms">Save</button></div></form>`);
 bindAv(me);$('mc').onclick=()=>{WS=null;closeSheet()};
 $('mform').onsubmit=async e=>{e.preventDefault();const v=readId();if(!v)return;$('ms').disabled=true;let avatar=me.avatar;if(WS.avBlob)avatar=await storeImg(WS.avBlob,WS.avCv,'image/jpeg');WS=null;closeSheet();await put({...me,...v,avatar});toast('Profile saved')}}

/* ================= global wiring ================= */
async function loadSample(){if(S.items.length)return;const t=Date.now();for(const [i,s] of SAMPLE.entries()){const [name,cat,sub,color,cname,pattern,cut,style,season,brand]=s;await put({kind:'item',id:'s'+uid(),name,cat,sub,color,cname,pattern,cut,style:style.split(', '),season,brand,status:'available',photo:null,at:t-i,sample:true})}toast('Sample closet loaded. Delete pieces any time.')}
document.addEventListener('click',e=>{const g=a=>e.target.closest('[data-'+a+']')?.dataset[a];let v;
 if(v=g('go')){if(v==='signup')showWelcome(2);else if(v==='login')loginSheet();else if(v==='editme')editMe();else if(v==='scan'){location.hash='closet';itemSheet()}else if(v==='sample')loadSample();else if(v==='log')logSheet(null,location.hash==='#diary'?selD:today())}
 if(v=g('step'))step(v,+e.target.closest('[data-step]').dataset.d);
 if(v=g('lock')){locks[v]=!locks[v];renderCanvas()}
 if(v=g('cat')){F.cat=v;renderCloset()}
 if(v=g('edit'))itemSheet(byId(v));
 if(v=g('fav')){const it=byId(v);put({...it,fav:!it.fav})}
 if(v=g('styleit')){SLOTS.forEach(s=>locks[s.k]=false);const it=byId(v);const s=SLOTS.find(s=>s.cats.includes(it.cat));sel[s.k]=it.id;locks[s.k]=true;$('prompt').value='Build a look around my '+it.name;location.hash='atelier';seg('canvas');renderCanvas();generate()}
 if(v=g('day')){selD=v;cm=pd(v);cm.setDate(1);location.hash='diary';renderDiary()}
 if(v=g('cday')){selD=v;renderDiary()}
 if(v=g('logplan')){const p=S.plans.find(x=>x.id===v);logSheet(null,p.date,{pieces:p.pieces,name:p.name,planId:p.id})}
 if(v=g('openplan')){const p=S.plans.find(x=>x.id===v);planSheet(p.pieces,p.name,p)}
 if(v=g('iopen'))inspoSheet(v);
 if(v=g('eedit'))logSheet(S.entries.find(x=>x.id===v));
 if(v=g('edel')){const en=S.entries.find(x=>x.id===v);del(en);toast('Entry deleted',()=>put(en))}});
$('add').onclick=()=>itemSheet();
function render(){wearStats();renderToday();renderCloset();renderCanvas();renderBook();renderDiary();renderInsights();renderInspo();renderAccount();
 $('store').textContent=mode==='db'?`Signed in as ${acct?.email||''}. Saved to your account and synced across your devices.`+(cfg.persistent?'':' This server has no permanent database yet, so data may be reset.'):'Saved in this browser only. Create an account to keep it.';
 $('signout').hidden=$('delacct').hidden=mode!=='db'}

/* ================= preloader ================= */
const PRE={t0:performance.now(),done:new Set(),ended:false};
document.body.style.overflow='hidden';
function preStep(k,msg){if(PRE.ended||PRE.done.has(k))return;PRE.done.add(k);$('pbar').style.transform=`scaleX(${Math.max(.08,PRE.done.size/3)})`;if(msg)$('pmsg').textContent=msg;if(PRE.done.size>=3)preEnd()}
function preEnd(){if(PRE.ended)return;PRE.ended=true;$('pbar').style.transform='scaleX(1)';$('pmsg').textContent='Ready';const wait=Math.max(250,1500-(performance.now()-PRE.t0));
 setTimeout(()=>{const p=$('pre');p.classList.add('bye');if($('wel').hidden)document.body.style.overflow='';setTimeout(()=>{p.remove();moveInd()},850)},wait)}
(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>preStep('fonts','Opening your closet'));
{const l=$('plogo');if(l.complete)preStep('logo');else{l.onload=l.onerror=()=>preStep('logo')}}
setTimeout(preEnd,4500);
$('hapt').checked=hapOn;
$('haptn').textContent=canVibe?'Works on this device.':isIOS?'On iPhone, haptics need iOS 18 or later.':'This device or browser has no vibration, so nothing will happen here.';
$('hapt').onchange=e=>{hapOn=e.target.checked;try{localStorage.setItem('forme.haptics',hapOn?'on':'off')}catch{}if(hapOn)haptic('success')};
/* ================= boot ================= */
render();renderPrefs();route();
(async()=>{
 try{cfg=await API('/config')}catch{}
 try{await loadRemote()}catch{mode='local';loadLocal();render();renderPrefs();if(!S.me)showWelcome()}
 preStep('data',mode==='db'?'Closet synced':'Closet ready')})();
}
