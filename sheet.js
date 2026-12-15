(function(){
var KEY='aw-chars-v1',LAST='aw-last-v1',A=['Brawn','Agility','Health','Smarts','Senses','Presence'];
var DIE=[0,4,6,8,12],FAT=['No effect','Disadvantage on ability rolls','Speed halved','Disadvantage on all rolls','HP max halved','No movement, Opportunity Actions, Surprise Actions or Interactions','Death'];
var $=function(s){return document.querySelector(s)},ok=true,db={},cur=null;
function load(){try{db=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){db={};ok=false}}
function put(){try{localStorage.setItem(KEY,JSON.stringify(db));$('#st').textContent='Saved'}catch(e){ok=false;$('#st').textContent='Not saved: storage blocked'}}
function mk(){var o={al:0,mod:'',mpAuto:true,dur:2,dead:false,cond:{},hpf:true,rb:'',theme:'fan',ab:[],id:'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:'',race:'',bg:'',concept:'',level:1,raceBonus:0,wounds:0,fatigue:0,hp:0,hpBonus:0,ar:0,pen:0,armName:'',speed:1,mpMax:0,mp:0,carried:0,weapons:'',traits:'',gear:'',money:'',notes:'',upd:Date.now()};A.forEach(function(a){o[a]=0});return o}
function eff(a){return Math.max(0,cur[a]-cur.wounds)}
function dn(r){return r?'d'+DIE[r]:'none'}
function hasT(name,exact){var n=name.toLowerCase();if(cur.ab.some(function(id){var t=BY[id]&&BY[id].n.toLowerCase();return t&&(exact?t===n:t.indexOf(n)>-1)}))return true;var rc=D.races.filter(function(x){return x.t===cur.theme&&x.n===cur.race})[0];if(rc&&rc.stats.join(' ').toLowerCase().indexOf(n)>-1)return true;return(cur.traits||'').toLowerCase().indexOf(n)>-1}
function hBonus(){return hasT('Healthy',true)&&cur.Health>0?DIE[cur.Health]+Math.max(0,(+cur.level||1)-1):0}
function hpMax(){var m=Math.max(0,cur.Health*5+hBonus()+(+cur.hpBonus||0));return (+cur.fatigue||0)>=4?Math.ceil(m/2):m}
var D=window.AWDATA||{races:[],bgs:[],armour:[],weapons:[],abil:[]},TN={fan:'Fantasy',mod:'Modern',sw:'Star Wars'},BY={};D.abil.forEach(function(a){BY[a.id]=a});

var EXTRA_ABIL=[{id:'SP-033',n:'Aquakinesis',sys:'Modern',cat:'Superpower',ranked:'',pre:'',used:'Modern',x:{Weakness:'Ineffective without water nearby, or in dry places.'},txt:'Control and shape water.\nTier 1 — 4 Water damage, single target. Push 1 zone. Roll: 1d10 + Senses against Combat Defence.\nTier 2 — 6 damage, Cone (your zone). Creates difficult terrain.\nTier 3 — 9 damage, Burst (target zone). Restrained on a failed roll against Power Defence.\nTier 4 — 12 damage, Burst (2 zones). Creates cover or flooding.\nTier 5 — 15 damage. Reshape the whole area, which becomes hazardous. Fatigue per extra Tier.',a:'aquakinesis'},

{id:'EN-001',n:'Strength',sys:'Modern',cat:'Enhancement',ranked:'No',pre:'None',used:'Modern',x:{Uses:'Once per combat'},txt:'Get Enhance Brawn, once per combat without cost.',a:'feature-module-enhancements'},
{id:'EN-002',n:'Speed',sys:'Modern',cat:'Enhancement',ranked:'No',pre:'None',used:'Modern',x:{Uses:'Once per combat'},txt:'Get Enhance Speed, once per combat without cost.',a:'feature-module-enhancements'},
{id:'EN-003',n:'Health',sys:'Modern',cat:'Enhancement',ranked:'No',pre:'None',used:'Modern',x:{Uses:'Once per combat'},txt:'Get Enhance Health, once per combat without cost.',a:'feature-module-enhancements'},
{id:'EN-004',n:'Sponge',sys:'Modern',cat:'Enhancement',ranked:'No',pre:'None',used:'Modern',x:{Uses:'Once per combat'},txt:'Once per combat, take half damage from the next firearm hit.',a:'feature-module-enhancements'},
{id:'EN-005',n:'Wildman',sys:'Modern',cat:'Enhancement',ranked:'No',pre:'None',used:'Modern',x:{},txt:'Get Foresight trait and +1 rank in Senses.',a:'feature-module-enhancements'},
{id:'EN-006',n:'Brainiac',sys:'Modern',cat:'Enhancement',ranked:'No',pre:'None',used:'Modern',x:{},txt:'Get Crafter trait and +1 rank in Smarts.',a:'feature-module-enhancements'},
{id:'EN-007',n:'Egghead',sys:'Modern',cat:'Enhancement',ranked:'No',pre:'None',used:'Modern',x:{},txt:'Get Mortar & Pestle and Historian traits.',a:'feature-module-enhancements'}
];
EXTRA_ABIL.forEach(function(a){if(!BY[a.id]){D.abil.push(a);BY[a.id]=a}});
function logRoll(msg){try{var k='aw-dice-log',a=JSON.parse(localStorage.getItem(k)||'[]');if(!Array.isArray(a))a=[];a.unshift({t:Date.now(),m:String(msg||''),c:(cur&&cur.name)||''});localStorage.setItem(k,JSON.stringify(a.slice(0,20)))}catch(e){}}
function diceLogHtml(){try{var a=JSON.parse(localStorage.getItem('aw-dice-log')||'[]')}catch(e){a=[]}if(!a.length)return'<p class="meta">No rolls yet.</p>';return a.map(function(x){return '<div class="meta">'+esc(new Date(x.t).toLocaleTimeString())+(x.c?' · '+esc(x.c):'')+': '+esc(x.m)+'</div>'}).join('')}


var X2=window.AWX2||{races:[],bgs:[],periods:{},forms:{sword:[],martial:[],performer:[]},fame:[]};if(!D._x){D._x=1;X2.races.forEach(function(r){D.races.push(r)});X2.bgs.forEach(function(b){D.bgs.push(b)})}
var CRF={core:{n:'Core crafting',ds:[8,10,12]},alc:{n:'Alchemy, Chemistry or Medicine',ds:[8,10,12],tb:['damage or effect 8, range 1 zone, duration 3 turns','damage or effect 10, range 2 zones, duration 4 turns','damage or effect 15, range 3 zones, duration 5 turns']},ench:{n:'Upgrade (Enchant, Modify or Mod)',ds:[8,10,12],tb:['Rank I or II upgrade. Add it on the item in Gear.','Rank III or IV upgrade. Add it on the item in Gear.','Rank V upgrade. Add it on the item in Gear.']},spell:{n:'Spell crafting',ds:[8,10,12],tb:['Damage 5 or Utility 1, range 1 zone, 0 magic points, about 4 hours','Damage 8 or Utility 2, range 2 zones, 20 magic points, about 14 hours','Damage 12 or Utility 3, range 3 zones, 50 magic points, about 24 hours']}};
var SUM={Hound:{hp:5,cd:10,ar:0,dm:4,sp:'2 zones',x:'Scout dice 1d8, costs 60 magic points'},Bear:{hp:12,cd:5,ar:4,dm:6,sp:'2 zones',x:'Scout dice 1d6, costs 80 magic points'},Bird:{hp:2,cd:13,ar:0,dm:2,sp:'3 zones',x:'Scout dice 1d12, costs 40 magic points'},Skeleton:{hp:5,cd:10,ar:0,dm:4,sp:'2 zones',x:'2 Death Rolls'},Zombie:{hp:12,cd:5,ar:4,dm:6,sp:'2 zones',x:'4 Death Rolls'},Ghost:{hp:2,cd:13,ar:0,dm:2,sp:'3 zones',x:'1 Death Roll'}};
function famText(v,c){v=+v||0;var r=X2.fame.filter(function(x){var m=String(x[0]).match(/^(\d+)(?:-(\d+))?$/);return m&&v>=+m[1]&&v<=+(m[2]||m[1])})[0]||X2.fame[0];return r?r[c]:''}
function formOpts(){var o='<option value="">No form active</option>';[['sword','Sword Forms'],['martial','Martial Arts'],['performer','Performer Forms']].forEach(function(g){o+='<optgroup label="'+g[1]+'">'+(X2.forms[g[0]]||[]).map(function(f){var k=g[0]+':'+f.n;return '<option value="'+esc(k)+'"'+(cur.form===k?' selected':'')+'>'+esc(f.n)+'</option>'}).join('')+'</optgroup>'});return o}
function formInfo(){var k=cur.form||'',p=k.split(':'),f=(X2.forms[p[0]]||[]).filter(function(x){return x.n===p[1]})[0];return f?f.n+': '+(f.pre?'(needs '+f.pre+') ':'')+f.e+(p[0]==='martial'?' Stance DS: '+(12+Math.max(cur.Brawn,cur.Agility))+'.':''):''}
function moduleOpts(th){var a=th==='fan'?[['','None'],['magic','Magic']]:th==='mod'?[['','None'],['super','Superpowers'],['enh','Enhancements']]:[['','None'],['force','The Force']];return a.map(function(x){return '<option value="'+x[0]+'">'+x[1]+'</option>'}).join('')}
var UPW=['Damage','Piercing','Accurate','Reach or Range','Ready','Rider','Gadget'],UPA=['Plating','Resistance','Lightweave','Reactive','Sealed','Veil','Gadget'],UPI=['Gadget'],RN=['I','II','III','IV','V','VI','VII'];
function upN(u){return u&&u.t?Math.min(7,Math.max(1,+u.r||1)+(+u.o||0)):0}
function upD(w){var u=w&&w.u;return u&&u.t==='Damage'?upN(u):0}
function upP(w){var u=w&&w.u;return u&&u.t==='Piercing'?upN(u):0}
function upA(w){var u=w&&w.u;return u&&u.t==='Accurate'?Math.ceil(upN(u)/2):0}
function upEff(u){if(!u||!u.t)return 'No upgrade. Pick a type to add one.';var N=upN(u),h=Math.ceil(N/2),t=u.t;
  if(t==='Damage')return '+'+N+' damage (added automatically to attacks).';
  if(t==='Piercing')return 'Ignores '+N+' Armour (applied automatically to attacks).';
  if(t==='Accurate')return '+'+h+' to Attack Rolls (applied automatically).';
  if(t==='Reach or Range')return N>=3?'+1 zone of range, or Reach on a melee weapon.':'Needs Rank III.';
  if(t==='Ready')return N>=2?'Cannot be disarmed. Swap to it as a free action.':'Needs Rank II.';
  if(t==='Rider')return N>=3?'On a critical hit the target gains an Effect such as Burning, Stunned or Poisoned.':'Needs Rank III.';
  if(t==='Plating')return '+'+h+' Armour Rating, to a maximum of 8. Add it to the Armour Rating box above.';
  if(t==='Resistance')return 'Each hit of the damage type in the note does '+N+' less damage.';
  if(t==='Lightweave')return 'Reduce the armour penalty by '+h+'.';
  if(t==='Reactive')return N>=2?'A creature that hits you in melee takes '+N+' damage.':'Needs Rank II.';
  if(t==='Sealed')return N>=2?'Breathe gas, smoke, water or vacuum for '+N+' hour'+(N>1?'s':'')+'.':'Needs Rank II.';
  if(t==='Veil')return '+'+h+' to Stealth rolls.';
  return 'A gadget or custom upgrade. Agree with the GM what a Rank '+RN[N-1]+' version does, using the Upgrades tables as a guide.'}
function upSum(u){return u&&u.t?esc(u.t)+', Rank '+RN[upN(u)-1]+(+u.o?' (overchannelled)':''):'none'}
function upHtml(k,i){var u=k==='w'?(cur.wl[i]||{}).u:k==='a'?cur.au:(cur.eq[i]||{}).u,L=k==='w'?UPW:k==='a'?UPA:UPI,at=' data-uk="'+k+'" data-ui="'+i+'"';
  return '<details class="upg"><summary>Upgrade: <span class="ups">'+upSum(u)+'</span></summary><div class="row"><select'+at+' data-uf="t"><option value="">None</option>'+L.map(function(x){return '<option'+(u&&u.t===x?' selected':'')+'>'+x+'</option>'}).join('')+'</select><select'+at+' data-uf="r">'+[1,2,3,4,5].map(function(n){return '<option value="'+n+'"'+(u&&+u.r===n?' selected':'')+'>Rank '+RN[n-1]+'</option>'}).join('')+'</select><select'+at+' data-uf="o"><option value="0">No overchannel</option><option value="1"'+(u&&+u.o===1?' selected':'')+'>Overchannel +1 Rank</option><option value="2"'+(u&&+u.o===2?' selected':'')+'>Overchannel +2 Ranks</option></select></div><input'+at+' data-uf="n" type="text" maxlength="120" placeholder="Note (damage type, what the gadget does)" value="'+esc(u&&u.n||'')+'"><p class="meta upe">'+upEff(u)+'</p></details>'}
function cleanU(u){if(!u||typeof u!=='object'||typeof u.t!=='string'||!u.t)return null;return{t:u.t.slice(0,30),r:Math.max(1,Math.min(5,Math.round(+u.r||1))),o:Math.max(0,Math.min(2,Math.round(+u.o||0))),n:typeof u.n==='string'?u.n.slice(0,120):''}}
function upSet(t){var k=t.dataset.uk,i=+t.dataset.ui,f=t.dataset.uf,host=k==='w'?cur.wl[i]:k==='e'?cur.eq[i]:cur,key=k==='a'?'au':'u',u=host[key]||{t:'',r:1,o:0,n:''};
  if(f==='t')u.t=t.value;else if(f==='n')u.n=t.value;else u[f]=+t.value||0;
  host[key]=u.t?u:undefined;save();var d=t.closest('details');if(d){var s=d.querySelector('.ups'),p=d.querySelector('.upe');if(s)s.innerHTML=upSum(host[key]);if(p)p.textContent=upEff(host[key])}}

var TRK={l:['Language',14],t:['Tool or skill',12],k:['Knowledge',12]};
function trainHtml(){var tr=cur.train||[],h='<section id="sec-train"><h2>Training</h2><p class="meta">Learn a language, a tool or skill, or a field of knowledge between levels. Training never gives a trait, a rank or a Weapon Mastery. When the training is complete it gives you real benefits (shown on each finished entry). You need 3 Progress.</p><p class="meta" id="trlang">'+trainLang()+'</p>';
 h+=tr.map(function(x,i){var k=TRK[x.k]||TRK.t,dots='';for(var j=0;j<3;j++)dots+=(j<x.p?'●':'○');
  return '<div class="card"><b>'+esc(x.n)+'</b> <span class="meta">'+k[0]+' · '+(x.r==='q'?'quick route (−1 '+esc(x.pen)+' rank, permanent)':'slow route, '+(+x.a||0)+' attempt'+((+x.a||0)===1?'':'s'))+'</span><div>Progress '+dots+' '+x.p+' / 3'+(x.p>=3?' · <b>Complete</b>':'')+'</div>'+(x.r==='s'&&x.p<3?'<div class="row"><button data-trr="'+i+'">Weekly attempt (DS '+k[1]+')</button></div>':'')+''+(x.p>=3?'<div class="meta"><b>You have learned:</b> '+esc(trainGives(x))+'</div>':'')+'<div class="row"><button data-trd="'+i+'">Remove</button></div></div>'}).join('');
 var ao=A.map(function(a){return '<option>'+a+'</option>'}).join('');
 h+='<p class="meta" id="trm" aria-live="polite"></p><details class="card"><summary>Start training</summary><label class="f"><span>What are you learning</span><input id="trn" maxlength="60" placeholder="e.g. Elvish, lockpicking, local history"></label><label class="f"><span>Type</span><select id="trt"><option value="l">Language (DS 14)</option><option value="t">Tool or skill (DS 12)</option><option value="k">Knowledge (DS 12)</option></select></label>'
 +'<p class="meta"><b>Slow route.</b> One attempt per week of real study with a teacher, book or practice partner. Roll d10 + the Skill Die of the attribute you pick against the DS. Success: +1 Progress. A total 6 or more below the DS still teaches you something: +1 Progress. Otherwise nothing. Natural 10 always succeeds and natural 1 always fails.</p><label class="f"><span>Attribute you study with (slow route)</span><select id="tra">'+ao+'</select></label><div class="row"><button class="pri" data-trs="1">Start slow training</button></div>'
 +'<p class="meta"><b>Quick route.</b> No roll. Pay a permanent cost: one attribute loses 1 rank (it stays lost unless you raise it again at a level-up). You still need a teacher or source, and 3 days of game time (10 days for a language). You gain all 3 Progress at once.</p><label class="f"><span>Attribute that loses 1 rank</span><select id="trp">'+ao+'</select></label><div class="row"><button data-trq="1">Start quick training</button></div></details></section>';
 return h}
function trainGives(x){var n=x.n;return x.k==='l'?'You can speak, read and write '+n+'. Add it to the languages you know.':x.k==='k'?'You are Trained in '+n+'. You do not have Disadvantage on rolls about it, and you get +3 to rolls to recall, research or reason about it (pick it under Training used in the roll panel). Once per session you may ask the GM one question about it, and the GM answers truthfully.':'You are Trained in '+n+'. You do not have Disadvantage on rolls using it, and with the tools for it in hand you get +3 to those rolls (pick it under Training used in the roll panel).'}
function trainLang(){var rc=D.races.filter(function(x){return x.t===cur.theme&&x.n===cur.race})[0],l=[];if(rc)(rc.stats||[]).forEach(function(z){var m=z.match(/^Languages?:\s*(.+)$/i);if(m)l=l.concat(m[1].split(/,\s*/))});(cur.train||[]).forEach(function(x){if(x.k==='l'&&x.p>=3)l.push(x.n+' (trained)')});return 'Languages you know: '+esc(l.length?l.join(', '):'choose a race to see your languages')+'.'}
function trainDone(){return(cur.train||[]).filter(function(x){return x.p>=3&&x.k!=='l'})}
function trainOpts(){var d=trainDone();return d.length?'<label class="f"><span>Training used (+3)</span><select id="trl"><option value="">None</option>'+d.map(function(x){return '<option value="'+esc(x.n)+'">'+esc(x.n)+'</option>'}).join('')+'</select></label>':''}
function trainTxt(){return(cur.train||[]).map(function(x){return x.n+' ('+(TRK[x.k]||TRK.t)[0].toLowerCase()+', '+(x.p>=3?'complete':x.p+'/3 Progress')+')'}).join(', ')}
function trainClean(a){if(!Array.isArray(a))return[];return a.slice(0,30).map(function(x){if(!x||typeof x!=='object')return null;return{n:typeof x.n==='string'?x.n.slice(0,60):'',k:TRK[x.k]?x.k:'t',r:x.r==='q'?'q':'s',p:Math.max(0,Math.min(3,Math.round(+x.p||0))),a:Math.max(0,Math.min(999,Math.round(+x.a||0))),pen:A.indexOf(x.pen)>-1?x.pen:''}}).filter(Boolean)}
function swapHtml(){var rc=D.races.filter(function(x){return x.t===cur.theme&&x.n===cur.race})[0];if(!racTrait(rc))return '';var t=(rc.stats.filter(function(s){return /^Start with .+ trait/i.test(s)})[0]||'').replace(/^Start with /i,'');return '<label class="f"><span class="row"><input type="checkbox" data-rsw="1"'+(cur.rswap?' checked':'')+' style="width:auto;flex:none"> <span>Swap my racial trait ('+esc(t)+') for any other trait you qualify for</span></span></label><p class="meta">'+(cur.rswap?'Swapped: you ignore the racial trait above and get 1 trait choice instead. Add it below.':'Optional. You keep your racial perks and powers either way.')+'</p>'}
function vehPen(w){return w>=3?3:w}
function vehHtml(){var bb=D.bgs.filter(function(x){return x.t===cur.theme&&x.n===cur.bg})[0];if(!bb||!bb.veh)return '';cur.veh=cur.veh||{n:'',nm:'',w:0};var v=D.veh.filter(function(x){return x.t===cur.theme&&x.n===cur.veh.n})[0];
  var h='<section id="sec-veh"><h2>Vehicle or mount</h2><p class="meta">Your background gives you one. It is in addition to your 2 starting slots.</p><label class="f"><span>Choose yours</span><select id="vsel" data-vv="1"><option value="">Choose from the list</option>'+bb.veh.map(function(n){return '<option'+(n===cur.veh.n?' selected':'')+'>'+esc(n)+'</option>'}).join('')+'</select></label>';
  if(v){var w=Math.min(+cur.veh.w||0,v.wd),pen=vehPen(w),wr=w>=v.wd;
    h+='<label class="f"><span>Name</span><input id="vnm" data-vn="1" value="'+esc(cur.veh.nm||'')+'" placeholder="Name your '+esc(v.n.toLowerCase())+'"></label>';
    h+='<div class="big"><div><b>'+v.cd+'</b><span>CD</span></div><div><b>'+v.ar+'</b><span>Armour</span></div><div><b>+'+v.sp+'</b><span>Speed</span></div></div>';
    h+='<p class="meta">'+esc(v.sz)+' · '+esc(v.k)+' · Crew '+(v.cr>1?'up to '+v.cr:'1')+(v.wp?' · Weapon: '+esc(v.wp):'')+'. '+esc(v.note)+'</p>';
    h+='<div class="row"><span class="an">Wounds</span><div class="wd">'+Array.from({length:v.wd},function(_,i){return '<button data-vw="'+(i+1)+'" aria-pressed="'+(w>=i+1)+'"'+(w>=i+1?' class="on"':'')+'>'+(i+1)+'</button>'}).join('')+'</div></div>';
    h+='<p class="meta" id="vwn">'+(wr?'<b>Wrecked.</b> It is out of action.':w?'−'+pen+' Rank'+(pen>1?'s':'')+' to the Skill Die on rolls with it. Wrecked at '+v.wd+' Wounds.':'Undamaged. Wrecked at '+v.wd+' Wounds.')+' A hit gives a Wound only if its damage meets Armour '+v.ar+'.</p>'}
  return h+'</section>'}
function periodHtml(th){if(th!=='mod')return'';return '<label class="f"><span>Period (changes the background kit)</span><select data-p="period"><option value="">Present day</option>'+Object.keys(X2.periods).filter(function(k){return Object.keys(X2.periods[k]).length}).map(function(k){return '<option'+(cur.period===k?' selected':'')+'>'+esc(k)+'</option>'}).join('')+'</select></label>'}
function extraHtml(th){var h='<section><h2>Crafting</h2><div class="g2"><label class="f"><span>What are you making</span><select id="crs">'+Object.keys(CRF).map(function(k){return '<option value="'+k+'">'+CRF[k].n+'</option>'}).join('')+'</select></label><label class="f"><span>Level</span><select id="crl"><option value="0">Easy</option><option value="1">Standard</option><option value="2">Hard</option></select></label></div><div class="row"><select id="cra" style="flex:1"><option>Smarts</option><option>Senses</option><option>Presence</option></select><button class="pri" data-cr="1">Craft roll</button></div><p class="res" id="cro" aria-live="polite">Core crafting uses DS 8, 10, 12 (Easy, Standard, Hard). Alchemy, Chemistry, Medicine, upgrades and spell crafting use the same DS. Upgrades and spell crafting set the level you reach with the roll. Fantasy enchanting uses Senses or Presence, Modern and Star Wars upgrades use Smarts. Each item carries one upgrade, added in Gear.</p></section>';
  if(th!=='sw'&&(th==='fan'||cur.mod==='magic'))h+='<section><h2>Summons</h2><label class="f"><span>Summon</span><select id="smn">'+Object.keys(SUM).map(function(k){return '<option>'+k+'</option>'}).join('')+'</select></label><p class="meta" id="smi"></p><div class="row"><button data-sm="1">Add to the GM tracker</button></div><p class="meta">Needs a part of the animal for a familiar, or a corpse, bones or a gravestone for undead. A new weapon loses the player level bonus. A summon can be revived by sacrificing another, with its stats doubled.</p></section>';
  if(th!=='sw')h+='<section><h2>Forms and Arts</h2><label class="f"><span>Active form (only one at a time)</span><select data-p="frm">'+formOpts()+'</select></label><p class="meta" id="frmi"></p></section>';
  if(th==='sw')h+='<section><h2>Credits and reputation</h2>'+fld('Credits','cr','number')+'<div class="g2">'+fld('Fame (0 to 10)','fame','number')+fld('Infamy (0 to 10)','inf','number')+'</div><p class="meta" id="fmd"></p>'+fld('Syndicate and standing','syn')+'</section>';
  return h}
function updX(){var sm=$('#smn');if(sm){var c=SUM[sm.value],l=+cur.level||1;$('#smi').textContent=sm.value+': HP '+(c.hp+l)+', CD '+(c.cd+l)+', Armour '+c.ar+', Speed '+c.sp+', Damage '+(c.dm+l)+', rolls to hit with your Presence ('+dn(eff('Presence'))+'). '+c.x+'.'}var fi=$('#frmi');if(fi)fi.textContent=formInfo();var fd=$('#fmd');if(fd)fd.textContent='Fame: '+famText(cur.fame,1)+'. Infamy: '+famText(cur.inf,2)+'.'}
/* Star Wars Force names → database IDs (from the rulebook conversion table) */
var FORCE_ALIAS={
  'US-001':['Battle Meditation','Force Battle Meditation'],
  'US-003':['Force Push','Push'],
  'US-004':['Beast Bond','Force Beast Bond'],
  'US-006':['Droid Crush','Force Crush'],
  'US-007':['Force Strength','Force Brawn'],
  'US-008':['Force Endurance'],
  'US-009':['Force Speed'],
  'US-010':['Force Jump'],
  'US-011':['Force Leap'],
  'US-013':['Force Hurl'],
  'US-015':['Force Cloak'],
  'US-016':['Force Stun'],
  'US-018':['Telekinesis','Force Telekinesis'],
  'AS-001':['Absorb Magic','Force Absorb'],
  'AS-002':['Heal','Force Heal'],
  'AS-003':['Heal Wound','Force Heal Wound'],
  'AS-004':['Improved Heal','Force Improved Heal'],
  'AS-006':['Mind Trick','Force Mind Trick'],
  'DS-002':['Force Choke','Choke'],
  'DS-005':['Force Lightning','Lightning']
};
function forceNames(a){return (a&&FORCE_ALIAS[a.id])||[]}
function displayName(a){if(!a)return'';var al=forceNames(a);if(cur.theme==='sw'&&al.length)return al[0]+' ('+a.n+')';return a.n}
function searchBlob(a){return[a.n,a.id,a.cat,a.used,a.pre,a.sys,a.txt].concat(forceNames(a)).join(' ').toLowerCase()}
function inTh(a){if(!a)return false;var u=a.used||'';if(u.indexOf('All Themes')>-1)return true;if(u.indexOf(TN[cur.theme])>-1)return true;if(cur.theme==='sw'&&(/Star Wars/i.test(u)||FORCE_ALIAS[a.id]))return true;return false}
function isPower(a){if(!a)return false;var id=a.id||'',c=a.cat||'';return /^(US|AS|DS|SP|EN)-/.test(id)||/Spell|Superpower|Force|Enhancement/i.test(c)}
function powerKind(a){if(!a)return'';if(/^EN-/.test(a.id)||/Enhancement/i.test(a.cat||''))return'enh';if(/^SP-/.test(a.id)||/Superpower/i.test(a.cat||''))return'super';if(/^(US|AS|DS)-/.test(a.id)||/Spell/i.test(a.cat||'')||FORCE_ALIAS[a.id])return'spell';return'power'}
function sel(id,items,val,ph){return '<select id="'+id+'" data-p="'+id+'"><option value="">'+ph+'</option>'+items.map(function(x,i){return '<option value="'+i+'"'+(x.n===val?' selected':'')+'>'+esc(x.l||x.n)+'</option>'}).join('')+'</select>'}
var TK='aw-trash-v1';
function getT(){try{return JSON.parse(localStorage.getItem(TK)||'{}')||{}}catch(e){return{}}}
function setT(o){try{localStorage.setItem(TK,JSON.stringify(o))}catch(e){ok=false;var z=$('#st');if(z)z.textContent='Not saved: storage blocked'}}
function trashHtml(){var t=getT(),now=Date.now(),ids=Object.keys(t).filter(function(i){if(now-t[i].del>2592e6){delete t[i];return false}return true});setT(t);if(!ids.length)return'';
 return '<details><summary>Recently deleted ('+ids.length+')</summary><p class="meta">Removed for good after 30 days.</p>'+ids.map(function(i){var c=t[i];return '<div class="card"><span class="open" style="padding:10px 4px"><strong>'+esc(c.name||'Unnamed character')+'</strong><span class="meta">Level '+esc(c.level)+'</span></span><button data-rs="'+i+'">Restore</button><button class="del" data-df="'+i+'">Delete forever</button></div>'}).join('')+'</details>'}
function preCheck(a){var out=[],p=((a&&a.pre)||'').trim();if(!p||/^none$/i.test(p))return out;var bgm=p.match(/^(.*?),?\s*or the (.+?) backgrounds?$/i);if(bgm){var bn=bgm[2].split(/,\s*|\s+or\s+/i).map(function(x){return x.trim().toLowerCase()});if(bn.indexOf((cur.bg||'').trim().toLowerCase())>-1){out.push({t:p,s:'ok'});return out}p=bgm[1].trim();if(!p)return out}
  p.split(/,\s*|;\s*/).forEach(function(c){c=c.replace(/\.$/,'').trim();if(!c)return;var m;
    if(/^(Using|Handling|Must be able)/i.test(c)||/Wound taken/i.test(c)){out.push({t:c,s:'c'});return}
    if(m=c.match(/^(Brawn|Agility|Health|Smarts|Senses|Presence)(?: Rank)? (\d)/i)){var at=A.filter(function(x){return x.toLowerCase()===m[1].toLowerCase()})[0];out.push({t:c,s:cur[at]>=+m[2]?'ok':'no'});return}
    if(/^Must be Level 1/i.test(c)){out.push({t:c,s:(+cur.level||1)===1?'ok':'no'});return}
    if(/height/i.test(c)){var hm=c.match(/(\d+)\s*(?:ft|feet|['’])\s*(\d+)?/),have=(+cur.hf||0)*12+(+cur.hi||0);if(!hm||!have){out.push({t:c+' (enter your height)',s:'?'});return}var need=+hm[1]*12+(+hm[2]||0),up=/taller|over|more|above/i.test(c);out.push({t:c,s:(up?have>=need:have<=need)?'ok':'no'});return}
    if(/^Droid$/i.test(c)){out.push({t:c,s:/droid/i.test(cur.race||'')?'ok':'no'});return}
    if(/^trained in/i.test(c)){var bb=D.bgs.filter(function(x){return x.t===cur.theme&&x.n===cur.bg})[0],kw=c.replace(/^trained in\s*/i,'').split(/\s+or\s+/i),inf=bb?bb.info.join(' ').toLowerCase():'';out.push({t:c,s:kw.some(function(k){return inf.indexOf(k.toLowerCase().replace(/ tools$/,''))>-1})?'ok':'?'});return}
    if(m=c.match(/^Has the (.+?) power$/i)){out.push({t:c,s:hasT(m[1])?'ok':'no'});return}
    m=c.match(/^(.+?)(?: Rank \d)?$/i);out.push({t:c,s:hasT(m[1],m[1].length<=4)?'ok':'no'})});return out}
function preState(a){var c=preCheck(a),al=+cur.al||0;if(a&&/^AS-/.test(a.id)&&(cur.mod==='magic'||cur.mod==='force'))c.push({t:'Alignment: not 2 or more toward the opposing side',s:al<=-2?'no':'ok'});if(a&&/^DS-/.test(a.id)&&(cur.mod==='magic'||cur.mod==='force'))c.push({t:'Alignment: not 2 or more toward the opposing side',s:al>=2?'no':'ok'});var bad=c.filter(function(x){return x.s==='no'}).map(function(x){return x.t}),unk=c.filter(function(x){return x.s==='?'}).map(function(x){return x.t});return{s:bad.length?'no':unk.length?'?':'ok',bad:bad.join(', '),unk:unk.join(', '),req:c.filter(function(x){return x.s!=='c'}).map(function(x){return x.t}).join(', ')}}
function updPre(){if(!$('#abl')||!cur)return;cur.ab.forEach(function(id){var a=BY[id];if(!a)return;var p=preState(a),w=$('#abl [data-pw="'+id+'"]'),m=$('#abl [data-pws="'+id+'"]');if(!w)return;w.textContent=p.s==='no'?'Prerequisite not met: '+p.bad+'.':p.s==='?'?'Check manually: '+p.unk+'.':'';w.className='meta'+(p.s==='no'?' over':'');if(m)m.textContent=p.s==='no'?'⚠':''})}
function wtOf(p){p=p||'';return/Heavy|Siege/.test(p)?6:/Medium/.test(p)?3:/Light|Thrown/.test(p)?1:0}
function carried(){var w=(cur.wl||[]).reduce(function(a,x){return a+wtOf(x.p)},0),ac=D.armour.filter(function(x){return x.t===cur.theme&&x.n===cur.armName&&x.kind==='armour'})[0],ar=ac?(/Heavy|Powered|Full/.test(ac.prof)?6:/Medium|Balanced/.test(ac.prof)?3:/Light|Reinforced/.test(ac.prof)?1:0):0,sh=[0,1,3,6][+cur.shMod||0],it=(cur.eq||[]).reduce(function(a,x){return a+x.w*x.q},0),o=+cur.carried||0;return{t:w+sh+it+o,w:w,s:sh,i:it,o:o}}
function renderEq(){var h='';(cur.eq||[]).forEach(function(x,i){h+='<div class="row"><span style="flex:1">'+esc(x.n)+' × '+x.q+'</span><span class="meta">'+(x.w*x.q)+' weight</span><button class="del" data-eqd="'+i+'">Remove</button></div>'+upHtml('e',i)});$('#eql').innerHTML=h||'<p class="meta">No items listed yet.</p>'}
function lvpHtml(){var p=cur.pend;if(!p)return'';var o=A.filter(function(a){return cur[a]<4}).map(function(a){return '<option>'+a+'</option>'}).join('');
  var allow=allowCh(),used=usedCh(),left=Math.max(0,allow-used);
  return '<section id="lvp"><h2>Level '+esc(cur.level)+'</h2>'+(p.a?'<p>1. Add 1 rank to an attribute.</p><div class="row"><select id="lsel">'+o+'</select><button class="pri" data-la="1">Add rank</button></div>':'<p>1. Rank added ✓</p>')+(p.t?'<p>2. Choose 1 trait or power ('+left+' of '+allow+' remaining). A power takes the place of a trait.</p><button class="pri" data-lt="1">Choose a trait or power</button>':'<p>2. Choice made ✓</p>')+'<div class="row"><button data-ld="1">'+(p.a||p.t?'Skip for now':'Done')+'</button></div></section>'}
function updLvp(){var el=$('#lvp'),h=lvpHtml();if(el){if(h)el.outerHTML=h;else el.remove()}}
var NUM={level:[1,30],raceBonus:[0,10],wounds:[0,3],fatigue:[0,6],hp:[0,999],hpBonus:[-99,999],ar:[0,8],pen:[0,10],speed:[0,10],mpMax:[0,9999],mp:[0,9999],carried:[0,999]};
function cleanC(o){if(!o||typeof o!=='object'||Array.isArray(o))return null;var c=mk();c.hpf=false;c.dead=!!o.dead;c.cr=Math.max(0,Math.min(1e9,Math.round(+o.cr||0)));c.fame=Math.max(0,Math.min(10,Math.round(+o.fame||0)));c.inf=Math.max(0,Math.min(10,Math.round(+o.inf||0)));c.syn=typeof o.syn==='string'?o.syn.slice(0,120):'';c.period=typeof o.period==='string'?o.period.slice(0,40):'';c.form=typeof o.form==='string'?o.form.slice(0,60):'';c.al=Math.max(-3,Math.min(3,Math.round(+o.al||0)));c.mod=['magic','force','super','enh'].indexOf(o.mod)>-1?o.mod:'';c.mpAuto=o.mpAuto!==false;c.dur=Math.max(0,Math.min(2,Math.round(o.dur==null?2:+o.dur||0)));c.bulk=/^[0-9\/]{0,8}$/.test(String(o.bulk||''))?String(o.bulk||''):'';c.prof=typeof o.prof==='string'?o.prof.slice(0,60):'';c.chg=o.chg!==false;c.chkd=!!o.chkd;c.rswap=!!o.rswap;c.train=trainClean(o.train);c.au=cleanU(o.au)||undefined;if(o.veh&&typeof o.veh==='object')c.veh={n:typeof o.veh.n==='string'?o.veh.n.slice(0,60):'',nm:typeof o.veh.nm==='string'?o.veh.nm.slice(0,60):'',w:Math.max(0,Math.min(12,Math.round(+o.veh.w||0)))};c.arOn={};if(o.arOn&&typeof o.arOn==='object')Object.keys(o.arOn).forEach(function(k){if(BY[k]&&o.arOn[k]===true)c.arOn[k]=true});c.cond={};CONDS.forEach(function(x){if(o.cond&&o.cond[x[0]]===true)c.cond[x[0]]=true});
  ['name','race','bg','concept','armName','money'].forEach(function(k){if(typeof o[k]==='string')c[k]=o[k].slice(0,120)});
  ['weapons','traits','gear','notes'].forEach(function(k){if(typeof o[k]==='string')c[k]=o[k].slice(0,6000)});
  Object.keys(NUM).forEach(function(k){var v=+o[k];if(o[k]!==''&&o[k]!=null&&isFinite(v))c[k]=Math.max(NUM[k][0],Math.min(NUM[k][1],Math.round(v)))});
  A.forEach(function(a){var v=+o[a];if(isFinite(v))c[a]=Math.max(0,Math.min(4,Math.round(v)))});
  c.theme=['fan','mod','sw'].indexOf(o.theme)>-1?o.theme:'fan';c.rb=A.indexOf(o.rb)>-1?o.rb:'';
  c.ab=Array.isArray(o.ab)?o.ab.filter(function(x,i,r){return typeof x==='string'&&BY[x]&&r.indexOf(x)===i}).slice(0,200):[];
  c.abr={};if(o.abr&&typeof o.abr==='object')c.ab.forEach(function(id){var v=+o.abr[id];if(v>=1&&v<=5)c.abr[id]=Math.round(v)});
  c.wl=Array.isArray(o.wl)?o.wl.slice(0,60).filter(function(w){return w&&typeof w.n==='string'}).map(function(w){return{n:w.n.slice(0,80),p:String(w.p||'').slice(0,80),d:String(w.d||'').slice(0,40),a:A.indexOf(w.a)>-1?w.a:'Brawn',b:Math.max(-20,Math.min(20,Math.round(+w.b||0))),c:Math.max(-20,Math.min(20,Math.round(+w.c||0))),u:cleanU(w.u)||undefined}}):[];
  c.hf=Math.max(0,Math.min(9,Math.round(+o.hf||0)));c.hi=Math.max(0,Math.min(11,Math.round(+o.hi||0)));c.shName=typeof o.shName==='string'?o.shName.slice(0,80):'';c.shMod=Math.max(0,Math.min(3,Math.round(+o.shMod||0)));c.eq=Array.isArray(o.eq)?o.eq.slice(0,100).filter(function(x){return x&&typeof x.n==='string'}).map(function(x){return{n:x.n.slice(0,80),w:[0,1,3,6].indexOf(+x.w)>-1?+x.w:1,q:Math.max(1,Math.min(99,Math.round(+x.q||1))),u:cleanU(x.u)||undefined}}):[];
  var id=String(o.id||'');c.id=/^[A-Za-z0-9][A-Za-z0-9_-]{2,39}$/.test(id)&&!db[id]?id:mk().id;c.upd=Date.now();c.pend=null;return c}
var CONDS=[['Grappled','You must make a contested Brawn roll as a full action to escape, or miss your turn.'],['Stunned','All attacks have Advantage to hit you, your Movement is gone and you cannot use your Main action.'],['Grounded','You must use half your Movement to get back up. While Grounded, melee attacks have Advantage to hit you, and those that hit are critical hits.'],['Paralysed','You can\u2019t move and you miss all turns until cured. Attacks instantly hit you and are critical hits.'],['Poisoned','You can\u2019t use Interactions and you fail all Health rolls not to do with the poison.'],['Blinded','You fail all Senses checks for that sense and can\u2019t use Movement.'],['Deafened','You fail all Senses checks for that sense and can\u2019t use Movement.'],['Restrained','As Paralysed, but you can get free with a Brawn roll.'],['Frightened','You must use your turn to move in the opposite direction to the creature you are frightened of.'],['Charmed','You trust the creature that charmed you and will do anything that won\u2019t put you in harm\u2019s way for the duration.']];
function TIE(){try{return localStorage.getItem('aw-tie')!=='f'}catch(e){return true}}
function bonusAll(){return(+$('#bon').value||0)+(($('#tool')&&$('#tool').checked)||($('#trl')&&$('#trl').value)?3:0)}
function verdict(t,g,n){if(!g)return'';if(n===10)return' Success.';if(n===1)return' Failure.';if(t>g)return' Beats '+g+': success.';if(t===g)return' Ties '+g+': '+(TIE()?'success':'failure')+' (table rule).';return' Misses '+g+': failure.'}
function condHtml(){var c=cur.cond||{};return '<section><h2>Conditions</h2>'+CONDS.map(function(x){return '<label class="chk"><input type="checkbox" data-cd="'+x[0]+'"'+(c[x[0]]?' checked':'')+'> '+x[0]+'</label>'}).join('')+'<p class="meta" id="cdt"></p></section>'}
function updCd(){var c=cur.cond||{},o=CONDS.filter(function(x){return c[x[0]]}).map(function(x){return x[0]+': '+x[1]});var e=$('#cdt');if(e)e.textContent=o.join(' ');
  var tb=[];cur.ab.forEach(function(id){var a=BY[id];if(!a)return;(a.txt.match(/[^.\n]*\+\d[^.\n]*roll[^.\n]*\./gi)||[]).forEach(function(m){tb.push(a.n+': '+m.trim())})});var z=$('#tbn');if(z)z.textContent=tb.length?'Trait bonuses to add by hand: '+tb.join(' · '):''}
var LADDER=['None','Light Armour (Light 1)','Reinforced Armour (Light 2)','Balanced Armour (Medium)','Heavy Armour (Heavy 1)','Full Armour (Heavy 2)'];
function profs(){var seen={},o=[];D.armour.forEach(function(a){if(a.kind==='armour'&&!seen[a.prof]){seen[a.prof]=1;o.push({n:a.prof,ar:a.ar,pen:a.pen,bulk:a.bulk})}});return o}
function bulkNow(){var b=cur.bulk!=null&&cur.bulk!==''?cur.bulk:((D.armour.filter(function(x){return x.t===cur.theme&&x.n===cur.armName})[0]||{}).bulk||'0'),m=String(b).match(/^(\d+)\s*\/\s*(\d+)/);if(m)return cur.chg===false?+m[2]:+m[1];return parseInt(b,10)||0}
var ARX=/\+\s*(\d+)\s*(?:to\s+)?(?:your\s+)?(?:Armour Rating|AR\b)/i;
function arBonuses(){var o=[];cur.ab.forEach(function(id){var a=BY[id],m=a&&a.txt.match(ARX);if(m)o.push({id:id,n:a.n,v:+m[1]})});return o}
function arTotal(){var on=cur.arOn||{},t=+cur.ar||0;arBonuses().forEach(function(b){if(on[b.id])t+=b.v});return Math.min(8,t)}
function matOf(){var p=cur.prof||'';if(/Powered/.test(p))return'powered';if(/Heavy|Full|Balanced/.test(p))return'metal';if(/Light|Reinforced/.test(p))return'non-metal';return'none'}
function updAr(){var e=$('#art');if(!e)return;var b=arBonuses(),on=cur.arOn||{};e.textContent='Armour Rating total: '+arTotal()+' (armour '+(+cur.ar||0)+(b.some(function(x){return on[x.id]})?' plus trait bonuses':'')+', capped at 8). Material: '+matOf()+'.';
  $('#arbn').innerHTML=b.map(function(x){return '<label class="chk"><input type="checkbox" data-aro="'+x.id+'"'+(on[x.id]?' checked':'')+'> '+esc(x.n)+' (+'+x.v+' Armour Rating)</label>'}).join('');
  var pw=/Powered/.test(cur.prof||'');$('#chgw').hidden=!pw;if(pw)$('#chgw input').checked=cur.chg!==false;$('#v-dur').textContent=cur.dur==null?2:cur.dur}
function racialHtml(){var rc=D.races.filter(function(x){return x.t===cur.theme&&x.n===cur.race})[0];if(!rc)return'';var h='',pk=[];
  rc.stats.forEach(function(x){var m=x.match(/^Start with (.+)$/i);if(m&&cur.rswap&&/ trait/i.test(x)){h+='<p class="meta">Racial trait swapped out: '+esc(m[1])+'</p>';return}if(m){var tk=m[1].split(/\s+or\s+/i).map(function(t){return t.replace(/\s*traits?\s*$/i,'').trim()});tk.forEach(function(t){var a=D.abil.filter(function(y){return y.n.toLowerCase()===t.toLowerCase()})[0];if(a)h+='<details class="ab"><summary>'+esc(a.n)+' <span class="meta">racial'+(tk.length>1?', choose one':'')+'</span></summary><p class="tx">'+esc(a.txt)+'</p></details>';else h+='<p class="meta">Racial: '+esc(t)+'</p>'})}else if(!/^(Rank 1|Languages?|Size)/i.test(x))pk.push(x)});
  return h+(pk.length?'<p class="meta">Racial perks: '+esc(pk.join(' · '))+'</p>':'')}
function chkItems(){var sp=0;A.forEach(function(a){sp+=+cur[a]||0});var tot=10+(+cur.raceBonus||0)+Math.max(0,(+cur.level||1)-1),rc=D.races.filter(function(x){return x.t===cur.theme&&x.n===cur.race})[0],nr=rc&&rc.stats.some(function(x){return /^Rank 1 in/i.test(x)});
  return[['Name entered',!!cur.name],['Race chosen'+(nr?' and bonus rank placed':''),!!cur.race&&(!nr||!!cur.rb)],['Background chosen',!!cur.bg],['All ranks spent ('+sp+' of '+tot+')',sp===tot],['Armour chosen',!!cur.armName],['Two starting slots filled (weapons or powers)',slotsFilled()>=2],['Racial trait choices reviewed',true]]}
function nextStep(){
  if(!cur||cur.chkd||(+cur.level||1)>1)return null;
  var sp=0;A.forEach(function(a){sp+=+cur[a]||0});var tot=10+(+cur.raceBonus||0)+Math.max(0,(+cur.level||1)-1);
  var rc=D.races.filter(function(x){return x.t===cur.theme&&x.n===cur.race})[0];
  var nr=rc&&rc.stats.some(function(x){return /^Rank 1 in/i.test(x)});
  if(!cur.name)return{label:'Enter a character name',id:'sec-identity',focus:'[data-f=name]'};
  if(!cur.race)return{label:'Choose a race',id:'sec-identity',focus:'#race'};
  if(nr&&!cur.rb)return{label:'Place your racial bonus rank',id:'sec-ranks',focus:'#rbs'};
  if(!cur.bg)return{label:'Choose a background',id:'sec-identity',focus:'#bg'};
  if(sp!==tot)return{label:'Spend remaining attribute ranks ('+(tot-sp)+' left)',id:'sec-ranks',focus:null};
  if(!cur.armName)return{label:'Choose armour',id:'sec-defence',focus:'#arm'};
  if(slotsFilled()<2)return{label:'Fill your two starting slots with weapons or powers',id:'sec-gear',focus:'#wp'};
  return{label:'Character creation is finished. Tap Finish to start playing.',id:'chk',focus:null,done:true};
}
function racExtra(){var rc=D.races.filter(function(x){return x.t===cur.theme&&x.n===cur.race})[0],n=0;if(!rc)return 0;(rc.stats||[]).forEach(function(s){if(/\b1 extra trait\b|\b1 trait( or power)? of your choice\b/i.test(s))n++});if(cur.rswap&&racTrait(rc))n++;return n}
function racTrait(rc){return !!rc&&(rc.stats||[]).some(function(s){return /^Start with .+ trait/i.test(s)})}
function allowCh(){return Math.max(0,(+cur.level||1)-1)+racExtra()}
function usedCh(){var n=(cur.ab||[]).length,pw=(cur.ab||[]).filter(function(id){return /^(US|AS|DS|SP|EN)-/.test(id)}).length;return Math.max(0,n-Math.min(pw,Math.max(0,2-(cur.wl||[]).length)))}
function slotsFilled(){return(cur.wl||[]).length+cur.ab.filter(function(id){return /^(US|AS|DS|SP|EN)-/.test(id)}).length}
function nextUp(){var s=nextStep();return s?s.label:null}
function awHdr(){var h=document.querySelector('header'),v=h?Math.ceil(h.getBoundingClientRect().height):64;document.documentElement.style.setProperty('--aw-hdr',v+'px');return v}
/* V9.5: remembered collapsible sections, Play view and trait browser */
function awLS(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function awClSet(){try{return JSON.parse(awLS('aw-cl')||'null')||{'Dice log':1}}catch(e){return{'Dice log':1}}}
function awCl(){var st=awClSet();Array.prototype.forEach.call(document.querySelectorAll('#sheet>section'),function(sec){var h=sec.firstElementChild;if(!h||h.tagName!=='H2')return;var k=h.textContent.trim();if(!h.__aw){h.__aw=1;h.setAttribute('role','button');h.tabIndex=0;h.classList.add('clh')}var c=!!st[k];sec.classList.toggle('cl',c);h.setAttribute('aria-expanded',String(!c))})}
function awToggle(h){var sec=h.parentNode,k=h.textContent.trim(),st=awClSet();var c=!sec.classList.contains('cl');if(c)st[k]=1;else delete st[k];awLS('aw-cl',JSON.stringify(st));sec.classList.toggle('cl',c);h.setAttribute('aria-expanded',String(!c))}
function awOpen(el){var sec=el.closest?el.closest('#sheet>section'):null;if(sec&&sec.classList.contains('cl')){var h=sec.firstElementChild;if(h)awToggle(h)}}
document.addEventListener('click',function(e){var h=e.target.closest&&e.target.closest('#sheet>section>h2.clh');if(h&&h===h.parentNode.firstElementChild)awToggle(h);var d=e.target.closest&&e.target.closest('#addtr>summary');if(d)setTimeout(function(){awLS('aw-addtr',d.parentNode.open?'1':'0')},0)});
document.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('clh')){e.preventDefault();awToggle(e.target)}});
function awToast(m){var d=document.getElementById('aw-done');if(!d){d=document.createElement('div');d.id='aw-done';d.setAttribute('role','status');document.body.appendChild(d)}d.textContent=m;d.className='on';clearTimeout(d._t);d._t=setTimeout(function(){d.className=''},7000)}
function finishCreation(){var ok=!!(nextStep()&&nextStep().done);cur.chkd=true;save();updChk();paintNextUp();var nu=$('#nextup');if(nu)nu.remove();if(ok)awToast('Character creation finished. Your hero is ready to play!')}
function goNextUp(){
  var s=nextStep();if(!s){alert('Nothing left on the creation list.');return}
  if(s.done){finishCreation();return}
  awHdr();
  var el=document.getElementById(s.id)||document.getElementById('chk')||document.getElementById('sheet');
  if(el){awOpen(el);
    var y=el.getBoundingClientRect().top+(window.pageYOffset||document.documentElement.scrollTop)-awHdr()-12;
    window.scrollTo({top:Math.max(0,y),behavior:'smooth'});
    el.classList.add('aw-flash');setTimeout(function(){el.classList.remove('aw-flash')},1800);
  }
  if(s.focus){
    var f=document.querySelector(s.focus);
    if(f){setTimeout(function(){try{f.focus({preventScroll:true})}catch(e){}f.classList.add('aw-pulse');setTimeout(function(){f.classList.remove('aw-pulse')},1800)},450)}
  }
}
function paintNextUp(){
  var el=document.getElementById('aw-nextup');
  var tx=document.getElementById('aw-nextup-text');
  if(!el){
    el=document.createElement('div');el.id='aw-nextup';el.setAttribute('role','status');
    el.innerHTML='<div class="lab">Next up</div><strong id="aw-nextup-text"></strong><div class="row"><button type="button" id="aw-nextup-go" class="pri">Go to this step</button></div>';
    var hdr=document.querySelector('header');
    if(hdr&&hdr.parentNode)hdr.parentNode.insertBefore(el,hdr.nextSibling);
    else document.body.insertBefore(el,document.body.firstChild);
    tx=document.getElementById('aw-nextup-text');
  }
  if(!document.getElementById('aw-nextup-go')){
    var row=document.createElement('div');row.className='row';row.innerHTML='<button type="button" id="aw-nextup-go" class="pri">Go to this step</button>';
    el.appendChild(row);
  }
  var go=document.getElementById('aw-nextup-go');
  if(go&&!go._aw){go._aw=1;go.addEventListener('click',function(e){e.preventDefault();goNextUp()})}
  var n=nextUp();
  if(!n){el.className='';el.style.display='';document.body.classList.remove('aw-nu');return}
  el.className='on';el.style.display='';document.body.classList.add('aw-nu');awHdr();
  if(tx)tx.textContent=n;var st=nextStep(),lb=el.querySelector('.lab');if(lb)lb.textContent=st&&st.done?'All done':'Next up';if(go)go.textContent=st&&st.done?'Finish':'Go to this step';
}
function nextUpHtml(){paintNextUp();return ''}
function chkHtml(){if(cur.chkd||(+cur.level||1)>1)return'';var ns=nextStep(),fin=!!(ns&&ns.done);return '<section id="chk"><h2>Creation checklist</h2>'+(fin?'<p class="meta"><b>Character creation is finished.</b> Tap Finish to hide this list.</p>':'')+chkItems().map(function(x){return '<div>'+(x[1]?'✓ ':'○ ')+x[0]+'</div>'}).join('')+'<div class="row"><button data-cx="1"'+(fin?' class="pri"':'')+'>'+(fin?'Finish':'Hide checklist')+'</button></div></section>'}
function updChk(){var e=$('#chk');if(!e)return;var h=chkHtml();if(h)e.outerHTML=h;else e.remove()}
var MODN={magic:'Magic: you have 100 magic points. Your 2 starting slots (weapon or power) can be spells. Each level after 1 gives +50 points and one choice: a magic power or a trait.',force:'The Force: you have 100 Force points. Your 2 starting slots (weapon or power) can be Force powers. Each level after 1 gives +50 points and one choice: a Force power or a trait.',super:'Superpowers: a Superpower can fill one of your 2 starting slots. Pick it again to raise its Tier. Tier 4 and up is Over Channel (1 Fatigue per Tier above 3).',enh:'Enhancements: an Enhancement can fill one of your 2 starting slots. Tiers and limits are in the Modern part and are not tracked here.'};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fld(l,f,t){return '<label class="f"><span>'+l+'</span><input data-f="'+f+'" type="'+(t||'text')+'"'+(t==='number'?' inputmode="numeric"':'')+' value="'+esc(cur[f])+'"></label>'}
function area(l,f,r){return '<label class="f"><span>'+l+'</span><textarea data-f="'+f+'" rows="'+(r||4)+'">'+esc(cur[f])+'</textarea></label>'}
function step(k,l){return '<div class="st"><button data-s="'+k+'" data-d="-1" aria-label="Lower '+l+'">−</button><b id="v-'+k+'"></b><button data-s="'+k+'" data-d="1" aria-label="Raise '+l+'">+</button></div>'}

function printSheet(){if(!cur)return;var w=window.open('','_blank');if(!w){alert('Allow pop-ups to print.');return}
var ranks=A.map(function(a){return a+': '+(cur[a]||0)}).join(' · ');
var abs=(cur.ab||[]).map(function(id){return (BY[id]&&BY[id].n)||id}).join(', ');
var html='<html><head><title>'+esc(cur.name||'Character')+'</title><style>body{font:14px/1.4 system-ui;padding:24px;color:#111}h1{margin:0 0 8px}h2{margin:18px 0 6px;font-size:15px;border-bottom:1px solid #ccc}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccc;padding:4px 8px;text-align:left}.meta{color:#555}</style></head><body>';
html+='<h1>'+esc(cur.name||'Unnamed')+'</h1><p class="meta">Level '+esc(cur.level)+' · '+(TN[cur.theme]||'')+(cur.mod?' · '+esc(cur.mod):'')+' · '+esc(cur.race||'')+' · '+esc(cur.bg||'')+'</p>';
if(cur.concept)html+='<p>'+esc(cur.concept)+'</p>';
html+='<h2>Attributes</h2><p>'+esc(ranks)+'</p><p>HP '+esc(cur.hp)+' / '+hpMax()+' · Wounds '+esc(cur.wounds)+' · Fatigue '+esc(cur.fatigue)+' · AR '+arTotal()+'</p>';
html+='<h2>Traits and powers</h2><p>'+esc(abs||'None')+'</p>';if((cur.train||[]).length)html+='<h2>Training</h2><p>'+esc(trainTxt())+'</p><p>'+trainLang()+'</p>';
html+='<h2>Gear</h2><p>Armour: '+esc(cur.armName||'—')+' · Weapons: '+esc((cur.wl||[]).map(function(w){return w.n}).join(', ')||cur.weapons||'—')+'</p>';
html+='<h2>Notes</h2><p>'+esc(cur.notes||'')+'</p>';
html+='<script>onload=function(){print()}<\/script></body></html>';
w.document.write(html);w.document.close()}

function listView(){var el=document.getElementById('aw-nextup');if(el)el.classList.remove('on');document.body.classList.remove('aw-nu');
  $('#sheet').hidden=true;$('#list').hidden=false;$('#back').hidden=true;$('#ttl').textContent='After World Characters';$('#st').textContent='';
  var ids=Object.keys(db).sort(function(a,b){return db[b].upd-db[a].upd}),h='';
  if(!ok)h+='<p class="warn">This browser is blocking storage, so characters will not be kept. Use Export to keep a copy.</p>';
  h+='<button class="pri" id="new">New character</button>';
  if(!ids.length)h+='<div class="card empty"><p><b>New to After World?</b></p><p class="meta">The game in one minute, then make a hero in about ten.</p><div class="row"><button class="pri" data-rb="the-game-in-one-minute">The game in one minute</button><button data-rb="make-a-hero-in-ten-minutes">Make a hero in ten minutes</button></div><p class="meta">Or tap New character and follow the checklist.</p></div>';
  ids.forEach(function(id){var c=db[id];
    var initial=esc((c.name||'?').trim().charAt(0).toUpperCase()||'?');h+='<div class="card" style="display:flex;gap:10px;align-items:stretch"><div class="aw-av" style="width:48px;height:48px;border-radius:8px;background:linear-gradient(145deg,#20466C,#142C49);color:#E2E0D9;display:flex;align-items:center;justify-content:center;font:700 1.2rem system-ui;flex-shrink:0">'+(c.portrait?'<img src="'+esc(c.portrait)+'" alt="" style="width:48px;height:48px;border-radius:8px;object-fit:cover">':initial)+'</div><div style="flex:1;min-width:0"><button class="open" data-o="'+id+'" style="width:100%"><strong>'+esc(c.name||'Unnamed character')+'</strong><span>Level '+esc(c.level)+(c.race?' · '+esc(c.race):'')+(c.bg?' · '+esc(c.bg):'')+'</span>'+(c.concept?'<span class="meta">'+esc(String(c.concept).slice(0,80))+(String(c.concept).length>80?'…':'')+'</span>':'')+'<span class="meta">HP '+esc(c.hp)+' · edited '+new Date(c.upd).toLocaleDateString()+'</span></button><div class="row"><button data-dp="'+id+'">Copy</button><button data-sh="'+id+'">Share</button><button class="del" data-x="'+id+'">Delete</button></div></div></div>'});
  h+=trashHtml();h+='<div class="foot"><button id="exp">Export all</button><label class="btn">Import<input id="imp" type="file" accept="application/json,.json" hidden></label></div>';
  $('#list').innerHTML=h;
}
function open(id,keep){
  cur=db[id];if(!cur)return listView();if(!cur.ab)cur.ab=[];if(!cur.theme)cur.theme='fan';
  var validMod={fan:['','magic'],mod:['','super','enh'],sw:['','force']};if((validMod[cur.theme]||['']).indexOf(cur.mod||'')<0){cur.mod='';cur.mpAuto=true}
  try{localStorage.setItem(LAST,id)}catch(e){}
  $('#list').hidden=true;$('#sheet').hidden=false;$('#back').hidden=false;$('#ttl').textContent=cur.name||'Unnamed character';
  if(cur.dur==null)cur.dur=2;var th=cur.theme,PRF=profs().map(function(x){return{n:x.n,l:x.n}}),SH=D.armour.filter(function(x){return x.t===th&&x.kind==='shield'}),R=D.races.filter(function(x){return x.t===th}),B=D.bgs.filter(function(x){return x.t===th}),AR=D.armour.filter(function(x){return x.t===th&&x.kind==='armour'}),WP=[].concat(D.weapons.filter(function(x){return x.t===th}).map(function(x){return{n:x.n,p:x.prof,d:x.dmg,l:x.n+' — '+x.prof+', '+x.dmg,line:x.n+' — '+x.prof+(x.dmg?'; damage '+x.dmg:'')+(x.rng?'; range '+x.rng:'')+(x.tags?'; '+x.tags:'')}}));
  var rr=R.filter(function(x){return x.n===cur.race})[0],bb=B.filter(function(x){return x.n===cur.bg})[0];
  var h='<div class="pvbar"><button type="button" data-pv="1" id="pvb" aria-pressed="'+(awLS('aw-pv')==='1')+'">'+(awLS('aw-pv')==='1'?'Back to full sheet':'Play view')+'</button><span class="meta">'+(awLS('aw-pv')==='1'?'Showing only what you need at the table.':'Hide set-up sections while you play.')+'</span></div>'+lvpHtml()+nextUpHtml()+chkHtml()+'<section id="sec-identity"><label class="f"><span>Theme</span><select id="theme" data-p="theme"><option value="fan">Fantasy</option><option value="mod">Modern</option><option value="sw">Star Wars</option></select></label><label class="f"><span>Feature module</span><select id="modsel" data-p="mod">'+moduleOpts(th)+'</select></label>'+fld('Name','name');
  h+='<label class="f"><span>Race</span>'+sel('race',R,cur.race,'Choose from the book')+'</label>'+fld('Race (edit or type your own)','race');
  h+=rr&&rr.stats.some(function(x){return /^Rank 1 in/i.test(x)})?'<label class="f"><span>Racial bonus rank goes to</span><select id="rbs" data-p="rbs"><option value="">Not placed yet</option>'+A.map(function(a){return '<option'+(a===cur.rb?' selected':'')+'>'+a+'</option>'}).join('')+'</select></label><p class="meta">'+esc(window._rbm||'Applied automatically. You can move it.')+'</p>':'';
  h+=rr?'<details><summary>Race details</summary><ul>'+rr.stats.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul><p class="meta">'+esc(rr.desc)+'</p></details>':'';
  h+='<label class="f"><span>Background</span>'+sel('bg',B,cur.bg,'Choose from the book')+'</label>'+fld('Background (edit or type your own)','bg');
  h+=bb?'<details><summary>Background details</summary><ul>'+bb.info.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul><button data-kit="1">Add kit to Equipment</button></details>':'';
  h+=periodHtml(th);h+=fld('Concept','concept')+'<div class="g2">'+fld('Level','level','number')+fld('Race bonus ranks','raceBonus','number')+'</div><div class="g2">'+fld('Height (feet)','hf','number')+fld('Height (inches)','hi','number')+'</div><button data-lv="1">Level up</button><p class="meta" id="lvm"></p></section>';
  h+='<section id="sec-ranks"><h2>Attributes</h2><p class="meta" id="rk"></p>';
  A.forEach(function(a){h+='<div class="row"><span class="an">'+a+'</span>'+step(a,a)+'<span class="die" id="d-'+a+'"></span><button class="roll" data-r="'+a+'">Roll</button></div>'});
  h+='<label class="f"><span>Roll mode</span><select id="adv"><option value="n">Normal</option><option value="a">Advantage (keep higher)</option><option value="d">Disadvantage (keep lower)</option></select></label><label class="f"><span>Target Armour Rating for attacks (max 8)</span><input id="tar" type="number" inputmode="numeric" value="0"></label><label class="f"><span>Roll bonus (tools, traits)</span><input id="bon" type="number" inputmode="numeric" value="0"></label><div class="g2"><label class="f"><span>Target number (DS or CD)</span><input id="tgt" type="number" inputmode="numeric"></label><label class="f"><span>Presets</span><select id="tpre"><option value="">Custom</option><option value="8">Easy 8</option><option value="10">Standard 10</option><option value="12">Hard 12</option><option value="14">Heroic 14</option><option value="16" data-n="Optional top tier for extraordinary tasks.">Legendary 16 (optional)</option><option value="8" data-n="Core crafting, Easy.">Craft, Core: Easy 8</option><option value="10" data-n="Core crafting, Standard.">Craft, Core: Standard 10</option><option value="12" data-n="Core crafting, Hard.">Craft, Core: Hard 12</option><option value="8" data-n="Alchemy, Chemistry or Medicine, Easy: damage or effect 8, range 1 zone, duration 3 turns.">Alchemy or Chemistry: Easy 8</option><option value="10" data-n="Alchemy, Chemistry or Medicine, Standard: damage or effect 10, range 2 zones, duration 4 turns.">Alchemy or Chemistry: Standard 10</option><option value="12" data-n="Alchemy, Chemistry or Medicine, Hard: damage or effect 15, range 3 zones, duration 5 turns.">Alchemy or Chemistry: Hard 12</option></select></label></div><p class="meta" id="tpn"></p><label class="f"><span>A tie counts as</span><select id="tie"><option value="s">Success (as the book suggests)</option><option value="f">Failure</option></select></label><div class="g2"><label class="f"><span>Target effect</span><select id="tfx"><option value="n">None</option><option value="s">Stunned (Advantage)</option><option value="g">Grounded (melee)</option><option value="p">Paralysed or Restrained</option></select></label><label class="f"><span>Target type</span><select id="tvr"><option value="n">Normal</option><option value="v">Vulnerable</option><option value="r">Resistant</option><option value="i">Immune</option></select></label></div><label class="chk"><input type="checkbox" id="tool"> Trained tool set (+3)</label><label class="chk"><input type="checkbox" id="untr"> Not trained (Disadvantage)</label>'+trainOpts()+'<p class="meta" id="tbn"></p><div class="row"><select id="cta" style="flex:2">'+A.map(function(a){return '<option>'+a+'</option>'}).join('')+'</select><input id="ob" type="number" inputmode="numeric" placeholder="Opponent bonus" style="flex:2"><button data-ct="1">Contested roll</button></div><p id="rr" class="res" aria-live="polite">Tap Roll on an attribute.</p></section>';
  h+='<section><h2>Health</h2><div class="row"><span class="an">Hit Points</span>'+step('hp','Hit Points')+'<span class="die" id="hm"></span></div>'+'<div class="row"><input id="dmg" type="number" inputmode="numeric" placeholder="Amount" style="flex:1"><button data-dm="-1">Damage</button><button data-dm="1">Heal</button></div><div class="row"><button data-wi="1">Take a Wound instead</button><button data-dr="1">Death Rolls</button><button data-hd="1">Hit while down</button><button data-rv="1">Clear Dead</button></div><p class="meta" id="dr" aria-live="polite"></p><p class="meta" id="zr"></p>'+fld('Other HP bonus (Healthy is automatic)','hpBonus','number')+'<p class="meta" id="hb"></p>';
  h+='<div class="row"><span class="an">Wounds</span><div class="wd">'+[1,2,3].map(function(n){return '<button data-w="'+n+'" id="w'+n+'">'+n+'</button>'}).join('')+'</div></div><p class="meta" id="wn"></p>';
  h+='<div class="row"><span class="an">Fatigue</span>'+step('fatigue','Fatigue')+'</div><p class="meta" id="fx"></p><div class="row"><span class="an">Rest</span><button data-rt="l">Light</button><button data-rt="m">Middle</button><button data-rt="f">Full</button></div><p class="meta" id="rt" aria-live="polite"></p></section>';
  h+=condHtml();h+='<section id="sec-defence"><h2>Defence</h2><div class="big"><div><b id="cd"></b><span>Combat Defence</span></div><div><b id="mds"></b><span id="mdl">Magic DS</span></div></div>';
  h+='<label class="f"><span>Shield (adds to Combat Defence)</span>'+sel('shd',SH,cur.shName,'No shield')+'</label><label class="f"><span>Armour</span>'+sel('arm',AR,cur.armName,'Choose from the book')+'</label><div class="g3">'+fld('Armour','armName')+fld('Armour Rating (max 8)','ar','number')+fld('Armour penalty','pen','number')+'</div><label class="f"><span>Armour profile (fills in custom armour)</span>'+sel('prf',PRF,cur.prof,'Choose a profile')+'</label><p class="meta" id="art"></p><div id="arbn"></div>'+upHtml('a',0)+'<label class="chk" id="chgw" hidden><input type="checkbox" data-chg="1"> Powered armour is charged (Bulk 0; uncharged Bulk 2)</label><div class="row"><span class="an">Durability</span>'+step('dur','Durability')+'<button data-ad="1">Armour drops a tier</button></div><div class="row"><select id="cty"><option>Crushing</option><option>Slashing</option><option>Piercing</option></select><button data-ac="1">Critical hit on my armour</button></div><p class="meta" id="drm"></p><div class="g2">'+fld('Speed (zones)','speed','number')+fld('Other carried weight (coins, loot)','carried','number')+'</div><p class="meta" id="cw"></p><p class="meta" id="spd"></p></section>';
  h+='<section id="mpsec"><h2 id="mgh">Magic</h2><div class="row"><span class="an" id="mpl">Magic points</span>'+step('mp','Magic points')+'<span class="die" id="mm"></span></div>'+fld('Magic points max','mpMax','number')+'<p class="meta" id="lr"></p><label class="f" id="alw" hidden><span id="all">Alignment</span><select id="alsel" data-p="al"></select></label><p class="meta" id="aln"></p><p class="meta" id="mnote"></p></section>';
  h+='<section id="sec-traits"><h2>Traits and powers</h2>'+swapHtml()+'<div id="abl"></div><details id="addtr"'+(awLS('aw-addtr')==='1'?' open':'')+'><summary>Browse and add traits or powers</summary><label class="f"><span>Add a trait or power</span><input id="abq" type="search" placeholder="Search by name, ID or type" autocomplete="off"></label><label class="f"><span>Show</span><select id="abs"><option value="t">Core and this theme</option><option value="s">Spells</option><option value="f">Force powers</option><option value="p">Superpowers</option><option value="e">Enhancements</option><option value="c">Core traits only</option><option value="a">Every theme</option></select></label><div id="abres"></div></details>'+area('Other traits (your own)','traits',3)+'</section>';
  h+=trainHtml();
  h+='<section><h2>Dice log</h2><div id="dicelog">'+diceLogHtml()+'</div><div class="row"><button data-cl="1">Clear log</button><button data-pr="1">Print sheet</button></div></section>';
  h+=vehHtml();h+=extraHtml(th);h+='<section id="sec-gear"><h2>Gear</h2><label class="f"><span>Add a weapon or shield</span><span class="row">'+sel('wp',WP,'','Choose from the book')+'<button data-aw="1">Add</button></span></label>'+'<div id="wl"></div><p id="wr" class="res" aria-live="polite" hidden></p>'+area('Other weapons or notes','weapons',3)+'<h2>Carried items</h2><div id="eql"></div><div class="row"><input id="eqn" type="text" placeholder="Item" style="flex:2"><select id="eqs" style="flex:1"><option value="1">Light (1)</option><option value="3">Medium (3)</option><option value="6">Heavy (6)</option><option value="0">None (0)</option></select><input id="eqq" type="number" inputmode="numeric" value="1" style="width:4rem"><button data-eqa="1">Add</button></div>'+area('Other equipment notes','gear',4)+fld('Money','money')+area('Notes','notes',10)+'</section>';
  $('#sheet').innerHTML=h;$('#theme').value=th;$('#modsel').value=cur.mod||'';$('#tie').value=TIE()?'s':'f';if($('#abs')&&cur.mod==='enh')$('#abs').value='e';if($('#abs')&&cur.mod==='super')$('#abs').value='p';if($('#abs')&&(cur.mod==='magic'||cur.mod==='force'))$('#abs').value=(cur.mod==='force'?'f':'s');window._wp=WP;window._bb=bb;awCl();document.body.classList.toggle('pv',awLS('aw-pv')==='1');if(!keep)scrollTo(0,0);refresh();paintNextUp();renderAb();renderRes();renderWl();renderEq();
}
function mxOf(a){var t=/Tier \d\s—/.test(a.txt)?(a.txt.match(/Tier \d\s—/g)||[]).length:(a.txt.match(/^Rank \d/mg)||[]).length;return t||1}
function renderAb(){var h='';cur.abr=cur.abr||{};cur.ab.forEach(function(id){var a=BY[id];if(!a)return;var m=[a.cat,a.ranked&&a.ranked!=='No'?'Ranked: '+a.ranked:'',a.pre&&a.pre!=='None'?'Prerequisite: '+a.pre:''].concat(Object.keys(a.x).map(function(k){return k+': '+a.x[k]})).filter(Boolean).join(' · ');
  var tier=/Tier \d\s—/.test(a.txt),T0=tier?a.txt.replace(/\s*(Tier \d\s—)/g,'\n$1'):a.txt,mx=(T0.match(/^(?:Rank|Tier) \d/mg)||[]).length,rk=cur.abr[id]||1,rs=mx>1?'<div class="row"><span class="an">Your '+(tier?'Tier':'rank')+'</span><div class="st"><button data-ra="'+id+'" data-d="-1">−</button><b>'+rk+'</b><button data-ra="'+id+'" data-d="1">+</button></div></div>':'';
  var tx=T0.split('\n').map(function(l){var q=l.match(/^(?:Rank|Tier) (\d)/);return q&&mx>1&&+q[1]===rk?'<mark>'+esc(l)+'</mark>':esc(l)}).join('\n');
  h+='<details class="ab"><summary>'+esc(displayName(a))+(mx>1?' ('+(tier?'Tier':'rank')+' '+rk+')':'')+' <span class="meta">'+esc(a.id)+'</span> <span class="over" data-pws="'+id+'"></span></summary><p class="meta">'+esc(m)+'</p><p data-pw="'+id+'"></p>'+rs+(tier&&rk>3?'<p class="meta over">Over Channel: Tier '+rk+' costs '+(rk-3)+' Fatigue each time you use it.</p><button data-oc="'+id+'">Use at this Tier (+'+(rk-3)+' Fatigue)</button>':'')+'<p class="tx">'+tx+'</p>'+(a.a?'<button data-rb="'+a.a+'">Open in rulebook</button> ':'')+'<button class="del" data-ar="'+a.id+'">Remove</button></details>'});
  var allow=allowCh(),used=usedCh(),left=Math.max(0,allow-used);
  $('#abl').innerHTML='<p class="meta">'+used+' general trait'+(used===1?'':'s')+' chosen · '+left+' of '+allow+' remaining (level − 1, plus any extra trait your race grants). You can select traits at any time while slots remain.</p>'+racialHtml()+h;updPre()}
function renderRes(){var q=($('#abq').value||'').toLowerCase().trim(),mode=($('#abs')&&$('#abs').value)||'t',h='',n=0,lim=q?120:80;
  var list=D.abil.filter(function(a){
    if(cur.ab.indexOf(a.id)>-1&&!/Tier \d\s—/.test(a.txt||''))return false;
    // Free-text search always scans the full database (every trait, spell, Force power, superpower)
    if(q)return searchBlob(a).indexOf(q)>-1;
    if(mode==='a')return true;
    if(mode==='t')return inTh(a);
    if(mode==='s')return isPower(a)&&powerKind(a)!=='super'&&(inTh(a)||FORCE_ALIAS[a.id]);
    if(mode==='f')return !!(FORCE_ALIAS[a.id]||(isPower(a)&&/Star Wars/i.test(a.used||'')));
    if(mode==='p')return isPower(a)&&powerKind(a)==='super';
    if(mode==='e')return isPower(a)&&powerKind(a)==='enh';
    if(mode==='c')return /Core Trait/i.test(a.cat||'');
    return inTh(a);
  });
  if(mode==='t'&&(cur.mod==='magic'||cur.mod==='force'||cur.mod==='super'||cur.mod==='enh')&&!q){
    list.sort(function(a,b){return (isPower(a)?0:1)-(isPower(b)?0:1)});
  }
  if(mode==='f'&&!q){
    list.sort(function(a,b){var an=(forceNames(a)[0]||a.n),bn=(forceNames(b)[0]||b.n);return an<bn?-1:an>bn?1:0});
  }
  list.forEach(function(a){if(n>=lim)return;n++;var pr=preState(a),label=displayName(a);h+='<button class="pk" data-ab="'+a.id+'"><strong>'+esc(label)+(cur.ab.indexOf(a.id)>-1?' (raise Tier)':'')+(pr.s==='no'?' ⚠':'')+'</strong><span class="meta">'+esc(a.id+' · '+a.cat+(pr.req?' · Requires: '+pr.req:'')+(pr.s==='no'?' · NOT MET':pr.s==='?'?' · check manually':''))+'</span></button>'});
  $('#abres').innerHTML=(h||'<p class="meta">No matches. Clear filters or try another search (e.g. “force push”, “telekinesis”, “choke”).</p>')+(n>=lim?'<p class="meta">Showing the first '+lim+'. Type more of the name to narrow.</p>':'')}
function SHL(th){return D.armour.filter(function(x){return x.t===th&&x.kind==='shield'})}
function pick(p,v){
  var th=cur.theme,i=v===''?-1:+v,keep=function(){save();open(cur.id,true)};
  if(p==='theme'){cur.theme=v;cur.mod='';cur.mpAuto=true;save();open(cur.id,true);paintNextUp();return}
  if(p==='rbs'){window._rbm='';if(cur.rb&&cur[cur.rb]>0)cur[cur.rb]--;cur.rb='';if(v&&cur[v]<4){cur[v]++;cur.rb=v}else if(v)window._rbm=v+' is already at Rank 4.';return keep()}
  if(p==='period'){cur.period=v;return keep()}
  if(p==='frm'){cur.form=v;return keep()}
  if(p==='al'){cur.al=Math.max(-3,Math.min(3,+v||0));return keep()}
  if(p==='mod'){var valid=th==='fan'?['','magic']:th==='mod'?['','super','enh']:['','force'];cur.mod=valid.indexOf(v)>-1?v:'';cur.mpAuto=true;return keep()}
  if(p==='prf'){var pf=profs()[i];if(pf){cur.prof=pf.n;cur.ar=Math.min(8,pf.ar);cur.pen=pf.pen;cur.bulk=pf.bulk;cur.dur=2}return keep()}
  if(p==='shd'){var sh=SHL(th)[i];cur.shName=sh?sh.n:'';cur.shMod=sh?({Light:1,Medium:2,Heavy:3}[sh.prof.split(' ')[0]]||0):0;return keep()}
  if(p==='race'&&i>-1){var r=D.races.filter(function(x){return x.t===th})[i];cur.race=r.n;if(cur.rb&&cur[cur.rb]>0)cur[cur.rb]--;cur.rb='';window._rbm='';
    var m=null;r.stats.forEach(function(x){var q=x.match(/^Rank 1 in (.+?) ability/i);if(q&&!m)m=q[1]});
    if(m){cur.raceBonus=1;var f=A.filter(function(a){return new RegExp('\\b'+a+'\\b','i').test(m)})[0];if(f){if(cur[f]<4){cur[f]++;cur.rb=f}else window._rbm=f+' is already at Rank 4.'}else window._rbm='Choose where your racial bonus rank goes.'}else cur.raceBonus=0;keep()}
  if(p==='bg'&&i>-1){cur.bg=D.bgs.filter(function(x){return x.t===th})[i].n;keep()}
  if(p==='arm'&&i>-1){var a=D.armour.filter(function(x){return x.t===th&&x.kind==='armour'})[i];cur.armName=a.n;cur.ar=Math.min(8,a.ar);cur.pen=a.pen;cur.prof=a.prof;cur.bulk=a.bulk;cur.dur=2;keep()}
}
function refresh(){paintNextUp();if(cur.hpf&&cur.hp!==hpMax()){cur.hp=hpMax();save()}updCd();var ma=(cur.mod==='magic'||cur.mod==='force')?100+50*Math.max(0,(+cur.level||1)-1):null;if(ma!==null&&cur.mpAuto!==false&&cur.mpMax!==ma){var wf=cur.mp>=cur.mpMax;cur.mpMax=ma;if(wf||!cur.mp)cur.mp=ma;save()}var im=document.querySelector('[data-f=mpMax]');if(im&&document.activeElement!==im)im.value=cur.mpMax;updAr();updChk();updX();var fo=cur.mod==='force',mg=cur.mod==='magic'||fo,ms=$('#mpsec');if(ms)ms.hidden=!mg;if($('#mgh')){$('#mgh').textContent=fo?'The Force':'Magic';$('#mpl').textContent=fo?'Force points':'Magic points';$('#mdl').textContent=fo?'Force DS':'Magic DS';$('#mnote').textContent=MODN[cur.mod]||'';var aw=$('#alw');if(aw){aw.hidden=!mg;if(mg){var pn=fo?['Dark','Light']:['Demonic','Angelic'];$('#all').textContent='Alignment ('+pn[0]+' to '+pn[1]+')';var sl=$('#alsel');if(!sl.options.length){for(var q=-3;q<=3;q++){var op=document.createElement('option');op.value=q;op.textContent=q===0?'Neutral':(q<0?pn[0]+' '+(-q):pn[1]+' '+q);sl.appendChild(op)}}sl.value=String(cur.al||0);$('#aln').textContent='At 2 or more on a side you cannot use the opposing side\u2019s powers. At 3 you gain +5 to that side\u2019s power rolls and +2 to '+(fo?'Force':'Magic')+' DS.'}}}
  var sp=0;A.forEach(function(a){sp+=+cur[a]||0;$('#v-'+a).textContent=cur[a];$('#d-'+a).textContent=cur.wounds?(dn(eff(a))+' (wounded)'):dn(cur[a])});
  var tot=10+(+cur.raceBonus||0)+Math.max(0,(+cur.level||1)-1);
  $('#rk').textContent='Ranks spent '+sp+' of '+tot+'. Max Rank 4.';$('#rk').className='meta'+(sp>tot?' over':'');
  var hm=hpMax();if($('#abres')&&$('#abq'))renderRes();updPre();$('#v-hp').textContent=cur.hp;$('#hb').textContent=hBonus()?'Healthy adds +'+hBonus()+' to max HP (your Health die size, plus 1 for every level after 1).':'';$('#zr').textContent=cur.dead?'DEAD. Use Clear Dead only if the GM rules otherwise.':cur.hp===0?'At 0 HP: roll a d6 three times. Above 3 passes, below 3 fails, a 3 rerolls. More passes: back up on 1 HP or more. More fails: death. If attacked at 0 HP you take 2 Wounds, and damage beyond your max HP kills you regardless.':'';$('#hm').textContent='of '+hm;
  [1,2,3].forEach(function(n){$('#w'+n).className=cur.wounds>=n?'on':''});
  $('#wn').textContent=cur.wounds?'Wounds lower every attribute by '+cur.wounds+' rank'+(cur.wounds>1?'s':'')+'. A fourth Wound is death.':'Spend a Wound to turn a hit into 0 damage.';
  $('#v-fatigue').textContent=cur.fatigue;$('#fx').textContent=((+cur.fatigue||0)>=6?'DEAD. ':'')+(FAT[cur.fatigue]||'');$('#fx').className='meta'+((+cur.fatigue||0)>=5?' over':'');var rc=D.races.filter(function(x){return x.t===cur.theme&&x.n===cur.race})[0],sz=rc?(rc.stats.join(' ').match(/Size:\s*(\w+)/)||[0,'Medium'])[1]:'Medium',ac=D.armour.filter(function(x){return x.t===cur.theme&&x.n===cur.armName})[0],bk=bulkNow(),sp=Math.max(0.5,(/Large/i.test(sz)?2:1)-0.5*bk);if((+cur.fatigue||0)>=2)sp=Math.max(0.5,sp/2);if((+cur.fatigue||0)>=5)sp=0;$('#spd').textContent='Calculated Speed: '+sp+' zone'+(sp===1?'':'s')+' ('+sz+(bk?', armour Bulk '+bk:'')+((+cur.fatigue||0)>=5?', Fatigue 5: no movement':(+cur.fatigue||0)>=2?', Fatigue halves it':'')+').';
  $('#cd').textContent=12+eff('Agility')-(+cur.pen||0)+(+cur.shMod||0);
  $('#mds').textContent=10+Math.max(eff('Senses'),eff('Presence'))+(Math.abs(+cur.al||0)===3&&(cur.mod==='magic'||cur.mod==='force')?2:0);
  var c=carried(),cap=eff('Brawn')*5;$('#cw').textContent='Carrying '+c.t+' of '+cap+(c.t>cap?'. Over by '+(c.t-cap)+'.':'.')+' (weapons '+c.w+', shield '+c.s+', items '+c.i+', other '+c.o+'.) Light 1, Medium 3, Heavy 6. Worn armour adds no carried weight: its Bulk already reduces Speed.';$('#cw').className='meta'+(c.t>cap?' over':'');
  $('#v-mp').textContent=cur.mp;$('#mm').textContent='of '+(+cur.mpMax||0);
  $('#lr').textContent='A light rest returns '+Math.max(cur.Senses,cur.Presence)*10+' magic points.';
}
function save(){cur.upd=Date.now();db[cur.id]=cur;put()}
function lim(k){if(k==='dur')return[0,2];if(k==='hp')return[0,hpMax()];if(k==='mp')return[0,Math.max(0,+cur.mpMax||0)];if(k==='fatigue')return[0,6];return[0,4]}
function defA(p){p=p||'';if(/Siege/.test(p))return eff('Senses')>eff('Agility')?'Senses':'Agility';if(/Ranged/.test(p))return /Heavy/.test(p)?'Senses':'Agility';if(/Heavy/.test(p))return 'Brawn';return eff('Brawn')>eff('Agility')?'Brawn':'Agility'}
function renderWl(){var h='';(cur.wl||[]).forEach(function(w,i){h+='<div class="wrow"><strong>'+esc(w.n)+'</strong> <span class="meta">'+esc(w.p+(w.d?' · damage '+w.d:''))+'</span><div class="row"><select data-wa="'+i+'">'+A.map(function(a){return '<option'+(a===w.a?' selected':'')+'>'+a+'</option>'}).join('')+'</select><input data-wb="'+i+'" type="number" inputmode="numeric" placeholder="Bonus" value="'+(w.b||'')+'" style="width:5.5rem"><input data-wc="'+i+'" type="number" inputmode="numeric" placeholder="Dmg +" value="'+(w.c||'')+'" style="width:5rem"><button data-at="'+i+'">Attack</button><button class="del" data-wd="'+i+'">Remove</button></div>'+upHtml('w',i)+'</div>'});$('#wl').innerHTML=h}
function attack(i){var w=cur.wl[i],r=$('#wr');r.hidden=false;
  if(/Thrown/.test(w.p)){r.textContent=w.n+' ('+w.p+'): no attack roll. The target saves against the DS in the profile (12-14). Fail: full effect'+(w.d?', damage '+w.d:'')+'. Pass: half damage or no effect.';return}
  var e=eff(w.a),b=(+w.b||0)+bonusAll()+upA(w),fx=$('#tfx').value,vr=$('#tvr').value,m=fm($('#adv').value,'all'),auto=fx==='p';
  if(fx==='s'||fx==='g')m=m==='d'?'n':'a';
  var x=one(e),y=m==='n'?null:one(e),p=x,tg=+$('#tgt').value||0,ig=/Light (Melee|Ranged)/.test(w.p),ar=ig?0:Math.max(0,Math.min(8,(+$('#tar').value||0)-upP(w)));
  if(y)p=m==='a'?(y.v>x.v?y:x):(y.v<x.v?y:x);
  var dm=(parseInt((String(w.d).match(/\d+/)||[0])[0],10)||0)+(+w.c||0)+upD(w),n10=p.v===99,n1=p.v===-1&&!auto,tot=p.v+b,hit=auto||n10||(!n1&&(tg?(tot>tg||(tot===tg&&TIE())):null)),crit=n10||auto||(fx==='g'&&hit!==false);
  var o=w.n+' ('+w.a+'): '+(n1?'natural 1. Miss.':n10?'natural 10. Hit, critical.':auto?'Automatic hit, critical (the target cannot defend).':p.t+(b?' + '+b:'')+' = '+tot+'.'+(tg?(hit?' Hits CD '+tg+'.':' Misses CD '+tg+'.'):' Hits if it beats the target\'s Combat Defence.'));
  if(!n1&&hit!==false){var dg=crit?dm*2:(vr==='v'?dm*2:dm);if(vr==='r')dg=Math.ceil(dg/2);if(vr==='i')dg=0;var f=dg?fl(dg,ar):0;
    o+=(fx==='g'&&!n10&&!auto?' Critical if it hits.':'')+' Damage '+f+(ar&&dg?' ('+dg+' less Armour '+ar+', minimum half)':'')+(vr==='i'?' (immune)':vr==='r'?' (resistant: halved)':vr==='v'&&!crit?' (vulnerable: critical damage)':'')+', plus any trait bonuses not entered.'}
  if(w.u&&w.u.t)o+=' Upgrade: '+upSum(w.u)+'.'+(w.u.t==='Rider'&&upN(w.u)>=3&&crit?' Critical hit: the target gains an Effect.':'');if(y)o+=' ('+(m==='a'?'Advantage':'Disadvantage')+')';if((+cur.fatigue||0)>=3)o+=' Fatigue gives Disadvantage on all rolls.';
  if(ig&&(+$('#tar').value||0)>0)o+=' Light weapons have the Ignore tag, so Armour Rating does not apply.';r.textContent=o;logRoll(o);var dl=$('#dicelog');if(dl)dl.innerHTML=diceLogHtml()}
function fm(m,k){var f=+cur.fatigue||0,u=$('#untr')&&$('#untr').checked;return(u||(k==='ab'?f>=1:f>=3))?(m==='a'?'n':'d'):m}
function fl(d,a){return Math.max(Math.ceil(d/2),d-a)}
function one(e){var r=Math.ceil(Math.random()*10);if(r===10)return{v:99,t:'natural 10'};if(r===1)return{v:-1,t:'natural 1'};var s=e?Math.ceil(Math.random()*DIE[e]):0;return{v:r+s,t:'d10 '+r+(e?' + '+dn(e)+' '+s:'')}}
function roll(a){var e=eff(a),b=bonusAll(),m=fm($('#adv').value,'ab'),x=one(e),y=m==='n'?null:one(e),p=x,tg=+$('#tgt').value||0;
  if(y)p=m==='a'?(y.v>x.v?y:x):(y.v<x.v?y:x);
  var nt=p.v===99?10:p.v===-1?1:0,tot=p.v+b,o=a+': '+(nt===10?'natural 10.':nt===1?'natural 1.':p.t+(b?' + bonus '+b:'')+' = '+tot+'.');
  o+=verdict(tot,tg,nt)||(nt===10?' Success.':nt===1?' Failure.':'');
  if(y)o+=' ('+(m==='a'?'Advantage':'Disadvantage')+': rolled '+x.t+' and '+y.t+'.)';
  var cd=cur.cond||{};if(cd.Poisoned&&a==='Health')o+=' Poisoned: you fail Health rolls not to do with the poison.';if((cd.Blinded||cd.Deafened)&&a==='Senses')o+=' Blinded or Deafened: you fail Senses checks for that sense.';
  $('#rr').textContent=o;logRoll(o);var dl=$('#dicelog');if(dl)dl.innerHTML=diceLogHtml()}
document.addEventListener('click',function(e){
  var t=e.target.closest('button,label.btn');if(!t)return;
  if(t.id==='new'){var c=mk();db[c.id]=c;put();open(c.id)}
  else if(t.dataset.o)open(t.dataset.o);
  else if(t.dataset.x){var c2=db[t.dataset.x];if(confirm('Delete '+(c2.name||'this character')+'? You can restore it from Recently deleted for 30 days.')){var tr=getT();c2.del=Date.now();tr[c2.id]=c2;setT(tr);delete db[t.dataset.x];put();listView()}}
  else if(t.id==='back'){listView()}
  else if(t.dataset.s){var k=t.dataset.s;if(k==='hp')cur.hpf=false;var full=cur.hp===hpMax(),l=lim(k),v=(+cur[k]||0)+(+t.dataset.d);cur[k]=Math.max(l[0],Math.min(l[1],v));if((k==='Health'&&full)||cur.hp>hpMax())cur.hp=hpMax();save();refresh()}
  else if(t.dataset.vw&&cur&&cur.veh){var vn=+t.dataset.vw;cur.veh.w=(+cur.veh.w||0)===vn?vn-1:vn;save();open(cur.id,true)}
  else if(t.dataset.w){var n=+t.dataset.w;cur.wounds=cur.wounds===n?n-1:n;save();refresh()}
  else if(t.dataset.trs&&cur){var nm=($('#trn').value||'').trim();if(!nm){$('#trm').textContent='Type what you are learning first.';return}(cur.train=cur.train||[]).push({n:nm.slice(0,60),k:$('#trt').value,r:'s',p:0,a:0,pen:$('#tra').value});save();open(cur.id,true)}
  else if(t.dataset.trq&&cur){var nm2=($('#trn').value||'').trim(),pa=$('#trp').value;if(!nm2){$('#trm').textContent='Type what you are learning first.';return}if((+cur[pa]||0)<2){$('#trm').textContent=pa+' is at rank '+(+cur[pa]||0)+' and cannot go lower. Pick another attribute.';return}if(!confirm('Quick training permanently lowers '+pa+' by 1 rank. Continue?'))return;cur[pa]=(+cur[pa]||0)-1;(cur.train=cur.train||[]).push({n:nm2.slice(0,60),k:$('#trt').value,r:'q',p:3,a:0,pen:pa});save();open(cur.id,true)}
  else if(t.dataset.trr&&cur){var tx=(cur.train||[])[+t.dataset.trr];if(tx&&tx.r==='s'&&tx.p<3){var at2=tx.pen||'Smarts',ds=(TRK[tx.k]||TRK.t)[1],e5=eff(at2),r5=Math.ceil(Math.random()*10),s5=e5?Math.ceil(Math.random()*DIE[e5]):0,t5=r5+s5+bonusAll(),sc=r5===10||(r5!==1&&(t5>ds||(t5===ds&&TIE()))),gain=sc?1:(t5<=ds-6?1:0);tx.a=(+tx.a||0)+1;tx.p=Math.min(3,tx.p+gain);var o5='Training '+tx.n+' ('+at2+'): d10 '+r5+(e5?' + '+dn(e5)+' '+s5:'')+(bonusAll()?' + '+bonusAll():'')+' = '+t5+' against DS '+ds+'. '+(sc?'Success: +1 Progress.':gain?'Failed, but it was far enough off to teach you something: +1 Progress.':'No Progress this week.')+' Progress '+tx.p+'/3.'+(tx.p>=3?' Training complete. Your sheet now shows what you have learned.':'');logRoll(o5);save();open(cur.id,true);var m5=$('#trm');if(m5)m5.textContent=o5}}
  else if(t.dataset.trd&&cur){if(confirm('Remove this training? A permanent rank lost to quick training is not given back.')){cur.train.splice(+t.dataset.trd,1);save();open(cur.id,true)}}
  else if(t.dataset.r)roll(t.dataset.r);
  else if(t.dataset.rs){var tt=getT(),rc=tt[t.dataset.rs];if(rc){delete rc.del;db[rc.id]=rc;delete tt[rc.id];setT(tt);put();listView()}}
  else if(t.dataset.df){if(confirm('Delete this character for good?')){var t3=getT();delete t3[t.dataset.df];setT(t3);listView()}}
  else if(t.dataset.dm){cur.hpf=false;var n=Math.abs(+$('#dmg').value||0);cur.hp=Math.max(0,Math.min(hpMax(),cur.hp+n*(+t.dataset.dm)));$('#dmg').value='';save();refresh()}
  else if(t.dataset.cr){var sy=$('#crs').value,cf=CRF[sy],lv=+$('#crl').value,at=$('#cra').value,e3=eff(at),r1=Math.ceil(Math.random()*10),s1=e3?Math.ceil(Math.random()*DIE[e3]):0,tot=r1+s1+bonusAll(),n10=r1===10,n1=r1===1,pass=function(d){return n10||(!n1&&(tot>d||(tot===d&&TIE())))},o3=cf.n+' ('+at+'): d10 '+r1+(e3?' + '+dn(e3)+' '+s1:'')+(bonusAll()?' + '+bonusAll():'')+' = '+tot+'. ';
    if(sy==='ench'||sy==='spell'){var lv2=-1;for(var q=0;q<3;q++)if(pass(cf.ds[q]))lv2=q;o3+=lv2<0?'Failed: below DS '+cf.ds[0]+'.':'Reached '+['Easy','Standard','Hard'][lv2]+' (DS '+cf.ds[lv2]+'): '+cf.tb[lv2]+'.'}else{o3+=pass(cf.ds[lv])?'Success against DS '+cf.ds[lv]+'.'+(cf.tb?' Result: '+cf.tb[lv]+'.':''):'Failed against DS '+cf.ds[lv]+'.'}
    $('#cro').textContent=o3;logRoll(o3);var dl=$('#dicelog');if(dl)dl.innerHTML=diceLogHtml()}
  else if(t.dataset.sm){var sm=$('#smn').value,c=SUM[sm],l=+cur.level||1,st;try{st=JSON.parse(localStorage.getItem('aw-track-v1'))||{round:1,turn:0,list:[]}}catch(x){st={round:1,turn:0,list:[]}}st.list.push({id:'s'+Date.now().toString(36),n:sm+' (summon of '+(cur.name||'player')+')',hp:c.hp+l,max:c.hp+l,cd:c.cd+l,ar:c.ar,atk:0,die:dn(eff('Presence')),dmg:c.dm+l,wu:'',sp:c.x+'. Speed '+c.sp+'.'});try{localStorage.setItem('aw-track-v1',JSON.stringify(st));$('#smi').textContent=sm+' added to the GM tracker.'}catch(x){$('#smi').textContent='Could not save to the tracker (storage blocked).'}}
  else if(t.dataset.cx){finishCreation()}
  else if(t.dataset.cl){try{localStorage.removeItem('aw-dice-log')}catch(e){}var dl=$('#dicelog');if(dl)dl.innerHTML=diceLogHtml()}
  else if(t.dataset.pr){printSheet()}
  else if(t.dataset.ad){var li=LADDER.indexOf(cur.prof);if(li>0){var pf2=profs().filter(function(x){return x.n===LADDER[li-1]})[0];cur.prof=pf2.n;cur.ar=Math.min(8,pf2.ar);cur.pen=pf2.pen;cur.bulk=pf2.bulk;cur.dur=2;save();open(cur.id,true);$('#drm').textContent='Armour dropped to '+pf2.n+'. Durability starts again at 2 (assumption).'}else{$('#drm').textContent=/Powered/.test(cur.prof||'')?'Powered armour has no lower tier in the book. The GM decides.':'There is no lower tier than this.'}}
  else if(t.dataset.ac){var ty=$('#cty').value,mt=matOf(),msg;if(mt==='none')msg='You are not wearing armour.';else if(ty==='Piercing'){if(mt==='powered')msg='A Piercing critical ignores Powered armour.';else{cur.dur=0;msg='A Piercing critical sets your armour to durability 0.'}}else if((ty==='Crushing'&&mt==='metal')||(ty==='Slashing'&&mt==='non-metal')){cur.dur=0;msg='A '+ty+' critical sets your '+mt+' armour to durability 0 and lowers its tier-drop threshold by 2.'}else msg='A '+ty+' critical does nothing special to '+mt+' armour.';save();updAr();$('#drm').textContent=msg}
  else if(t.dataset.wi){if(cur.wounds>=3){cur.dead=true;$('#dr').textContent='A fourth Wound is death.'}else{cur.wounds++;$('#dr').textContent='Wound taken: the hit does 0 damage. You now have '+cur.wounds+' Wound'+(cur.wounds>1?'s':'')+'.'}save();refresh()}
  else if(t.dataset.dr){var ps2=0,fl2=0,rl=[];while(ps2+fl2<3){var d6=Math.ceil(Math.random()*6);rl.push(d6);if(d6>3)ps2++;else if(d6<3)fl2++}
    if(ps2>fl2){cur.hp=Math.max(cur.hp,1);cur.hpf=false;cur.dead=false;$('#dr').textContent='Death Rolls '+rl.join(', ')+': '+ps2+' passes, '+fl2+' fails. You are back up on 1 HP or more (the GM decides how many).'}else{cur.dead=true;$('#dr').textContent='Death Rolls '+rl.join(', ')+': '+ps2+' passes, '+fl2+' fails. You die.'}save();refresh()}
  else if(t.dataset.hd){cur.wounds=Math.min(3,cur.wounds+2);var over=cur.wounds>=3;$('#dr').textContent='Attacked while down: 2 Wounds'+(over?' (the limit is 3, so another would be death)':'')+'. If the damage is more than your max HP, you die regardless of the Death Rolls.';save();refresh()}
  else if(t.dataset.rv){cur.dead=false;save();refresh()}
  else if(t.dataset.ct){var at=$('#cta').value,e2=eff(at),r1=Math.ceil(Math.random()*10),s1=e2?Math.ceil(Math.random()*DIE[e2]):0,mine=r1+s1+bonusAll(),r2=Math.ceil(Math.random()*10),theirs=r2+(+$('#ob').value||0),res=mine>theirs?'You win.':mine<theirs?'The opponent wins.':(TIE()?'Tie: you win (table rule).':'Tie: the opponent wins (table rule).');$('#rr').textContent='Contested '+at+': you rolled d10 '+r1+(e2?' + '+dn(e2)+' '+s1:'')+(bonusAll()?' + '+bonusAll():'')+' = '+mine+'; the opponent rolled d10 '+r2+(+$('#ob').value?' + '+(+$('#ob').value):'')+' = '+theirs+'. '+res}
  else if(t.dataset.eqa){var nm=($('#eqn').value||'').trim();if(nm){(cur.eq=cur.eq||[]).push({n:nm.slice(0,80),w:+$('#eqs').value,q:Math.max(1,Math.min(99,+$('#eqq').value||1))});$('#eqn').value='';save();renderEq();refresh()}}
  else if(t.dataset.eqd){cur.eq.splice(+t.dataset.eqd,1);save();renderEq();refresh()}
  else if(t.dataset.at)attack(+t.dataset.at)
  else if(t.dataset.rt){var k=t.dataset.rt,mg=Math.max(cur.Senses,cur.Presence)*10,ot=[],mx=+cur.mpMax||0;
    if(mx>0){var nm=Math.min(mx,cur.mp+mg);ot.push('+'+(nm-cur.mp)+' magic points ('+nm+'/'+mx+')');cur.mp=nm}
    if(k!=='l'){var hm=hpMax(),nh=Math.min(hm,cur.hp+cur.Health);ot.push('+'+(nh-cur.hp)+' HP ('+nh+'/'+hm+')');cur.hp=nh}
    if(k==='f'&&(+cur.fatigue||0)>0){cur.fatigue--;ot.push('−1 Fatigue ('+cur.fatigue+' left)')}
    save();refresh();$('#rt').textContent=({l:'Light rest, 1 hour',m:'Middle rest, 4 hours',f:'Full rest, 8 hours'})[k]+': '+(ot.join(', ')||'nothing to restore')+'. Rests remove most effects.'+(k==='f'?' Also heal 2 injuries (not tracked on this sheet).':'')+(cur.wounds?' Wounds are not healed by resting. Use a potion or surgery, then a full rest.':'')}
  else if(t.dataset.wd){cur.wl.splice(+t.dataset.wd,1);save();renderWl();refresh()}
  else if(t.dataset.ra){var id2=t.dataset.ra,mx2=mxOf(BY[id2]);cur.abr[id2]=Math.max(1,Math.min(mx2,(cur.abr[id2]||1)+(+t.dataset.d)));save();renderAb()}
  else if(t.dataset.lv){if(confirm('Level up to '+((+cur.level||1)+1)+'?')){var fullL=cur.hp===hpMax();cur.level=(+cur.level||1)+1;if(fullL)cur.hp=hpMax();var mp=+cur.mpMax>0;if(mp)cur.mpMax=+cur.mpMax+50;cur.pend={a:1,t:1};save();open(cur.id,true);var rlab=cur.mod==='force'?'Force points':(cur.mod==='magic'?'Magic points':'');$('#lvm').textContent=mp&&rlab?rlab+' max is now '+cur.mpMax+'.':'';scrollTo(0,0)}}
  else if(t.dataset.la){var at=$('#lsel').value;if(at&&cur[at]<4){cur[at]++;cur.pend.a=0;save();refresh();updLvp()}}
  else if(t.dataset.pv){var on=awLS('aw-pv')==='1';awLS('aw-pv',on?'0':'1');document.body.classList.toggle('pv',!on);t.textContent=on?'Play view':'Back to full sheet';t.setAttribute('aria-pressed',String(!on));t.nextElementSibling.textContent=on?'Hide set-up sections while you play.':'Showing only what you need at the table.';scrollTo(0,0)}
  else if(t.dataset.lt){var ad=$('#addtr');if(ad){ad.open=true;awOpen(ad)}var q2=$('#abq');q2.scrollIntoView({block:'center'});q2.focus()}
  else if(t.dataset.ld){cur.pend=null;save();updLvp()}
  else if(t.dataset.dp){var o=JSON.parse(JSON.stringify(db[t.dataset.dp]));o.id=mk().id;o.name=(o.name||'Unnamed character')+' (copy)';o.upd=Date.now();db[o.id]=o;put();listView()}
  else if(t.dataset.sh){var c4=db[t.dataset.sh],ob={};ob[c4.id]=c4;var f=new File([JSON.stringify(ob)],(c4.name||'character').replace(/\W+/g,'-')+'.json',{type:'application/json'});
    if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:c4.name||'After World character'}).catch(function(){});
    else{var a2=document.createElement('a');a2.href=URL.createObjectURL(f);a2.download=f.name;document.body.appendChild(a2);a2.click();a2.remove()}}
  else if(t.dataset.rb){parent.postMessage({aw:'rule',hash:t.dataset.rb},location.origin)}
  else if(t.dataset.ab&&cur.ab.indexOf(t.dataset.ab)>-1&&/Tier \d\s—/.test(BY[t.dataset.ab].txt)){var ta=BY[t.dataset.ab],mxt=mxOf(ta);cur.abr=cur.abr||{};cur.abr[ta.id]=Math.min(mxt,(cur.abr[ta.id]||1)+1);if(cur.pend&&cur.pend.t)cur.pend.t=0;save();renderAb();renderRes();updLvp()}
  else if(t.dataset.oc){var t2=cur.abr[t.dataset.oc]||1;cur.fatigue=Math.min(6,(+cur.fatigue||0)+Math.max(0,t2-3));save();refresh()}
  else if(t.dataset.ab){var allow=allowCh();var isP=/^(US|AS|DS|SP|EN)-/.test(t.dataset.ab),slotOpen=isP&&slotsFilled()<2;if(!slotOpen&&usedCh()>=allow){alert('You have already used all '+allow+' trait or power choices for level '+cur.level+' (level − 1, plus any extra trait your race grants). Your 2 starting slots, racial traits and tier increases on existing powers are separate.');return}var ps=preState(BY[t.dataset.ab]);if(ps.s==='no'&&!confirm('Prerequisite not met: '+ps.bad+'. Add it anyway?'))return;var fullH=cur.hp===hpMax();cur.ab.push(t.dataset.ab);if(fullH)cur.hp=hpMax();if(cur.pend&&cur.pend.t)cur.pend.t=0;save();refresh();renderAb();renderRes();updLvp()}
  else if(t.dataset.ar){cur.ab=cur.ab.filter(function(x){return x!==t.dataset.ar});if(cur.hp>hpMax())cur.hp=hpMax();save();refresh();renderAb();renderRes()}
  else if(t.dataset.aw){var w=window._wp[+$('#wp').value];if(w){(cur.wl=cur.wl||[]).push({n:w.n,p:w.p,d:w.d,a:defA(w.p),b:0});save();renderWl();refresh()}}
  else if(t.dataset.kit&&window._bb){var eq=window._bb.info.filter(function(x){return /^Equipment/.test(x)})[0]||'',pe=cur.period&&X2.periods[cur.period]&&X2.periods[cur.period][window._bb.n];if(pe)eq='Equipment: '+pe;cur.gear=(cur.gear?cur.gear+'\n':'')+window._bb.n+' kit: '+eq.replace(/^Equipment:\s*/,'');save();open(cur.id,true)}
  else if(t.id==='exp'){var bl=new Blob([JSON.stringify(db,null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='after-world-characters.json';document.body.appendChild(a);a.click();a.remove()}
});
document.addEventListener('input',function(e){if(e.target.dataset&&e.target.dataset.uf==='n'&&cur){upSet(e.target);return}if(e.target.dataset&&e.target.dataset.vn&&cur){cur.veh=cur.veh||{n:'',nm:'',w:0};cur.veh.nm=e.target.value;save();return}if(e.target.id==='abq'&&cur)return renderRes();if(e.target.dataset&&e.target.dataset.wb&&cur){cur.wl[+e.target.dataset.wb].b=+e.target.value||0;save();return}if(e.target.dataset&&e.target.dataset.wc&&cur){cur.wl[+e.target.dataset.wc].c=+e.target.value||0;save();return}var f=e.target.dataset&&e.target.dataset.f;if(!f||!cur)return;
  cur[f]=e.target.type==='number'?(e.target.value===''?0:Number(e.target.value)):e.target.value;if(f==='ar')cur.ar=Math.max(0,Math.min(8,cur.ar));if(f==='mpMax')cur.mpAuto=false;
  if(f==='name')$('#ttl').textContent=cur.name||'Unnamed character';paintNextUp();
  save();refresh()});
document.addEventListener('change',function(e){var t=e.target;if(t.dataset&&t.dataset.uf&&cur){upSet(t);return}if(t.dataset&&t.dataset.rsw&&cur){cur.rswap=!!t.checked;save();open(cur.id,true);return}if(t.dataset&&t.dataset.vv&&cur){cur.veh=cur.veh||{n:'',nm:'',w:0};if(cur.veh.n!==t.value)cur.veh.w=0;cur.veh.n=t.value;save();open(cur.id,true);return}if(t.id==='tpre'){$('#tgt').value=t.value;$('#tpn').textContent=t.options[t.selectedIndex].dataset.n||'';return}if(t.id==='tie'){try{localStorage.setItem('aw-tie',t.value)}catch(x){}return}if(t.dataset&&t.dataset.aro&&cur){(cur.arOn=cur.arOn||{})[t.dataset.aro]=t.checked;save();refresh();return}if(t.dataset&&t.dataset.chg&&cur){cur.chg=t.checked;save();refresh();return}if(t.dataset&&t.dataset.cd&&cur){(cur.cond=cur.cond||{})[t.dataset.cd]=t.checked;save();refresh();return}if(t.dataset&&t.dataset.p&&cur){return pick(t.dataset.p,t.value)}if(t.dataset&&t.dataset.wa&&cur){cur.wl[+t.dataset.wa].a=t.value;save();return}if(t.id==='abs'&&cur)return renderRes();if(t.id!=='imp')return;var fl=e.target.files[0];if(!fl)return;if(fl.size>2e6){alert('That file is too large to be a characters export.');return}var rd=new FileReader();
  rd.onload=function(){try{var d=JSON.parse(rd.result);if(!d||typeof d!=='object'||Array.isArray(d))throw 0;if(typeof d.name==='string'&&d.id){var w0={};w0[d.id]=d;d=w0}
    var n=0,bad=0,ks=Object.keys(d).slice(0,200);ks.forEach(function(k){var c=cleanC(d[k]);if(c){db[c.id]=c;n++}else bad++});put();listView();alert('Imported '+n+' character'+(n===1?'':'s')+(bad?'. Skipped '+bad+' that were not valid.':'.'))}catch(x){alert('That file is not an After World characters export.')}};rd.readAsText(fl)});
load();
listView();
window.addEventListener('resize',function(){try{awHdr()}catch(e){}});
})();
(function(){var tm;function grow(t){if(!t.offsetParent)return;t.style.height='auto';t.style.height=Math.min(t.scrollHeight+6,3000)+'px'}
function all(){document.querySelectorAll('#sheet textarea').forEach(grow)}
document.addEventListener('input',function(e){if(e.target&&e.target.tagName==='TEXTAREA')grow(e.target)});
document.addEventListener('toggle',function(){setTimeout(all,0)},true);
window.addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(all,100)});
var sh=document.getElementById('sheet');if(sh)new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(all,30)}).observe(sh,{childList:true,subtree:true});
setTimeout(all,200)})();

