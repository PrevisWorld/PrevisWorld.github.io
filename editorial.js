(()=>{
'use strict';
const B=window.P2V_BUNDLE, E=window.P2V_EXTENDED, C=window.P2V_CURATED;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clock=t=>`${Math.floor((t||0)/60)}:${String(Math.floor((t||0)%60)).padStart(2,'0')}`;
const controllers=new Set();
function pauseAll(){controllers.forEach(c=>c.pause());pauseCover()}
function playVideos(videos){
 window.P2VMediaPreload?.prioritize?.(videos);
 return Promise.allSettled(videos.map(video=>{
  if(video.error)video.load();
  return video.play();
 }));
}
function video(m,label,controls=true){return `<video muted playsinline ${controls?'controls':''} preload="none" data-media-preload="metadata" poster="${esc(m.poster)}" src="${esc(m.src)}" data-duration="${m.duration||25}" aria-label="${esc(label)}"></video>`}
function tile(m,label){return `<figure class="media-tile">${video(m,label)}<figcaption>${esc(label)}</figcaption></figure>`}
function syncPlayer(grid,container){
 const videos=$$('video',grid),abort=new AbortController(),visible=new Set(),playerDialog=grid.closest('dialog');
 let duration=Math.min(...videos.map(v=>+v.dataset.duration)),running=false,time=0,generation=0,visibilityKnown=false,destroyed=false,starting=false;
 const on=(o,e,fn)=>o.addEventListener(e,fn,{signal:abort.signal});
 videos.forEach(v=>{v.muted=true;v.controls=false});
 container.innerHTML=`<div class="transport"><button class="play" type="button">▶ Play</button><input type="range" aria-label="Seek comparison videos" min="0" max="${duration}" step="0.05" value="0"><output>0:00 / ${clock(duration)}</output><button class="restart" type="button">Restart</button><span class="transport-status" role="status"></span></div>`;
 const button=$('.play',container),range=$('input',container),out=$('output',container),status=$('.transport-status',container);
 const draw=()=>{button.textContent=running?'Ⅱ Pause':'▶ Play';range.value=time;range.max=duration;out.textContent=`${clock(time)} / ${clock(duration)}`};
 const eligible=()=>{
  const openDialog=document.querySelector('dialog[open]');
  return !destroyed&&!document.hidden&&(!visibilityKnown||visible.size>0)&&openDialog===playerDialog;
 };
 const pause=()=>{generation++;running=false;starting=false;videos.forEach(v=>v.pause());draw()};
 const syncTime=v=>{
  const end=Number.isFinite(v.duration)?Math.max(0,v.duration-.02):duration;
  v.currentTime=Math.min(time,end);
 };
 const seek=t=>{
  time=Math.max(0,Math.min(t,duration));
  videos.forEach(v=>{
   if(v.readyState>0)syncTime(v);
   else if(v.preload==='none'){
    v.preload='metadata';
    if(v.networkState!==v.NETWORK_LOADING)v.load();
   }
  });
  draw();
 };
 const play=async()=>{
  if(!eligible())return;
  if(time>=duration-.1)seek(0);
  status.textContent='';
  running=true;starting=true;
  const token=++generation;
  draw();
  const results=await playVideos(videos);
  if(token!==generation)return;
  if(results.some(result=>result.status==='rejected')){
   pause();
   status.textContent='Press Play to start the videos.';
   return;
  }
  videos.forEach(v=>{if(Math.abs(v.currentTime-time)>.22)syncTime(v)});
  starting=false;
 };
 const reconcile=()=>{if(running&&!eligible())pause()};
 const loop=()=>{if(running&&!starting){seek(0);play()}};
 const api={pause,destroy(){destroyed=true;pause();abort.abort();observer.disconnect();dialogs.disconnect();controllers.delete(api)}};controllers.add(api);
 on(button,'click',()=>{if(running)pause();else play()});
 on(range,'input',()=>seek(+range.value));
 on($('.restart',container),'click',()=>seek(0));
 videos.forEach(v=>{
  on(v,'loadedmetadata',()=>{if(Number.isFinite(v.duration))duration=Math.min(duration,v.duration);if(time>0)syncTime(v);draw()});
  on(v,'ended',loop);on(v,'error',()=>{pause();status.textContent='A video could not load.'});
 });
 on(videos[0],'timeupdate',()=>{
  if(!running||starting)return;
  time=Math.min(videos[0].currentTime,duration);
  if(time>=duration-.08){loop();return}
  videos.slice(1).forEach(v=>{if(!v.seeking&&v.readyState>1&&Math.abs(v.currentTime-time)>.22)syncTime(v)});
  draw();
 });
 on(document,'visibilitychange',reconcile);
 const observer=new IntersectionObserver(entries=>{
  visibilityKnown=true;
  entries.forEach(entry=>{if(entry.isIntersecting)visible.add(entry.target);else visible.delete(entry.target)});
  reconcile();
 });
 observer.observe(grid);observer.observe(container);
 const dialogs=new MutationObserver(reconcile);$$('dialog').forEach(d=>dialogs.observe(d,{attributes:true,attributeFilter:['open']}));
 draw();return api;
}
function options(select,entries,value){select.innerHTML=entries.map(e=>`<option value="${esc(e.value)}">${esc(e.label)}</option>`).join('');if(value)select.value=value}
function pressed(root,target){$$('button',root).forEach(b=>b.setAttribute('aria-pressed',String(b===target)))}

// The background reel is editorial; all scientific comparisons use a shared clock.
window.P2VCompare($('#cover-comparison'));
const coverVideos=$$('#cover-comparison video');
const [coverProxy,cover]=coverVideos,coverToggle=$('#cover-toggle');
const coverSection=$('#top'),coverMotion=matchMedia('(prefers-reduced-motion: reduce)');
const fragmentTarget=document.getElementById(location.hash.slice(1));
const coverVisibilityThreshold=.12;
let coverPositionReady=!fragmentTarget||coverSection.contains(fragmentTarget)||fragmentTarget.contains(coverSection);
let coverVisible=false,coverPlaying=false,coverStarting=false,coverGeneration=0,coverAutoEnabled=true;
function coverState(){
 coverToggle.textContent=coverPlaying?'Ⅱ':'▶';
 coverToggle.setAttribute('aria-label',coverPlaying?'Pause background video':'Play background video');
}
function pauseCover(){
 coverGeneration++;coverPlaying=false;coverStarting=false;
 coverVideos.forEach(v=>v.pause());
 coverState();
}
function syncCover(){
 if(!coverProxy.seeking&&coverProxy.readyState>1&&Math.abs(coverProxy.currentTime-cover.currentTime)>.10){
  coverProxy.currentTime=cover.currentTime;
 }
}
async function playCover(){
 if(!coverVisible||document.hidden||document.querySelector('dialog[open]'))return;
 coverPlaying=true;coverStarting=true;
 const token=++coverGeneration;
 coverState();
 const results=await playVideos(coverVideos);
 if(token!==coverGeneration)return;
 if(results.some(result=>result.status==='rejected')){stopCoverAfterError();return}
 coverStarting=false;syncCover();
}
function stopCoverAfterError(){coverAutoEnabled=false;pauseCover()}
function autoplayCover(){
 if(coverPositionReady&&coverAutoEnabled&&!coverPlaying&&!coverMotion.matches)playCover();
}
coverState();
cover.addEventListener('timeupdate',()=>{if(coverPlaying&&!coverStarting)syncCover()});
coverVideos.forEach(v=>v.addEventListener('error',stopCoverAfterError));
coverToggle.addEventListener('click',()=>{
 coverAutoEnabled=!coverPlaying;
 if(coverPlaying)pauseCover();else playCover();
});
$$('dialog').forEach(dialog=>dialog.addEventListener('close',autoplayCover));
new IntersectionObserver(([entry])=>{
 coverVisible=entry.isIntersecting&&entry.intersectionRatio>=coverVisibilityThreshold;
 document.body.classList.toggle('cover-visible',entry.isIntersecting);
 if(coverVisible)autoplayCover();
 else{
  coverPositionReady=true;
  if(coverPlaying)pauseCover();
 }
},{threshold:coverVisibilityThreshold}).observe(coverSection);

const levelInfo={L1:['Blockout','Layout, trajectories, occlusion and camera staging.'],L2:['Structured','Task-relevant parts, articulation, actions and contacts.'],L3:['Detailed','Local part structure, fine contact and relevant deformation.']};
const casePriority=['t2c_scene-case0014','v2c_hb2_film_041','v2c_b2x_rob_02','ed_case_0001','t2c_zhouxin-case0019','t2c_scene-case0031'];
const caseRank=c=>{const i=casePriority.indexOf(c.id);return i<0?100:i};
const galleryCases=[...B.cinema.scenes.filter(c=>c.id!=='formation').map(c=>({...c,domain:c.domain||c.modality,description:c.summary})),...E.map(c=>({...c,backends:{seedance25:{label:'Seedance 2.5',levels:Object.fromEntries(Object.entries(c.levels).map(([l,r])=>[l.toLowerCase(),r]))}}}))].sort((a,b)=>caseRank(a)-caseRank(b));
const definitionCases=galleryCases;
let definitions=[],levelController,definitionView='diagonal',definitionId=definitionCases[0].id;
function pairMarkup(record){return `<div class="media-cell"><span class="media-label">3D proxy</span>${video(record.proxy,'3D proxy',false)}</div><div class="media-cell"><span class="media-label">Generated video</span>${video(record.output,'Generated video',false)}</div>`}
$('#definition-cases').innerHTML=definitionCases.map(c=>{const r=c.backends.seedance25.levels.l1;return `<button class="case-choice" data-case="${esc(c.id)}" aria-pressed="${c.id===definitionId}"><div class="choice-pair"><img src="${esc(r.output.poster)}" alt="" loading="lazy"><img class="choice-proxy" src="${esc(r.proxy.poster)}" alt="" loading="lazy"></div><span>${esc(c.short_title||c.title)}</span></button>`}).join('');
function renderDefinition(){
 levelController?.destroy();definitions.forEach(v=>v.destroy());const c=definitionCases.find(c=>c.id===definitionId);
 $('#definition-title').textContent=c.title;$('#definition-description').textContent=c.description;
 $('#level-grid').innerHTML=Object.entries(levelInfo).map(([l,[name,desc]])=>`<article class="level-column"><header><h3><span class="level-badge">${l}</span>${name}</h3><p>${desc}</p></header><div class="definition-pair" id="definition-${l}">${pairMarkup(c.backends.seedance25.levels[l.toLowerCase()])}</div><button class="level-expand" data-open-level="${l.toLowerCase()}" aria-label="Enlarge ${l} comparison">Enlarge ${l} <span aria-hidden="true">↗</span></button></article>`).join('');
 definitions=['L1','L2','L3'].map(l=>window.P2VCompare($('#definition-'+l),definitionView));levelController=syncPlayer($('#level-grid'),$('#level-transport'));
}
$('#definition-cases').addEventListener('click',e=>{const b=e.target.closest('button[data-case]');if(!b)return;definitionId=b.dataset.case;pressed($('#definition-cases'),b);renderDefinition()});
$('#definition-view').addEventListener('click',e=>{const b=e.target.closest('button[data-view]');if(!b)return;definitionView=b.dataset.view;definitions.forEach(v=>v.setMode(definitionView));pressed($('#definition-view'),b)});
renderDefinition();

let caseIndex=0,caseLevel='l1',caseModel='seedance25',caseView='diagonal',caseController,caseCompare,caseOpener;
const caseDialog=$('#case-dialog');
function renderCase(){caseController?.destroy();caseCompare?.destroy();const c=galleryCases[caseIndex];if(!c.backends[caseModel])caseModel='seedance25';const backend=c.backends[caseModel];if(!backend.levels[caseLevel])caseLevel=Object.keys(backend.levels)[0];$('#case-title').textContent=c.title;$('#case-domain').textContent=`${c.domain||'Creative task'} · GPT-6 Astra`;$('#case-description').textContent=c.description||'';
$('#case-levels').innerHTML=Object.entries(levelInfo).map(([l,[n]])=>`<button data-level="${l.toLowerCase()}" ${backend.levels[l.toLowerCase()]?'':'disabled'} aria-pressed="${caseLevel===l.toLowerCase()}">${l} · ${n}</button>`).join('');
$('#case-models').innerHTML=Object.entries(c.backends).map(([k,b])=>`<button data-model="${esc(k)}" aria-pressed="${caseModel===k}">${esc(b.label)}</button>`).join('');
$('#case-media').innerHTML=pairMarkup(backend.levels[caseLevel]);caseCompare=window.P2VCompare($('#case-media'),caseView);caseController=syncPlayer($('#case-media'),$('#case-transport'));$$('#case-view button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===caseView)));$('#case-view-help').textContent='Drag the diagonal divider to inspect either video. Both play in sync.';
}
$('#level-grid').addEventListener('click',e=>{const b=e.target.closest('button[data-open-level]');if(!b)return;caseOpener=b;caseIndex=galleryCases.findIndex(c=>c.id===definitionId);caseLevel=b.dataset.openLevel;caseModel='seedance25';caseView=definitionView;pauseAll();caseDialog.showModal();renderCase()});
$('#case-close').addEventListener('click',()=>caseDialog.close());caseDialog.addEventListener('close',()=>{caseController?.destroy();caseCompare?.destroy();caseController=caseCompare=null;document.body.style.overflow='';caseOpener?.focus()});
$('#case-levels').addEventListener('click',e=>{const b=e.target.closest('button[data-level]');if(b){caseLevel=b.dataset.level;renderCase()}});
$('#case-models').addEventListener('click',e=>{const b=e.target.closest('button[data-model]');if(b){caseModel=b.dataset.model;renderCase()}});
$('#case-view').addEventListener('click',e=>{const b=e.target.closest('button[data-view]');if(b){caseView=b.dataset.view;caseCompare.setMode(caseView);pressed($('#case-view'),b);$('#case-view-help').textContent='Drag the diagonal divider to inspect either video. Both play in sync.'}});
$('#case-prev').addEventListener('click',()=>{caseIndex=(caseIndex-1+galleryCases.length)%galleryCases.length;renderCase()});$('#case-next').addEventListener('click',()=>{caseIndex=(caseIndex+1)%galleryCases.length;renderCase()});
caseDialog.addEventListener('click',e=>{if(e.target===caseDialog){const r=caseDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)caseDialog.close()}});

const chartModels=[...new Set(B.leaderboards.v2v.map(r=>r.model))];options($('#chart-model'),chartModels.map(m=>({value:m,label:m==='Six-backend mean'?'All six models':m})),'Six-backend mean');
function renderChart(){const rows=['L1','L2','L3'].map(l=>B.leaderboards.v2v.find(r=>r.model===$('#chart-model').value&&r.level===l));const xs=[65,258,451],y=v=>238-(v-1)*48;
 let svg=`<svg viewBox="0 0 520 310" role="img" aria-label="Fidelity and realism across L1, L2, L3"><title>${esc($('#chart-model').value)}</title><desc>${rows.map(r=>`${r.level}: fidelity ${r.fidelity}, realism ${r.realism}`).join('; ')}</desc>`;
 [1,2,3,4,5].forEach(v=>svg+=`<path d="M46 ${y(v)}H480" stroke="#e0d8cc"/><text x="25" y="${y(v)+5}" text-anchor="middle" fill="#786e61">${v}</text>`);
 [['fidelity','#111111'],['realism','#85735c']].forEach(([key,color])=>{svg+=`<path d="${rows.map((r,i)=>`${i?'L':'M'}${xs[i]},${y(r[key])}`).join(' ')}" fill="none" stroke="${color}" stroke-width="3" ${key==='realism'?'stroke-dasharray="7 5"':''}/>`;rows.forEach((r,i)=>{const offset=key==='fidelity'?-14:25;svg+=`<circle cx="${xs[i]}" cy="${y(r[key])}" r="5" fill="white" stroke="${color}" stroke-width="3"/><text x="${xs[i]}" y="${y(r[key])+offset}" text-anchor="middle" fill="${color}" font-weight="700">${r[key].toFixed(2)}</text>`})});
 rows.forEach((r,i)=>svg+=`<text x="${xs[i]}" y="266" text-anchor="middle" fill="#4d463c">${r.level}</text>`);svg+='<circle cx="111" cy="299" r="5" fill="#111111"/><text x="125" y="305">Proxy fidelity</text><circle cx="293" cy="299" r="5" fill="#85735c"/><text x="307" y="305">Perceptual realism</text></svg>';$('#tradeoff-chart').innerHTML=svg;$('#fidelity-change').textContent=`${rows[0].fidelity.toFixed(2)} → ${rows[2].fidelity.toFixed(2)}`;$('#realism-change').textContent=`${rows[0].realism.toFixed(2)} → ${rows[2].realism.toFixed(2)}`;}
$('#chart-model').addEventListener('change',renderChart);renderChart();
const backendScenes=B.cinema.scenes.filter(c=>['seedance25','wan30','minimax-h3','kling40'].every(k=>c.backends[k]));
let backendController,backendComparisons=[],backendCaseId=backendScenes[0].id,backendLevel='l1',backendView='diagonal';
$('#backend-cases').innerHTML=backendScenes.map(c=>`<button class="backend-case" data-case="${esc(c.id)}" aria-pressed="${c.id===backendCaseId}"><img src="${esc(c.backends.seedance25.levels.l1.output.poster)}" alt="" loading="lazy"><span>${esc(c.title)}</span></button>`).join('');
function renderBackends(){
 backendController?.destroy();backendComparisons.forEach(v=>v.destroy());const c=backendScenes.find(c=>c.id===backendCaseId);$('#backend-title').textContent=c.title;
 $('#backend-grid').innerHTML=['seedance25','wan30','minimax-h3','kling40'].map(k=>`<figure class="backend-tile"><div class="backend-pair" id="backend-${k}">${pairMarkup(c.backends[k].levels[backendLevel])}</div><figcaption>${esc(c.backends[k].label)}</figcaption></figure>`).join('');
 backendComparisons=$$('.backend-pair').map(root=>window.P2VCompare(root,backendView));backendController=syncPlayer($('#backend-grid'),$('#backend-transport'));
}
$('#backend-cases').addEventListener('click',e=>{const b=e.target.closest('button[data-case]');if(b){backendCaseId=b.dataset.case;pressed($('#backend-cases'),b);renderBackends()}});
$('#backend-levels').addEventListener('click',e=>{const b=e.target.closest('button[data-level]');if(b){backendLevel=b.dataset.level;pressed($('#backend-levels'),b);renderBackends()}});
$('#backend-view').addEventListener('click',e=>{const b=e.target.closest('button[data-view]');if(b){backendView=b.dataset.view;pressed($('#backend-view'),b);backendComparisons.forEach(v=>v.setMode(backendView))}});
renderBackends();
const agentGrid=$('#agent-grid'),agentCases=$('#agent-cases'),agentViews=new Map();
let agentView,agentController,agentComparisons=[];
agentCases.innerHTML=C.agents.map(c=>`<button class="case-choice" data-case="${esc(c.id)}" aria-pressed="${c===C.agents[0]}"><img src="${esc(c.entries[0].output.poster)}" alt="" loading="lazy"><span>${esc(c.title)}</span></button>`).join('');

function getAgentView(c){
 if(!agentViews.has(c)){
  const template=document.createElement('template');
  template.innerHTML=c.entries.map(e=>`<article class="agent-pair-column"><h4><img src="${esc(e.icon)}" alt="" loading="lazy">${esc(e.agent_name)}</h4><div class="agent-diagonal">${pairMarkup(e)}</div></article>`).join('');
  const videos=$$('video',template.content);
  videos.forEach(video=>{
   video.dataset.src=video.getAttribute('src');
   video.removeAttribute('src');
  });
  const fragment=document.createDocumentFragment();
  fragment.append(template.content);
  agentViews.set(c,{case:c,fragment,videos});
 }
 return agentViews.get(c);
}
function releaseAgentVideo(video){
 if(!video.hasAttribute('src'))return;
 video.preload='none';
 video.removeAttribute('src');
 video.load();
}
function trimAgentViews(){
 for(const [c,view] of agentViews){
  if(agentViews.size<=3)break;
  if(view===agentView)continue;
  agentViews.delete(c);
  view.videos.forEach(releaseAgentVideo);
 }
}
function renderAgents(c){
 const nextView=getAgentView(c);
 agentController?.destroy();
 agentComparisons.forEach(comparison=>comparison.destroy());
 if(agentView){
  agentView.fragment.append(...agentGrid.children);
  agentView.videos.forEach(video=>{
   if(!video.readyState&&video.networkState===video.NETWORK_LOADING)releaseAgentVideo(video);
  });
 }
 agentView=nextView;
 agentViews.delete(c);
 agentViews.set(c,agentView);
 trimAgentViews();
 $('#agent-case-title').textContent=c.title;
 $('#agent-config').textContent=`${c.level} · Seedance 2.5`;
 agentView.videos.forEach(video=>{
  if(!video.hasAttribute('src'))video.src=video.dataset.src;
  if(video.currentTime)video.currentTime=0;
 });
 agentGrid.append(agentView.fragment);
 agentComparisons=$$('.agent-diagonal',agentGrid).map(root=>window.P2VCompare(root));
 agentController=syncPlayer(agentGrid,$('#agent-transport'));
}
agentCases.addEventListener('click',e=>{
 const button=e.target.closest('button[data-case]');
 const c=C.agents.find(item=>item.id===button?.dataset.case);
 if(!c||c===agentView.case)return;
 pressed(agentCases,button);
 renderAgents(c);
});
renderAgents(C.agents[0]);
const constructionRows=[['T2C',75.5,53.3],['I2C',72.8,52.2],['V2C',49.6,29.3]];
$('#construction-bars').innerHTML=constructionRows.map(([name,persistence,interaction])=>`<div class="construction-row"><b>${name}</b><div><div class="cp-bar"><i style="width:${persistence}%"></i><span>${persistence.toFixed(1)}%</span></div><div class="cp-bar interaction"><i style="width:${interaction}%"></i><span>${interaction.toFixed(1)}%</span></div></div></div>`).join('');

let nativeKind='improved',nativeController,nativeComparison,nativeCaseId;
function nativeOptions(){const rows=C.native.filter(c=>c.verdict===nativeKind);nativeCaseId=rows[0].id;$('#native-cases').innerHTML=rows.map(c=>`<button class="case-choice" data-case="${esc(c.id)}" aria-pressed="${c.id===nativeCaseId}"><img src="${esc(c.conditioned_video.poster)}" alt="" loading="lazy"><span>${esc(c.title)}</span></button>`).join('');renderNative()}
function renderNative(){nativeController?.destroy();nativeComparison?.destroy();const c=C.native.find(c=>c.id===nativeCaseId);$('#native-config').textContent=`${c.agent_name} · ${c.level} · Seedance 2.5`;$('#native-grid').innerHTML=tile(c.native_video,'Native · text only')+`<figure class="media-tile"><div class="native-diagonal">${pairMarkup({proxy:c.proxy_video,output:c.conditioned_video})}</div><figcaption>${esc(c.level)} proxy / proxy-conditioned video</figcaption></figure>`;nativeComparison=window.P2VCompare($('.native-diagonal',$('#native-grid')));nativeController=syncPlayer($('#native-grid'),$('#native-transport'));$('#native-title').textContent=c.title;$('#native-observation').textContent=c.watch;$('#native-prompt').textContent=c.prompt;$('#native-metrics').classList.toggle('loss',c.verdict==='degraded');$('#native-metrics').innerHTML=c.highlights.map(h=>`<span>${esc(h.label)}<b>${h.native.toFixed(1)} → ${h.proxy.toFixed(1)}</b></span>`).join('')}
$('#native-kind').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;nativeKind=b.dataset.kind;pressed($('#native-kind'),b);nativeOptions()});$('#native-cases').addEventListener('click',e=>{const b=e.target.closest('button[data-case]');if(b){nativeCaseId=b.dataset.case;pressed($('#native-cases'),b);renderNative()}});nativeOptions();
options($('#e2e-model'),[...new Set(B.leaderboards.e2e.map(r=>r.model))].map(m=>({value:m,label:m})));
function renderE2E(){const model=$('#e2e-model').value,rows=['Native','L1','L2','L3'].map(l=>B.leaderboards.e2e.find(r=>r.model===model&&r.level===l));const colors=['#111111','#6a5e4e','#a2917a','#c5b7a2'];$('#e2e-bars').innerHTML=rows.map((r,i)=>`<div class="bar-row"><span>${r.level}</span><div class="bar-track"><i style="width:${r.mean/5*100}%;background:${colors[i]}"></i></div><b>${r.mean.toFixed(2)}</b></div>`).join('');$('#e2e-dimensions').innerHTML='<div class="dimension-head"><span>Dimension · score / 5</span><span>L1</span><span>L3</span></div>'+[['V1','Instruction Following'],['V2','Temporal Consistency'],['V5','Motion Naturalness'],['V3','Visual Quality']].map(([k,l])=>`<div class="dimension-row"><span>${l}</span><b>${rows[1][k].toFixed(2)}</b><b>${rows[3][k].toFixed(2)}</b></div>`).join('');}
$('#e2e-model').addEventListener('change',renderE2E);renderE2E();
const dialog=$('#figure-dialog');let figureOpener;
$$('.figure-open').forEach(b=>b.addEventListener('click',()=>{pauseAll();figureOpener=b;$('#figure-title').textContent=b.dataset.title;$('#figure-image').src=b.dataset.src;$('#figure-image').alt=b.dataset.title;dialog.showModal()}));$('#figure-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener('close',()=>figureOpener?.focus());
$('#bibtex').textContent=B.bibtex;$('#copy-citation').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(B.bibtex);$('#copy-status').textContent='Citation copied.'}catch{$('#copy-status').textContent='Select the citation text to copy it.'}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseAll();else autoplayCover()});
const sectionObserver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$$('nav a').forEach(a=>{if(a.hash==='#'+(e.target.id==='v2v'?'findings':e.target.id))a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}}),{rootMargin:'-10% 0px -65% 0px'});$$('section[id]').forEach(s=>sectionObserver.observe(s));
})();
