(function(){
var $=function(s){return document.querySelector(s)},X=window.GX={};
function ld(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){var w=document.getElementById('wn');if(w)w.hidden=false;return false}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function uid(){return 'x'+Date.now().toString(36)+Math.random().toString(36).slice(2,5)}
function S(id,arr,v){return '<select id="'+id+'">'+arr.map(function(a){return '<option value="'+a[0]+'"'+(String(a[0])===String(v)?' selected':'')+'>'+a[1]+'</option>'}).join('')+'</select>'}
var EK='aw-enc-v1',NKY='aw-notes-v1',enc=ld(EK,{}),ES={L:3,th:'fan',solo:false,enemy:0,count:1,items:[]},nt=ld(NKY,{log:[],notes:{},sessions:{},active:null}),LO={L:1,n:2,c:''},lootOut=null,pl=null,au=new Audio(),mcat='',mi=-1,lp=false;LO.s='fan';LO.t=0;
var TK='aw-enc-tmpl-v1';
function loadTmpl(){try{return JSON.parse(localStorage.getItem(TK)||'[]')}catch(e){return[]}}
function saveTmpl(a){try{localStorage.setItem(TK,JSON.stringify(a))}catch(e){}}
function pubShare(){try{var raw=localStorage.getItem('aw-track-v1')||'{}';localStorage.setItem('aw-share-v1',JSON.stringify({upd:Date.now(),track:JSON.parse(raw)}))}catch(e){}}

if(!nt.sessions)nt.sessions={};if(nt.active===undefined)nt.active=null;
var TH=[['fan','Fantasy'],['mod','Modern'],['sw','Star Wars']];
function enemyOptions(){return GM.E.map(function(e,i){return {e:e,i:i}}).filter(function(x){return x.e.t===ES.th})}
function enemyTotal(items){return items.reduce(function(n,x){return n+(+x.lv||0)*(+x.cnt||0)},0)}
function addEncounterEnemy(){var e=GM.E[ES.enemy];if(!e)return;var found=ES.items.find(function(x){return x.i===ES.enemy});if(found)found.cnt+=Math.max(1,ES.count);else ES.items.push({i:ES.enemy,cnt:Math.max(1,ES.count),n:e.n,lv:e.lv,t:e.t});}
function fillEnemy(e,count){for(var k=0;k<count;k++)GM.addT({n:e.n+(count>1?' '+(k+1):''),hp:GM.ehp(e),cd:e.cd,ar:e.ar,atk:e.atk,attacks:ES.solo?1:GM.eat(e),dmg:e.dmg,wu:e.wu,sp:e.sp,boss:/Boss/i.test(e.tags||''),lv:e.lv,lth:e.t,ls:e.lesser,tg:e.tags,bn:e.n})}

var PK='aw-pursuit-v1',PU=ld(PK,{round:1,turn:0,list:[]}),pun='',pundo=[];
function puSave(){sv(PK,PU)}
function puSnap(){pundo.push(JSON.stringify(PU));if(pundo.length>15)pundo.shift()}
function puOrder(){var a=PU.list.map(function(c,i){return {c:c,i:i}});a.sort(function(x,y){return y.c.p-x.c.p||x.i-y.i});var out=[],rank=0,last=null;a.forEach(function(x,k){if(x.c.p!==last){rank=k+1;last=x.c.p}out.push({c:x.c,r:rank,tie:a.filter(function(y){return y.c.p===x.c.p}).length>1})});return out}
function ord(n){var s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])}
X.pu=function(){var l=PU.list,h='<h2>Pursuit</h2><p class="meta">Add racers, set their turn order with the arrows, and change Position with + and −. Heat, Gap and vehicle HP can be kept on paper.</p>';
  h+='<div class="row"><b style="flex:1;align-self:center">Round '+PU.round+'</b><button class="pri" data-x="pu|next">Next turn</button><button data-x="pu|round">New round</button><button data-x="pu|undo"'+(pundo.length?'':' disabled')+'>Undo</button></div>';
  h+='<div class="row" style="margin-top:8px"><input id="pun" placeholder="Racer name" value="'+esc(pun)+'" style="flex:2" data-xi="pu|name"><button class="pri" data-x="pu|add">Add racer</button></div>';
  if(!l.length){h+='<div class="card empty"><p><b>No racers yet.</b></p><p class="meta">Add each racer, pursuer and quarry above. Everyone starts at Position 0.</p></div>';$('#m').innerHTML=h;return}
  var o=puOrder();
  h+='<div class="card"><b>Running order</b><div class="meta" style="margin-top:4px">'+o.map(function(x){return ord(x.r)+(x.tie?' (tied)':'')+' '+esc(x.c.n)+' · P'+x.c.p}).join('<br>')+'</div></div>';
  h+='<h3>Turn order</h3>';
  l.forEach(function(c,i){h+='<div class="card'+(i===PU.turn?' turn':'')+'"><div class="row"><strong style="flex:1;align-self:center">'+(i===PU.turn?'▶ ':'')+(i+1)+'. '+esc(c.n)+'</strong><button data-x="pu|dn|'+i+'" aria-label="Position down" style="min-width:2.6rem">−</button><b style="align-self:center;min-width:4.5rem;text-align:center">Position '+c.p+'</b><button data-x="pu|up|'+i+'" aria-label="Position up" style="min-width:2.6rem">+</button></div><div class="row"><button data-x="pu|go|'+i+'">Their turn</button><button data-x="pu|mu|'+i+'" aria-label="Move earlier in turn order">↑</button><button data-x="pu|md|'+i+'" aria-label="Move later in turn order">↓</button><button class="del" data-x="pu|rm|'+i+'">Remove</button></div></div>'});
  h+='<div class="row"><button class="del" data-x="pu|clear">Clear all</button></div>';$('#m').innerHTML=h}
X.ec=function(){var opts=enemyOptions();if(!opts.some(function(x){return x.i===ES.enemy}))ES.enemy=opts.length?opts[0].i:-1;
var tmpls=loadTmpl();var h='<h2>Build an encounter</h2><p class="meta">Add enemies and quantities. Encounter level is the sum of enemy levels, compared with the level of one player character. Do not add the party levels together.</p><div class="card"><b>Templates</b><div class="row" style="margin-top:6px"><input id="tmpln" type="text" placeholder="Name e.g. Bandit camp" style="flex:1"><button data-x="tsave|">Save current</button></div>'+(tmpls.length?tmpls.map(function(t,i){return '<div class="row" style="margin-top:6px"><button class="pk" style="flex:1;text-align:left" data-x="tload|'+i+'"><strong>'+esc(t.n)+'</strong><small>'+(t.items&&t.items.length?t.items.length+' groups':'empty')+'</small></button><button class="del" data-x="tdel|'+i+'">×</button></div>'}).join(''):'<p class="meta">Save a built encounter to reuse later.</p>')+'</div><div class="g3">'+S('eth',TH,ES.th)+S('el2',[1,2,3,4,5,6,7,8,9,10].map(function(l){return[l,'Player level '+l]}),ES.L)+'</div><label class="f"><span>Enemy</span><select id="een">'+opts.map(function(x){return '<option value="'+x.i+'"'+(ES.enemy===x.i?' selected':'')+'>'+esc(x.e.n)+' · '+(x.e.lv<1?'Lesser':'Level '+x.e.lv)+'</option>'}).join('')+'</select></label><label class="f"><span>Heroes in the party (1–8)</span><input id="ehr" type="number" min="1" max="8" value="'+GM.HV().h+'"></label><p class="meta">Enemy HP is set for a party of four. For a smaller party, the target is lowered: three heroes use ¾ of their level, two use ½, one uses ¼. Use Lesser enemies (¼ and ⅛ level) to fill the gap.</p><div class="row"><label class="f" style="flex:1"><span>Quantity</span><input id="ecnt" type="number" min="1" max="50" value="'+ES.count+'"></label><button class="pri" data-x="eadditem|">Add enemy</button></div>';
h+='<label class="chk"><input id="esolo" type="checkbox"'+(ES.solo?' checked':'')+'> Solo player encounter (every enemy, bosses included, makes only 1 ordinary attack each turn)</label><h2>Encounter contents</h2>';
if(!ES.items.length)h+='<p class="meta">No enemies added yet.</p>';ES.items.forEach(function(x,j){h+='<div class="card"><b>'+x.cnt+' × '+esc(x.n)+'</b> <span class="meta">'+(x.lv<1?'Lesser ('+(x.lv===0.125?'⅛':'¼')+' level)':'Level '+x.lv)+' · '+(x.lv*x.cnt)+' total levels</span><div class="row"><button data-x="erm|'+j+'">Remove</button></div></div>'});
var total=enemyTotal(ES.items),tg=ES.L*Math.min(4,GM.HV().h)/4,diff=total<tg?'Easier':total===tg?'Standard':'Harder';h+='<div class="res">Enemy level total: '+total+' · Target for '+GM.HV().h+(GM.HV().h===1?' hero':' heroes')+' at level '+ES.L+': '+tg+' · '+diff+'</div><p class="meta">This is a guideline, not a guarantee. Bosses use their normal level in the calculation. Specialist abilities are included in their level and do not add extra levels.</p><div class="row"><button class="pri" data-x="eadd|">Add encounter to tracker</button></div><label class="f"><span>Save this encounter</span><input id="enm" type="text" placeholder="Name"></label><div class="row"><button data-x="esv|">Save</button></div><h2>Saved encounters</h2>';
Object.keys(enc).forEach(function(id){var c=enc[id],sn=c.sid&&nt.sessions&&nt.sessions[c.sid]?nt.sessions[c.sid].n:'';h+='<div class="card"><strong>'+esc(c.n)+'</strong><span class="meta">'+(c.items||[]).map(function(x){return x.cnt+'× '+esc(x.n)}).join(', ')+(sn?' · Session: '+esc(sn):'')+'</span><div class="row"><button class="pri" data-x="eld|'+id+'">Load</button><button data-x="eta|'+id+'">Add to tracker</button><button class="del" data-x="edl|'+id+'">Delete</button></div></div>'});$('#m').innerHTML=h};
function savedFill(c){(c.items||[]).forEach(function(x){var e=GM.E.find(function(z){return z.n===x.n&&z.t===x.t&&z.lv===x.lv});if(e)fillEnemy(e,x.cnt)})}
X.no=function(){
  var sid=nt.active,sess=nt.sessions||{},sids=Object.keys(sess).sort(function(a,b){return(sess[b].created||0)-(sess[a].created||0)});
  var h='<h2>Sessions</h2><p class="meta">Group log entries, notes and saved encounters by play session. Select a session to filter the lists below, or choose All.</p>';
  h+='<div class="row"><select id="nsel" style="flex:2"><option value="">All sessions</option>'+sids.map(function(id){return '<option value="'+id+'"'+(sid===id?' selected':'')+'>'+esc(sess[id].n||'Untitled')+(sess[id].date?' · '+esc(sess[id].date):'')+'</option>'}).join('')+'</select><button data-x="nsact|">Set active</button></div>';
  h+='<div class="row" style="margin-top:6px"><input id="nsn" type="text" placeholder="New session name" style="flex:2"><button class="pri" data-x="nsnew|">Create session</button></div>';
  if(sid&&sess[sid]){h+='<div class="card" style="margin-top:8px"><strong>'+esc(sess[sid].n)+'</strong><span class="meta">'+(sess[sid].date||'')+'</span><div class="row"><input id="nsrn" type="text" value="'+esc(sess[sid].n)+'" style="flex:2"><button data-x="nsren|'+sid+'">Rename</button><button class="del" data-x="nsdel|'+sid+'">Delete session</button></div></div>'}
  h+='<h2>Session log'+(sid&&sess[sid]?' · '+esc(sess[sid].n):'')+'</h2><div class="row"><input id="lgt" type="text" placeholder="What happened?" style="flex:3"><button class="pri" data-x="lga|">Add</button></div>';
  var logs=nt.log.filter(function(l){return!sid||l.sid===sid}).slice().reverse().slice(0,50);
  if(!logs.length)h+='<p class="meta">No log entries'+(sid?' in this session':'')+' yet.</p>';
  logs.forEach(function(l){var sn=l.sid&&sess[l.sid]?sess[l.sid].n:'';h+='<div class="card"><span class="meta">'+esc(l.d)+(sn?' · '+esc(sn):'')+'</span><div>'+esc(l.t)+'</div><div class="row"><button class="del" data-x="lgd|'+l.id+'">Delete</button></div></div>'});
  h+='<h2>Campaign notes'+(sid&&sess[sid]?' · '+esc(sess[sid].n):'')+'</h2><div class="row"><button class="pri" data-x="nna|">New note</button></div>';
  var nids=Object.keys(nt.notes).filter(function(id){return!sid||nt.notes[id].sid===sid}).sort(function(a,b){return nt.notes[b].upd-nt.notes[a].upd});
  if(!nids.length)h+='<p class="meta">No notes'+(sid?' in this session':'')+' yet.</p>';
  nids.forEach(function(id){var n=nt.notes[id],sn=n.sid&&sess[n.sid]?sess[n.sid].n:'';h+='<details class="card"><summary><strong>'+esc(n.t||'Untitled note')+'</strong>'+(sn?' <span class="meta">· '+esc(sn)+'</span>':'')+'</summary><label class="f"><span>Title</span><input data-xi="nt|'+id+'" type="text" value="'+esc(n.t)+'"></label><label class="f"><span>Session</span><select data-xi="nsid|'+id+'"><option value="">None</option>'+sids.map(function(s){return '<option value="'+s+'"'+(n.sid===s?' selected':'')+'>'+esc(sess[s].n||s)+'</option>'}).join('')+'</select></label><label class="f"><span>Notes</span><textarea data-xi="nb|'+id+'" rows="7">'+esc(n.b)+'</textarea></label><div class="row"><button class="del" data-x="nnd|'+id+'">Delete</button></div></details>'});
  $('#m').innerHTML=h};
var FAT=['No effect','Disadvantage on ability rolls','Speed halved','Disadvantage on all rolls','HP max halved','No movement, Opportunity Actions, Surprise Actions or Interactions','Death'];
var LINKS=[['Encounter rules','encounters'],['Survival levers','the-survival-levers'],['Rule 1: Damage Floor','rule-1-the-damage-floor'],['Rule 2: Wind-Up','rule-2-the-wind-up'],['Rule 3: Breaking Off','rule-3-breaking-off'],['Fatigue and recovery','chapter-4-fatigue-and-recovery'],['Resting','resting'],['Quick Reference','quick-reference'],['Glossary','glossary']];
X.rf=function(){var R=(window.AWX2&&window.AWX2.ref)||[];$('#m').innerHTML='<h2>Star Wars reference</h2><p class="meta">Starships, vehicles, droids, bounties and syndicates, copied from the Star Wars modules.</p>'+R.map(function(r){return '<details class="card"><summary>'+esc(r[0])+'</summary>'+r[1].map(function(l){return l.indexOf('## ')===0?'<h2>'+esc(l.slice(3))+'</h2>':'<div class="meta" style="margin:4px 0">'+esc(l)+'</div>'}).join('')+'</details>'}).join('')};
X.sc=function(){var h='<h2>Quick numbers</h2><div class="card"><div>Combat Defence = 12 + Agility rank − armour penalty</div><div>Magic DS = 10 + Senses or Presence rank</div><div>Natural 10 always succeeds (hits for double damage). Natural 1 always fails.</div><div>Advantage or Disadvantage: roll both dice twice and keep the better or worse pair.</div><div>Light rest returns magic points equal to Senses or Presence rank × 10.</div><div>At 0 HP: roll a d6 three times. Above 3 passes, below 3 fails, a 3 rerolls.</div><div>Wounds lower every attribute by 1 rank each. A fourth Wound is death.</div></div><h2>Fatigue</h2><div class="card">'+FAT.map(function(f,i){return '<div><b>'+i+'</b> '+f+'</div>'}).join('')+'</div><h2>Enemy encounter rules</h2><div class="card"><div>Enemy HP: 40 at Level 1, plus 12 per level above 1 (set for a party of four). Lesser enemies have 8 HP (¼ level) or 5 HP (⅛ level).</div><div>Ordinary attacks per turn = enemy level.</div><div>Compare total enemy levels with one hero’s level (×¾ for three heroes, ×½ for two, ×¼ for one).</div><div>Solo encounters: every enemy, bosses included, makes no more than one ordinary attack against the solo character per turn.</div><div>Bosses use their normal level in encounter calculations; no Boss Action or multiplier.</div><div>Specialist abilities are included in the enemy’s level.</div></div><h2>Campaign backup</h2><p class="meta">Export or restore player characters, GM tracker, NPCs, saved encounters, notes and preferences stored by this app on this device.</p><div class="row"><button class="pri" data-x="backup|">Export complete backup</button><button data-x="share|">Copy table for players</button><label class="btn">Import backup<input id="awbackup" type="file" accept="application/json,.json" hidden></label></div><h2>Open in the rulebook</h2><div class="row">'+LINKS.map(function(l){return '<button data-x="go|'+l[1]+'">'+l[0]+'</button>'}).join('')+'</div>';$('#m').innerHTML=h};
var LOOT_CATS=['Weapons','Armour & Shields','Consumables','Equipment','Materials','Special Items','Currency'];
function lootBand(){return LO.L<3?'1-2':LO.L<5?'3-4':LO.L<7?'5-6':'7+'}
function lootTier(){return LO.L<3?1:LO.L<5?2:LO.L<7?3:4}
function lootCategory(x,theme){var n=(x.n||'').toLowerCase(),c=(x.c||'').toLowerCase(),e=(x.e||'').toLowerCase(),v=(n+' '+e).toLowerCase();
 if(/credit|coin|currency/.test(v))return 'Currency';
 if(/material|ore|hide|shard|wood|ingot|silk|scrap|herb/.test(c+' '+n))return 'Materials';
 if(/armour|armor|shield|vest|jacket|plate|mail|brigandine|buckler|robe|clothing/.test(v))return 'Armour & Shields';
 if(/weapon|sword|dagger|knife|axe|bow|crossbow|blaster|rifle|pistol|carbine|vibro|club|staff|spear|hammer|baton|slingshot|sling|trident|rapier|halberd|morningstar|mace|greatsword|thermal detonator/.test(c+' '+n))return 'Weapons';
 if(/potion|poison|medicine|medpac|bacta|antidote|stim|serum|toxin|tincture|salve|dose|patch|elixir|vial|oil|powder|consumable|heals|cures|restores|removes|instantly/.test(c+' '+n+' '+e))return 'Consumables';
 if(/utility|tool|kit|rope|ration|waterskin|bedroll|lockpick|tent|map|spyglass|toolbox|datapad|power cell|salvage|crafting|equipment/.test(c+' '+n))return 'Equipment';
 if(/magical|enhanced|enhancement|relic|crystal|wand|ring|amulet|cloak|boots|gem|charm|scroll|familiar|whistle|artifact|unique/.test(c+' '+n))return 'Special Items';
 return 'Equipment';}
function themeLoot(){var Z=window.AWLOOT,band=lootBand(),theme=LO.s,rows=[];
 if(theme==='fan'||theme==='mod'){var B=theme==='mod'?(Z.mod||{bands:{},wealth:[]}):Z;(B.bands[band]||[]).forEach(function(x){rows.push({n:x.n,c:x.c,e:x.e,v:x.v})});(B.wealth||[]).filter(function(x){return x.lv===+LO.L}).forEach(function(x){rows.push({n:x.n,c:'Currency',e:x.e,v:x.v})});
  if(theme==='fan'){(Z.extra.alc[band]||[]).forEach(function(x){rows.push(x)});}
  if(theme==='mod'){(Z.extra.med||[]).filter(function(x){return x.band===band}).forEach(function(x){rows.push(x)});(Z.extra.enh||[]).forEach(function(x){rows.push({n:x.n,c:'Special Items',e:x.e})});}
 }else{
  (Z.sw.tiers[String(lootTier())]||[]).forEach(function(n){rows.push({n:n,c:lootCategory({n:n},'sw'),e:''})});
  (Z.extra.med||[]).filter(function(x){return x.band===band}).forEach(function(x){rows.push(x)});
  (Z.sw.credits||[]).filter(function(x,i){return i===lootTier()-1}).forEach(function(x){rows.push({n:x.t,c:'Currency',e:x.f})});
 }
 return rows;}
X.lo=function(){var Z=window.AWLOOT;if(!Z||!Z.sw){$('#m').innerHTML='<p class="meta">Loot data is missing.</p>';return}
 var pool=themeLoot(),cats=LOOT_CATS,h='<h2>Loot</h2><p class="meta">GM tool · One loot table structure for every theme. Changing the theme changes the available items while keeping the same loot categories.</p>'+S('ls',[['fan','Fantasy'],['mod','Modern'],['sw','Star Wars']],LO.s)+'<div class="g3" style="margin-top:8px">'+S('ll',[1,2,3,4,5,6,7,8,9,10].map(function(l){return[l,'Level '+l]}),LO.L)+S('ln',[1,2,3,4,5,6,7,8,9,10].map(function(n){return[n,n+' item'+(n>1?'s':'')]}),LO.n)+'</div>'+S('lc',[['','All categories']].concat(cats.map(function(c){return[c,c]})),LO.c)+'<div class="card"><b>Spoils</b> <span class="meta">One roll per encounter, not per enemy. Uses the theme and level above.</span>'+S('lsp',[['','Standard enemies or stronger'],['1','Lesser enemies only (Supplies or Money)']],LO.sp?'1':'')+'<div class="row"><button class="pri" data-x="lr|s">Roll spoils</button></div></div><div class="row"><button data-x="lr|f">Roll loot (random items)</button></div>';
 if(lootOut)h+=lootOut.map(function(x){return '<div class="card"><strong>'+esc(x.n)+'</strong> <span class="meta">'+esc(x.m||'')+'</span>'+(x.e?'<div>'+esc(x.e)+'</div>':'')+(x.get?'<div><b>You get:</b> '+esc(x.get)+'</div><div><b>What it does:</b> '+esc(x.fx)+'</div><div><b>Value:</b> '+esc(x.val)+'</div>':'')+'</div>'}).join('');
 h+='<h2>Loot table · '+({fan:'Fantasy',mod:'Modern',sw:'Star Wars'}[LO.s])+' · Level '+LO.L+'</h2>';
 LOOT_CATS.forEach(function(c){var items=pool.filter(function(x){return lootCategory(x,LO.s)===c});h+='<details class="card"><summary>'+c+' ('+items.length+')</summary>'+(items.length?items.map(function(x){return '<div class="meta"><b>'+esc(x.n)+'</b>'+(x.v?' · '+esc(x.v):'')+(x.e?': '+esc(x.e):'')+'</div>'}).join(''):'<div class="meta">No entries at this level in this theme yet.</div>')+'</details>'});
 $('#m').innerHTML=h};
function pickRoll(k){var p=themeLoot().filter(function(x){return!LO.c||lootCategory(x,LO.s)===LO.c});if(!p.length)return[{n:'No entries in this category for this theme and level.',m:''}];var out=[];for(var i=0;i<LO.n&&p.length;i++){var x=p[Math.floor(Math.random()*p.length)];out.push({n:x.n,m:lootCategory(x,LO.s)+(x.v?' · value '+x.v:''),e:x.e||''})}return out}
function d10(){return Math.ceil(Math.random()*10)}
function swItem(tier){var r=d10(),n=window.AWLOOT.sw.tiers[tier][r-1],o=[{n:n,m:'Tier '+tier+' item · rolled '+r}];if(/^Credits/.test(n))o.push(swCred(tier));return o}
function swCred(tier){var c=window.AWLOOT.sw.credits[tier-1],mu=+((c.f.match(/x\s*([\d,]+)/)||[0,'1'])[1].replace(/,/g,'')),r=d10();return{n:(r*mu).toLocaleString()+' credits',m:c.t+' · rolled '+r+' × '+mu}}
/* Spoils: one explicit roll per encounter */
var SPK={fan:{u:'Money',kit:'Enchantment rune stone',cash:'Pouch of coins'},mod:{u:'Money',kit:'Modification kit',cash:'Wad of cash'},sw:{u:'credits',kit:'Mod kit (power cell and focusing lens)',cash:'Credit chip'}};
var SPN={fan:['Minor healing draught','Healing draught','Strong healing draught','Greater healing draught','Antidote vial','Honed edge oil','Quickroot draught'],mod:['Field dressing','First-aid kit','Trauma kit','Surgical field pack','Antitoxin shot','Hot-loaded rounds','Adrenaline shot'],sw:['Bacta patch','Medpac','Advanced medpac','Bacta injector','Antitoxin vial','Overcharged power cell','Adrenaline stim']};
function spB(){return LO.L<3?0:LO.L<5?1:LO.L<7?2:3}
function spR(){return LO.L<3?1:LO.L<5?2:LO.L<7?3:LO.L<9?4:5}
function spM(th){return (th||LO.s)==='sw'?5:1}
function spPick(a){return a[Math.floor(Math.random()*a.length)]}
function spFmt(n,th){var u=SPK[th].u;return n.toLocaleString()+' '+u}
function spSupply(th,b){var N=SPN[th],H=['your Health Rank +1','your Health Rank ×2','your Health Rank ×3','your Health Rank ×4'][b],m=spM(th),pl=[1,1,2,2][b],
 L=[
 {n:N[b],get:'1 '+N[b].toLowerCase()+'.',fx:'One use, as an Interaction. Heals HP equal to '+H+'.',v:spFmt([10,25,60,150][b]*m,th)},
 {n:N[4],get:'1 '+N[4].toLowerCase()+'.',fx:b>1?'One use. Removes the Poisoned effect and 1 Fatigue point (Level 1 Fatigue only).':'One use. Instantly removes the Poisoned effect.',v:spFmt((b>1?30:15)*m,th)},
 {n:N[5],get:'1 '+N[5].toLowerCase()+'.',fx:'Apply it to one weapon. That weapon does +'+pl+' damage until the end of the next combat.',v:spFmt([15,30,80,200][b]*m,th)},
 {n:N[6],get:'1 '+N[6].toLowerCase()+'.',fx:'One use. Instantly restores your Movement Action. You gain 1 Fatigue point.',v:spFmt((b>1?40:20)*m,th)}];
 return spPick(L)}
function spCash(th,b){var mu=th==='sw'?[10,50,200,1000][b]:[5,20,100,500][b],r=d10(),amt=r*mu,k=SPK[th];return{n:k.cash,get:spFmt(amt,th)+' ('+r+' × '+mu+').',fx:'Spend it, save it, or use it as a bribe.',v:spFmt(amt,th)}}
var GEARW={Mystic:/Light Melee|Medium Melee/,Hunter:/Ranged|Light Melee/,Criminal:/Light Melee|Medium Melee|Light Ranged|Medium Ranged/,Technician:/Light Ranged|Medium Ranged|Light Melee/,Noble:/Light Melee|Light Ranged/,Soldier:/Melee|Ranged/},GEARA={Mystic:2,Hunter:2,Criminal:3,Technician:2,Noble:1,Soldier:5};
function spGear(th,b,kind,ty){var D=window.AWDATA;if(!D)return{n:'Gear',get:'Data file not loaded.',fx:'',v:''};var m=spM(th),sab=/sabre|lightsaber|shoto/i,
 W=D.weapons.filter(function(w){return w.t===th&&!/natural|ballista|catapult|\bnet\b|hot oil|emplacement|mortar|howitzer|missile|minigun|grenade|detonator|launcher|flamethrower|cannon|chainsaw|rocket|projector|bite|claw/i.test(w.n)}),
 fz=sab.test.bind(sab);
 if(ty==='Mystic'&&th==='sw')W=W.filter(function(w){return fz(w.n)});else{W=W.filter(function(w){return !fz(w.n)});if(ty&&GEARW[ty]){var F=W.filter(function(w){return GEARW[ty].test(w.prof)});if(F.length)W=F}}
 var R=[[3,4],[4,5],[5,7],[6,9]][b],cand=[2,3,9].reduce(function(c,x){return c.length?c:W.filter(function(w){var d=parseInt(w.dmg,10);return d>=R[0]-(x===9?9:x-2)&&d<=R[1]+(x===9?9:x-2)})},W.filter(function(w){var d=parseInt(w.dmg,10);return d>=R[0]&&d<=R[1]}));
 var ar=Math.min(b+1,ty&&GEARA[ty]?GEARA[ty]:5),Ar=D.armour.filter(function(a){return a.t===th&&a.kind==='armour'&&a.ar===ar});
 if(kind==='a'&&!Ar.length)return null;if(Ar.length&&(kind==='a'||!kind&&Math.random()<0.3)){var a=spPick(Ar);return{n:a.n,get:a.n+': Armour Rating '+a.ar+(a.pen?', Skill Die penalty −'+a.pen:'')+(a.prof&&a.prof!=='None'?', '+a.prof+' proficiency':'')+'.',fx:'Wear it as armour. Add it on the sheet under Gear. '+(a.note||''),v:spFmt([30,80,200,500][a.ar-1]*m,th)}}
 var w=spPick(cand);if(!w)return{n:'Gear',get:'No gear at this level.',fx:'',v:''};var d=parseInt(w.dmg,10);
 return{n:w.n,get:w.n+': '+w.prof+(w.tags?', '+w.tags:'')+(w.rng?', '+w.rng:'')+', '+w.dmg+' damage.',fx:'A normal weapon of its kind. Add it on the sheet under Gear. Sell it or keep it.',v:spFmt(d*d*[4,6,10,16][b]*m,th)}}
function spKit(th,lv){var r=lv?(lv<3?1:lv<5?2:lv<7?3:lv<9?4:5):spR(),ro=['I','II','III','IV','V'][r-1],m=spM(th),k=SPK[th];return{n:'Rank '+ro+' '+k.kit.toLowerCase(),get:'1 Rank '+ro+' upgrade kit.',fx:'Fit it to any one item that has no upgrade: a weapon, your armour or a carried item. No crafting roll, 1 hour to fit. You choose the upgrade type from the Upgrades tables (weapon: Damage, Piercing, Accurate, Reach or Range, Ready, Rider; armour: Plating, Resistance, Lightweave, Reactive, Sealed, Veil). It works at Rank '+ro+'. Add it to the item on the sheet.',v:spFmt([100,250,600,1500,4000][r-1]*m,th)}}
function spoilsRoll(){var th=LO.s,b=spB(),r=d10(),lesser=!!LO.sp,out=[],t;
 if(lesser)t=r<=5?'S':'C';else t=r<=3?'S':r<=5?'C':r<=7?'G':r<=9?'K':'P';
 var tn={S:'Supplies',C:'Money',G:'Gear',K:'Upgrade kit',P:'Prize (upgrade kit and gear)'}[t];
 if(t==='C'&&th==='sw')tn='Credits';
 var items=t==='S'?[spSupply(th,b)]:t==='C'?[spCash(th,b)]:t==='G'?[spGear(th,b)]:t==='K'?[spKit(th)]:[spKit(th),spGear(th,b)];
 return items.map(function(x,i){return{n:x.n,m:'Spoils · '+(lesser?'lesser enemies · ':'')+'rolled '+r+' · '+tn+(i?' (extra)':''),get:x.get,fx:x.fx,val:x.v}})}
/* Body loot: per-enemy loot by loot type and enemy level */
function ltOf(c){var e=c.bn?c:null,n=(c.n||'').replace(/ \(group\)$/,'').replace(/ \d+$/,''),th=c.lth,lv=c.lv,tg=c.tg||'',ls=!!c.ls,bn=c.bn||n;
 if(lv==null||!th){var f=(GM.E||[]).filter(function(x){return x.n===n})[0];if(f){th=th||f.t;lv=lv==null?f.lv:lv;tg=tg||f.tags||'';ls=ls||!!f.lesser;bn=f.n}}
 th=th||(function(){var o=(GM.E||[]).filter(function(x){return x.n===n})[0];return o&&o.t})()||LO.s;lv=lv||1;var s=bn+' '+tg,t;
 if(c.lt)t=c.lt;
 else if(/\b(Beast|Creature|Monster|Dragon|Predator|Lesser)/i.test(tg)&&!/\b(Person|Humanoid)/i.test(tg)||/\b(rat|swarm|hound|wolf|spider|boar|serpent|lurker|scavenger|vermin|beast)\b/i.test(bn)&&!/\b(Beastcaller|Beastmaster|Taro)/i.test(bn))t='Beast';
 else if(/\b(Construct|Droid|Android|Golem)/i.test(s))t='Construct';
 else if(/\b(Noble|Civilian)/i.test(s))t='Noble';
 else if(th==='fan'&&/\b(Caster|Warpriest|Zealot|Cleric|Cult|Priest|Druid|Mage|Enchanter|Beastcaller|Beastmaster|Inquisitor)/i.test(s)||th==='sw'&&/\b(Force User|Sith|Jedi|Fallen Force|Acolyte)/i.test(s)||th==='mod'&&/\b(Cult|Occult|Mystic)/i.test(s))t='Mystic'
 else if(/Technologist|Tech |Drone|Handler|Engineer|Hacker|Scientist|Bio-Agent|Experiment|Slicer/i.test(s))t='Technician';
 else if(/\b(Hunter|Assassin|Ranger|Marksman|Sniper|Ninja|Agent|Spy|Piercer|Harrier|Longbow)/i.test(s))t='Hunter';
 else if(/\b(Soldier|Officer|Trooper|Guard|Centurion|Mandalorian|Army|Vet|Mercenary|Sellsword|Warden|Breacher|Retaliator|Hero|Vigilante|Powered|Bodyguard|Battle|Holy|Suppressor|Medic)/i.test(s))t='Soldier';
 else t='Criminal';
 var boss=!!c.boss||/\b(Boss|Lord|Warlord|Captain|Chief|Champion|Master|Lieutenant|Leader)/i.test(bn);
 return{t:t,th:th,lv:lv,ls:ls,boss:boss,bn:bn}}
var LTS={
 Criminal:{fan:['Stolen jewellery','Lockpicks'],mod:['Stolen electronics','Lockpick set'],sw:['Stolen cargo chit','Slicer kit']},
 Soldier:{fan:['Field rations and spare arrows','Rank badge and orders'],mod:['Field rations and spare ammunition','Rank badge and orders'],sw:['Field rations and spare power cells','Rank insignia and orders']},
 Hunter:{fan:['Bounty writ and trophy','Tracking kit'],mod:['Bounty contract and trophy','Tracking kit'],sw:['Bounty puck and trophy','Tracking kit']},
 Mystic:{fan:['Arcane reagents','Ritual trinket'],mod:['Occult charm','Ritual trinket'],sw:['Holocron shard','Ritual trinket']},
 Technician:{fan:['Salvaged parts','Artificer\'s toolkit'],mod:['Salvaged parts','Technician\'s toolkit'],sw:['Salvaged parts','Technician\'s toolkit']},
 Noble:{fan:['Signet ring and jewellery','Letter of introduction'],mod:['Designer watch and jewellery','Letter of introduction'],sw:['Jewelled trinkets','Letter of introduction']}};
function ltSig(t,th,b,m){var N=LTS[t][th],v=[20,60,150,400][b]*m,mp=[10,20,30,50][b],o;
 var first={
  Criminal:{fx:'Valuable and easy to sell. No other use.',v:v},
  Soldier:{fx:'Feeds you for 3 days and refills spare ammunition or power for one fight. No Money cost for supplies on your next resupply stop.',v:Math.round(v/2)},
  Hunter:{fx:'Turn it in to whoever posted the bounty for the listed reward. No other use.',v:v*2},
  Mystic:{fx:th==='sw'?'Use as an Interaction to restore '+mp+' Force points. One use.':'Use as an Interaction to restore '+mp+' magic points. One use.',v:v},
  Technician:{fx:'Sell it, or keep it: it counts as the materials for one Gadget upgrade or repair, so that job needs no purchase.',v:v},
  Noble:{fx:'Valuable and easy to sell. No other use.',v:v*2}}[t];
 var second={
  Criminal:{fx:'A Scoundrel tool set. With it in hand you get +3 to lockpicking, forgery and similar rolls.',v:v},
  Soldier:{fx:'Proves rank for that force. Advantage on Presence rolls to pass as one of them, if the GM agrees it fits the scene.',v:Math.round(v/2)},
  Hunter:{fx:'A tool set for tracking. With it in hand you get +3 to tracking and survival rolls.',v:Math.round(v/2)},
  Mystic:{fx:'Sell it to a collector. No other use.',v:v*2},
  Technician:{fx:'A tool set. With it in hand you get +3 to repair, hacking and tinkering rolls.',v:v},
  Noble:{fx:'Advantage on one Presence roll with that family or house, once. After that it is used up.',v:Math.round(v/2)}}[t];
 var i=Math.random()<0.5?0:1,x=i?second:first;return{n:N[i],get:'1 '+N[i].toLowerCase()+'.',fx:x.fx,v:spFmt(x.v,th)}}
var LTP={Beast:[['hide','Sell it, or use it as the material for one armour upgrade (it counts as the materials).',5],['fangs and claws','Sell them. No other use.',4],['venom gland','Coat one weapon. It does +1 damage per two level bands (+1, +2) until the end of the next combat. One use.',15]],
 Construct:[['scrap plating','Sell it. No other use.',5],['servo and circuit parts','Count as the materials for one Gadget upgrade or repair.',10],['power core','Sell it, or use it as the power source for one device for a month.',30]]};
var LTM={fan:[['Flint and tinder','Starts a fire in one minute, even in poor weather.',2],['Rope and grapnel','50 feet of rope with a hook. Counts as climbing gear.',5],['Waterskin and travel bread','Feeds you and gives you water for one day.',3],['Torch bundle','3 torches. Each burns for an hour.',3],['Dice and worn cards','Sell them, or pass an evening gambling to win a little Money.',3],['Folded map scrap','Shows the local area. The GM tells you the way to one nearby place.',6],['Hand mirror and comb','Sell them. No other use.',4]],
 mod:[['Lighter and cigarettes','The lighter starts a fire. Sell the rest.',3],['Cracked-screen phone','Sell it. No other use.',20],['Multitool','Counts as tools for simple repairs and opening things.',15],['Pocket torch','A small light with batteries for about 10 hours.',6],['Energy bars','Feed you for one day.',2],['Duct tape','Counts as the materials for one quick repair.',2],['Local transit map','Shows the area. The GM tells you the way to one nearby place.',3]],
 sw:[['Ration bar','Feeds you for one day.',2],['Glowrod','A hand light that runs for 10 hours.',5],['Comlink','Talk to another comlink up to 1 km away.',20],['Utility cord','50 feet of strong cord. Counts as climbing gear.',5],['Hydrospanner','Counts as tools for simple repairs.',15],['Gambling-den chips','Sell them to the house for credits.',5],['Datapad scrap','Shows the local area. The GM tells you the way to one nearby place.',6]]};
function ltMisc(th,b){var x=spPick(LTM[th]),m=spM(th),v=Math.round(x[2]*[1,2,4,8][b]*m);return{n:x[0],get:'1 '+x[0].toLowerCase()+'.',fx:x[1],v:spFmt(v,th)}}
function ltParts(t,th,b,bn){var P=LTP[t],m=spM(th),mul=[1,3,8,20][b],out=[];
 function mk(i){var p=P[i],nm=bn+' '+p[0],fx=p[1];if(t==='Beast'&&i===2)fx='Coat one weapon. It does +'+[1,1,2,2][b]+' damage until the end of the next combat. One use. Or sell it.';return{slot:i===0?'Common part':i===1?'Useful part':'Rare part',n:nm,get:'1 '+nm.toLowerCase()+'.',fx:fx,val:spFmt(p[2]*mul*m,th)}}
 out.push(mk(0));if(Math.random()<0.6)out.push(mk(1));if(Math.random()<0.25)out.push(mk(2));return out}
function bodyLoot(c,ctx){var I=ltOf(c),th=I.th,lv=I.lv,b=I.ls?0:lv<3?0:lv<5?1:lv<7?2:3;if(I.boss&&!I.ls)b=Math.min(3,b+1);
 var it=[],m=spM(th);function add(slot,x){if(x)it.push({slot:slot,n:x.n,get:x.get,fx:x.fx,val:x.val||x.v})}
 if(I.t==='Beast'||I.t==='Construct')it=ltParts(I.t,th,b,I.bn);
 else if(I.ls){add('Money',spCash(th,b));if(Math.random()<0.5)add('Supplies',spSupply(th,b));if(Math.random()<0.5)add('Misc',ltMisc(th,b))}
 else{add('Money',spCash(th,b));add('Weapon',spGear(th,b,'w',I.t));if(Math.random()<(I.t==='Mystic'?0.25:0.4))add('Armour',spGear(th,b,'a',I.t));
  if(Math.random()<0.6){var g=ltSig(I.t,th,b,m);add('Specialty item',{n:g.n,get:g.get,fx:g.fx,v:g.v})}
  if(Math.random()<0.5)add('Supplies',spSupply(th,b));if(Math.random()<0.5)add('Misc',ltMisc(th,b));
  var kc=I.boss?0.5:lv>=3?0.1:0;if(kc&&ctx&&!ctx.kits&&Math.random()<kc){add('Upgrade kit',spKit(th,lv));ctx.kits=1}}
 return{t:I.t,lv:lv,boss:I.boss,items:it}}
function lootFallen(){var T=GM.T,k=0,ctx={kits:0};T.list.forEach(function(c){if(c.loot)c.loot.items.forEach(function(x){if(x.slot==='Upgrade kit')ctx.kits=1})});T.list.forEach(function(c){if(c.hp<=0&&!c.loot){c.loot=bodyLoot(c,ctx);k++}});GM.sc();return k}
function pickRoll(k){if(k==='x'){var p=xpool();if(!p.length)return[{n:'Nothing in this table for those choices.',m:''}];var x=p[Math.floor(Math.random()*p.length)];return[{n:x.n,m:x.c||'Enhancement',e:x.e}]}var Z=window.AWLOOT,band=LO.L<3?'1-2':LO.L<5?'3-4':LO.L<7?'5-6':'7+',tier=LO.L<3?1:LO.L<5?2:LO.L<7?3:4,o=[];
  if(k==='f'&&LO.s==='sw'){var sp=themeLoot().filter(function(x){return x.c!=='Currency'&&(!LO.c||lootCategory(x,'sw')===LO.c)});if(!sp.length)return[{n:'No entries in this category for this theme and level.',m:''}];
    for(var si=0;si<LO.n;si++){var sx=sp[Math.floor(Math.random()*sp.length)];o.push({n:sx.n,m:'Tier '+tier+' · '+lootCategory(sx,'sw'),e:sx.e||''});if(/^Credits|roll the Credits/i.test(sx.n))o.push(swCred(tier))}
    return o}
  if(k==='f'){var B2=LO.s==='mod'?(Z.mod||{bands:{},wealth:[]}):Z,pool=(B2.bands[band]||[]).filter(function(x){return!LO.c||x.c===LO.c});for(var i=0;i<LO.n&&pool.length;i++){var x=pool[Math.floor(Math.random()*pool.length)];o.push({n:x.n,m:x.c+(x.v?' · value '+x.v:''),e:x.e})}
    var w=B2.wealth.filter(function(x){return x.lv===+LO.L})[0];if(w)o.push({n:w.n,m:'Wealth · value '+w.v,e:w.e});return o}
  if(k==='i')return swItem(tier);if(k==='c')return[swCred(tier)];
  var loc=Z.sw.locs[LO.t],r=d10(),t=loc.rows[r-1];o.push({n:t,m:loc.n+' · rolled '+r});
  if(/tier table|restricted equipment/i.test(t))o=o.concat(swItem(tier));else if(/^Credits|roll the Credits/i.test(t))o.push(swCred(tier));return o}
function list(){return(pl||[]).filter(function(t){return!mcat||t.c===mcat})}
function revokeUrl(u){if(u&&String(u).indexOf('blob:')===0){try{URL.revokeObjectURL(u)}catch(e){}}}
var _blobUrls={};
function musicDb(){return new Promise(function(res,rej){var r=indexedDB.open('aw-music-v1',1);r.onupgradeneeded=function(){var db=r.result;if(!db.objectStoreNames.contains('tracks'))db.createObjectStore('tracks',{keyPath:'id'});if(!db.objectStoreNames.contains('files'))db.createObjectStore('files',{keyPath:'id'})};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}})}
function musicAll(){return musicDb().then(function(db){return new Promise(function(res,rej){var q=db.transaction('tracks','readonly').objectStore('tracks').getAll();q.onsuccess=function(){res(q.result||[])};q.onerror=function(){rej(q.error)}})})}
function musicPut(meta,blob){return musicDb().then(function(db){return new Promise(function(res,rej){var tx=db.transaction(['tracks','files'],'readwrite');tx.objectStore('tracks').put(meta);tx.objectStore('files').put({id:meta.id,blob:blob,mime:meta.mime||blob.type||'audio/mpeg'});tx.oncomplete=function(){res()};tx.onerror=function(){rej(tx.error)}})})}
function musicDel(id){return musicDb().then(function(db){return new Promise(function(res,rej){var tx=db.transaction(['tracks','files'],'readwrite');tx.objectStore('tracks').delete(id);tx.objectStore('files').delete(id);tx.oncomplete=function(){res()};tx.onerror=function(){rej(tx.error)}})})}
function musicGetFile(id){return musicDb().then(function(db){return new Promise(function(res,rej){var q=db.transaction('files','readonly').objectStore('files').get(id);q.onsuccess=function(){res(q.result||null)};q.onerror=function(){rej(q.error)}})})}
function musicLoad(){return musicAll().then(function(rows){pl=rows.sort(function(a,b){return (a.t||'').localeCompare(b.t||'')});return pl}).catch(function(){pl=[];return pl})}
function trackPlay(item){if(!item)return;au.loop=lp;function go(url){revokeUrl(au._awurl);au._awurl=url;au.src=url;var pr=au.play();if(pr&&pr.catch)pr.catch(function(){});try{localStorage.setItem('aw-music-now',JSON.stringify({t:item.t||'Track',c:item.c||'',at:Date.now()}))}catch(e){};if('mediaSession' in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title:item.t||'Track',artist:item.c||'After World'});navigator.mediaSession.setActionHandler('nexttrack',function(){X.nx(1)});navigator.mediaSession.setActionHandler('previoustrack',function(){X.nx(-1)})}catch(e){}}}
  if(item.blobUrl){go(item.blobUrl);return}
  if(item.f&&!item.id){go(item.f);return}
  musicGetFile(item.id).then(function(row){if(!row||!row.blob)return;var url=URL.createObjectURL(row.blob);item.blobUrl=url;_blobUrls[item.id]=url;go(url)}).catch(function(){})}
function track(a,b){if(b)trackPlay(b);else if(a){au.loop=lp;au.src=a;var pr=au.play();if(pr&&pr.catch)pr.catch(function(){})}}
X.nx=function(d){var l=list();if(!l.length)return;mi=(mi+d+l.length)%l.length;trackPlay(l[mi]);GM.render()};
au.onended=function(){if(!lp)X.nx(1)};
X.mu=function(){if(pl===null){$('#m').innerHTML='<p class="meta">Loading library…</p>';musicLoad().then(function(){GM.render()});return}
  var cats=[];pl.forEach(function(t){if(t.c&&cats.indexOf(t.c)<0)cats.push(t.c)});cats.sort();
  var l=list(),cur=l[mi]||null;
  var h='<h2>Music</h2><p class="meta">Upload tracks on this device. Files stay in this browser (IndexedDB) — they are not uploaded to a server. Only use music you have the right to play.</p>';
  h+='<div class="row"><label class="btn pri" style="flex:1;text-align:center;cursor:pointer">Upload tracks<input id="mupload" type="file" accept="audio/*,.mp3,.m4a,.ogg,.wav,.flac" multiple hidden></label></div>';
  h+='<div class="g3" style="margin-top:8px"><label class="f"><span>Default scene</span><input id="mnewcat" type="text" list="mscenes" placeholder="e.g. Combat, Tavern" value="'+esc(mcat||'')+'"></label><datalist id="mscenes">'+cats.map(function(c){return '<option value="'+esc(c)+'">'}).join('')+'</datalist></div>';
  if(pl.length){
    h+=S('mc',[['','All scenes']].concat(cats.map(function(c){return[c,c]})),mcat);
    h+='<p class="res">'+(cur&&!au.paused?'Playing: '+esc(cur.t):'Stopped')+(l.length?' · '+l.length+' in list':'')+'</p>';
    h+='<div class="row"><button data-x="mp|">'+(au.paused?'Play':'Pause')+'</button><button data-x="mb|">Back</button><button data-x="mn|">Next</button><button data-x="ml|">'+(lp?'Loop on':'Loop off')+'</button></div>';
    h+='<label class="f"><span>Volume</span><input data-xi="vol|" type="range" min="0" max="1" step="0.05" value="'+au.volume+'"></label>';
    l.forEach(function(t,i){
      h+='<div class="card" style="margin:8px 0"><button class="pk" data-x="mt|'+i+'" style="border:0;background:transparent;padding:0;width:100%"><strong>'+esc(t.t)+'</strong><small>'+esc((t.c||'Uncategorised')+(t.a?' · '+t.a:''))+'</small></button>';
      h+='<div class="row" style="margin-top:6px"><input data-xi="mtitle|'+t.id+'" type="text" value="'+esc(t.t)+'" placeholder="Title" style="flex:2"><input data-xi="mcat2|'+t.id+'" type="text" value="'+esc(t.c||'')+'" placeholder="Scene" style="flex:1"><button class="del" data-x="mdel|'+t.id+'">Remove</button></div></div>';
    });
  }else{
    h+='<p class="res">No tracks yet. Use Upload tracks to add MP3, M4A, OGG or WAV files.</p>';
  }
  $('#m').innerHTML=h;
  var up=$('#mupload');if(up)up.onchange=function(){X.mUpload(up.files)};
};
X.mUpload=function(files){if(!files||!files.length)return;var defCat=(($('#mnewcat')||{}).value||'').trim();var arr=[],i;for(i=0;i<files.length;i++)arr.push(files[i]);
  var chain=Promise.resolve();
  arr.forEach(function(file){if(!file||file.type&&file.type.indexOf('audio')!==0&&!/\.(mp3|m4a|ogg|wav|flac|aac)$/i.test(file.name))return;
    if(file.size>40*1024*1024){alert(file.name+' is larger than 40 MB and was skipped.');return}
    chain=chain.then(function(){var id='m'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);var title=file.name.replace(/\.[^.]+$/,'');var meta={id:id,t:title,c:defCat,a:'',mime:file.type||'audio/mpeg',size:file.size,added:Date.now()};return musicPut(meta,file)});
  });
  chain.then(function(){return musicLoad()}).then(function(){mi=-1;GM.render()}).catch(function(e){alert('Could not save tracks in this browser.');console.error(e)});
};
X.click=function(p,say){var a=p[0],g=p[1],G=GM;
  if(a==='pu'){var act=g,ix=+p[2],L=PU.list;
    if(act==='add'){var nm=(($('#pun')||{}).value||pun||'').trim();if(!nm)return;puSnap();L.push({id:uid(),n:nm,p:0});pun='';puSave();G.render();return}
    if(act==='undo'){if(pundo.length){PU=JSON.parse(pundo.pop());puSave()}G.render();return}
    if(!L.length&&act!=='round')return;
    puSnap();
    if(act==='up')L[ix].p++;else if(act==='dn')L[ix].p--;
    else if(act==='next'){PU.turn++;if(PU.turn>=L.length){PU.turn=0;PU.round++}}
    else if(act==='round'){PU.round++;PU.turn=0}
    else if(act==='go')PU.turn=ix;
    else if(act==='mu'&&ix>0){var t=L[ix];L[ix]=L[ix-1];L[ix-1]=t;if(PU.turn===ix)PU.turn=ix-1;else if(PU.turn===ix-1)PU.turn=ix}
    else if(act==='md'&&ix<L.length-1){var t2=L[ix];L[ix]=L[ix+1];L[ix+1]=t2;if(PU.turn===ix)PU.turn=ix+1;else if(PU.turn===ix+1)PU.turn=ix}
    else if(act==='rm'){L.splice(ix,1);if(PU.turn>=L.length)PU.turn=0;else if(ix<PU.turn)PU.turn--}
    else if(act==='clear'){if(!confirm('Clear all racers and reset the round?')){pundo.pop();return}PU={round:1,turn:0,list:[]}}
    puSave();G.render();return}
  if(a==='share'){pubShare();try{var s=localStorage.getItem('aw-share-v1')||'';if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(s).then(function(){alert('Table state copied. On this device open More → Spectate table. Or paste on another device.')}).catch(function(){prompt('Copy this:',s)});else prompt('Copy this:',s)}catch(e){alert('Could not share')}return}
  if(a==='backup'){var data={app:'After World',version:1,created:new Date().toISOString(),storage:{}};for(var bi=0;bi<localStorage.length;bi++){var bk=localStorage.key(bi);if(bk&&bk.indexOf('aw-')===0)data.storage[bk]=localStorage.getItem(bk)}var blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='after-world-backup-'+new Date().toISOString().slice(0,10)+'.json';link.click();setTimeout(function(){URL.revokeObjectURL(url)},1000);return}
  if(a==='eadditem'){addEncounterEnemy();G.render();return}
  if(a==='erm'){ES.items.splice(+g,1);G.render();return}
  if(a==='eadd'){ES.items.forEach(function(x){var e=G.E[x.i];if(e)fillEnemy(e,x.cnt)});GM.go('tr');return}
  if(a==='esv'){var nm=($('#enm').value||'').trim()||'Encounter',id=uid();enc[id]={id:id,n:nm,L:ES.L,th:ES.th,solo:ES.solo,sid:nt.active||null,items:ES.items.map(function(x){return{n:x.n,lv:x.lv,t:x.t,cnt:x.cnt}})};sv(EK,enc);G.render();return}
  if(a==='eld'){var c=enc[g];ES.L=c.L;ES.th=c.th;ES.solo=!!c.solo;ES.items=[];(c.items||[]).forEach(function(x){var i=G.E.findIndex(function(e){return e.n===x.n&&e.t===x.t&&e.lv===x.lv});if(i>=0)ES.items.push({i:i,n:x.n,lv:x.lv,t:x.t,cnt:x.cnt})});G.render();return}
  if(a==='eta'){ES.solo=!!enc[g].solo;savedFill(enc[g]);GM.go('tr');return}
  if(a==='edl'){if(confirm('Delete this saved encounter?')){delete enc[g];sv(EK,enc);G.render()}return}
  if(a==='lga'){var t=($('#lgt').value||'').trim();if(t){nt.log.push({id:uid(),d:new Date().toLocaleString(),t:t,sid:nt.active||null});sv(NKY,nt)}G.render();return}
  if(a==='lg'){if(say){nt.log.push({id:uid(),d:new Date().toLocaleString(),t:say,sid:nt.active||null});sv(NKY,nt)}G.render();return}
  if(a==='lgd'){nt.log=nt.log.filter(function(l){return l.id!==g});sv(NKY,nt);G.render();return}
  if(a==='nna'){var n=uid();nt.notes[n]={id:n,t:'',b:'',sid:nt.active||null,upd:Date.now()};sv(NKY,nt);G.render();return}
  if(a==='nnd'){if(confirm('Delete this note?')){delete nt.notes[g];sv(NKY,nt);G.render()}return}
  if(a==='nsnew'){var nm2=($('#nsn').value||'').trim()||('Session '+new Date().toLocaleDateString()),id2=uid();nt.sessions[id2]={id:id2,n:nm2,date:new Date().toLocaleDateString(),created:Date.now()};nt.active=id2;sv(NKY,nt);G.render();return}
  if(a==='nsact'){var v=($('#nsel')||{}).value||'';nt.active=v||null;sv(NKY,nt);G.render();return}
  if(a==='nsren'){var nn=($('#nsrn').value||'').trim();if(nn&&nt.sessions[g]){nt.sessions[g].n=nn;sv(NKY,nt)}G.render();return}
  if(a==='nsdel'){if(confirm('Delete this session? Log entries and notes stay, but lose the session tag.')){delete nt.sessions[g];if(nt.active===g)nt.active=null;nt.log.forEach(function(l){if(l.sid===g)l.sid=null});Object.keys(nt.notes).forEach(function(id){if(nt.notes[id].sid===g)nt.notes[id].sid=null});Object.keys(enc).forEach(function(id){if(enc[id].sid===g)enc[id].sid=null});sv(NKY,nt);sv(EK,enc);G.render()}return}
  if(a==='go'){parent.postMessage({aw:'rule',hash:g},location.origin);return}
  if(a==='lr'){lootOut=g==='s'?spoilsRoll():pickRoll(g);G.render();return}
  if(a==='lft'){var k=lootFallen();GM.render();return}
  if(a==='spt'){lootOut=spoilsRoll();GM.go('lo');return}
  if(a==='mt'){mi=+g;var l=list();trackPlay(l[mi]);G.render();return}
  if(a==='mp'){if(au.src){au.paused?au.play():au.pause()}else X.nx(1);setTimeout(G.render,50);return}
  if(a==='mn'){X.nx(1);return}if(a==='mb'){X.nx(-1);return}
  if(a==='ml'){lp=!lp;au.loop=lp;G.render();return}
  if(a==='tsave'){var nm=(($('#tmpln')||{}).value||'').trim()||('Template '+(loadTmpl().length+1));var arr=loadTmpl();arr.unshift({n:nm,items:JSON.parse(JSON.stringify(ES.items||[])),L:ES.L,th:ES.th,solo:!!ES.solo});saveTmpl(arr.slice(0,30));G.render();return}
  if(a==='tload'){var arr2=loadTmpl(),tp=arr2[+g];if(tp){ES.items=JSON.parse(JSON.stringify(tp.items||[]));if(tp.L)ES.L=tp.L;if(tp.th)ES.th=tp.th;ES.solo=!!tp.solo;G.render()}return}
  if(a==='tdel'){var arr3=loadTmpl();arr3.splice(+g,1);saveTmpl(arr3);G.render();return}
  if(a==='mdel'){if(!confirm('Remove this track from the library?'))return;musicDel(g).then(function(){if(_blobUrls[g]){revokeUrl(_blobUrls[g]);delete _blobUrls[g]}return musicLoad()}).then(function(){mi=-1;au.pause();G.render()});return}
};
X.input=function(e){var t=e.target,id=t.id,x=t.dataset.xi;
  if(x==='pu|name'){pun=t.value;return true}
  if(id==='el2'||id==='eth'||id==='een'||id==='ecnt'||id==='esolo'){ES.L=+($('#el2')||{}).value||ES.L;ES.th=$('#eth').value;ES.enemy=+$('#een').value;ES.count=Math.max(1,Math.min(50,+$('#ecnt').value||1));ES.solo=$('#esolo').checked;GM.render();return true}
  if(x&&x.indexOf('pk|')===0){ES.pk[+x.split('|')[1]]=+t.value;return true}
  if(id==='ll'||id==='ln'||id==='lc'||id==='ls'||id==='lsp'){LO.sp=($('#lsp')||{}).value?1:0;var q=function(s){var e=$(s);return e?e.value:null};LO.s=q('#ls')||LO.s;LO.L=+q('#ll')||LO.L;LO.n=+q('#ln')||LO.n;LO.c=q('#lc')||'';lootOut=null;GM.render();return true}
  if(id==='mc'){mcat=t.value;mi=-1;GM.render();return true}
  if(x){var p=x.split('|');if(p[0]==='vol'){au.volume=+t.value;return true}
    if(p[0]==='mtitle'||p[0]==='mcat2'){var tid=p[1];var row=(pl||[]).filter(function(z){return z.id===tid})[0];if(row){if(p[0]==='mtitle')row.t=t.value;else row.c=t.value;musicDb().then(function(db){db.transaction('tracks','readwrite').objectStore('tracks').put({id:row.id,t:row.t,c:row.c||'',a:row.a||'',mime:row.mime||'',size:row.size||0,added:row.added||Date.now()})});}return true}
    if(p[0]==='nt'||p[0]==='nb'){var n=nt.notes[p[1]];if(n){n[p[0]==='nt'?'t':'b']=t.value;n.upd=Date.now();sv(NKY,nt)}return true}
    if(p[0]==='nsid'){var n2=nt.notes[p[1]];if(n2){n2.sid=t.value||null;n2.upd=Date.now();sv(NKY,nt)}return true}}
  return false};
document.addEventListener('change',function(e){if(e.target.id!=='awbackup')return;var f=e.target.files&&e.target.files[0];if(!f)return;if(f.size>10*1024*1024){alert('Backup is too large.');return}var r=new FileReader();r.onload=function(){try{var d=JSON.parse(r.result);if(d.app!=='After World'||!d.storage||typeof d.storage!=='object')throw 0;if(!confirm('Restore this backup? Existing After World data on this device will be replaced.'))return;Object.keys(localStorage).forEach(function(k){if(k.indexOf('aw-')===0)localStorage.removeItem(k)});Object.keys(d.storage).forEach(function(k){if(k.indexOf('aw-')===0&&typeof d.storage[k]==='string')localStorage.setItem(k,d.storage[k])});alert('Backup restored. The app will now reload.');location.reload()}catch(x){alert('This is not a valid After World backup.')}};r.readAsText(f)});
})();

document.addEventListener('change',function(e){var id=e.target.id;if(id!=='ehr')return;try{localStorage.setItem('aw-heroes',String(Math.round(+e.target.value||4)))}catch(x){}GM.render()});
