'use strict';
const $=id=>document.getElementById(id), main=$('main'), modal=$('modal');
const esc=v=>String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const art={
 cal:'M4 5h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM7 3v4m10-4v4M3 10h18M8 15h.2m3.8 0h.2',
 clock:'M21.5 12A9.5 9.5 0 1 1 2.5 12a9.5 9.5 0 0 1 19 0ZM12 6v6l4 2',
 globe:'M22 12A10 10 0 1 0 2 12a10 10 0 0 0 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
 link:'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.8 1.8M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.8-1.8',
 prev:'m15 5-7 7 7 7',next:'m9 5 7 7-7 7',plus:'M5 12h14M12 5v14',close:'M6 6l12 12M6 18 18 6',
 check:'m4 13 5 5L20 6',list:'M8 6h13M8 12h13M8 18h13M3 6h.5m-.5 6h.5m-.5 6h.5',
 edit:'M4 16 17 3l4 4L8 20l-5 1 1-5ZM14 6l4 4',down:'m6 9 6 6 6-6',
 arrow:'M4 12h16M13 5l7 7-7 7',export:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3', logout:'M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5',
};
const ic=k=>`<svg aria-hidden="true" class="ico" viewBox="0 0 24 24"><path d="${art[k]}"/></svg>`;
const btn=(a,t,k='',c='')=>`<button type="button" class="btn ${c}" data-act="${a}">${k?ic(k):''}${t}</button>`;
const sq=(a,k,t)=>`<button type="button" class="square" title="${t}" aria-label="${t}" data-act="${a}">${ic(k)}</button>`;
const pad=n=>String(n).padStart(2,'0'), now=()=>Math.floor(Date.now()/1000);
const cache=new Map();
function fmt(sec,z,options){
 let k=z+JSON.stringify(options);
 if(!cache.has(k))cache.set(k,new Intl.DateTimeFormat('en-US',{...options,timeZone:z}));
 return cache.get(k).format(sec*1000).replace(/\u202f/g,' ');
}
const device=(Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC').replace('Asia/Calcutta','Asia/Kolkata');
const zones=[...new Set([...(Intl.supportedValuesOf?Intl.supportedValuesOf('timeZone'):[]),device,'UTC','America/New_York','America/Chicago','America/Los_Angeles','America/Toronto','America/Vancouver','America/Denver','Africa/Lagos','Africa/Johannesburg','Africa/Nairobi','Asia/Qatar','Asia/Kolkata','Asia/Dubai','Europe/London'])].sort();
const city=z=>z.split('/').pop().replaceAll('_',' ').replace('Calcutta','Kolkata');
const zOpts=z=>[...new Set([z,...zones.filter(n=>n!=='Asia/Calcutta')])].map(n=>`<option value="${esc(n)}" ${z===n?'selected':''}>${esc(n.replaceAll('_',' ').replace('Asia/Calcutta','Asia/Kolkata'))}${n==='Asia/Kolkata'?' · India':''}</option>`).join('');
function shortTime(t,z){return fmt(t,z,{hour:'numeric',minute:'2-digit',hour12:true})}
function isoDay(t,z){
 const a=fmt(t,z,{month:'2-digit',day:'2-digit',year:'numeric'}).split('/');
 return a[2]+'-'+a[0]+'-'+a[1]
}
const dayTS=day=>Date.parse(day+'T12:00:00Z')/1000;
const plusDay=(day,n)=>new Date((dayTS(day)+n*86400)*1000).toISOString().slice(0,10);
const fmtDay=(day,opt={weekday:'short',month:'short',day:'numeric'})=>fmt(dayTS(day),'UTC',opt);
const toMinutes=s=>{let [h,m]=s.split(':').map(Number);return h*60+m};
const hhmm=n=>pad(Math.floor(n/60))+':'+pad(n%60);
const caption=(at,m,z)=>shortTime(at,z)+' – '+shortTime(at+m*60,z)+(isoDay(at,z)!==isoDay(at+m*60,z)?' (+1 day)':'');
const def=()=>({config:{tz:'',minutes:45,notice:2,hours:[],off:[],open:false},classes:[],rev:0});
const local=location.protocol==='file:'||document.documentElement.hasAttribute('data-preview'), dbKey='lfl-schedule-2';
let teacher=local?!location.search.includes('book'):new URLSearchParams(location.search).has('teacher');
let view='schedule', state=def(), chosen='',month='',home=device,viewer=device,publicData={},selectTime=0,success=null,toastID,lastDay='',compareAt=0;
const seconds=()=>Math.floor(Date.now()/1000);
function toast(s){clearTimeout(toastID);$('toast').textContent=s;$('toast').hidden=false;toastID=setTimeout(()=>$('toast').hidden=true,3800)}
function show(title,body){
 modal.innerHTML=`<div class="padded"><div class="subhead"><h2 id="mt">${esc(title)}</h2>${sq('close','close','Close')}</div>${body}</div>`;
 if(!modal.open)modal.showModal()
}
function closePop(){modal.close();modal.innerHTML=''}
function remember(name,value){try{localStorage.setItem(name,JSON.stringify(value))}catch{throw new Error('Enable browser storage to save these changes.')}}
function recall(name,otherwise){try{return JSON.parse(localStorage.getItem(name))??otherwise}catch{return otherwise}}
// Independent browser preview. Live submissions always go to the PHP server.
function wall(day,min,z){
 let expected=Date.parse(day+'T'+hhmm(min)+':00Z')/1000,t=expected;
 if(!Number.isFinite(t))return null;
 const seen=s=>Date.parse(isoDay(s,z)+'T'+fmt(s,z,{hour:'2-digit',minute:'2-digit',hourCycle:'h23'})+':00Z')/1000;
 for(let i=0;i<3;i++){let delta=expected-seen(t);if(!delta)break;t+=delta}
 if(seen(t)!==expected||[-7200,-3600,-1800,1800,3600,7200].some(d=>seen(t+d)===expected))return null;
 return t
}
function preview(op,x){
 const data=recall(dbKey,def()),c=data.config,m=c.minutes,z=c.tz||device;
 const fail=msg=>{throw new Error(msg)};
 const free=(t,n)=>!data.classes.some(b=>b.at<t+n*60&&b.at+b.minutes*60>t);
 function available(){
  let slots=[];if(!c.open)return slots;
  let first=isoDay(now(),z);
  for(let i=0;i<42;i++){
   let day=plusDay(first,i),w=new Date(dayTS(day)*1000).getUTCDay();
   if(c.off.includes(day))continue;
   for(let [d,a,b] of c.hours)if(d===w)for(let j=a;j+m<=b;j+=m){
    let t=wall(day,j,z);if(t&&t>=now()+c.notice*3600&&wall(day,j+m,z)===t+m*60&&free(t,m))slots.push(t);
   }
  }
  return slots.sort((a,b)=>a-b);
 }
 if(op==='slots')return {open:c.open,minutes:m,slots:available()};
 if(op==='config'){
  if(x.rev!==data.rev)fail('Reload before saving. These settings changed elsewhere.');
  data.config={...x};delete data.config.rev;data.rev++;
 }
 if(op==='add'||op==='book'){
  if(op==='book'&&(x.minutes!==m||!available().includes(x.at)))fail('That time is no longer available. Choose another time.');
  for(let i=0;i<(x.repeat||1);i++){
   let at=op==='add'?wall(plusDay(x.day,i*7),x.start,z):x.at;
   if(!at||at<now())fail('Choose a future time away from a clock change.');
   if(!free(at,x.minutes))fail('A class overlaps that time. No changes were saved.');
   data.classes.push({at,minutes:x.minutes,name:x.name,parent:x.parent,email:x.email,zone:x.zone,source:op==='add'?'Teacher':'Parent',id:crypto.randomUUID()});
  }
 }
 if(op==='cancel')data.classes=data.classes.filter(b=>b.id!==x.id);
 if(['add','book','config','cancel'].includes(op))remember(dbKey,data);
 return data
}
async function api(op,body={}){
 if(local)return preview(op,body);
 let res=await fetch('api.php',{method:'POST',headers:{'Content-Type':'application/json','X-Schedule':'1'},body:JSON.stringify({...body,op}),cache:'no-store'});
 let r;try{r=await res.json()}catch{throw new Error('The booking service is unavailable. Check the server setup.')}
 if(!res.ok||r.error)throw new Error(r.error||'Try again later.');
 if(r.login&&op!=='state'){login(r.setup);throw new Error('Sign in again.')}
 return r;
}
function login(setup){
 disposeGlobe();
 if(modal.open)closePop();
 $('right').innerHTML=$('nav').innerHTML=$('foot').innerHTML='';
 main.innerHTML=`<form id="login" class="panel padded single"><h2>${setup?'Set up your teacher account':'Teacher sign in'}</h2>
 ${setup?'<p>Open your hosting file manager. Find <b>learnfunlife-private/setup-code.txt</b> beside the <b>public_html</b> folder of this site.</p><label>One-time setup code<input required name="code" autocomplete="off"></label>':''}
 <label>${setup?'Choose a password (12–72 characters)':'Password'}<input required type="password" name="password" minlength="12" maxlength="72" autocomplete="${setup?'new-password':'current-password'}"></label>
 <p class="error" role="alert"></p><button class="btn primary">${ic('lock')}${setup?'Create teacher account':'Sign in'}</button></form>`
}
function accept(r,reset=false){
 if(r.login){state=def();login(r.setup);return false}
 if(teacher){
  state=r;state.classes.sort((a,b)=>a.at-b.at);
  const z=r.config.tz||device;if(z!==home)reset=true;home=z;
 }else publicData=r;
 let z=teacher?home:viewer;lastDay=isoDay(now(),z);
 if(reset||!chosen){
  chosen=teacher||!r.slots?.length?lastDay:isoDay(r.slots[0],z);
  month=chosen.slice(0,7);
 }
 return true;
}
async function start(){
 try{if(accept(await api(teacher?'state':'slots'),true))render()}
 catch(e){main.innerHTML=`<section class="panel padded single"><h2>Couldn’t load the schedule</h2><p>${esc(e.message)}</p>${btn('retry','Try again')}</section>`}
}
function render(){
 disposeGlobe();compareAt=0;
 $('toast').hidden=true;
 $('nav').innerHTML=teacher?[['schedule','Schedule','cal'],['availability','Availability','clock'],['bookings','Bookings','list']].map(([k,t,i])=>`<button data-act="page:${k}" class="${view===k?'active':''}" ${view===k?'aria-current="page"':''}>${ic(i)}${t}</button>`).join(''):'';
 $('right').innerHTML=teacher?btn('share',local?'Parent view':'Share booking link','link','primary'):local?btn('teacher','Teacher view','cal'):'';
 $('foot').innerHTML=local?'Local preview · Saved in this browser only. '+(teacher?'<button data-act="reset">Clear preview data</button>':''):teacher?'<button data-act="logout">Sign out</button>':'';
 if(!teacher){bookingPage();return}
 if(view==='availability')availability();else if(view==='bookings')bookings();else dashboard();
 tick()
}
function chip(){let on=state.config.open;return `<span class="chip ${on?'on':''}">Bookings ${on?'open':'closed'}</span>`}
function dashboard(){
 main.innerHTML=`<section class="head"><div><h1>My schedule</h1><p id="today">${fmtDay(lastDay,{weekday:'long',month:'long',day:'numeric',year:'numeric'})}</p></div>
 <div class="actions"><button class="local" data-act="page:availability" title="Change home time zone">${ic('globe')} ${esc(city(home))} <b id="now"></b> ${ic('down')}</button>${btn('add','Add class','plus','primary')}</div></section>
 <div class="dash"><section class="panel world"><div class="subhead"><h2><span id="clocktitle">World clock</span> <span id="indicator" class="live">Live</span></h2>${sq('cities','edit','Edit world clocks')}</div>
 <div id="compareInfo" hidden></div><div id="planet"></div><div id="clocks" class="clocks"></div></section><section class="panel calendar" id="calendar"></section></div>`;
 drawCal();initGlobe();clockUpdate()
}
function drawCal(){
 if(compareAt)compareClocks(0);
 const first=month+'-01',week=(new Date(dayTS(first)*1000).getUTCDay()+6)%7;
 const length=new Date(Date.UTC(+month.slice(0,4),+month.slice(5),0)).getUTCDate();
 const z=teacher?home:viewer, today=isoDay(now(),z),dates=new Set((teacher?state.classes.map(b=>b.at):publicData.slots).map(t=>isoDay(t,z)));
 const cells=Array.from({length:Math.ceil((length+week)/7)*7},(_,i)=>{
  let d=plusDay(first,i-week),inMonth=d.startsWith(month),has=dates.has(d);
  return `<button type="button" class="day ${d===chosen?'chosen ':''}${!inMonth?'out ':''}${today===d?'now':''}" data-act="date:${d}" aria-label="${fmtDay(d,{month:'long',day:'numeric',year:'numeric'})}${teacher&&has?', has classes':''}" aria-pressed="${d===chosen}" ${!teacher&&!has?'disabled':''}>${+d.slice(-2)}${teacher&&has?'<i></i>':''}</button>`
 }).join('');
 $('calendar').innerHTML=`<div class="subhead"><h2>${fmtDay(first,{month:'long',year:'numeric'})}</h2><div class="calnav">${teacher?btn('today','Today','','sub'):''}${sq('prev','prev','Previous month')}${sq('next','next','Next month')}</div></div>
 <div class="seven">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>'<div class="weekday">'+d+'</div>').join('')}</div><div class="seven">${cells}</div>${teacher?'<div id="agenda" class="agenda"></div>':'<p class="help" style="padding:15px 0 20px">Select a highlighted date to see available times.</p>'}`;
 if(!teacher){drawSlots();return}
 const items=state.classes.filter(b=>isoDay(b.at,home)===chosen);
 const title=chosen===today?'Today’s classes':fmtDay(chosen);
 $('agenda').innerHTML=`<div class="between"><h3>${title}</h3>${chip()}</div>${items.length?items.map(b=>row(b,false)).join(''):`<div class="empty"><span>${ic('cal')}</span><div><b>No classes scheduled</b><p>${state.config.open?'Choose another date or add a class yourself.':'Set your teaching hours to let parents book.'}</p>${state.config.open?'<button data-act="add">Add class</button>':'<button data-act="page:availability">Set availability</button>'}</div></div>`}`
}
function row(b,withDate){
 return `<button class="rowbtn" data-act="detail:${esc(b.id)}"><span class="av">${esc(Array.from(b.name)[0].toUpperCase())}</span><span class="textcol">${esc(b.name)}<small>${esc(city(b.zone))} · ${shortTime(b.at,b.zone)}${isoDay(b.at,b.zone)!==isoDay(b.at,home)?' · '+fmtDay(isoDay(b.at,b.zone)):''}</small></span><span><time>${shortTime(b.at,home)}</time><small>${withDate?fmtDay(isoDay(b.at,home)):b.minutes+' min'}</small></span>${ic('next')}</button>`
}
let past=false;
function bookings(){
 const list=state.classes.filter(b=>(b.at+b.minutes*60<now())===past);if(past)list.reverse();
 main.innerHTML=`<div class="head"><div><h1>Bookings</h1><p>${esc(home)} · ${list.length} ${past?'past':'upcoming'} classes</p></div><div class="actions">${btn('past',past?'Show upcoming':'Show past')}${btn('add','Add class','plus','primary')}</div></div><section class="panel padded">${list.length?list.map(b=>row(b,true)).join(''):'<p>No '+(past?'past':'upcoming')+' classes yet.</p>'}</section>`
}
function detail(id){
 const b=state.classes.find(x=>x.id===id);if(!b)return;
 show('Class details',`<div class="fields"><h3>${esc(b.name)}</h3><div class="details">${classTimes(b.at,b.minutes,home)}${home!==b.zone?'<hr style="margin:6px 0">'+classTimes(b.at,b.minutes,b.zone):''}</div><p>${b.parent?'Parent · '+esc(b.parent)+'<br>':''}${b.email?'<a href="mailto:'+esc(encodeURIComponent(b.email))+'">'+esc(b.email)+'</a><br>':''}Added by ${esc(b.source.toLowerCase())}</p>${btn('compare:'+b.id,'Compare on the globe','globe','primary')}${btn('ics:'+b.id,'Add to calendar','export','soft')}${btn('confirm:'+b.id,b.at<now()?'Remove record':'Cancel class','','text')}</div>`)
}
function classTimes(at,m,z){
 return `<b>${esc(z.replaceAll('_',' '))}</b>${fmtDay(isoDay(at,z),{weekday:'long',month:'long',day:'numeric',year:'numeric'})}<br>${caption(at,m,z)}`
}
function errors(){return '<p class="error" role="alert"></p>'}
function add(){
 const d=chosen>=isoDay(now(),home)?chosen:isoDay(now(),home);
 show('Add class',`<form id="newClass" class="fields"><p class="help">Teaching time · ${esc(home)}. Only you can add classes outside your published hours.</p>
 <label>Student name or nickname<input name="name" required maxlength="50" autocomplete="off"></label>
 <div class="formgrid"><label>Date<input type="date" name="day" min="${isoDay(now(),home)}" value="${d}" required></label><label>Start time<input type="time" name="time" required></label></div>
 <div class="formgrid"><label>Minutes<input type="number" name="minutes" min="10" max="240" value="${state.config.minutes}" required></label><label>Weekly lessons<input name="repeat" type="number" min="1" max="26" value="1" required></label></div>
 <label>Student’s time zone<select name="zone">${zOpts(home)}</select></label><label>Parent email (optional)<input name="email" type="email" maxlength="180"></label>
 ${errors()}<button class="btn primary">Save class</button></form>`)
}
let daysOff=[];
const weekdays=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function range(d,a=540,b=1020){return `<div class="range" data-d="${d}"><input aria-label="${weekdays[d]} start" type="time" value="${hhmm(a)}" required><span>–</span><input aria-label="${weekdays[d]} end" type="time" value="${hhmm(b)}" required>${sq('delrange','close','Remove time range')}</div>`}
function updateOff(){
 $('offlist').innerHTML=daysOff.sort().map(d=>`<button type="button" data-act="undo:${d}">${d} ${ic('close')}</button>`).join('')
}
function availability(){
 let c=state.config;daysOff=c.off.slice();
 main.innerHTML=`<form id="settings">
 <div class="head"><div><h1>Availability</h1><p>Set your local hours. Families see the next six weeks in their own time.</p></div>${chip()}</div>
 <div class="settings">
 <section class="panel padded"><h2>Lesson settings</h2><hr><div class="fields">
 <label>Home time zone<select name="tz" required><option value="">Choose your home time zone</option>${zOpts(home)}</select></label>
 <div class="formgrid"><label>Lesson length (min)<input name="minutes" type="number" min="10" max="240" value="${c.minutes}" required></label>
 <label>Notice (hours)<input name="notice" type="number" value="${c.notice}" min="0" max="168" required></label></div>
 <label class="check"><input type="checkbox" name="open" ${c.open?'checked':''}>Accept parent bookings</label>
 <p class="help">Switch this on and save when you’re ready. Changing your hours or time zone keeps confirmed classes at the same instant.</p></div>
 <hr><h3>Days off</h3><p class="help">Block a date from new bookings.</p><div class="flex"><input id="off" aria-label="Date to block" type="date">${btn('block','Block')}</div><div class="tags" id="offlist"></div>
 </section>
 <section class="panel padded"><h2>Weekly teaching hours</h2><p class="help">Use + for each time range. Add a second range to leave a break.</p>
 ${[1,2,3,4,5,6,0].map(d=>`<div class="week"><b>${weekdays[d].slice(0,3)}</b><div id="wd${d}">${c.hours.filter(h=>h[0]===d).map(h=>range(...h)).join('')||'<span class="muted">Unavailable</span>'}</div>${sq('range:'+d,'plus','Add '+weekdays[d]+' hours')}</div>`).join('')}
 </section></div>${errors()}<div class="savebar">${btn('discard','Discard changes')}<button class="btn primary">${ic('check')} Save availability</button></div></form>`
 if(!c.tz)$('settings').elements.tz.value='';
 updateOff()
}
function share(){
 if(local){teacher=false;success=null;viewer=device;start();return}
 const link=new URL('./',location.href).href;
 show('Parent booking link',`<div class="fields">${chip()}<p>${state.config.open?'Share this page with families. They can see available times and book a class.':'Parents will see that booking is closed until you save hours and turn on bookings.'}</p><label>Booking page<input id="url" readonly value="${esc(link)}"></label>${btn('copy','Copy link','link','primary')}<a class="btn" href="${esc(link)}" target="_blank" rel="noopener">View as a parent</a></div>`)
}
function bookingPage(){
 let p=publicData;
 if(success){
  main.innerHTML=`<div class="single panel padded center"><div class="success">${ic('check')}</div><h2>${local?'Preview booking saved':'Your class is booked'}</h2><div class="details">${classTimes(success.at,success.minutes,success.zone)}</div><p>Save the time below. Contact your teacher to make a change. No automatic email is sent.</p>${btn('ics:mine','Add to calendar','export','primary')}${btn('again','Back to booking')}</div>`;return
 }
 if(!p.open){
  main.innerHTML=`<div class="single panel padded center"><div class="success">${ic('cal')}</div><h2>Booking is closed</h2><p>Your teacher hasn’t opened any times yet. Please check back later or contact them directly.</p>${btn('retry','Check again','','soft')}</div>`;return
 }
 main.innerHTML=`<div class="parent"><div class="head"><div><h1>Book a class</h1><p>${p.minutes}-minute lesson · All times are shown in your local time zone.</p></div>
 <label>Your time zone<select id="viewer">${zOpts(viewer)}</select></label></div>
 ${p.slots.length?'<div class="booking-grid"><section class="panel calendar" id="calendar"></section><section class="panel padded" id="slots"></section></div>':'<div class="panel padded"><h2>No open times right now</h2><p>Please check back later or contact your teacher.</p></div>'}</div>`;
 if(p.slots.length)drawCal()
}
function drawSlots(){
 const times=publicData.slots.filter(t=>isoDay(t,viewer)===chosen);
 $('slots').innerHTML=`<h2>${fmtDay(chosen,{weekday:'long',month:'long',day:'numeric'})}</h2><p class="help">${esc(viewer.replaceAll('_',' '))} · ${publicData.minutes} min</p><div class="slots">${times.map(t=>btn('slot:'+t,shortTime(t,viewer),'','soft')).join('')}</div>${times.length?'':'<p>Pick a highlighted date for open times.</p>'}`
}
function pick(t){
 selectTime=t;
 show('Confirm your class',`<form id="book" class="fields"><div class="details">${classTimes(t,publicData.minutes,viewer)}</div>
 <label>Parent or guardian name<input name="parent" autocomplete="name" maxlength="50" required></label>
 <label>Parent email<input name="email" type="email" autocomplete="email" maxlength="180" required></label>
 <label>Student’s first name or nickname<input name="name" autocomplete="off" maxlength="50" required></label>
 <p class="help">Your teacher will use these details to manage the class and contact you. ${local?'This is a local preview. Use sample details only.':''}</p>
 ${errors()}<button class="btn primary">${local?'Save preview booking':'Confirm booking'}</button></form>`)
}
function download(b){
 const stamp=s=>new Date(s*1000).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const body=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//LearnFunLife//Class Schedule//EN','BEGIN:VEVENT','UID:'+b.id+'@learnfunlife','DTSTAMP:'+stamp(now()),'DTSTART:'+stamp(b.at),'DTEND:'+stamp(b.at+b.minutes*60),'SUMMARY:LearnFunLife class','END:VEVENT','END:VCALENDAR',''].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:'text/calendar;charset=utf-8'}));a.download='LearnFunLife-class.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function validSettings(f,x){
 const hours=[...f.querySelectorAll('.range')].map(r=>[+r.dataset.d,...[...r.querySelectorAll('input')].map(i=>toMinutes(i.value))]);
 if(x.open&&!hours.length)throw new Error('Add teaching hours before opening bookings.');
 for(let [i,[d,a,b]] of hours.entries()){
  if(b-a<+x.minutes)throw new Error(weekdays[d]+' needs enough time for a complete lesson.');
  if(hours.some(([e,l,r],j)=>j!==i&&e===d&&a<r&&l<b))throw new Error(weekdays[d]+' has two overlapping time ranges.');
 }
 return {rev:state.rev,tz:x.tz,minutes:+x.minutes,notice:+x.notice,open:!!x.open,hours,off:daysOff}
}
document.addEventListener('submit',async e=>{
 e.preventDefault();
 const f=e.target,sub=e.submitter||f.querySelector('button:not([type])'),err=f.querySelector('.error'),x=Object.fromEntries(new FormData(f));
 if(sub?.disabled)return;if(sub)sub.disabled=true;if(err)err.textContent='';
 try{
  if(f.id==='login'){if(accept(await api('login',x),true))render()}
  if(f.id==='settings'){
   let conf=validSettings(f,x);if(accept(await api('config',conf),true)){view='schedule';render();toast(conf.open?'Availability saved · Booking is open':'Saved · Booking is closed')}
  }
  if(f.id==='newClass'||f.id==='book'){
   const manual=f.id==='newClass';if(!x.name.trim()||(!manual&&!x.parent.trim()))throw new Error('Please enter a name.');
   if(manual){
    const r=await api('add',{...x,name:x.name.trim(),parent:'',start:toMinutes(x.time),repeat:+x.repeat,minutes:+x.minutes,home});
    if(accept(r)){closePop();chosen=x.day;month=chosen.slice(0,7);view='schedule';render();toast(+x.repeat>1?'Weekly classes saved':'Class saved')}
   }else{
    const b={...x,at:selectTime,zone:viewer,minutes:publicData.minutes};
    const r=await api('book',b);success={...b,id:r.id||r.classes.find(c=>c.at===selectTime).id};closePop();bookingPage()
   }
  }
  if(f.id==='cities'){
   let names=Object.values(x);if(new Set(names).size!==4)throw new Error('Pick four different cities.');
   remember('lfl-cities',names);places=names.map(z=>cityList.find(a=>a[0]===z));closePop();dashboard();tick()
  }
 }catch(ex){
  if(err)err.textContent=ex.message;
  if(f.id==='book'&&ex.message.includes('no longer')){closePop();await start();toast(ex.message)}
 }finally{if(sub)sub.disabled=false}
});
document.addEventListener('input',e=>{let err=e.target.form?.querySelector('.error');if(err)err.textContent=''});
document.addEventListener('change',e=>{
 if(e.target.id==='viewer'){viewer=e.target.value;accept(publicData,true);bookingPage()}
});
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
 const [a,id]=b.dataset.act.split(':');
 if(b.form?.querySelector('.error'))b.form.querySelector('.error').textContent='';
 try{
 switch(a){
  case 'page':view=id;render();break;
  case 'today':chosen=isoDay(now(),home);month=chosen.slice(0,7);drawCal();break;
  case 'date':chosen=id;month=id.slice(0,7);drawCal();break;
  case 'prev':case 'next':{
   const date=new Date(dayTS(month+'-01')*1000);date.setUTCMonth(date.getUTCMonth()+(a==='prev'?-1:1));
   month=date.toISOString().slice(0,7);chosen=month+'-01';
   if(!teacher){const open=publicData.slots.map(t=>isoDay(t,viewer)).find(d=>d.startsWith(month));if(open)chosen=open}
   drawCal();break;
  }
  case 'share':share();break;
  case 'copy':$('url').select();try{await navigator.clipboard.writeText($('url').value);b.textContent='Link copied'}catch{b.textContent='Select and copy the link above'}break;
  case 'teacher':teacher=true;view='schedule';await start();break;
  case 'logout':await api('logout');location.reload();break;
  case 'reset':show('Clear this preview?',`<p>Remove local preview bookings and settings from this browser?</p><div class="savebar">${btn('close','Keep data')}${btn('erase','Clear preview','','danger')}</div>`);break;
  case 'erase':localStorage.removeItem(dbKey);closePop();view='schedule';start();break;
  case 'add':add();break;
  case 'detail':detail(id);break;
  case 'confirm':show('Remove this class?',`<p>This removes one class. If the time falls within your open hours it may become available again. Please let the parent know yourself.</p><div class="savebar">${btn('close','Keep class')}${btn('cancel:'+id,'Remove class','','danger')}</div>`);break;
  case 'cancel':if(accept(await api('cancel',{id}))){closePop();render();toast('Class removed')}break;
  case 'close':closePop();break;
  case 'block':if(!$('off').value){$('off').focus();break}daysOff=[...new Set([...daysOff,$('off').value])];$('off').value='';updateOff();break;
  case 'undo':daysOff=daysOff.filter(x=>x!==id);updateOff();break;
  case 'range':{const wd=$('wd'+id);wd.querySelector('.muted')?.remove();wd.insertAdjacentHTML('beforeend',range(+id));break}
  case 'delrange':{const p=b.closest('.range').parentElement;b.closest('.range').remove();if(!p.children.length)p.innerHTML='<span class="muted">Unavailable</span>';break}
  case 'discard':view='schedule';render();break;
  case 'past':past=!past;bookings();break;
  case 'slot':pick(+id);break;
  case 'ics':download(id==='mine'?success:state.classes.find(c=>c.id===id));break;
  case 'again':success=null;await start();break;
  case 'retry':await start();break;
  case 'compare':{
   let cl=state.classes.find(c=>c.id===id);if(!cl)break;
   closePop();view='schedule';chosen=isoDay(cl.at,home);month=chosen.slice(0,7);render();
   compareClocks(cl.at);let index=places.findIndex(p=>p[0]===cl.zone);
   if(index>=0)focusCity(index);document.querySelector('.world').scrollIntoView({block:'nearest'});break
  }
  case 'live':compareClocks(0);break;
  case 'cities':chooseCities();break;
  case 'rotate':focusCity(+id);break;
 }
 }catch(ex){if(modal.open){let p=document.createElement('p');p.className='error';p.textContent=ex.message;modal.firstElementChild.append(p)}else toast(ex.message)}
});
let refreshing=false;
async function refresh(){
 if(refreshing||document.hidden||modal.open||$('login')||$('settings')||success||!$('main').children.length)return;
 refreshing=true;
 try{
  const admin=teacher,mode=view,z=viewer,oldDate=lastDay;
  const r=await api(teacher?'state':'slots');
  if(admin!==teacher||view!==mode||viewer!==z||modal.open||success||$('settings'))return;
  const different=JSON.stringify(r)!==JSON.stringify(teacher?state:publicData);
  const date=isoDay(now(),teacher?home:viewer);
  if(different||date!==oldDate){
   if(accept(r,chosen===oldDate&&date!==oldDate)){
    if(!teacher&&r.slots.length&&!r.slots.some(t=>isoDay(t,viewer)===chosen))accept(r,true);
    render()
   }
  }
 }catch{toast('Offline · Reconnecting to the schedule…')}finally{refreshing=false}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
window.addEventListener('storage',e=>{if(local&&e.key===dbKey)refresh()});
setInterval(refresh,30000);



const cityList=[
['America/New_York',41,-74,'US'],['America/Vancouver',49,-123,'CA'],['Africa/Lagos',6,3,'NG'],['Asia/Qatar',25.3,51.5,'QA','Doha'],
['America/Chicago',42,-88,'US'],['America/Los_Angeles',34,-118,'US'],['America/Denver',40,-105,'US'],['America/Phoenix',33,-112,'US'],
['America/Toronto',43.65,-79.4,'CA'],['America/Winnipeg',50,-97,'CA'],['America/Halifax',44.6,-63.6,'CA'],['America/Edmonton',53.5,-113.5,'CA'],['America/St_Johns',47.5,-52.7,'CA'],
['Africa/Nairobi',-1.3,36.8,'KE'],['Africa/Accra',5.6,-.2,'GH'],['Africa/Cairo',30,31,'EG'],['Africa/Johannesburg',-26,28,'ZA'],['Africa/Kigali',-1.9,30,'RW'],['Africa/Kampala',.3,32.6,'UG'],['Africa/Dar_es_Salaam',-6.8,39,'TZ'],['Africa/Casablanca',33.5,-7.6,'MA'],['Africa/Abidjan',5.3,-4,'CI'],['Africa/Addis_Ababa',9,38.7,'ET'],['Africa/Dakar',14.6,-17.4,'SN'],['Africa/Lusaka',-15,28,'ZM'],['Africa/Gaborone',-24.6,25.9,'BW'],['Africa/Harare',-17.8,31,'ZW'],
['Asia/Kolkata',22.57,88.36,'IN'],['Asia/Dubai',25,55,'AE'],['Asia/Riyadh',24.7,46.7,'SA'],['Asia/Singapore',1.3,103.8,'SG'],['Europe/London',51.5,-.1,'GB'],['Europe/Paris',49,2,'FR'],['Australia/Sydney',-34,151,'AU']
];
const cityName=p=>p[4]||city(p[0]);
let places=recall('lfl-cities',cityList.slice(0,4).map(c=>c[0])).map(z=>cityList.find(c=>c[0]===z)).filter(Boolean);
if(places.length!==4)places=cityList.slice(0,4);
function flag(code){
 const f={
 US:'<path fill="#bc2b40" d="M0 0h30v20H0z"/><path stroke="white" stroke-width="1.55" d="M0 2.3h30M0 5.4h30M0 8.5h30M0 11.6h30M0 14.7h30M0 17.8h30"/><path fill="#24428c" d="M0 0h14v11H0z"/><path stroke="white" stroke-dasharray="1.3 1.8" d="M2 2h11M2 5h11M2 8h11"/>',
 CA:'<path fill="white" d="M0 0h30v20H0z"/><path fill="#e32637" d="M0 0h7v20H0zm23 0h7v20h-7zM15 3l1.7 3.8 2-1.1-.7 4.1 2.5-1.4-.1 1.5 1.6.4-4 3 .5 1.6-3-.5V17h-1v-2.6l-3 .5.5-1.6-4-3 1.6-.4-.1-1.5 2.5 1.4-.7-4.1 2 1.1z"/>',
 NG:'<path fill="#0cb482" d="M0 0h30v20H0z"/><path fill="white" d="M10 0h10v20H10z"/>',
 QA:'<path fill="#9e1844" d="M0 0h30v20H0z"/><path fill="white" d="M0 0H9l4 1.25-4 1.25 4 1.25L9 5l4 1.25-4 1.25 4 1.25L9 10l4 1.25-4 1.25 4 1.25L9 15l4 1.25-4 1.25 4 1.25L9 20H0z"/>',
 IN:'<path fill="#f3973b" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 7h30v6H0z"/><path fill="#128248" d="M0 13h30v7H0z"/><circle cx="15" cy="10" r="2.2" fill="none" stroke="#204190"/>'
 };
 return f[code]?`<svg viewBox="0 0 30 20" aria-label="${code}">${f[code]}</svg>`:`<span>${code}</span>`
}
function chooseCities(){
 show('World clocks',`<form id="cities" class="fields"><p>Choose four reference cities. Select any clock on the dashboard to turn the globe.</p>${places.map((p,i)=>`<label>City ${i+1}<select name="c${i}">${cityList.map(c=>`<option value="${c[0]}" ${c[0]===p[0]?'selected':''}>${cityName(c)} · ${c[3]}</option>`).join('')}</select></label>`).join('')}${errors()}<button class="btn primary">Save clocks</button></form>`)
}
function clockUpdate(){
 if(!$('clocks'))return;
 $('clocks').innerHTML=places.map((p,i)=>`<button class="clock" data-act="rotate:${i}" title="Locate ${cityName(p)} on the globe"><span class="clockname">${flag(p[3])} ${cityName(p)}</span><strong id="time${i}"></strong></button>`).join('')
}
function compareClocks(at){
 compareAt=at;
 $('clocktitle').textContent=at?'Class time':'World clock';
 $('indicator').hidden=!!at;
 $('compareInfo').hidden=!at;
 $('compareInfo').innerHTML=at?'<span>'+fmtDay(isoDay(at,home))+' · '+shortTime(at,home)+' '+esc(city(home))+'</span><button data-act="live">Back to live</button>':'';
 tick()
}
function tick(){
 if(!$('now'))return;
 let t=compareAt||now(),day=isoDay(t,home);$('now').textContent=shortTime(now(),home);
 places.forEach(([z],i)=>{
  let d=isoDay(t,z),v=shortTime(t,z)+'<small>'+(compareAt?fmtDay(d,{month:'short',day:'numeric'}):d===day?'Today':d>day?'Tomorrow':'Yesterday')+'</small>';
  if($('time'+i)&&$('time'+i).innerHTML!==v)$('time'+i).innerHTML=v
 })
}
setInterval(tick,5000);
let focusCity=()=>{},disposeGlobe=()=>{};
function globeFrame(canvas,places){
 let points=[],nodes=[],R=0,w=0,h=0,lon=-36,lat=30,drag=null,frame=0,goal=null;
 const rad=Math.PI/180,ctx=canvas.getContext('2d'),clamp=(x,a,b)=>Math.min(Math.max(x,a),b);
 const shapes=[
 '-168 66 -165 70 -156 72 -142 70 -138 68 -126 70 -123 69 -117 69 -111 68 -106 69 -101 73 -93 70 -90 64 -94 61 -93 57 -86 55 -81 52 -79 55 -77 58 -78 63 -73 62 -68 58 -64 61 -60 55 -55 51 -59 50 -65 49 -70 47 -65 46 -60 47 -61 44 -66 44 -70 42 -74 40 -76 35 -81 31 -80 25 -83 26 -84 30 -90 29 -97 27 -97 21 -92 18 -88 22 -86 21 -88 17 -83 15 -83 10 -78 8 -79 7 -84 9 -87 12 -92 15 -98 16 -106 20 -110 26 -114 31 -111 24 -114 25 -118 33 -123 38 -124 46 -127 50 -130 54 -137 58 -141 60 -148 61 -152 58 -159 55 -166 54 -162 57 -157 59 -165 61 -165 64 -161 65',
 '-81 8 -77 9 -72 12 -66 10 -61 10 -56 6 -51 4 -49 0 -43 -2 -35 -6 -35 -10 -39 -15 -41 -22 -47 -24 -51 -31 -54 -34 -59 -36 -62 -41 -65 -44 -66 -49 -71 -52 -65 -55 -73 -54 -75 -49 -75 -44 -72 -37 -71 -30 -70 -20 -76 -14 -80 -7 -81 -3 -78 1',
 '-73 77 -63 81 -47 83 -30 83 -13 81 -19 76 -19 72 -23 69 -37 65 -44 60 -49 61 -53 68 -57 73 -62 76',
 '-89 74 -83 74 -75 72 -65 68 -62 63 -69 63 -75 66 -81 67 -85 71',
 '-120 73 -116 77 -105 77 -102 74 -106 70 -114 71','-97 76 -88 81 -74 83 -66 80 -76 76 -89 74',
 '-85 22 -80 23 -75 21 -74 20 -78 20','-74 19 -70 20 -68 18 -72 18','-59 49 -55 51 -53 47 -56 46',
 '-17 15 -16 22 -12 26 -10 30 -6 35 2 37 10 37 12 33 20 32 24 32 31 31 33 29 36 23 39 18 44 12 51 12 49 7 44 2 41 -2 39 -6 40 -11 39 -16 35 -19 35 -24 31 -29 28 -33 21 -35 17 -32 12 -19 13 -12 10 -5 9 2 10 4 5 5 0 6 -5 5 -10 6 -14 10',
 '43 -24 44 -17 49 -12 50 -17 46 -25',
 '-10 36 -9 43 -2 44 -5 48 1 50 4 52 9 54 9 57 12 57 13 54 20 55 25 58 29 60 22 60 18 65 13 57 6 58 5 62 13 67 23 71 31 70 33 67 41 65 47 67 55 69 66 68 73 73 83 72 94 76 107 77 118 73 131 71 146 72 160 69 175 69 179 65 173 61 164 60 161 56 156 51 155 59 143 59 135 55 140 50 136 44 130 41 127 36 124 37 122 40 119 37 122 32 120 25 111 21 108 20 110 13 106 9 102 11 101 15 99 12 103 3 101 3 97 10 94 18 89 22 87 21 82 16 77 8 73 15 70 21 66 24 58 25 53 27 49 30 51 25 56 25 60 22 57 18 45 13 40 18 34 29 35 34 29 37 24 38 22 37 19 42 15 45 18 40 16 38 12 42 8 44 4 43 2 41 -4 36',
 '-6 50 -5 53 -7 57 -4 59 -2 56 1 52 0 51','-11 52 -9 55 -6 55 -6 52','-24 64 -21 67 -14 67 -14 64 -20 63','-8 72 3 77 12 79 17 78 14 74','12 38 15 38 14 36','8 43 10 42 9 39 8 40',
 '113 -22 116 -20 122 -17 129 -14 134 -12 140 -17 143 -11 147 -18 153 -27 150 -36 144 -39 138 -34 129 -32 119 -35 115 -33',
 '95 5 102 2 106 -6 114 -7 115 -9 106 -8 100 -3','109 1 115 7 119 5 118 -2 113 -4 109 -3','131 -2 139 -2 150 -7 146 -10 140 -7 135 -5','130 32 137 36 142 43 145 44 142 38 137 34','120 19 123 18 126 8 122 10','167 -47 174 -39 178 -37 176 -42 170 -46'
 ].map(s=>{let a=s.split(' ').map(Number),p=[];for(let i=0;i<a.length;i+=2)p.push([a[i],a[i+1]]);return p});
 function vec(x,y){return [Math.cos(y*rad)*Math.sin(x*rad),Math.sin(y*rad),Math.cos(y*rad)*Math.cos(x*rad)]}
 const tmp=document.createElement('canvas');tmp.width=1080;tmp.height=540;
 const c=tmp.getContext('2d');
 for(let poly of shapes){c.beginPath();for(let [x,y] of poly)c.lineTo((180+x)*3,(90-y)*3);c.closePath();c.fill()}
 const data=c.getImageData(0,0,1080,540).data;
 for(let y=-57;y<=83;y+=1.35)for(let x=-179;x<180;x+=1.35/Math.cos(y*rad)){
  if(data[(Math.floor((90-y)*3)*1080+Math.floor((x+180)*3))*4+3]>95)points.push(vec(x,y))
 }
 function projectScene(){
  const sa=Math.sin(lon*rad),ca=Math.cos(lon*rad),sb=Math.sin(lat*rad),cb=Math.cos(lat*rad);
  return ([x,y,z])=>{
   let q=x*sa+z*ca;return [x*ca-z*sa,q*sb-y*cb,y*sb+q*cb]
  }
 }
 function dot(x,y,r,col){ctx.beginPath();ctx.arc(x,y,r,0,6.284);ctx.fillStyle=col;ctx.fill()}
 const color=['#8bfff2','#ffbf5f','#f285c7','#92aeff'];
 function draw(){
  let W=canvas.clientWidth,H=canvas.clientHeight;if(!W||!H)return;
  const d=Math.min(2,devicePixelRatio||1);
  if(w!==W||h!==H){w=W;h=H;canvas.width=w*d;canvas.height=h*d}
  ctx.setTransform(d,0,0,d,w*d/2,h*d/2);ctx.clearRect(-w/2,-h/2,w,h);
  R=Math.min(w*.38,h*.44);const project=projectScene();
  for(let i=0;i<85;i++)dot(w*Math.sin(i*143)*.49,h*Math.sin(121.37*i)*.48,i%5===0?1:.6,'#9ebbff55');
  ctx.strokeStyle='#909bf639';ctx.lineWidth=1;
  ctx.beginPath();ctx.ellipse(0,0,R*1.31,R*.68,-.3,0,Math.PI*2);ctx.stroke();
  let g=ctx.createRadialGradient(-R*.34,-R*.64,0,0,0,R);
  g.addColorStop(0,'#484bb2');g.addColorStop(.47,'#272c78');g.addColorStop(.82,'#181c53');g.addColorStop(.96,'#181e56');g.addColorStop(1,'#4058b4');
  ctx.shadowBlur=35;ctx.shadowColor='#6560ff8a';dot(0,0,R,g);ctx.shadowBlur=0;ctx.strokeStyle='#92b6ffab';ctx.lineWidth=1.2;ctx.stroke();
  ctx.save();ctx.clip();ctx.strokeStyle='#93baff23';ctx.lineWidth=.8;
  function grid(horizontal,fix){
   let pen=false;ctx.beginPath();
   for(let a=horizontal?-180:-90;a<=(horizontal?180:90);a+=3){let [x,y,z]=project(horizontal?vec(a,fix):vec(fix,a));if(z<0){pen=false;continue}if(pen)ctx.lineTo(x*R,y*R);else ctx.moveTo(x*R,y*R);pen=true}
   ctx.stroke()
  }
  for(let i=-75;i<90;i+=15)grid(true,i);for(let i=-180;i<180;i+=20)grid(false,i);
  const land=ctx.createLinearGradient(-R,-R*.86,R*.45,R*.85);land.addColorStop(0,'#96edff');land.addColorStop(.43,'#879aff');land.addColorStop(.78,'#7a74f7');land.addColorStop(1,'#674fd6');
  ctx.fillStyle=land;ctx.beginPath();
  for(let p of points){let [x,y,z]=project(p);if(z<=0)continue;let s=R*.0086*(.67+.33*z);ctx.moveTo(x*R+s,y*R);ctx.arc(x*R,y*R,s,0,6.284)}
  ctx.fill();ctx.restore();
  nodes=places.map(p=>project(vec(p[2],p[1]))).map(([x,y,z])=>[x*R,y*R,z]);
  for(let [i,j] of [[0,2],[0,3],[2,3],[1,0],[1,3]]){
   let [x,y,z]=nodes[i],[a,b,c]=nodes[j];if(z<0||c<0)continue;
   ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo((x+a)/2,Math.min(y,b)-Math.hypot(x-a,y-b)*.47,a,b);
   ctx.lineWidth=1.3;ctx.strokeStyle=i===1?'#a0dfff90':'#a0f4f5c4';ctx.setLineDash(i===1?[4,5]:[]);ctx.stroke()
  }
  ctx.setLineDash([]);ctx.font='bold '+(w<390?12:13)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
  const rects=[];
  nodes.forEach(([x,y,z],i)=>{
   if(z<-.01)return;
   ctx.shadowColor=color[i];ctx.shadowBlur=12;dot(x,y,9,color[i]+'44');dot(x,y,5.4,'#fff');ctx.shadowBlur=0;dot(x,y,3.8,color[i]);
   let name=places[i][4]||places[i][0].split('/').pop().replaceAll('_',' ');
   let width=ctx.measureText(name).width+21,dx=x>0?1:-1;
   let X=clamp(x+dx*(width/2+15),-w/2+width/2+8,w/2-width/2-8);
   let Y=clamp(y+(i===1?-32:i===2?34:-25),-h/2+18,h/2-18);
   for(let n=0;n<6&&rects.some(r=>Math.abs(r.x-X)<(r.w+width)/2+4&&Math.abs(r.y-Y)<31);n++)Y+=Y>0?-33:33;
   rects.push({x:X,y:Y,w:width});
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.strokeStyle=color[i]+'88';ctx.lineWidth=1;ctx.stroke();
   ctx.fillStyle='#161a40f5';ctx.strokeStyle='#9fa9f65e';ctx.beginPath();ctx.roundRect(X-width/2,Y-14,width,28,9);ctx.fill();ctx.stroke();
   ctx.fillStyle='#fff';ctx.fillText(name,X,Y+.5)
  })
 }
 function move(i){
  let t=places[i];if(!t)return;cancelAnimationFrame(frame);
  let l=lon,d=((t[2]-lon)%360+540)%360-180,b=lat,start=performance.now();
  function anim(s){let f=1-Math.pow(1-Math.min(1,(s-start)/600),3);lon=l+d*f;lat=b+(t[1]-b)*f;draw();if(f<1)frame=requestAnimationFrame(anim)}
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){lon=t[2];lat=t[1];draw()}else frame=requestAnimationFrame(anim)
 }
 canvas.onpointerdown=e=>{cancelAnimationFrame(frame);canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,lon,lat]};
 canvas.onpointermove=e=>{if(!drag)return;lon=(drag[2]-(e.clientX-drag[0])*.42)%360;lat=clamp(drag[3]+(e.clientY-drag[1])*.41,-72,72);draw()};
 canvas.onlostpointercapture=()=>drag=null;
 canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();lon+=e.key==='ArrowLeft'?-15:e.key==='ArrowRight'?15:0;lat=clamp(lat+(e.key==='ArrowUp'?10:e.key==='ArrowDown'?-10:0),-72,72);draw()}if(e.key==='Home'){lon=-36;lat=30;draw()}};
 const observer=new ResizeObserver(draw);observer.observe(canvas);draw();
 return {move,stop(){observer.disconnect();cancelAnimationFrame(frame)}}
}
function initGlobe(){
 disposeGlobe();const el=$('planet'),canvas='<canvas role="img" tabindex="0" aria-label="World clock globe. Drag or use arrow keys to rotate. Home resets the view."></canvas>';
 el.innerHTML=canvas;const g=globeFrame(el.firstChild,places);focusCity=g.move;disposeGlobe=g.stop
}
start();
