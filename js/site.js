(function(){
"use strict";
var G=window.GAMES||[],P=window.PAGE,root=document.getElementById("root");
var I={
people:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>',
target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1"/>',
box:'<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>',
chat:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3.2A8 8 0 1 1 21 12z"/><path d="M9 11h.01M13 11h.01M17 11h.01"/>',
frame:'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><circle cx="12" cy="9.5" r="2"/><path d="M8 16.5a4 4 0 0 1 8 0"/>',
plus:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',
masks:'<path d="M3 4c3 1.2 6 1.2 9 0v7a5 5 0 0 1-9 0z"/><path d="M6 8h.01M9 8h.01M5.8 11.6c1 .9 2.4.9 3.4 0"/><path d="M14.5 9.3c2.2.5 4.3.2 6.5-.6v7a4.7 4.7 0 0 1-8.5 1.6"/><path d="M15.7 13h.01M18.7 13h.01M15.6 17c1-.9 2.3-.9 3.2 0"/>',
clock:'<circle cx="12" cy="13" r="9"/><path d="M12 8v5l3 2M9 1.5h6"/>',
book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
star:'<path d="M12 2l3 7 7 .6-5.3 4.7L18 21l-6-3.7L6 21l1.3-6.7L2 9.6 9 9z"/>',
home:'<path d="M3 11l9-8 9 8M5 9.5V21h14V9.5"/>',
play:'<circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z"/>'};
function ic(n,s){return '<svg viewBox="0 0 24 24" width="'+(s||26)+'" height="'+(s||26)+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+'</svg>'}
function e(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function $(s,r){return(r||document).querySelector(s)}
function all(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function ext(u,t){return '<a href="'+e(u)+'" target="_blank" rel="noopener">'+e(t)+' ↗</a>'}
/* The home page tiles. "full" makes a tile stretch across both columns. */
var S=[
{id:"ensemble",i:"people",t:"Ensemble and Teamwork",p:"Connect, cooperate and listen as a group"},
{id:"focus",i:"target",t:"Focus and Quick Reactions",p:"Sharpen your attention and energy"},
{id:"imagination",i:"box",t:"Imagination and Mime",p:"Tell stories without words"},
{id:"improvisation",i:"chat",t:"Improvisation and Character",p:"Accept ideas and build a scene"},
{id:"tableaux",i:"frame",t:"Physical Theatre and Tableaux",p:"Create strong stage pictures"},
{id:"more-games",i:"plus",t:"More Drama Games",p:"Evolution, Fruit Salad, Bang! and others"},
{id:"theatresports",i:"masks",t:"Theatresports Games",p:"25 short improvisation challenges",full:1},
{id:"toolkit",i:"clock",t:"Game Picker and Timer",p:"Random games, prompt cards and warm-up plans"},
{id:"sources",i:"book",t:"Videos, Websites and Sources",p:"Where everything on this site comes from"},
{id:"extension",i:"star",t:"Extension Task",p:"Extra work to stretch your drama skills",full:1}];
var me=S.filter(function(s){return s.id===P.id})[0];
function shell(cls,inner){
 root.innerHTML='<a class="skip" href="#main">Skip to content</a><header class="bar"><a class="brand" href="index.html"><i>DRAMA</i>Junior Drama</a>'+(me?'<a class="btn hm" href="index.html">Home</a>':'')+'<button class="btn ghost" id="mb" aria-haspopup="true" aria-expanded="false">☰ Menu</button></header><main class="'+cls+'" id="main">'+(me?'<div class="ph"><span class="ic">'+ic(me.i,22)+'</span><h1>'+e(me.t)+'</h1><p class="lead">'+e(P.lead||me.p)+'</p></div>':'')+inner+'</main>';
 $("#mb").onclick=openMenu;
}
function openMenu(){
 var w=document.createElement("div"),b=$("#mb");
 w.innerHTML='<div class="scrim"></div><nav class="menu" aria-label="All sections"><div class="mh"><b>Go to</b><button class="btn">Close</button></div><div class="mg"><a class="home" href="index.html">'+ic("home",20)+'Home</a>'+S.map(function(s){return'<a href="'+s.id+'.html">'+ic(s.i,20)+e(s.t)+'</a>'}).join("")+'</div></nav>';
 document.body.appendChild(w);b.setAttribute("aria-expanded","true");
 function close(){w.remove();b.setAttribute("aria-expanded","false");document.removeEventListener("keydown",k);b.focus()}
 function k(ev){if(ev.key==="Escape")close()}
 document.addEventListener("keydown",k);$(".scrim",w).onclick=close;$(".mh button",w).onclick=close;$(".mh button",w).focus();
}
/* YouTube: the player only loads after a click */
function ytid(v){var m=String(v||"").match(/(?:v=|youtu\.be\/|embed\/|shorts\/|^)([\w-]{11})(?:[?&#]|$)/);return m?m[1]:""}
function vid(id,title,by){return '<div class="vid"><button data-yt="'+e(id)+'" aria-label="Play video: '+e(title)+'"><img src="https://i.ytimg.com/vi/'+e(id)+'/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()"><span class="pl"><svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></button></div><p class="vc">'+e(title)+(by?' by '+e(by):'')+'. '+ext("https://www.youtube.com/watch?v="+id,"Watch on YouTube")+'</p>'}
document.addEventListener("click",function(ev){
 var b=ev.target.closest&&ev.target.closest("[data-yt]");if(!b)return;
 b.parentNode.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+b.getAttribute("data-yt")+'?autoplay=1&rel=0" title="Video player" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
});
/* list on the left, item on the right; the web address remembers the item */
function library(items,render,badge){
 shell("fit",'<div class="lib"><nav class="list" aria-label="'+e(me.t)+'">'+items.map(function(g,n){return'<a class="li" href="#'+e(g.id)+'"><span class="k">'+(n+1)+'</span>'+e(g.n)+(badge(g)?'<span class="v" title="Has a video">'+ic("play",18)+'</span>':'')+'</a>'}).join("")+'</nav><section class="game" aria-live="polite"></section></div>');
 var box=$(".game");
 function show(first){
  var h=decodeURIComponent(location.hash.slice(1)),n=0;items.forEach(function(g,k){if(g.id===h)n=k});
  all(".li").forEach(function(a,k){a.classList.toggle("on",k===n);if(k===n){a.setAttribute("aria-current","true");var l=$(".list");if(a.offsetTop<l.scrollTop||a.offsetTop+40>l.scrollTop+l.clientHeight)l.scrollTop=a.offsetTop-60}else a.removeAttribute("aria-current")});
  box.innerHTML=render(items[n]);
  var f=$("[data-full]",box);if(f){if(!box.requestFullscreen)f.hidden=true;f.onclick=function(){document.fullscreenElement?document.exitFullscreen():box.requestFullscreen()}}
  var p=$("[data-print]",box);if(p)p.onclick=function(){window.print()};
  if(!first&&window.innerWidth<=900)box.scrollIntoView();
 }
 window.addEventListener("hashchange",function(){show()});show(!location.hash);
}
function gameCard(g){
 var v=g.video,links=g.links||[];
 return '<div class="gb"><h2>'+e(g.n)+'</h2><button class="btn blue" data-full>Full screen</button><button class="btn blue" data-print>Print</button></div><div class="gs"><p class="facts"><span><b>Time</b> '+e(g.time)+'</span><span><b>Group</b> '+e(g.group)+'</span><span><b>You need</b> '+e(g.eq)+'</span></p><p class="dev">Builds: '+e(g.dev)+'</p><div class="cols'+(v?'':' one')+'"><div><h3>How to play</h3><ol class="steps">'+g.steps.map(function(s){return'<li>'+e(s)+'</li>'}).join("")+'</ol><div class="box"><h3>Change it up</h3><p>'+e(g.vary)+'</p></div><div class="box y"><h3>Year 9 challenge</h3><p>'+e(g.y9)+'</p></div></div><div>'+(v?vid(v.id,v.t,v.by)+(v.note?'<p class="vc">'+e(v.note)+'</p>':''):'')+'<div class="box"><h3>Reflect</h3><p>What did the group do well? Which drama skill did you use? What would improve the next round?</p></div>'+(links.length?'<div class="see"><b>Read more</b><ul>'+links.map(function(l){return'<li>'+ext(l[1],l[0])+'</li>'}).join("")+'</ul></div>':'')+'</div></div></div>';
}
/* ---------- pages ---------- */
var pages={
home:function(){shell("fit",'<div class="hero"><h1>Choose a section</h1><p>Tap a tile to begin.</p></div><div class="home">'+S.map(function(s){return'<a class="tile'+(s.full?' full':'')+'" href="'+s.id+'.html"><span class="ti">'+ic(s.i)+'</span><span class="tt"><h2>'+e(s.t)+'</h2><p>'+e(s.p)+'</p></span><span class="go" aria-hidden="true">›</span></a>'}).join("")+'</div>')},
games:function(){library(G.filter(function(g){return g.cat===P.id}),gameCard,function(g){return g.video})},
extension:function(){
 var T=window.EXTENSION_TASKS;
 if(!T||!T.length){shell("fit",'<div class="pane"><div class="empty"><span class="ti">'+ic("star",38)+'</span><h2>'+(T?'Extension tasks are on their way':'This page needs a quick fix')+'</h2><p>'+(T?'Your teacher will add extra work here. Until then, try a Year 9 challenge on any game.':'There is a typing mistake in the file js/extension-tasks.js. Check for a missing comma or quote mark.')+'</p><p><a class="btn" href="toolkit.html">Pick a random game</a></p></div></div>');return}
 T=T.map(function(t,k){return{id:"task-"+(k+1),n:t.title||"Task "+(k+1),t:t}});
 library(T,function(x){
  var t=x.t,f=(t.files||[]).map(function(a){return typeof a==="string"?{name:a,file:a}:a}),L=t.links||[],y=ytid(t.video);
  function src(a){return /^https?:/.test(a.file)?a.file:"media/extension/"+a.file.split("/").map(encodeURIComponent).join("/")}
  var pdf=f.filter(function(a){return/\.pdf$/i.test(a.file)})[0],im=f.filter(function(a){return/\.(png|jpe?g|gif|webp)$/i.test(a.file)}),mv=f.filter(function(a){return/\.mp4$/i.test(a.file)});
  return '<div class="gb"><h2>'+e(x.n)+'</h2><button class="btn blue" data-full>Full screen</button></div><div class="gs">'+(t.about?'<p>'+e(t.about)+'</p>':'')+((t.steps||[]).length?'<h3>What to do</h3><ol class="steps">'+t.steps.map(function(s){return'<li>'+e(s)+'</li>'}).join("")+'</ol>':'')+(f.length?'<div class="frow">'+f.map(function(a){return'<a class="btn" href="'+e(src(a))+'" target="_blank" rel="noopener">Open '+e(a.name)+'</a>'}).join("")+'</div>':'')+(L.length?'<div class="see"><b>Websites</b><ul>'+L.map(function(a){return'<li>'+ext(a.url,a.name||a.url)+'</li>'}).join("")+'</ul></div><br>':'')+(y?'<div style="max-width:760px">'+vid(y,x.n)+'</div>':'')+mv.map(function(a){return'<video controls preload="metadata" style="width:100%;max-width:760px" src="'+e(src(a))+'"></video>'}).join("")+im.map(function(a){return'<img style="max-width:100%;border-radius:10px" src="'+e(src(a))+'" alt="'+e(a.name)+'">'}).join("")+(pdf&&window.innerWidth>900?'<iframe class="pdf" title="'+e(pdf.name)+'" src="'+e(src(pdf))+'"></iframe>':'')+'</div>';
 },function(x){return ytid(x.t.video)});
},
toolkit:function(){
 var tabs=[["picker","Game picker"],["prompts","Prompt cards"],["timer","Timer"],["plans","Warm-up plans"]];
 shell("fit",'<div class="stabs">'+tabs.map(function(t){return'<button data-t="'+t[0]+'">'+t[1]+'</button>'}).join("")+'</div><div class="pane"></div>');
 var pane=$(".pane"),K=window.TOOLKIT,tick,clr;
 function byName(n){return G.filter(function(g){return g.n===n})[0]}
 function link(g){return g.cat+".html#"+g.id}
 var V={
 picker:function(){
  pane.innerHTML='<div class="ctr"><div class="row"><label>Category<select id="fc"><option value="">Any category</option>'+S.slice(0,7).map(function(s){return'<option value="'+s.id+'">'+e(s.t)+'</option>'}).join("")+'</select></label><label>Group size<select id="fg"><option value="">Any size</option><option value="p">Pairs</option><option value="s">Small groups</option><option value="w">Whole class</option></select></label><button class="btn" id="spin">Pick a game</button></div><div class="stagebox" aria-live="polite"><div class="big" id="res">What will you play?</div><div id="rm">Choose a category or go completely random.</div><div id="ro"></div></div></div>';
  $("#spin").onclick=function(){
   var c=$("#fc").value,s=$("#fg").value,L=G.filter(function(g){return(!c||g.cat===c)&&(!s||g.size.indexOf(s)>=0)});
   clearInterval(tick);$("#ro").innerHTML="";
   if(!L.length){$("#res").textContent="No match";$("#rm").textContent="No game in that category suits that group size. Try another.";return}
   var n=0,stop=window.matchMedia("(prefers-reduced-motion:reduce)").matches?1:14;
   $("#rm").textContent="";
   tick=setInterval(function(){var g=pick(L);$("#res").textContent=g.n;if(++n>=stop){clearInterval(tick);$("#rm").textContent=g.time+", "+g.group.charAt(0).toLowerCase()+g.group.slice(1);$("#ro").innerHTML='<a class="btn" href="'+link(g)+'">Show me how to play</a>'}},80);
  };},
 prompts:function(){
  pane.innerHTML='<div class="ctr"><p style="margin:0">Tap a card to change it, or deal a new set for your next scene.</p><div class="pcs">'+Object.keys(K.prompts).map(function(k){return'<button class="pc" data-k="'+e(k)+'"><small>'+e(k)+'</small><b></b></button>'}).join("")+'</div><button class="btn" id="deal">Deal new cards</button></div>';
  function deal(b){var x=$("b",b),n;do{n=pick(K.prompts[b.getAttribute("data-k")])}while(n===x.textContent);x.textContent=n}
  all(".pc").forEach(function(b){deal(b);b.onclick=function(){deal(b)}});$("#deal").onclick=function(){all(".pc").forEach(deal)};},
 timer:function(){
  var left=60,set=60,end=0,run=false,ac;
  pane.innerHTML='<div class="ctr"><div class="row">'+[[30,"30 sec"],[60,"1 min"],[120,"2 min"],[180,"3 min"],[300,"5 min"],[600,"10 min"]].map(function(x){return'<button class="btn line" data-s="'+x[0]+'">'+x[1]+'</button>'}).join("")+'</div><div class="clock" role="timer"></div><div class="row"><button class="btn" id="go">Start</button><button class="btn line" id="rs">Reset</button></div></div>';
  function draw(){var s=Math.ceil(left);$(".clock").textContent=Math.floor(s/60)+":"+("0"+s%60).slice(-2);$(".clock").classList.toggle("end",s<=10);$("#go").textContent=run?"Pause":"Start"}
  function stop(){run=false;clearInterval(tick)}
  function bell(){if(!ac)return;[0,.35,.7].forEach(function(d){var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.25,ac.currentTime+d);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d+.3);o.start(ac.currentTime+d);o.stop(ac.currentTime+d+.3)})}
  $("#go").onclick=function(){
   if(run){stop();draw();return}
   if(left<=0)left=set;var A=window.AudioContext||window.webkitAudioContext;if(A&&!ac)ac=new A();
   run=true;end=Date.now()+left*1000;
   tick=setInterval(function(){left=Math.max(0,(end-Date.now())/1000);if(left<=0){stop();bell()}draw()},100);draw()};
  $("#rs").onclick=function(){stop();left=set;draw()};
  all("[data-s]").forEach(function(b){b.onclick=function(){stop();set=left=+b.getAttribute("data-s");draw()}});
  clr=function(){if(ac)ac.close()};draw();},
 plans:function(){pane.innerHTML='<div class="combos">'+K.plans.map(function(c){return'<div class="combo"><h3>'+e(c[0])+'</h3><ol>'+c[1].map(function(x){var g=byName(x[0]);return'<li>'+(g?'<a href="'+link(g)+'">'+e(x[0])+'</a>':e(x[0]))+', '+x[1]+' min</li>'}).join("")+'</ol></div>'}).join("")+'</div><h3>Improvisation reminders</h3><ul>'+K.tips.map(function(t){return'<li><b>'+e(t[0])+'</b> '+e(t[1])+'</li>'}).join("")+'</ul><div class="frow"><a class="btn" href="media/posters/improvisation-reminders.pdf" target="_blank" rel="noopener">Open the reminders poster</a><a class="btn" href="media/posters/drama-reflection-page.pdf" target="_blank" rel="noopener">Open the reflection page</a></div>'}};
 function show(){var h=location.hash.slice(1);if(!V[h])h="picker";clearInterval(tick);if(clr){clr();clr=null}all(".stabs button").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-t")===h);b.setAttribute("aria-pressed",b.getAttribute("data-t")===h)});V[h]()}
 all(".stabs button").forEach(function(b){b.onclick=function(){location.hash=b.getAttribute("data-t")}});
 window.addEventListener("hashchange",show);show();
},
sources:function(){
 var X=window.SOURCES,v=G.filter(function(g){return g.video});
 function cite(c){return'<li>'+c[0]+' '+(c[1]?ext(c[1],c[1]):'')+'</li>'}
 shell("flow",'<div class="doc"><p>Game instructions are adapted for students from the Junior Drama Games Handbook. The Theatresports games are adapted from Impro Australia’s Schools Challenge Handbook. Links were last checked on '+e(X.checked)+'.</p><h2>Helpful websites</h2><ul>'+X.sites.map(function(s){return'<li><b>'+ext(s[1],s[0])+'</b> '+e(s[2])+'</li>'}).join("")+'</ul><h2>Victorian Curriculum F–10 Version 2.0: Drama</h2><p>Suggested links between each section and the content descriptions.</p><div class="tw"><table><tr><th>Section</th><th>Levels 7 and 8</th><th>Levels 9 and 10</th></tr>'+X.map.map(function(r){return'<tr><td>'+e(r[0])+'</td><td>'+r[1].join(", ")+'</td><td>'+r[2].join(", ")+'</td></tr>'}).join("")+'</table></div><h3>What the codes say</h3><ul>'+Object.keys(X.codes).map(function(k){return'<li><b>'+k+'</b> '+e(X.codes[k])+'</li>'}).join("")+'</ul><h2>References</h2><ul>'+X.refs.map(cite).join("")+'</ul><h2>Videos</h2><p>Every video belongs to its creator and plays from YouTube.</p><ul>'+X.videos.map(cite).join("")+'</ul></div>');
}};
pages[P.type]();
document.title=me?me.t+" – Junior Drama":"Junior Drama";
})();
