(function(){
var P=window.PTC;
if(P){P.QUIZ=[
['How many days did the mobile phase last, and how were the conditions arranged?',['3 days, one per condition','6 days, conditions switched every day','6 days: 2 baseline, then 2 upward and 2 downward (order counterbalanced)','7 days, one condition per day'],2,'Days 1-2 were always baseline. The two instructed blocks (2 days each) were counterbalanced: 49.5% did upward first.'],
['Why did the authors ask for MODERATE upward comparisons?',['Moderate comparisons are easier to measure','Extreme upward standards seem out of reach and can lead to disengagement','Ethics committees required it','Extreme comparisons are impossible'],1,'Large negative gaps are linked to giving up and lower effort, so people were told to compare with someone only a little better (and, for symmetry, a little worse).'],
['Which daytime item is the manipulation check?',['Pushing: I am motivated to improve myself','Pride','Direction: In comparison to the other person, I perceived myself as ...','Domain'],2,'It tests whether the instruction shifted the direction people compared in: upward +0.96, downward -1.84 versus baseline, both in the moderate range.'],
['What is coasting?',['Giving up on a goal','Temporarily easing off because you are already ahead','Feeling proud','Comparing with a stranger'],1,'Coasting = I can currently rest on what I have already achieved. It was higher on downward days.'],
['During the day, what did upward-comparison days (vs. baseline) lead to?',['More pushing and effort intentions, and slightly more negative affect','More coasting and a better mood','No change in motivation','Higher self-esteem and more pride'],0,'Pushing +0.11, effort intentions +0.30 and negative affect +0.08, while coasting, positive affect and self-esteem were lower.'],
['How did the daytime signals differ from the end-of-day questionnaire?',['Signals were about the morning; the evening was about the afternoon','The evening questionnaire asked only about guilt','They asked identical questions at different times','Signals asked about one specific comparison; the evening asked about the whole day'],3,'During the day people reported on one specific comparison. At about 20:30 they rated how the whole day felt, including comparisons they had not reported before.'],
['What was the twist at the end of the day?',['Pushing was even higher after upward days','Self-esteem was unrelated to condition','Guilt was highest after downward days','Upward days felt farther from goals; downward days felt closer'],3,'Perceived goal closeness: upward -0.17, downward +0.23, although daytime pushing had been higher on upward days. Upward days also brought more disengagement in the evening.'],
['Which prediction failed in the daytime emotion results?',['Negative affect higher on upward days','Guilt higher on upward days (it was slightly lower)','Self-esteem lower on upward days','Positive affect higher on downward days'],1,'Guilt was -0.13 on upward days. The authors suggest people knew they were following instructions and felt less responsible; this explanation was post hoc.'],
['Which instruction did participants follow more strongly?',['Downward (about twice as strong as upward)','Upward','Both equally','Neither'],0,'Downward comparison shifted reports further from baseline (-1.84 versus +0.96), suggesting the downward instruction was easier to follow.'],
['Why is a within-subjects design with a baseline useful here?',['It avoids all self-report bias','It removes the need for counterbalancing','Each person is their own control: effects are differences from their own baseline days','It needs fewer questionnaires'],2,'Everyone experienced baseline, upward and downward days, so each person serves as their own comparison; counterbalancing guards against order effects.']
];
if(location.hash==='#/quiz'){window.dispatchEvent(new Event('hashchange'))}
}
})();
(function(){
'use strict';
var PASS='LEA',K='ptc_preview',D=document;
var css='#pv-fab{position:fixed;right:16px;bottom:16px;z-index:50;background:#0f2a43;color:#fff;border:0;border-radius:999px;padding:10px 18px;font:600 14px system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.3)}#pv-fab:focus-visible,#pv-box :focus-visible{outline:3px solid #e8a33d;outline-offset:2px}#pv-box{position:fixed;right:16px;bottom:64px;z-index:50;width:330px;max-width:calc(100vw - 32px);max-height:80vh;overflow:auto;background:#fff;border:1px solid #dfe5ec;border-radius:14px;padding:16px;box-shadow:0 10px 30px rgba(0,0,0,.25);font:14px/1.45 system-ui,sans-serif;color:#14212b}#pv-box[hidden]{display:none}#pv-box h4{margin:0 0 6px;color:#0f2a43;font-size:16px}#pv-box p{margin:6px 0}#pv-box label{display:block;margin:10px 0 2px;color:#5b6b78;font-size:12px}#pv-box select,#pv-box input{width:100%;padding:7px 9px;border:1.5px solid #dfe5ec;border-radius:8px;font:inherit}#pv-box button{margin:10px 6px 0 0;padding:8px 12px;border:0;border-radius:8px;background:#0f8b8d;color:#fff;font:600 13px system-ui,sans-serif;cursor:pointer}#pv-box button.g{background:#fff;color:#0a6c6e;border:1.5px solid #0f8b8d}#pv-box a{color:#0a6c6e;margin-right:12px;font-weight:600}#pv-msg{color:#b3392f;min-height:1.2em;font-size:12px}#pv-info{color:#5b6b78;font-size:12px}';
var st=D.createElement('style');st.textContent=css;D.head.appendChild(st);
var fab=D.createElement('button');fab.id='pv-fab';fab.type='button';fab.textContent='Preview';D.body.appendChild(fab);
var box=D.createElement('div');box.id='pv-box';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-label','Presenter preview');D.body.appendChild(box);
function unlocked(){try{return sessionStorage.getItem(K)==='1'}catch(e){return false}}
function put(k,v){localStorage.setItem(k,JSON.stringify(v))}
function $(id){return D.getElementById(id)}
function login(){
 box.innerHTML='<h4>Presenter preview</h4><p>Enter the password to skip the timeline and jump to any day, time or page.</p><label for=pv-pw>Password</label><input id=pv-pw type=password autocomplete=off><p id=pv-msg role=alert></p><button id=pv-ok type=button>Unlock</button>';
 var go=function(){if($('pv-pw').value.trim().toUpperCase()===PASS){try{sessionStorage.setItem(K,'1')}catch(e){}panel()}else{$('pv-msg').textContent='Wrong password.'}};
 $('pv-ok').onclick=go;$('pv-pw').onkeydown=function(e){if(e.key==='Enter')go()};$('pv-pw').focus();
}
var NAMES={1:'Control / baseline',2:'Upward comparison',3:'Downward comparison'};
function cond(day,order){var a=order==='up'?[1,1,2,2,3,3]:[1,1,3,3,2,2];return a[day-1]}
function panel(){
 var steps=[['0','Morning instruction (before 10:00)'],['1','Signal 1 · 10:00'],['2','Signal 2 · 12:30'],['3','Signal 3 · 15:00'],['4','Signal 4 · 17:30'],['5','Signal 5 · 20:00'],['6','End-of-day questionnaire · 20:30'],['7','Day complete']];
 var o=function(a){return a.map(function(x){return '<option value='+x[0]+'>'+x[1]+'</option>'}).join('')};
 box.innerHTML='<h4>Presenter preview</h4><p id=pv-info></p>'+
 '<label for=pv-ord>Counterbalancing</label><select id=pv-ord><option value=up>Upward first (days 3-4)</option><option value=down>Downward first (days 3-4)</option></select>'+
 '<label for=pv-day>Study day</label><select id=pv-day>'+o([[1,'Day 1'],[2,'Day 2'],[3,'Day 3'],[4,'Day 4'],[5,'Day 5'],[6,'Day 6']])+'</select>'+
 '<label for=pv-step>Time of day</label><select id=pv-step>'+o(steps)+'</select>'+
 '<button id=pv-go type=button>Jump there</button>'+
 '<p><b>Pages</b><br><a href=#/>Start</a><a href=#/design>Design</a><a href=#/guide>Guide</a><a href=#/data>Data</a><a href=#/quiz>Quiz</a></p>'+
 '<button id=pv-demo type=button class=g>Load demo data</button><button id=pv-clr type=button class=g>Clear data</button><button id=pv-lock type=button class=g>Lock</button>'+
 '<p id=pv-note style="color:#5b6b78;font-size:12px">Demo data is synthetic (built from the paper\'s effect directions) and only for previewing the Data page.</p>';
 var upd=function(){var c=cond(+$('pv-day').value,$('pv-ord').value);$('pv-info').textContent='Day '+$('pv-day').value+' = condition '+c+': '+NAMES[c]};
 $('pv-day').onchange=upd;$('pv-ord').onchange=upd;upd();
 $('pv-go').onclick=function(){
  var c=cond(+$('pv-day').value,$('pv-ord').value),s=parseInt(localStorage.getItem('ptc_session')||'0',10)||0;
  put('ptc_cond',c);put('ptc_step',+$('pv-step').value);put('ptc_session',s+1);
  location.hash='#/run';location.reload();
 };
 $('pv-demo').onclick=function(){demo();location.hash='#/data';location.reload()};
 $('pv-clr').onclick=function(){['ptc_rec','ptc_ev','ptc_cond','ptc_step','ptc_session'].forEach(function(k){localStorage.removeItem(k)});location.hash='#/';location.reload()};
 $('pv-lock').onclick=function(){try{sessionStorage.removeItem(K)}catch(e){}box.hidden=true};
}
function demo(){
 var s=7,r=function(){s=(s*16807)%2147483647;return s/2147483647};
 var base={pushing:4,coasting:3.4,disengagement:2.2,effort:3.6,selfesteem:0,posaffect:3,negaffect:2.2,pride:2.4,guilt:1.8};
 var eff={pushing:[0.11,-0.15],coasting:[-0.61,0.42],disengagement:[-0.12,-0.62],effort:[0.3,0.06],selfesteem:[-0.32,0.71],posaffect:[-0.35,0.53],negaffect:[0.08,-0.8],pride:[-0.57,0.31],guilt:[-0.13,-0.38]};
 var rg={pushing:[1,7],coasting:[1,7],disengagement:[1,7],effort:[1,6],selfesteem:[-3,3],posaffect:[1,5],negaffect:[1,5],pride:[1,5],guilt:[1,5]};
 var times=['10:00','12:30','15:00','17:30','20:00'],rec=[],ev=[];
 [1,2,3].forEach(function(c){
  for(var p=0;p<8;p++){
   for(var g=0;g<5;g++){
    var row={session:c*100+p,condition:c,condition_name:NAMES[c],signal:g+1,time:times[g],path:r()<0.52?'a':'b',domain:1+Math.floor(r()*18),encounter:1+Math.floor(r()*6),standard:1+Math.floor(r()*10),active:Math.floor(r()*7)-3};
    Object.keys(base).forEach(function(k){var v=base[k]+(c===2?eff[k][0]:c===3?eff[k][1]:0)+(r()-0.5)*2.4;v=Math.max(rg[k][0],Math.min(rg[k][1],v));row[k]=Math.round(v*100)/100});
    var rec2=0.4+(c===2?0.96:c===3?-1.84:0)+(r()-0.5)*3;rec2=Math.max(-5,Math.min(5,Math.round(rec2)));
    row.direction=-rec2;row.direction_recoded_up_positive=rec2;rec.push(row);
   }
   ev.push({session:c*100+p,condition:c,condition_name:NAMES[c],n_total:4+Math.floor(r()*4),n_up:2,n_lat:1,n_down:2,pushing_ev:3,coasting_ev:3,closeness_ev:4});
  }
 });
 put('ptc_rec',rec);put('ptc_ev',ev);put('ptc_session',900);
}
fab.onclick=function(){if(box.hidden){if(unlocked())panel();else login();box.hidden=false}else{box.hidden=true}};
})();
