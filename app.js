// demo clock: hours after 28 Nov 2026 10:00. Each capsule drops all at once.
const at=d=>(Date.parse(d+'T10:00Z')-Date.parse('2026-11-28T10:00Z'))/36e5;
const MK={rel:at('2027-09-25'),label:'25 Sep 2027'}, ALO={rel:at('2028-06-03'),label:'03 Jun 2028'};
const END=MK.rel; // every event is over by the Murakami drop
const products=[
 {...MK,id:'tm-jacket',by:'Murakami × M&N',name:'Flower Wake Track Jacket',color:'Red',price:245,desc:'A stand-collar track jacket with a trail of smiling flowers riding the wake of a yacht across the back.'},
 {...MK,id:'tm-jacket-black',by:'Murakami × M&N',name:'Flower Wake Track Jacket',color:'Black',price:245,desc:'The track jacket in black, with a trail of red and white smiling flowers riding the wake of a yacht across the back.'},
 {...MK,id:'tm-knit',by:'Murakami × M&N',name:'Regatta Intarsia Knit',color:'Navy',price:210,desc:'A heavy crewneck knit with a red-sailed yacht and a wave of rainbow flowers in intarsia.'},
 {...MK,id:'tm-knit-black',by:'Murakami × M&N',name:'Regatta Intarsia Knit',color:'Black',price:210,desc:'The Regatta knit in black, with red and white flowers in the wake.'},
 {...MK,id:'tm-tee',by:'Murakami × M&N',name:'Flower Patch Tee',color:'White, Red, Black, Washed Grey',price:65,desc:'A boxy heavyweight tee with an embroidered smiling-flower patch on the chest.'},
 {...ALO,id:'alo-set',by:'Alo × M&N',name:'Sculpt Set',color:'Cream / Burgundy',price:128,desc:'A square-neck bra and high-rise leggings in sculpting stretch, made for the mat and the dock.'},
 {...ALO,id:'alo-wind',by:'Alo × M&N',name:'Cropped Deck Windbreaker',color:'Black',price:165,desc:'A crinkled ripstop shell with a hood, mesh vents and drawcord hem, cut short to sit over a set.'},
 {...ALO,id:'alo-halter',by:'Alo × M&N',name:'Ribbed Halter Top',color:'Cream',price:68,desc:'A ribbed halter with a tie neck and a ring detail at the bust.'},
 {...ALO,id:'alo-shoulder',by:'Alo × M&N',name:'One-Shoulder Tie Top',color:'Burgundy',price:72,desc:'A one-shoulder rib top with a ruched side tie.'},
 {...ALO,id:'alo-cami',by:'Alo × M&N',name:'Pointelle Cami',color:'Black',price:78,desc:'A pointelle knit cami with a scalloped edge and a lace-up back.'},
 // retired Offshore Capsule: hidden from listings, kept so saved orders and passes still resolve
 {id:'navy',old:true,name:'Offshore Shell Jacket',color:'Deep Navy',price:245,rel:0,desc:'A hooded outer layer cut for changing conditions on deck.'},
 {id:'orange',old:true,name:'Signal Deck Smock',color:'Signal Orange',price:165,rel:0,desc:'A lightweight sailing pullover in the high-visibility colour of the capsule.'},
 {id:'cream',old:true,name:'Harbour Fleece',color:'Chalk',price:135,rel:72,label:'01 Dec 2026',desc:'A soft insulating layer for the return to shore.'}
];
const shop=products.filter(p=>!p.old);
const events=[
 {id:'shelltest',name:'The Shell Test',place:'Cortina d’Ampezzo',day:'23',month:'JAN',capacity:30,left:6,opens:24,time:'09:30',desc:'Designed at sea. Tested in the mountains.',extra:'Join Murphy&Nye in the heart of the Dolomites for an exclusive field test of our technical outerwear. Pick up your shell at our Cortina store and feel how it performs through snow, wind and freezing temperatures. Limited to 30 members.'},
 {id:'firstsail',name:'First Sail',place:'Trieste',day:'12',month:'JUN',capacity:12,left:9,opens:-12,time:'10:00',desc:'Your first time at the helm.',extra:'Step aboard with Murphy&Nye and learn the basics of sailing with experienced instructors. Read the wind, handle the sails and take control of the boat. No previous experience required. Limited to 12 members per session.'},
 {id:'offdeck',name:'Off Deck',place:'Venice',day:'18',month:'SEP',capacity:100,left:64,opens:72,time:'19:00',desc:'From the deck to the runway.',extra:'The next chapter of Murphy&Nye, inside a historic waterfront sail loft. See classic sailing silhouettes reimagined as contemporary fashion, with a first look at the upcoming collection. Limited to 100 members.'},
 {id:'windcup',name:'The Wind Cup',place:'Lake Garda',day:'10',month:'JUL',capacity:40,left:18,opens:-12,time:'11:00',desc:'Murphy&Nye × Red Bull. Race alongside professional skippers.',extra:'Form your crew of four, challenge other Deck Club members in a high-energy sailing tournament and race for the podium, then stay for the waterfront afterparty. Proposed collaboration · 10 teams of 4.'},
 // retired events: hidden from listings, kept so saved passes still resolve
 {id:'dock',old:true,name:'Dockside Sessions',place:'Porto Antico, Genova',day:'12',month:'DEC',capacity:200,left:8,opens:24,time:'20:00',desc:'Dance to a live DJ set by the water with 200 guests at Genoa’s old harbour.',extra:'Come early to meet the crew on the pier. The music starts at 20:00 and runs until midnight.'},
 {id:'pitti',old:true,name:'Pitti Crew Meet-up',place:'Piazza della Repubblica, Firenze',day:'16',month:'JAN',capacity:500,left:72,opens:-12,time:'15:00',desc:'Join the Murphy&Nye team for a street-style photo walk through Florence during Pitti week.',extra:'Meet in the square for a group photo, then walk to the Arno with our photographer. Your pass covers the walk only.'}
];
const upcoming=events.filter(e=>!e.old);
// booking opens at 28 Nov 10:00 + h hours on the demo clock
const openDate=h=>new Date(Date.UTC(2026,10,28,10)+h*36e5).toLocaleDateString('en-GB',{day:'2-digit',month:'short',timeZone:'UTC'});
const collabs=[
 {id:'alo',name:'Alo × Murphy&Nye',tag:'Yoga capsule',desc:'Studio-to-street sets in burgundy, cream and black: sculpt leggings, ribbed tops and a cropped deck windbreaker.',shots:['alo-1','alo-3','alo-4']},
 {id:'murakami',name:'Takashi Murakami × Murphy&Nye',tag:'Art capsule',desc:'Smiling flowers ride the bow wave: intarsia knits and track jackets for the night after the regatta.',shots:['murakami-1','murakami-2','murakami-3']}
];
const tiers=['Crew','Navigator','Captain'], thresholds=[0,250,750], early=[0,24,48];
const initial={name:'Federico Montinaro',points:140,orders:[],passes:[],saved:[],read:false,preview:'earned',time:0};
const key='mn-deck-club-01';let s;try{s={...structuredClone(initial),...JSON.parse(localStorage.getItem(key))}}catch{s=structuredClone(initial)}
const app=document.querySelector('#app'),modal=document.querySelector('#modal'),panel=document.querySelector('#panel');
const paths={home:'M3 10 12 3l9 7v10h-6v-6H9v6H3z',drops:'M4 8h16v13H4z M8 8V6a4 4 0 018 0v2',events:'M3 6h18v15H3z M7 3v6m10-6v6M3 12h18',profile:'M12 12a4 4 0 100-8 4 4 0 000 8z M4 21a8 8 0 0116 0',tier:'m12 3 8 5v7l-8 6-8-6V8z M8 13l4-3 4 3'};
const icon=n=>'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[n]+'"/></svg>';
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const earned=()=>s.points>=750?2:s.points>=250?1:0;
const tier=()=>s.preview==='earned'?earned():Number(s.preview);
const page=()=>['home','drops','events','profile'].includes(location.hash.slice(1))?location.hash.slice(1):'home';
const available=p=>s.time>=p.rel;
const qty=(p,z)=>Math.max(0,2-s.orders.filter(o=>o.product===p.id&&o.size===z).length);
const sizes=['XS','S','M','L','XL'];
let filter='All drops',selection='',active='',toastTimer,jump=false;
function toDemo(){jump=false;document.querySelector('#demo')?.scrollIntoView({block:'start'})}
function persist(){localStorage.setItem(key,JSON.stringify(s))}
function notify(t){let el=document.querySelector('#toast');el.textContent=t;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.textContent='',2300)}
function flag(){return '<a class="tier" href="#profile">'+icon('tier')+tiers[tier()]+' member</a>'}
function status(){let t=earned(),next=thresholds[t+1];return '<a class="status" href="#profile"><span><b>'+s.points+' pts</b> · '+(next?next-s.points+' to '+tiers[t+1]:'Highest tier')+'</span><progress aria-label="Points to next tier" value="'+s.points+'" max="'+(next||s.points)+'"></progress></a>'}
function perk(){let t=tier();if(t>1)return '';let pts=t===earned()?' You are '+(thresholds[t+1]-s.points)+' points away.':'';return '<p><b>'+tiers[t+1]+'s get in '+(early[t+1]-early[t])+' hours earlier.</b>'+pts+'</p>'}
function card(p,wide){return '<button class="product'+(wide?' wide':'')+'" data-product="'+p.id+'"><div class="art"><img src="assets/'+p.id+'.webp" alt="'+p.color+' '+p.name+'"><span class="badge '+(available(p)?'live':'')+'">'+(available(p)?'Live now':'Drops '+p.label)+'</span></div><div class="cardline"><b>'+p.name+'</b><span>€'+p.price+'</span></div><small>'+(p.by?p.by+' · ':'')+p.color+'</small></button>'}
const news=()=>'<button class="news" data-action="news"><span class="meta">'+(s.read?'Story':'Story · +10 points')+'</span><strong>Inside the collab capsules</strong><span class="under">Read story</span></button>';
function home(){return '<div class="welcome"><h1>Welcome aboard, '+esc(s.name.split(' ')[0])+'.</h1>'+flag()+'</div>'+status()+'<section class="hero"><div class="hero-content"><span class="ey">Murakami × Murphy&amp;Nye</span><h2>Flower<br>Wake.</h2><p>The Murakami capsule drops Fall/Winter 2027. Save it now to be first in line.</p><button class="primary" data-product="tm-jacket">'+icon('drops')+' Preview the drop</button></div><span class="loc">FW26 &nbsp; / &nbsp; Ligurian Sea</span></section><div class="sectiontop"><h2>Drop Radar</h2><a class="under" href="#drops">View all drops</a></div><div class="grid">'+['tm-jacket','tm-knit','alo-set','alo-wind'].map(id=>card(products.find(p=>p.id===id))).join('')+'</div>'+rail()+'<div class="sectiontop"><h2>Club journal</h2></div>'+news()}
function rail(){return '<div class="sectiontop"><h2>Collab capsules</h2><span class="meta">Concepts</span></div><div class="rail">'+collabs.map(c=>'<button class="collab" data-collab="'+c.id+'"><img src="assets/'+c.shots[0]+'.webp" alt="'+c.name+' lookbook"><span class="badge">Concept</span><b>'+c.name+'</b><small>'+c.tag+' · '+c.shots.length+' looks</small></button>').join('')+'</div>'}
function lookbook(id){let c=collabs.find(v=>v.id===id);openPanel('Concept capsule','<div class="gallery">'+c.shots.map((v,i)=>'<img src="assets/'+v+'.webp" alt="'+c.name+', look '+(i+1)+'" loading="lazy">').join('')+'</div><h2>'+c.name+'</h2><p>'+c.desc+'</p><small>Concept lookbook for the challenge. Not a confirmed release.</small>')}
function title(k,h,p){return '<div class="sectionTitle"><span class="meta">'+k+'</span><h1>'+h+'</h1><p>'+p+'</p></div>'}
function drops(){return title('Deck Club / Drops','Drop Radar','Live releases and the next capsules on deck.')+'<div class="tabs">'+['All drops','Live now','Upcoming'].map(f=>'<button aria-pressed="'+(filter===f)+'" class="'+(filter===f?'sel':'')+'" data-filter="'+f+'">'+f+'</button>').join('')+'</div><div class="grid">'+(['Murakami × M&N','Alo × M&N'].map(by=>{let l=shop.filter(p=>p.by===by&&(filter==='All drops'||(filter==='Live now')===available(p)));return l.length?'<h3 class="capsule">'+by+'<small>'+(available(l[0])?'Live now':'Drops '+l[0].label)+'</small></h3>'+l.map((p,i)=>card(p,l.length%2&&i===l.length-1)).join(''):''}).join('')||'<p>Nothing live yet in this demo window. Change the demo date in Profile.</p>')+'</div>'+rail()}
const pass=e=>s.passes.find(p=>p.id===e.id);
const wait=e=>Math.max(0,e.opens-early[tier()]-s.time);
const spots=e=>e.left-(pass(e)?1:0);

function booking(e){
 const ticket=pass(e);
 if(ticket) return ticket.used?'Checked in':'Spot reserved';
 if(s.time>=END) return 'Event ended';
 if(!spots(e)) return 'Fully booked';
 return wait(e)?'Booking opens in '+wait(e)+' hours':'Open now';
}
function scene(e){
 return `<div class="scene ${e.id}"><div class="calendar"><b>${e.day}</b>${e.month}</div>
 <span class="when">${e.time}</span></div>`;
}
function eventPage(){
 return `<div class="sectiontop"><h1>Events</h1>${flag()}</div>
 <div class="listings">${upcoming.map(e=>`
  <article class="listing">
   ${scene(e)}
   <div class="info">
    <h2>${e.name}</h2><div class="place">${e.place}</div>
    <p>${e.desc}</p>
    <div class="booking"><div><strong>${booking(e)}</strong>
     ${!pass(e)&&s.time<END?'<small>'+spots(e)+' spots left</small>':''}</div>
     ${pass(e)?`<button class="secondary" data-event="${e.id}">View pass</button>`:booking(e)==='Open now'?`<button class="primary" data-event="${e.id}">Reserve</button>`:`<button class="secondary" data-event="${e.id}">View details</button>`}
    </div>
   </div>
  </article>`).join('')}</div>
  <details class="rules"><summary>How does early access work?</summary>
  <p>Captains can book 48 hours before Crew members. Navigators get a 24-hour head start. Once booking opens for you, you can claim any remaining spot.</p>
  <button class="under" data-action="demo">Preview tiers</button></details>`;
}

function profile(){let t=earned(),next=thresholds[t+1];return title('Deck Club / Profile','Crew profile',esc(s.name))+'<div class="cols"><div><div class="box"><span class="meta">Loyalty membership</span><h2>'+tiers[t]+' member</h2><b>'+s.points+' points</b> <p>'+(next?next-s.points+' points to '+tiers[t+1]:'Highest tier reached')+'</p><progress value="'+s.points+'" max="'+(next||s.points)+'"></progress><p>Earn one point per euro spent, 50 for an event check-in and 10 for reading the club journal.</p></div></div><div><div class="box"><h2>Order history</h2>'+(s.orders.slice().reverse().map(o=>'<div class="line"><span>'+products.find(p=>p.id===o.product).name+'<br><small>Size '+o.size+' · '+o.ref+'</small></span><b>€'+o.price+'</b></div>').join('')||'<p>Your demo orders will appear here.</p>')+'</div><div class="box"><h2>Event passes</h2>'+(s.passes.map(p=>'<div class="line"><span>'+events.find(e=>e.id===p.id).name+'</span><button class="under" data-event="'+p.id+'">View pass</button></div>').join('')||'<p>Your reserved spots will appear here.</p>')+'</div><div class="box"><h2>Saved drops</h2>'+(s.saved.map(id=>'<button class="under" data-product="'+id+'">'+products.find(p=>p.id===id).name+'</button>').join(' ')||'<p>Save an upcoming release from Drop Radar.</p>')+'</div><form id="details" class="box"><h2>Account details</h2><label for="name">Display name</label><input id="name" maxlength="40" required value="'+esc(s.name)+'"> <button class="secondary">Save</button></form><div class="box" id="demo"><h2>Demo controls</h2><label for="tier">Preview event access as</label><select id="tier">'+['Earned tier ('+tiers[t]+')',...tiers].map((v,i)=>'<option value="'+(i?i-1:'earned')+'" '+(String(s.preview)===String(i?i-1:'earned')?'selected':'')+'>'+v+'</option>').join('')+'</select><label for="clock">Demo date</label><select id="clock">'+[[0,'28 Nov 2026 · Launch preview'],[24,'29 Nov 2026 · General access'],[72,'01 Dec 2026 · Off Deck booking'],[MK.rel,'25 Sep 2027 · Murakami drop, events over'],[ALO.rel,'03 Jun 2028 · Alo drop']].map(([v,l])=>'<option value="'+v+'" '+(s.time===v?'selected':'')+'>'+l+'</option>').join('')+'</select><p><a href="#events">View event availability</a></p><button class="under" data-action="reset">Reset demo</button></div></div></div>'}

const nav=document.querySelector('nav');
const pages=['home','drops','events','profile'];
nav.innerHTML='<span class="lens" aria-hidden="true"></span>'+pages.map(k=>
 '<a href="#'+k+'">'+icon(k)+k[0].toUpperCase()+k.slice(1)+'</a>').join('');
let lastPage;
function render(){
 const n=page(), index=pages.indexOf(n);
 const changed=lastPage!==undefined && lastPage!==n;
 nav.style.setProperty('--index',index);
 nav.querySelectorAll('a').forEach((a,i)=>{
   a.classList.toggle('active',i===index);
   if(i===index) a.setAttribute('aria-current','page');
   else a.removeAttribute('aria-current');
 });
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(changed&&!reduce){
   const x=index>pages.indexOf(lastPage)?18:-18;
   app.animate([{opacity:.4,transform:'translateX('+x+'px)'},{opacity:1,transform:'none'}],{duration:310,easing:'cubic-bezier(.22,1,.36,1)'});
   nav.querySelector('.lens').animate([{scale:'1'},{scale:'1.15 .93',offset:.35},{scale:'.97 1.02',offset:.8},{scale:'1'}],{duration:460});
 }
 lastPage=n;
 document.querySelector('.avatar').textContent=s.name.split(/\s+/).slice(0,2).map(v=>v[0]).join('').toUpperCase();
 const first=lastPage===n&&!app.childElementCount;
 app.innerHTML=({home,drops,events:eventPage,profile})[n]();
 if(changed||first) enter(reduce,first);
}
// stagger cards in only when the page changes, never on the re-render after a click
function enter(reduce,first){
 const ease='cubic-bezier(.23,1,.32,1)';
 app.querySelectorAll('.product,.collab,.listing,.box,.news').forEach((el,i)=>el.animate(
  reduce?[{opacity:0},{opacity:1}]:[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],
  {duration:reduce?180:280,delay:reduce?0:60+Math.min(i,7)*45,easing:ease,fill:'backwards'}));
 const hero=app.querySelector('.hero');
 if(first&&hero&&!reduce){
  hero.animate([{transform:'scale(1.06)'},{transform:'none'}],{duration:1400,easing:ease,pseudoElement:'::before'});
  hero.querySelectorAll('.hero-content>*').forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:520,delay:120+i*70,easing:ease,fill:'backwards'}));
 }
}

function openPanel(label,body){panel.innerHTML='<div class="paneltop"><span class="meta">'+label+'</span><button class="close" data-action="close" aria-label="Close">×</button></div>'+body;modal.setAttribute('aria-label',label);if(!modal.open)modal.showModal()}
function product(id,keep=false){active=id;if(!keep)selection='';let p=products.find(v=>v.id===id);openPanel(p.by||'Archive', '<img src="assets/'+id+'.webp" alt="'+p.color+' '+p.name+'"><h2>'+p.name+'</h2><div class="row"><small>'+p.color+'</small><b>€'+p.price+'</b></div><p>'+p.desc+'</p>'+(available(p)?'<b>Select size</b><div class="sizes">'+sizes.map(z=>'<button class="size '+(z===selection?'sel':'')+'" data-size="'+z+'" '+(!qty(p,z)?'disabled':'')+'>'+z+'</button>').join('')+'</div><button class="primary full" data-action="review" '+(!selection?'disabled':'')+'>Review order</button>':'<p>Releases '+p.label+' at 10:00 · Demo clock</p><button class="primary full" data-action="save">'+(s.saved.includes(id)?'Remove saved drop':'Save this drop')+'</button>'))}

function eventDetail(id){
 active=id;
 const e=events.find(v=>v.id===id), ticket=pass(e), ended=s.time>=END;
 let action='';
 if(ticket){
   action=`<div class="ticket"><strong>${booking(e)}</strong><code>${ticket.ref}</code></div>`;
   if(!ticket.used) action+=ended?'<button class="primary full" data-action="checkin">Demo check-in</button>':'<button class="secondary full" data-action="cancel">Cancel reservation</button>';
 }else if(ended||!spots(e)){
   action='<strong>'+booking(e)+'</strong>';
 }else if(wait(e)){
   action=`<div class="access"><b>${booking(e)}</b><p>${tiers[tier()]} booking starts on ${openDate(e.opens-early[tier()])} at 10:00. ${spots(e)} spots left.</p>${perk()}<button class="under" data-action="demo">Preview early access</button></div><button class="primary full" disabled>Opens ${openDate(e.opens-early[tier()])} · 10:00</button>`;
 }else{
   action=`<button class="primary full" data-action="reserve">Reserve my spot · ${spots(e)} left</button>`;
 }
 openPanel(ticket?'Your pass':'Event details',`
  ${scene(e)}<h2>${e.name}</h2><div class="place">${e.place}</div>
  <p>${e.desc}</p>${ticket?'':'<p>'+e.extra+'</p>'}${action}`);
 modal.scrollTop=0;
}

function story(){openPanel('Club journal','<h2>Inside the collab capsules</h2><p>Two capsules join the club. Alo brings studio sets and rib tops in burgundy, cream and black, cut to move from the mat to the dock. Takashi Murakami sends his smiling flowers across the water in the wake of a yacht.</p><p>The Murakami capsule drops all at once for Fall/Winter 2027, on 25 September. The Alo capsule follows for Summer 2028, on 3 June.</p><button class="primary" data-action="read">'+(s.read?'Finish reading':'Finish reading · +10 points')+'</button>')}
document.addEventListener('click',ev=>{let b=ev.target.closest('button');if(!b)return;let d=b.dataset;if(d.product)return product(d.product);if(d.collab)return lookbook(d.collab);if(d.event)return eventDetail(d.event);if(d.filter){filter=d.filter;return render()}if(d.size){selection=d.size;return product(active,true)}let a=d.action;if(!a)return;if(a==='close')return modal.close();if(a==='news')return story();if(a==='controls'){modal.close();location.hash='profile';return}if(a==='demo'){modal.close();jump=true;if(page()==='profile')toDemo();else location.hash='profile';return}if(a==='read'){if(!s.read){s.read=true;s.points+=10}modal.close()}if(a==='reset')return openPanel('Demo controls','<h2>Start a fresh demo?</h2><p>This clears the orders, passes and points saved in this browser.</p><button class="primary" data-action="confirmreset">Reset demo</button> <button class="secondary" data-action="close">Keep progress</button>');if(a==='confirmreset'){s=structuredClone(initial);modal.close();filter='All drops';location.hash='home'}
let p=products.find(v=>v.id===active),e=events.find(v=>v.id===active);
if(a==='save'){s.saved=s.saved.includes(active)?s.saved.filter(v=>v!==active):[...s.saved,active];persist();render();return product(active)}
if(a==='review'&&p&&selection&&qty(p,selection))return openPanel('Demo checkout','<h2>Review your order</h2><p>'+p.name+' · '+p.color+' · Size '+selection+'</p><div class="line"><b>Total</b><b>€'+p.price+'</b></div><p>This simulated purchase adds an order to your profile. No payment is collected.</p><button class="primary full" data-action="buy">Place demo order</button>');
if(a==='buy'&&p&&available(p)&&sizes.includes(selection)&&qty(p,selection)){let ref='MN-'+String(1001+s.orders.length);s.orders.push({product:p.id,size:selection,price:p.price,ref});s.points+=p.price;selection='';openPanel('Order confirmed','<h2>You’re on the manifest.</h2><p>'+p.name+' · Order '+ref+'</p><p>'+p.price+' points added to your membership.</p><button class="primary" data-action="controls">View profile</button>')}
if(a==='reserve'&&e&&!pass(e)&&!wait(e)&&spots(e)>0&&s.time<END){s.passes.push({id:e.id,ref:'DC-'+e.id.toUpperCase()+'-201',used:false});eventDetail(e.id)}
if(a==='cancel'&&e&&pass(e)&&!pass(e).used){s.passes=s.passes.filter(v=>v.id!==e.id);eventDetail(e.id)}
if(a==='checkin'&&e&&pass(e)&&!pass(e).used&&s.time>=END){pass(e).used=true;s.points+=50;eventDetail(e.id)}
persist();render()});
document.addEventListener('change',e=>{if(e.target.id==='tier')s.preview=e.target.value;else if(e.target.id==='clock')s.time=Number(e.target.value);else return;persist();render()});
document.addEventListener('submit',e=>{if(e.target.id!=='details')return;e.preventDefault();let n=document.querySelector('#name').value.trim();if(n){s.name=n;persist();render();notify('Profile saved')}});
window.addEventListener('hashchange',()=>{modal.close();render();jump?toDemo():scrollTo(0,0)});render();
