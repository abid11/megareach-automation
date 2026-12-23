window.esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
window.copyTxt=function(t,btn){function done(){if(btn){var o=btn.textContent;btn.textContent='Copied ✓';setTimeout(function(){btn.textContent=o},1600)}}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done).catch(function(){fallback()})}else fallback();function fallback(){var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}ta.remove();done()}};
window.dl=function(name,content,type){var b=new Blob([content],{type:type||'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)};
window.$=function(id){return document.getElementById(id)};
window.ToolInit={};
/* 1 Campaign Message Generator */
ToolInit['/tools/campaign-message-generator']=function(){
var T={
English:{offer:["Assalam-o-Alaikum {name}! {business} has a special offer just for you. Tap here to claim it before it ends: {link}","Hi {name}, good news from {business} — our limited-time offer is live. See details and book now: {link}","{name}, you asked, we listened. {business} is running a special deal this week only: {link}"],reminder:["Hi {name}, friendly reminder from {business}: your appointment is coming up. Confirm or reschedule here: {link}","Assalam-o-Alaikum {name}, {business} is looking forward to seeing you. Details: {link}","{name}, just a quick reminder about your booking with {business}. Need to change it? {link}"],review:["Hi {name}, thank you for visiting {business}! If you were happy, a short Google review would mean the world: {link}","{name}, your feedback helps {business} grow. Please share your experience here: {link}","Assalam-o-Alaikum {name}, how was your visit to {business}? Tell us in 30 seconds: {link}"],welcome:["Welcome to {business}, {name}! We are glad you joined. Start here: {link}","Hi {name}, thanks for signing up with {business}. Here is everything you need: {link}","Assalam-o-Alaikum {name}! Welcome aboard from {business}. Your first step: {link}"],cart:["Hi {name}, you left something in your cart at {business}. Complete your order here: {link}","{name}, your items at {business} are waiting. Finish checkout in one tap: {link}","Assalam-o-Alaikum {name}, still thinking it over? Your {business} cart is saved: {link}"],reactivation:["Hi {name}, we miss you at {business}! Come back and see what is new: {link}","{name}, it has been a while. {business} has something special for returning customers: {link}","Assalam-o-Alaikum {name}, {business} would love to welcome you back: {link}"]},
'Roman Urdu':{offer:["Assalam-o-Alaikum {name}! {business} ki taraf se sirf aap ke liye khaas offer hai. Khatam honay se pehle yahan click karen: {link}","{name} bhai/behen, {business} par limited time offer shuru ho gaya hai. Details dekhen: {link}","Khushkhabri {name}! {business} is haftay khaas deal de raha hai: {link}"],reminder:["Assalam-o-Alaikum {name}, {business} ki taraf se yaad dehani: aap ki appointment qareeb hai. Confirm ya change karen: {link}","{name}, {business} aap ka intezaar kar raha hai. Details yahan hain: {link}","Hi {name}, {business} ke saath aap ki booking ki reminder. Tabdeeli chahiye to: {link}"],review:["Assalam-o-Alaikum {name}, {business} anay ka shukriya! Agar aap khush hain to chhota sa Google review de den: {link}","{name}, aap ki raaye {business} ko behtar banati hai. Apna tajurba yahan likhen: {link}","Hi {name}, {business} ka visit kaisa raha? 30 second mein batayen: {link}"],welcome:["{business} mein khush amdeed, {name}! Shuruaat yahan se karen: {link}","Assalam-o-Alaikum {name}, {business} join karne ka shukriya. Sab details yahan: {link}","Welcome {name}! {business} ki family mein shamil honay par khushi hui: {link}"],cart:["Assalam-o-Alaikum {name}, aap ki cart {business} par reh gayi hai. Order mukammal karen: {link}","{name}, aap ki cheezen {business} par intezaar kar rahi hain. Checkout yahan: {link}","Hi {name}, abhi soch rahay hain? Aap ki {business} cart save hai: {link}"],reactivation:["Assalam-o-Alaikum {name}, {business} aap ko yaad karta hai! Wapas ayen aur naya dekhen: {link}","{name}, kafi arsa ho gaya. {business} puranay customers ke liye khaas offer laya hai: {link}","Hi {name}, {business} aap ko dobara welcome karna chahta hai: {link}"]}};
function gen(){
var ch=$('cmChannel').value,biz=$('cmBiz').value,goal=$('cmGoal').value,lang=$('cmLang').value,tone=$('cmTone').value;
var foot=ch==='Email'?'\n\n— {business}\nUnsubscribe: {link}':(ch==='SMS'?' Reply STOP to opt out.':'\nReply STOP to opt out.');
var toneNote={Friendly:'',Professional:'',Urgent:' Hurry — limited time!',Playful:' 😊'}[tone];
var arr=T[lang][goal].map(function(m,i){var t=m;if(biz&&i===1)t=t.replace('{business}','{business} ('+biz+')');return t+toneNote+foot});
$('cmOut').innerHTML='<h3>3 ready variants — '+esc(ch)+' · '+esc(lang)+' · '+esc(tone)+'</h3><p>Variables <code>{name}</code> <code>{business}</code> <code>{link}</code> are placeholders your provider replaces at send time. Nothing is sent from this page.</p>'+arr.map(function(m,i){var wa='';if(ch==='WhatsApp'){var ph=$('cmPhone').value.replace(/[^0-9]/g,'');var url=ph?'https://wa.me/'+ph+'?text='+encodeURIComponent(m):'https://wa.me/?text='+encodeURIComponent(m);wa=' <a class="btn small light" target="_blank" rel="noopener" href="'+url+'">Open in WhatsApp (one-to-one manual send)</a>'}return '<div class="variant" id="cmV'+i+'">'+esc(m)+'</div><button class="btn small" data-copy="'+i+'">Copy variant '+(i+1)+'</button>'+wa}).join('');
Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'),function(b){b.onclick=function(){copyTxt(arr[+b.getAttribute('data-copy')],b)}});
}
$('cmGen').onclick=gen;gen();
};
/* 2 Subject lines */
ToolInit['/tools/email-subject-line-generator']=function(){
var S={offer:["{name}, your special offer is inside","This week only at {business}","A little gift from {business}","Save big — offer ends soon","You asked for a deal. Here it is.","Members-only prices, just for you","Don't miss this week's best offer","Your discount is waiting, {name}","New offer alert from {business}","Last chance: offer closes tonight"],reminder:["Reminder: your appointment is coming up","See you soon, {name}","Your booking details inside","Quick reminder from {business}","Tomorrow at {business} — all set?","Confirm your appointment in one tap","We're ready for you, {name}","Your visit is almost here","Need to reschedule? Easy inside","Friendly reminder from your {business} team"],review:["How did we do, {name}?","Your review means the world to us","30 seconds to help {business} grow","Thank you — one small favour?","Tell others about your visit","We'd love your feedback","Rate your experience at {business}","{name}, your opinion matters","Help a small business today","Share your story with {business}"],welcome:["Welcome to {business}, {name}!","You're in — here's your first step","Thanks for joining {business}","Start here, {name}","Welcome aboard!","Everything you need, in one email","Your {business} journey begins","Glad you're here, {name}","First things first — welcome!","Meet your new favourite {business}"],cart:["You left something behind, {name}","Your cart is waiting at {business}","Still thinking it over?","Complete your order in one tap","Your items miss you","Checkout is almost done","Saved for you at {business}","One step left, {name}","Your cart, ready when you are","Don't lose your picks"],reactivation:["We miss you, {name}","It's been a while — come back","Something new at {business}","A welcome-back gift inside","{name}, remember us?","We saved you a spot","New season, new reasons to return","Come see what's changed","Your friends at {business} say salaam","Ready when you are, {name}"]};
function gen(){var goal=$('sjGoal').value,tone=$('sjTone').value;var arr=S[goal].map(function(s){if(tone==='Urgent')return s+' ⏰';if(tone==='Playful')return '✨ '+s;if(tone==='Roman Urdu')return s.replace('your','aap ka').replace('Your','Aap ka');return s});
$('sjOut').innerHTML='<h3>10 subject lines</h3><p>Best practice: roughly 30–50 characters reads well on mobile.</p>'+arr.map(function(s,i){return '<div class="variant"><b>'+esc(s)+'</b> <span class="tag">'+s.length+' characters</span></div><button class="btn small" data-sj="'+i+'">Copy</button>'}).join('');
Array.prototype.forEach.call(document.querySelectorAll('[data-sj]'),function(b){b.onclick=function(){copyTxt(arr[+b.getAttribute('data-sj')],b)}})}
$('sjGen').onclick=gen;gen();};
/* 3 SMS estimator */
ToolInit['/tools/sms-length-cost-estimator']=function(){
var gsm=/^[A-Za-z0-9 \r\n@£$¥èéùìòÇØøÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ!\"#¤%&'()*+,\-\.\/ :;<=>?¡ÄÖÑÜ§¿äöñüà^{}\\\[~\]|€]*$/;
function calc(){var m=$('smsMsg').value;var isGsm=gsm.test(m);var len=m.length;var seg=0;if(len>0){seg=isGsm?(len<=160?1:Math.ceil(len/153)):(len<=70?1:Math.ceil(len/67))}
var price=parseFloat($('smsPrice').value)||0,rec=parseInt($('smsRec').value)||0,cur=$('smsCur').value;
var total=seg*price*rec;
$('smsOut').innerHTML='<div class="grid"><div class="card"><h3>'+len+'</h3><p>Characters</p></div><div class="card"><h3>'+(isGsm?'GSM-7':'Unicode')+'</h3><p>Encoding '+(isGsm?'(160 chars first segment, 153 after)':'(70 chars first segment, 67 after — Urdu/Arabic/emoji trigger this)')+'</p></div><div class="card"><h3>'+seg+'</h3><p>Segments per recipient</p></div><div class="card"><h3>'+cur+' '+total.toLocaleString(undefined,{maximumFractionDigits:2})+'</h3><p>Estimated total for '+rec.toLocaleString()+' recipients at '+cur+' '+price+' / segment. Estimate only — your gateway sets real pricing.</p></div></div>'}
['smsMsg','smsPrice','smsRec','smsCur'].forEach(function(id){$(id).addEventListener('input',calc);$(id).addEventListener('change',calc)});calc();};
/* 4 WhatsApp template builder */
ToolInit['/tools/whatsapp-template-builder']=function(){
function upd(){var h=$('wtHead').value,b=$('wtBody').value,f=$('wtFoot').value,cat=$('wtCat').value;
var btns=[$('wtB1').value,$('wtB2').value,$('wtB3').value].filter(Boolean);
$('wtPreview').innerHTML='<div class="bubble">'+(h?'<div class="ph">'+esc(h)+'</div>':'')+'<div>'+esc(b)+'</div>'+(f?'<div class="ft">'+esc(f)+'</div>':'')+btns.map(function(x){return '<div class="pbtn">'+esc(x)+'</div>'}).join('')+'</div>';
$('wtMeta').textContent='Category: '+cat+' · Body: '+b.length+' / 1024 characters · Templates must be approved in WhatsApp Manager via the official WhatsApp Business Platform API before use.';
window._wtText='Category: '+cat+(h?'\nHeader: '+h:'')+'\nBody: '+b+(f?'\nFooter: '+f:'')+(btns.length?'\nButtons: '+btns.join(' | '):'')}
['wtHead','wtBody','wtFoot','wtB1','wtB2','wtB3','wtCat'].forEach(function(id){$(id).addEventListener('input',upd);$(id).addEventListener('change',upd)});
$('wtCopy').onclick=function(){copyTxt(window._wtText||'',this)};
Array.prototype.forEach.call(document.querySelectorAll('[data-var]'),function(b){b.onclick=function(){$('wtBody').value+=' '+b.getAttribute('data-var');upd()}});
upd();};
/* 5 Contact cleaner */
ToolInit['/tools/contact-list-cleaner']=function(){
var cleaned=[];
function normPhone(p){var d=String(p||'').replace(/[^0-9+]/g,'');if(d.indexOf('+92')===0)d=d;else if(d.indexOf('0092')===0)d='+'+d.slice(2);else if(d.indexOf('92')===0&&d.length===12)d='+'+d;else if(d.indexOf('0')===0)d='+92'+d.slice(1);else if(d.indexOf('3')===0&&d.length===10)d='+92'+d;return d}
function validPhone(p){return /^\+923\d{9}$/.test(p)}
function validEmail(e){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)}
function parse(text){var lines=text.trim().split(/\r?\n/).filter(function(l){return l.trim()});if(!lines.length)return[];
var start=/name|phone|email/i.test(lines[0])?1:0;var rows=[];
for(var i=start;i<lines.length;i++){var parts=lines[i].split(/[,;\t]/).map(function(x){return x.trim().replace(/^"|"$/g,'')});
var name='',phone='',email='';parts.forEach(function(p){if(p.indexOf('@')>-1)email=p.toLowerCase();else if(/[0-9]{7,}/.test(p.replace(/[^0-9]/g,'')))phone=normPhone(p);else if(p)name=p});
rows.push({name:name,phone:phone,email:email})}return rows}
function run(){var rows=parse($('ccInput').value);var seen={},dup=0,badE=0,badP=0;cleaned=[];
rows.forEach(function(r){var key=(r.email||'')+'|'+(r.phone||'');if(seen[key]){dup++;return}seen[key]=1;
var eOk=!r.email||validEmail(r.email),pOk=!r.phone||validPhone(r.phone);if(r.email&&!eOk)badE++;if(r.phone&&!pOk)badP++;
if((r.email&&eOk)||(r.phone&&pOk))cleaned.push({name:r.name,phone:pOk?r.phone:'',email:eOk?r.email:''})});
$('ccOut').innerHTML='<div class="grid"><div class="card"><h3>'+rows.length+'</h3><p>Rows read</p></div><div class="card"><h3>'+cleaned.length+'</h3><p>Clean contacts kept</p></div><div class="card"><h3>'+dup+'</h3><p>Duplicates removed</p></div><div class="card"><h3>'+badE+' / '+badP+'</h3><p>Invalid emails / invalid Pakistan mobiles</p></div></div>'+(cleaned.length?'<div class="tblwrap"><table><tr><th>Name</th><th>Phone</th><th>Email</th></tr>'+cleaned.slice(0,20).map(function(r){return '<tr><td>'+esc(r.name)+'</td><td>'+esc(r.phone)+'</td><td>'+esc(r.email)+'</td></tr>'}).join('')+'</table></div><p>Showing first 20. Files never leave your browser.</p>':'<p>No valid contacts found. Check the format: name, phone, email — one per line.</p>')}
$('ccRun').onclick=run;
$('ccSample').onclick=function(){$('ccInput').value='name,phone,email\nAli Khan,03001234567,ali@example.com\nAli Khan,+92 300 1234567,ali@example.com\nFatima Noor,03219876543,fatima@example.com\nBad Row,12345,not-an-email\nSara Ahmed,03335550199,sara@example.com';run()};
$('ccFile').addEventListener('change',function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){$('ccInput').value=r.result;run()};r.readAsText(f)});
$('ccDl').onclick=function(){if(!cleaned.length){alert('Clean a list first.');return}var csv='name,phone,email\n'+cleaned.map(function(r){return '"'+r.name.replace(/"/g,'""')+'",'+r.phone+','+r.email}).join('\n');dl('cleaned-contacts.csv',csv,'text/csv')};};
/* 6 Flow builder */
ToolInit['/tools/automation-flow-builder']=function(){
var steps=[{ch:'WhatsApp',delay:'Immediately',msg:'Welcome message with booking link {link}'},{ch:'Email',delay:'After 1 day',msg:'Helpful guide + offer'},{ch:'SMS',delay:'After 3 days',msg:'Gentle reminder. Reply STOP to opt out.'}];
function icon(ch){return ch==='Email'?'✉️':ch==='SMS'?'💬':'🟢'}
function render(){var trig=$('flTrigger').value;
var html='<div class="flowStep"><div class="flowDot">⚡</div><div class="card" style="flex:1"><h3>Trigger: '+esc(trig)+'</h3><p>Flow starts when this happens (planning demo — nothing is sent).</p></div></div>';
steps.forEach(function(s,i){html+='<div class="flowLine"></div><div class="flowStep"><div class="flowDot">'+icon(s.ch)+'</div><div class="card" style="flex:1"><h3>Step '+(i+1)+': '+esc(s.ch)+' · '+esc(s.delay)+'</h3><p>'+esc(s.msg)+'</p><button class="btn small light" data-del="'+i+'">Remove step</button></div></div>'});
$('flOut').innerHTML=html;
Array.prototype.forEach.call(document.querySelectorAll('[data-del]'),function(b){b.onclick=function(){steps.splice(+b.getAttribute('data-del'),1);render()}});
window._flow={trigger:trig,steps:steps}}
$('flTrigger').addEventListener('change',render);
$('flAdd').onclick=function(){steps.push({ch:$('flCh').value,delay:$('flDelay').value,msg:$('flMsg').value||'Message text'});render()};
$('flTxt').onclick=function(){var f=window._flow;dl('megareach-flow.txt','Trigger: '+f.trigger+'\n'+f.steps.map(function(s,i){return (i+1)+'. '+s.ch+' ('+s.delay+'): '+s.msg}).join('\n'))};
$('flJson').onclick=function(){dl('megareach-flow.json',JSON.stringify(window._flow,null,2),'application/json')};
render();};
/* 7 Calendar planner */
ToolInit['/tools/campaign-calendar-planner']=function(){
var rows=[];
function gen(){var start=$('calStart').value?new Date($('calStart').value+'T00:00:00'):new Date();var every=parseInt($('calFreq').value)||3;
var channels=['WhatsApp','Email','SMS','Social Media'];var goals=['Offer','Helpful tip','Reminder','Review request','New arrival / update'];rows=[];
for(var d=0;d<30;d+=every){var dt=new Date(start);dt.setDate(start.getDate()+d);rows.push({date:dt.toISOString().slice(0,10),day:dt.toLocaleDateString('en-GB',{weekday:'short'}),channel:channels[rows.length%channels.length],goal:goals[rows.length%goals.length],time:'11:00 AM PKT'})}
$('calOut').innerHTML='<p><b>'+rows.length+' sends planned</b> over 30 days (every '+every+' day'+(every>1?'s':'')+'). Planning only — nothing is scheduled or sent.</p><div class="tblwrap"><table><tr><th>Date</th><th>Day</th><th>Time</th><th>Channel</th><th>Goal</th></tr>'+rows.map(function(r){return '<tr><td>'+r.date+'</td><td>'+r.day+'</td><td>'+r.time+'</td><td>'+r.channel+'</td><td>'+r.goal+'</td></tr>'}).join('')+'</table></div>'}
$('calGen').onclick=gen;
$('calDl').onclick=function(){if(!rows.length)gen();dl('campaign-calendar.csv','date,day,time,channel,goal\n'+rows.map(function(r){return [r.date,r.day,r.time,r.channel,'"'+r.goal+'"'].join(',')}).join('\n'),'text/csv')};
gen();};
