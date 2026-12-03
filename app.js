(function(){
"use strict";
const P=window.PTC;
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ls={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const S={lang:ls.get("ptc_lang","EN"),learn:ls.get("ptc_learn",true),clock:ls.get("ptc_clock",true),cond:ls.get("ptc_cond",null),step:ls.get("ptc_step",0),
 session:ls.get("ptc_session",0),rec:ls.get("ptc_rec",[]),ev:ls.get("ptc_ev",[]),screen:null,imported:[],gtab:"daily",order:"up"};
const save=()=>{ls.set("ptc_lang",S.lang);ls.set("ptc_learn",S.learn);ls.set("ptc_clock",S.clock);ls.set("ptc_cond",S.cond);ls.set("ptc_step",S.step);ls.set("ptc_session",S.session);ls.set("ptc_rec",S.rec);ls.set("ptc_ev",S.ev)};
const T=(en,de)=>S.lang==="DE"&&de?de:en;
const STEPS=["morning",0,1,2,3,4,"evening","done"];
const app=$("#app");

function note(it){
  if(!S.learn)return "";
  return `<details class="note"><summary>What is this item for?</summary><p><b>Purpose.</b> ${esc(it.purpose)}</p>${it.paper?`<p><b>In the paper.</b> ${esc(it.paper)}</p>`:""}</details>`;
}
function itemHTML(it,pre){
  const name=pre+"_"+it.key; let ctl="";
  if(it.type==="choice"){
    ctl=`<select name="${name}" aria-label="${esc(it.en)}"><option value="">Select …</option>${it.options.map(o=>`<option value="${o[0]}">${esc(S.lang==="DE"?o[2]:o[1])}</option>`).join("")}</select>`;
  }else if(it.type==="direction"){
    ctl=`<div class="radios vert">${Object.keys(P.DIR).map(Number).sort((a,b)=>a-b).map(v=>`<label><input type="radio" name="${name}" value="${v}"><span>${v>0?"+":""}${v} &nbsp;${esc(P.DIR[v][S.lang==="DE"?1:0])}</span></label>`).join("")}</div>`;
  }else{
    let o="";for(let v=it.lo;v<=it.hi;v++)o+=`<label class="pill"><input type="radio" name="${name}" value="${v}"><span>${v}</span></label>`;
    ctl=`<div class="radios">${o}</div><div class="anchors"><span>${it.lo} = ${esc(it.anchors[0])}</span><span>${it.hi} = ${esc(it.anchors[1])}</span></div>`;
  }
  return `<fieldset class="item"><legend>${esc(T(it.en,it.de))}</legend>${ctl}${note(it)}</fieldset>`;
}
function readItem(it,pre){
  const name=pre+"_"+it.key;
  if(it.type==="choice"){const v=$(`[name="${name}"]`).value;return v===""?null:Number(v)}
  const c=$(`[name="${name}"]:checked`);return c?Number(c.value):null;
}
function chrome(){
  $("#lang").value=S.lang;$("#learn").checked=S.learn;$("#clock").checked=S.clock;
  $$("nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")===(location.hash||"#/")));
}

/* ---------- pages ---------- */
function home(){
  app.innerHTML=`<section class="hero"><p class="eyebrow">Interactive methods lab</p><h1>Prepare to Compare</h1>
  <p class="lead">Live one day of the study exactly as a participant did: the same instruction, the same five signals, the same questions. Then see why each design decision was made. By Ezzat Bachour & Charlotte Densch</p>
  <p class="cite">Diel, Hofmann, Grelle, Boecker &amp; Friese (2025). <i>Personality and Social Psychology Bulletin, 51</i>(9), 1523–1537. <a href="https://doi.org/10.1177/01461672231219378" target="_blank" rel="noopener">doi.org/10.1177/01461672231219378</a> · <a href="https://osf.io/djs3q/" target="_blank" rel="noopener">OSF materials</a></p></section>
  <section class="stats"><div><b>349</b><span>participants</span></div><div><b>6</b><span>days</span></div><div><b>5 + 1</b><span>signals per day</span></div><div><b>8,140</b><span>reported comparisons</span></div></section>
  <section class="card"><h2>1 · Enter your condition</h2><p class="muted">Participants did not choose their condition; here you do, so you can experience all three.</p>
  <form id="start" class="startrow"><label for="code">Condition code</label><input id="code" type="number" min="1" max="3" value="1" inputmode="numeric"><button class="btn" type="submit">Start my day</button></form>
  <div class="codes">${[1,2,3].map(c=>`<button class="code" data-c="${c}"><b>${c}</b><span>${esc(P.CONDITIONS[c].name)}</span></button>`).join("")}</div></section>
  <section class="grid3"><article class="card"><h3>Experience</h3><p>Instruction in the morning, five signals between 10:00 and 20:00, and an end-of-day questionnaire at about 20:30.</p></article>
  <article class="card"><h3>Understand</h3><p>Every item has a note: which construct it measures, which hypothesis it serves, and what the paper found.</p></article>
  <article class="card"><h3>Compare</h3><p>Export your answers, pool classmates' CSV files, and compare condition differences with the published effects.</p></article></section>`;
  $("#start").addEventListener("submit",e=>{e.preventDefault();const v=Math.round(Number($("#code").value));if(v>=1&&v<=3)begin(v);else alert("Please enter 1, 2 or 3.")});
  $$(".code").forEach(b=>b.addEventListener("click",()=>begin(Number(b.dataset.c))));
}
function begin(c){S.cond=c;S.step=0;S.session++;S.screen=null;save();location.hash="#/run";}

function run(){
  if(!S.cond){app.innerHTML=`<section class="card"><h2>No condition yet</h2><p>Enter 1, 2 or 3 on the <a href="#/">start page</a>.</p></section>`;return}
  const st=STEPS[S.step],c=S.cond,pre="s"+S.session+"_"+S.step;
  const head=`<div class="bar"><i style="width:${S.step/(STEPS.length-1)*100}%"></i></div><p class="muted small">Condition ${c}: ${esc(P.CONDITIONS[c].name)} · step ${S.step+1} of ${STEPS.length}</p>`;
  if(st==="morning"){
    app.innerHTML=head+`<section class="card"><p class="eyebrow">${S.clock?"Start of the first questionnaire (before 10:00)":"Instruction"}</p><h2>${c===1?"Baseline day":"Today's instruction"}</h2>
    <blockquote>${esc(T(P.MORNING[c].en,P.MORNING[c].de))}</blockquote>
    ${S.learn?`<details class="note" open><summary>Why is this here?</summary><p>This is the experimental manipulation. Only the instruction differs between conditions; the questionnaire is identical. Upward and downward instructions ask for <b>moderate</b> standards (a <i>little</i> better or worse) to avoid extreme upward comparisons that can cause disengagement. Wording is paraphrased; originals are on OSF.</p></details>`:""}
    <button class="btn" id="go">Begin first questionnaire</button></section>`;
    $("#go").onclick=()=>{S.step++;save();render()};
  }else if(typeof st==="number"){
    app.innerHTML=head+`<section class="card"><p class="eyebrow">${S.clock?`Signal ${st+1} of 5 · ${P.SIGNAL_TIMES[st]}`:`Signal ${st+1} of 5`}</p>
    ${S.clock?`<p class="muted small">In the study an SMS link arrived on the phone. Times here are illustrative (the paper reports 5 signals between 10:00 and 20:00).</p>`:""}
    ${c>1&&st>0?`<div class="banner">Reminder of today's focus: ${c===2?"upward":"downward"} comparisons (a little ${c===2?"better":"worse"}).</div>`:""}
    <fieldset class="item"><legend>${esc(T(P.SCREEN.en,P.SCREEN.de))}</legend><div class="radios"><label class="pill wide"><input type="radio" name="screen" value="yes"><span>Yes</span></label><label class="pill wide"><input type="radio" name="screen" value="no"><span>No</span></label></div>
    ${S.learn?`<details class="note"><summary>What is this item for?</summary><p>${esc(P.SCREEN.purpose)}</p></details>`:""}</fieldset>
    <div id="rest" hidden><div class="banner soft" id="ptxt"></div><label class="inline" id="freqrow">How many comparisons since the last signal? <input type="number" id="freq" min="1" max="20" value="1"></label>
    <div id="qs">${P.SIGNAL.map((it,i)=>(i===0||P.SIGNAL[i-1].block!==it.block?`<h3 class="blk">Block ${esc(it.block)}</h3>`:"")+itemHTML(it,pre)).join("")}</div>
    ${c>1?`<div class="banner">${esc(P.REMINDER[c])}</div>${S.learn?`<p class="muted small">Every daily questionnaire ended with this reminder.</p>`:""}`:""}
    <p class="err" id="err" role="alert"></p><button class="btn" id="sub">Submit signal ${st+1}</button></div></section>`;
    $$('[name="screen"]').forEach(r=>r.addEventListener("change",()=>{const p=r.value==="yes"?"a":"b";S.screen=p;$("#rest").hidden=false;$("#ptxt").textContent=P.PATH[p];$("#freqrow").hidden=p==="b"}));
    $("#sub").onclick=()=>{
      const ans={};let miss=0;P.SIGNAL.forEach(it=>{const v=readItem(it,pre);ans[it.key]=v;if(v==null)miss++});
      if(miss){$("#err").textContent=`Please answer all items (${miss} missing).`;return}
      const row=Object.assign({session:S.session,condition:c,condition_name:P.CONDITIONS[c].name,signal:st+1,time:P.SIGNAL_TIMES[st],path:S.screen},ans);
      row.direction_recoded_up_positive=-ans.direction;S.rec.push(row);S.step++;S.screen=null;save();render();window.scrollTo(0,0);
    };
  }else if(st==="evening"){
    app.innerHTML=head+`<section class="card"><p class="eyebrow">${S.clock?"End-of-day questionnaire · about "+P.EVENING_TIME:"End-of-day questionnaire"}</p>
    <div class="banner soft">The following questions refer to ALL social comparisons you made today, not only those you reported at the five signals.</div>
    <fieldset class="item"><legend>${esc(T(P.COUNTS.en,P.COUNTS.de))}</legend><div class="counts"><label>Total<input type="number" min="0" max="50" value="0" id="n_t"></label><label>Worse (upward)<input type="number" min="0" max="50" value="0" id="n_u"></label><label>Similar<input type="number" min="0" max="50" value="0" id="n_l"></label><label>Better (downward)<input type="number" min="0" max="50" value="0" id="n_d"></label></div>${S.learn?`<details class="note"><summary>What is this item for?</summary><p>${esc(P.COUNTS.purpose)}</p></details>`:""}</fieldset>
    ${P.EVENING.map(it=>itemHTML(it,pre)).join("")}<p class="err" id="err" role="alert"></p><button class="btn" id="sub">Submit end-of-day questionnaire</button></section>`;
    $("#sub").onclick=()=>{
      const ans={};let miss=0;P.EVENING.forEach(it=>{const v=readItem(it,pre);ans[it.key]=v;if(v==null)miss++});
      if(miss){$("#err").textContent=`Please answer all items (${miss} missing).`;return}
      S.ev.push(Object.assign({session:S.session,condition:c,condition_name:P.CONDITIONS[c].name,n_total:+$("#n_t").value,n_up:+$("#n_u").value,n_lat:+$("#n_l").value,n_down:+$("#n_d").value},ans));
      S.step++;save();render();window.scrollTo(0,0);
    };
  }else{
    const mine=S.rec.filter(r=>r.session===S.session);
    const m=k=>mine.length?(mine.reduce((a,r)=>a+r[k],0)/mine.length).toFixed(2):"–";
    app.innerHTML=head+`<section class="card"><h2>Day complete</h2><p>Thank you. Your answers are stored only in this browser.</p>
    <table class="tbl"><thead><tr><th>Your day: ${esc(P.CONDITIONS[c].name)}</th>${P.CORE.map(k=>`<th>${k}</th>`).join("")}</tr></thead><tbody><tr><td>Mean across ${mine.length} signals</td>${P.CORE.map(k=>`<td>${m(k)}</td>`).join("")}</tr></tbody></table>
    <p class="actions"><a class="btn" href="#/">Try another condition</a> <a class="btn ghost" href="#/data">Open my data</a></p></section>`;
  }
}

function design(){
  const up=S.order==="up",A=up?"Upward":"Downward",B=up?"Downward":"Upward";
  const instr=x=>x==="Baseline"?"none":`compare a little ${x==="Upward"?"better":"worse"}`;
  const dl=["Baseline","Baseline",A,A,B,B];
  app.innerHTML=`<section class="card"><h2>Design map</h2><p class="muted">Within-subjects, preregistered ecological momentary intervention. Pick the counterbalanced order:</p>
  <div class="seg"><button class="${up?"on":""}" data-o="up">Upward first</button><button class="${up?"":"on"}" data-o="down">Downward first</button></div>
  <div class="days">${dl.map((x,i)=>`<div class="day ${x.toLowerCase()}"><b>Day ${i+1}</b><span>${x}</span><small>${instr(x)}</small></div>`).join("")}</div>
  <p class="muted small">Days 1–2 were always baseline. 49.5% of participants did upward first, 50.5% downward first.</p></section>
  <section class="card"><h2>One day</h2><ol class="timeline"><li><b>Start of first questionnaire</b><span>Condition instruction (upward and downward days only)</span></li>
  ${P.SIGNAL_TIMES.map((t,i)=>`<li><b>${t}</b><span>Signal ${i+1}: screening → Path a (recent) or b (recalled) → domain, direction, standard, motivation, emotions → reminder on instructed days</span></li>`).join("")}
  <li><b>${P.EVENING_TIME}</b><span>End-of-day questionnaire about ALL comparisons of the day</span></li></ol><p class="muted small">Paper: 5 signals between 10:00 and 20:00, evening questionnaire around 20:30. Exact signal times are illustrative.</p></section>
  <section class="card"><h2>Facts</h2><ul class="facts"><li>N = 349 (358 recruited, 9 excluded); aged 18–66 (<i>M</i> = 26.81, <i>SD</i> = 8.66); 76% female; 64% students; native German speakers.</li>
  <li>Screening → intake questionnaire (traits, demographics, goals for the next week) → 6-day mobile phase via SMS links (SoSci Survey).</li>
  <li>8,140 comparisons reported (the abstract says 8,612); response rate 78%; end-of-day response rate 80% (1,716 questionnaires).</li>
  <li>Multilevel random-intercept models; condition dummy-coded with baseline as reference.</li>
  <li>Compensation: 5 € intake, 20 € for ≥ 70% completion, lottery for 100 €.</li></ul><p class="muted small">${esc(P.SCALE_NOTE)}</p></section>`;
  $$(".seg button").forEach(b=>b.onclick=()=>{S.order=b.dataset.o;design()});
}

function guide(){
  const items=S.gtab==="daily"?P.SIGNAL:P.EVENING;
  const rng=it=>it.type==="choice"?"list":it.type==="direction"?"−5…+5":it.lo+"…"+it.hi;
  app.innerHTML=`<section class="card"><h2>Item guide</h2><div class="seg"><button class="${S.gtab==="daily"?"on":""}" data-t="daily">Daily (5 signals)</button><button class="${S.gtab==="ev"?"on":""}" data-t="ev">End of day</button></div>
  <input id="q" class="search" placeholder="Filter items …" aria-label="Filter items">
  <div class="scroll"><table class="tbl" id="gt"><thead><tr><th>Item</th><th>Question</th><th>Frage (DE)</th><th>Scale</th><th>Purpose</th><th>Paper (b vs. baseline)</th></tr></thead><tbody>
  ${items.map(it=>`<tr><td><code>${it.key}</code></td><td>${esc(it.en)}</td><td>${esc(it.de)}</td><td>${rng(it)}</td><td>${esc(it.purpose)}</td><td>${esc(it.paper)}</td></tr>`).join("")}</tbody></table></div>
  <p class="muted small">${esc(P.SCALE_NOTE)}</p></section>`;
  $$(".seg button").forEach(b=>b.onclick=()=>{S.gtab=b.dataset.t;guide()});
  $("#q").oninput=e=>{const q=e.target.value.toLowerCase();$$("#gt tbody tr").forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(q))};
}

function toCSV(rows){if(!rows.length)return'';const NL=String.fromCharCode(10),keys=[];rows.forEach(r=>Object.keys(r).forEach(k=>{if(!keys.includes(k))keys.push(k)}));
  const q=v=>{v=v==null?'':String(v);return(v.indexOf(',')>=0||v.indexOf('"')>=0||v.indexOf(NL)>=0)?'"'+v.replace(/"/g,'""')+'"':v};
  return [keys.join(',')].concat(rows.map(r=>keys.map(k=>q(r[k])).join(','))).join(NL)}
function parseCSV(t){const NL=String.fromCharCode(10),CR=String.fromCharCode(13),rows=[];let r=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];
  if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
  else if(c==='"')q=true;else if(c===','){r.push(f);f=''}else if(c===NL||c===CR){if(c===CR&&t[i+1]===NL)i++;r.push(f);f='';if(r.length>1||r[0]!=='')rows.push(r);r=[]}else f+=c}
  if(f!==''||r.length){r.push(f);rows.push(r)}
  const h=rows.shift()||[];return rows.map(a=>{const o={};h.forEach((k,i)=>{const n=Number(a[i]);o[k]=a[i]!==''&&!isNaN(n)?n:a[i]});return o})}
function download(name,text){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"text/csv"}));a.download=name;a.click()}

function data(){
  const all=S.rec.concat(S.imported);
  let body=`<section class="card"><h2>My data &amp; class pooling</h2><p class="muted">Stored only in your browser. Export a CSV, or import several classmates' CSV files to pool them.</p>
  <p class="actions"><button class="btn" id="dl" ${S.rec.length?"":"disabled"}>Download signals (CSV)</button> <button class="btn ghost" id="dle" ${S.ev.length?"":"disabled"}>Download end-of-day (CSV)</button>
  <label class="btn ghost filebtn">Import CSV(s)<input type="file" id="imp" accept=".csv" multiple hidden></label> <button class="btn ghost danger" id="clr">Delete my data</button></p>
  <p class="small">${S.rec.length} own signals · ${S.imported.length} imported rows</p></section>`;
  if(all.length){
    const g={};all.forEach(r=>{(g[r.condition_name]=g[r.condition_name]||[]).push(r)});
    const mean=(a,k)=>a.reduce((s,r)=>s+(+r[k]||0),0)/a.length;
    const names=Object.keys(g);
    body+=`<section class="card"><h2>Means by condition</h2><div class="scroll"><table class="tbl"><thead><tr><th>Condition</th><th>n</th>${P.CORE.map(k=>`<th>${k}</th>`).join("")}<th>direction (up +)</th></tr></thead><tbody>${names.map(n=>`<tr><td>${esc(n)}</td><td>${g[n].length}</td>${P.CORE.map(k=>`<td>${mean(g[n],k).toFixed(2)}</td>`).join("")}<td>${mean(g[n],"direction_recoded_up_positive").toFixed(2)}</td></tr>`).join("")}</tbody></table></div></section>`;
    const B=g["Control / baseline"],U=g["Upward comparison"],D=g["Downward comparison"];
    if(B&&U&&D){
      body+=`<section class="card"><h2>Your differences vs. the paper</h2><div class="scroll"><table class="tbl"><thead><tr><th>Variable</th><th>Yours: up − baseline</th><th>Paper up</th><th>Yours: down − baseline</th><th>Paper down</th></tr></thead><tbody>${P.CORE.map(k=>{
        const u=mean(U,k)-mean(B,k),d=mean(D,k)-mean(B,k),p=P.PAPER[k];
        return `<tr><td>${k}</td><td>${u.toFixed(2)}</td><td>${p[0].toFixed(2)}</td><td>${d.toFixed(2)}</td><td>${p[1].toFixed(2)}</td></tr>`}).join("")}</tbody></table></div>
      <p class="muted small">A handful of answers cannot reproduce the paper (349 people, multilevel models, thousands of reports; scales differ slightly). Discuss the pattern, not the exact numbers.</p></section>`;
    }else body+=`<section class="card"><p class="muted">Run conditions 1, 2 and 3 (or import classmates' files) to compare with the paper.</p></section>`;
  }
  app.innerHTML=body;
  $("#dl").onclick=()=>download("signals.csv",toCSV(S.rec));$("#dle").onclick=()=>download("end_of_day.csv",toCSV(S.ev));
  $("#clr").onclick=()=>{if(confirm("Delete all stored answers?")){S.rec=[];S.ev=[];S.imported=[];S.session=0;S.cond=null;S.step=0;save();data()}};
  $("#imp").onchange=async e=>{for(const f of e.target.files){S.imported=S.imported.concat(parseCSV(await f.text()).filter(r=>r.condition_name))}data()};
}

function quiz(){
  app.innerHTML=`<section class="card"><h2>Method quiz</h2><p class="muted">Answer to see the explanation immediately.</p><div id="qz">${P.QUIZ.map((q,i)=>`<fieldset class="item" data-i="${i}"><legend>${i+1}. ${esc(q[0])}</legend><div class="radios vert">${q[1].map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"><span>${esc(o)}</span></label>`).join("")}</div><p class="fb" hidden></p></fieldset>`).join("")}</div>
  <p class="score" id="sc">Score: 0 / 0 answered (of ${P.QUIZ.length})</p></section>`;
  const res={};
  $$("#qz input").forEach(r=>r.addEventListener("change",()=>{const fs=r.closest("fieldset"),i=+fs.dataset.i,q=P.QUIZ[i],ok=+r.value===q[2];res[i]=ok;
    const fb=$(".fb",fs);fb.hidden=false;fb.className="fb "+(ok?"ok":"bad");fb.textContent=(ok?"Correct. ":"Not quite. ")+q[3];
    $("#sc").textContent=`Score: ${Object.values(res).filter(Boolean).length} / ${Object.keys(res).length} answered (of ${P.QUIZ.length})`}));
}

const ROUTES={"":home,"run":run,"design":design,"guide":guide,"data":data,"quiz":quiz};
function render(){const r=location.hash.slice(1).replace(/^[/]/,'');(ROUTES[r]||home)();chrome()}
window.addEventListener("hashchange",()=>{render();window.scrollTo(0,0)});
$("#lang").onchange=e=>{S.lang=e.target.value;save();render()};
$("#learn").onchange=e=>{S.learn=e.target.checked;save();render()};
$("#clock").onchange=e=>{S.clock=e.target.checked;save();render()};
render();
})();
