'use strict';
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let state={time:0,playing:!reduced,scenario:'urban',boxes:true,guides:true,mode:'sim'};
const scenarios={urban:{name:'Urban',cars:[[-.68,0.81,'#b7c5cf','Car'],[.12,.59,'#2e5269','Car'],[.72,.45,'#aeb6bf','Car']]},pedestrian:{name:'Crossing',cars:[[-.65,.71,'#bbc5cb','Car'],[.66,.49,'#385a73','Car']],ped:true},fog:{name:'Low visibility',cars:[[-.58,.67,'#a4adb7','Car'],[.26,.43,'#566675','Car']]}};
function grad(c,x0,y0,x1,y1,stops){let g=c.createLinearGradient(x0,y0,x1,y1);stops.forEach(([t,col])=>g.addColorStop(t,col));return g}
function poly(c,points,fill,stroke,width=1){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}}
function round(c,x,y,w,h,r,fill){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()}
function line(c,x,y,x2,y2,color,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
function text(c,t,x,y,color,size=12,align='left'){c.fillStyle=color;c.font='700 '+size+'px ui-monospace,monospace';c.textAlign=align;c.fillText(t,x,y)}
function bracket(c,x,y,w,h,label,color){let l=Math.max(8,Math.min(17,w*.2));c.strokeStyle=color;c.lineWidth=1.7;[[x,y,1,1],[x+w,y,-1,1],[x,y+h,1,-1],[x+w,y+h,-1,-1]].forEach(([a,b,i,j])=>{c.beginPath();c.moveTo(a+i*l,b);c.lineTo(a,b);c.lineTo(a,b+j*l);c.stroke()});let size=Math.max(10,Math.min(14,w*.16));c.font='700 '+size+'px ui-monospace,monospace';let tw=c.measureText(label).width+12;round(c,x,y-23,tw,20,3,'#07131ce8');text(c,label,x+6,y-9,color,size)}
function car(c,x,y,s,body,label,boxes){let w=145*s,h=82*s;x-=w/2;let top=y-h;
c.fillStyle='#10121cbf';c.beginPath();c.ellipse(x+w/2,y+5*s,w*.63,11*s,0,0,Math.PI*2);c.fill();
round(c,x+5*s,y-24*s,20*s,28*s,5*s,'#141820');round(c,x+w-25*s,y-24*s,20*s,28*s,5*s,'#141820');
poly(c,[[x+8*s,y-39*s],[x+22*s,top+12*s],[x+39*s,top],[x+w-39*s,top],[x+w-22*s,top+12*s],[x+w-8*s,y-39*s],[x+w,y-9*s],[x+w-6*s,y],[x+6*s,y],[x,y-9*s]],grad(c,x,top,x+w,y,[[0,body],[.38,'#d4e0e599'],[.55,body],[1,'#17202d']]),'#242b35',1.1*s);
poly(c,[[x+25*s,top+13*s],[x+40*s,top+4*s],[x+w-40*s,top+4*s],[x+w-25*s,top+13*s],[x+w-17*s,y-40*s],[x+17*s,y-40*s]],grad(c,x,top,x,y-40*s,[[0,'#1b2734'],[1,'#5d7d91']]),'#bcc6d366',1*s);
line(c,x+14*s,y-36*s,x+w-14*s,y-36*s,'#f1f3f44a',2*s);round(c,x+5*s,y-29*s,w*.27,9*s,3*s,'#731d25');round(c,x+w-w*.27-5*s,y-29*s,w*.27,9*s,3*s,'#731d25');c.shadowBlur=9*s;c.shadowColor='#fc5348';round(c,x+8*s,y-28*s,w*.22,4*s,2*s,'#ff6a5a');round(c,x+w-w*.22-8*s,y-28*s,w*.22,4*s,2*s,'#ff6a5a');c.shadowBlur=0;round(c,x+w*.39,y-21*s,w*.22,10*s,2*s,'#d7dce4');line(c,x+w*.42,y-16*s,x+w*.58,y-16*s,'#495269',2*s);round(c,x+9*s,y-10*s,w-18*s,6*s,2*s,'#222a30');if(boxes)bracket(c,x-7*s,top-8*s,w+14*s,h+16*s,label.toUpperCase()+' · SIM','#80ffe5')}
function road(canvas,t,scenario,boxes,guides){const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;let ratio=Math.min(devicePixelRatio||1,2);let W=Math.round(rect.width*ratio),H=Math.round(rect.height*ratio);if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}const c=canvas.getContext('2d');let w=900,h=900*H/W;c.setTransform(W/w,0,0,H/h,0,0);let cy=h*.34,van=w*.5,fog=scenario==='fog';
c.fillStyle=grad(c,0,0,0,cy,[[0,fog?'#9aa6ae':'#344b6a'],[.65,fog?'#c0c8c9':'#8ca5b7'],[1,fog?'#d0d0cb':'#ebcda5']]);c.fillRect(0,0,w,h);
for(let i=0;i<12;i++){let y=cy-14-i*3;poly(c,[[0,cy],[i*84-120,y-20],[i*84+40,y],[i*84+124,cy]],i%2?'#40536a':'#52647a')}
for(let i=0;i<30;i++){let x=i*34-15,bh=18+((i*83)%111),bw=17+(i*47)%26;if(x>van-75&&x<van+75)bh*=.25;c.fillStyle=i%2?'#354655':'#485967';c.fillRect(x,cy-bh,bw,bh);for(let j=0;j<Math.floor(bh/11);j++)for(let k=0;k<Math.floor(bw/7);k++)if((i+j+k)%4===0){c.fillStyle='#c4c6bb55';c.fillRect(x+k*7+2,cy-bh+4+j*11,3,5)}}
c.fillStyle=grad(c,0,cy,0,h,[[0,'#727b76'],[1,'#282f35']]);c.fillRect(0,cy,w,h-cy);
poly(c,[[van-20,cy],[van+20,cy],[w*1.14,h],[-w*.14,h]],grad(c,0,cy,0,h,[[0,'#5f6670'],[.2,'#353b46'],[1,'#1b2029']]));
let edge=(p,side)=>van+side*(20+(w*.64-20)*Math.pow(p,1.2));
for(let side of [-1,1]){poly(c,[[edge(0,side),cy],[edge(.01,side),cy],[edge(1,side),h],[edge(1,side)+side*14,h]],'#a0a3a1');for(let i=0;i<13;i++){let p=((i/13+t*.085)%1),py=cy+(h-cy)*p*p,x=edge(p*p,side),s=0.25+1.5*p*p;c.fillStyle='#272e32';c.fillRect(x+side*12*s,py-29*s,3*s,28*s);round(c,x+side*12*s-2*s,py-35*s,7*s,5*s,1,'#e9c886');}}
for(let lane of [-1/3,1/3])for(let i=0;i<12;i++){let p=((i/12+t*.11)%1),q=Math.min(1,p+.038);let y1=cy+(h-cy)*p*p,y2=cy+(h-cy)*q*q,x1=van+lane*w*.64*p*p,x2=van+lane*w*.64*q*q,s=1+6*p*p;poly(c,[[x1-s/2,y1],[x1+s/2,y1],[x2+s*.65,y2],[x2-s*.65,y2]],'#d9dbd49e')}
if(scenario==='pedestrian'){let p=.53,yy=cy+(h-cy)*p;for(let i=0;i<9;i++){let a=van-200*p+i*44*p;poly(c,[[a,yy],[a+18*p,yy],[a+22*p,yy+12],[a-3*p,yy+12]],'#d4d8d1bd')}}
let cars=scenarios[scenario].cars.map(([lane,p,color,label],i)=>({lane,p:p+Math.sin(t*.38+i*2)*.035,color,label})).sort((a,b)=>a.p-b.p);
for(let v of cars){let y=cy+(h-cy)*v.p*v.p,x=van+v.lane*(20+w*.58*v.p*v.p),s=.18+v.p*v.p*1.11;car(c,x,y,s,v.color,v.label,boxes)}
if(scenarios[scenario].ped){let x=van+Math.sin(t*.4)*85,y=cy+(h-cy)*.50,s=1.2;line(c,x,y-23*s,x-7*s,y+4*s,'#343b45',6*s);line(c,x,y-23*s,x+9*s,y+4*s,'#343b45',6*s);round(c,x-9*s,y-48*s,18*s,29*s,5*s,'#c29b44');c.fillStyle='#c4a188';c.beginPath();c.arc(x,y-54*s,6*s,0,Math.PI*2);c.fill();if(boxes)bracket(c,x-16*s,y-64*s,32*s,72*s,'PERSON · SIM','#f0c675')}
if(fog){c.fillStyle=grad(c,0,cy,0,h,[[0,'#c3ccd1ad'],[.5,'#c4ccd15c'],[1,'#bfc4cc17']]);c.fillRect(0,0,w,h)}
if(guides){for(let d of [-1,1])line(c,van+d*7,cy+30,van+d*w*.22,h*.94,'#6af7da78',2);let yy=h*.84;line(c,van-32,yy,van+32,yy,'#c6f6e8aa',1);line(c,van,yy-18,van,yy+18,'#c6f6e8aa',1)}
let shade=c.createRadialGradient(w*.5,h*.46,w*.12,w*.5,h*.46,w*.66);shade.addColorStop(0,'#0000');shade.addColorStop(1,'#04091480');c.fillStyle=shade;c.fillRect(0,0,w,h);
poly(c,[[0,h],[0,h*.96],[w*.18,h*.91],[w*.82,h*.91],[w,h*.96],[w,h]],grad(c,0,h*.9,0,h,[[0,'#293340'],[1,'#090e16']])) ;line(c,w*.18,h*.91,w*.82,h*.91,'#a0b1c43b',3);text(c,'SYNTHETIC / NO REAL VEHICLE DATA',w*.5,h*.975,'#e4eaf1b3',11,'center');
}
const lab=$('labCanvas');let last=performance.now(),lastDraw=0;
function animate(now){let delta=Math.min((now-last)/1000,.08);last=now;if(state.playing&&state.mode==='sim')state.time=(state.time+delta)%30;if(now-lastDraw>33){lastDraw=now;if(state.mode==='sim'){road(lab,state.time,state.scenario,state.boxes,state.guides);$('timeline').value=state.time;$('clock').textContent='00:'+String(Math.floor(state.time)).padStart(2,'0')+' / 00:30'}}requestAnimationFrame(animate)}
requestAnimationFrame(animate);
$('play').onclick=()=>{state.playing=!state.playing;$('play').textContent=state.playing?'Ⅱ':'▷';$('play').setAttribute('aria-label',state.playing?'Pause simulator':'Play simulator')};if(reduced){$('play').textContent='▷';$('play').setAttribute('aria-label','Play simulator')}
$('reset').onclick=()=>{state.time=0};$('timeline').oninput=e=>{state.time=Number(e.target.value);state.playing=false;$('play').textContent='▷';$('play').setAttribute('aria-label','Play simulator')};$('scenario').onchange=e=>{state.scenario=e.target.value;state.time=0;let s=scenarios[state.scenario];$('objectCount').textContent=s.cars.length+(s.ped?1:0);$('sceneType').textContent=s.name};$('boxes').onchange=e=>state.boxes=e.target.checked;$('guides').onchange=e=>state.guides=e.target.checked;
function setMode(mode){state.mode=mode;let sim=mode==='sim';$('simTab').classList.toggle('active',sim);$('reviewTab').classList.toggle('active',!sim);$('simTab').setAttribute('aria-pressed',String(sim));$('reviewTab').setAttribute('aria-pressed',String(!sim));$('labCanvas').hidden=!sim;$('mediaArea').hidden=sim;$('simControls').hidden=!sim;$('reviewControls').hidden=sim;$('simInspector').hidden=!sim;$('reviewInspector').hidden=sim;$('labBadge').textContent=sim?'SYNTHETIC DATA':'LOCAL REVIEW';$('stageLabel').innerHTML='<span class="dot"></span> '+(sim?'SYNTHETIC SCENE':'RECORDED MEDIA');if(sim)$('clip').pause();if(!sim)requestAnimationFrame(drawDetections)}
$('simTab').onclick=()=>setMode('sim');$('reviewTab').onclick=()=>setMode('review');
let savedTheme;try{savedTheme=localStorage.getItem('astra-theme')}catch{}if(savedTheme==='light'||savedTheme==='dark')document.documentElement.dataset.theme=savedTheme;function themeIcon(){let light=document.documentElement.dataset.theme==='light';$('theme').textContent=light?'☾':'☀';$('theme').setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme')}themeIcon();$('theme').onclick=()=>{let t=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=t;try{localStorage.setItem('astra-theme',t)}catch{}themeIcon()};
const clip=$('clip'),photo=$('photo'),overlay=$('overlay'),input=$('fileInput');let media=null,url=null,selectedFile=null,modelPromise=null,lastPred=[],report=null,scanning=false,generation=0;
function clearPred(){lastPred=[];report=null;$('detectionCount').textContent='—';$('confidence').textContent='—';$('detections').innerHTML='<p>No analyzed frame yet.</p>';$('export').disabled=true;drawDetections()}
function setStatus(t){$('scanStatus').textContent=t}
$('choose').onclick=$('change').onclick=()=>input.click();input.onchange=()=>openMedia(input.files[0]);function openMedia(f){if(!f)return;if(!/^image\/|^video\/(mp4|webm)/.test(f.type)||f.size>100*1024*1024){setStatus('Choose an image or MP4 / WebM under 100 MB');input.value='';return}generation++;clip.pause();if(url)URL.revokeObjectURL(url);clip.removeAttribute('src');photo.removeAttribute('src');url=URL.createObjectURL(f);selectedFile=f;const isVideo=f.type.startsWith('video/');media=isVideo?clip:photo;clip.hidden=!isVideo;photo.hidden=isVideo;$('uploadEmpty').hidden=true;$('scan').disabled=true;clearPred();$('change').hidden=false;setStatus('Opening media…');let gen=generation;const ready=()=>{if(gen!==generation)return;$('scan').disabled=false;setStatus('Ready · analyze a frame')};const error=()=>{if(gen!==generation)return;setStatus('This media format could not be opened');$('scan').disabled=true};if(isVideo){clip.onloadeddata=ready;clip.onerror=error;clip.src=url;clip.load()}else{photo.onload=ready;photo.onerror=error;photo.src=url}input.value=''};
clip.addEventListener('play',()=>{clearPred();setStatus('Pause at a frame, then analyze')});clip.addEventListener('seeking',()=>{clearPred();if(!scanning)setStatus('Analyze this frame')});
function loadScript(src){return new Promise((resolve,reject)=>{let s=document.createElement('script');s.src=src;s.crossOrigin='anonymous';s.onload=resolve;s.onerror=()=>{s.remove();reject(new Error('Model library could not load'))};document.head.append(s)})}
async function model(){if(!modelPromise)modelPromise=(async()=>{if(!window.tf)await loadScript('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js');if(!window.cocoSsd)await loadScript('https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js');await tf.ready();return cocoSsd.load({base:'lite_mobilenet_v2'})})().catch(e=>{modelPromise=null;throw e});return modelPromise}
function drawDetections(){let r=overlay.getBoundingClientRect();if(!r.width||!r.height)return;let d=Math.min(devicePixelRatio||1,2);overlay.width=Math.round(r.width*d);overlay.height=Math.round(r.height*d);const ctx=overlay.getContext('2d');ctx.scale(d,d);if(!media||!lastPred.length)return;let mw=media===clip?clip.videoWidth:photo.naturalWidth,mh=media===clip?clip.videoHeight:photo.naturalHeight;if(!mw||!mh)return;let scale=Math.min(r.width/mw,r.height/mh),ox=(r.width-mw*scale)/2,oy=(r.height-mh*scale)/2;for(let p of lastPred){let [x,y,w,h]=p.bbox.map(a=>a*scale);x+=ox;y+=oy;bracket(ctx,x,y,w,h,p.class.toUpperCase()+' '+Math.round(p.score*100)+'%','#80ffe5')}}
new ResizeObserver(drawDetections).observe($('stage'));const classes=new Set(['car','truck','bus','motorcycle','bicycle','person','traffic light','stop sign','train']);
$('scan').onclick=async()=>{if(!media||scanning)return;let gen=generation;let current=media;let f=selectedFile;scanning=true;$('scan').disabled=true;$('change').disabled=true;clearPred();if(current===clip)clip.pause();let frame=current===clip?clip.currentTime:null;setStatus('Loading vision model…');try{let m=await model();if(gen!==generation)return;setStatus('Analyzing frame…');let result=await m.detect(current,40,.45);if(gen!==generation||current!==media)return;if(current===clip&&(Math.abs(clip.currentTime-frame)>.10||!clip.paused)){setStatus('Frame changed. Analyze again.');return}lastPred=result.filter(p=>classes.has(p.class));$('detectionCount').textContent=lastPred.length;$('confidence').textContent=lastPred.length?Math.round(100*lastPred.reduce((a,x)=>a+x.score,0)/lastPred.length)+'%':'—';let container=$('detections');container.replaceChildren();if(!lastPred.length){let p=document.createElement('p');p.textContent='No supported road objects detected in this frame.';container.append(p)}else for(let p of [...lastPred].sort((a,b)=>b.score-a.score)){let row=document.createElement('div');row.className='detection';let name=document.createElement('span'),score=document.createElement('b');name.textContent=p.class;score.textContent=Math.round(p.score*100)+'%';row.append(name,score);container.append(row)}report={file:f.name,mediaType:f.type,frameSeconds:frame,model:'COCO-SSD lite_mobilenet_v2',experimental:true,disclaimer:'Not for driving or safety decisions. Predictions may be incorrect.',detections:lastPred.map(p=>({category:p.class,confidence:p.score,boundingBoxPx:p.bbox}))};$('export').disabled=false;setStatus('Frame analyzed locally');drawDetections()}catch(e){console.error(e);setStatus('Model unavailable. Check connectivity and retry.')}finally{scanning=false;$('change').disabled=false;if(media)$('scan').disabled=false}};
$('export').onclick=()=>{if(!report)return;let object=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));let a=document.createElement('a');a.href=object;a.download='astra-drive-vision-report.json';a.click();setTimeout(()=>URL.revokeObjectURL(object),1000)};

$('startReview').onclick=()=>setMode('review');
$('change').hidden=true;
$('sample').onclick=async()=>{
  const button=$('sample');
  button.disabled=true;
  button.textContent='Opening sample…';
  const version=generation;
  try{
    const response=await fetch('assets/concept.mp4?v=1080');
    if(!response.ok) throw Error();
    const blob=await response.blob();
    if(version===generation)openMedia(new File([blob],'Skadoosh-concept.mp4',{type:'video/mp4'}));
  }catch{setStatus('Sample unavailable. Choose a local file or retry.')}
  finally{button.disabled=false;button.textContent='Try the Skadoosh sample clip'}
};
const area=$('mediaArea');
area.ondragover=e=>{e.preventDefault();area.classList.add('dragging')};
area.ondragleave=()=>area.classList.remove('dragging');
area.ondrop=e=>{
  e.preventDefault();
  area.classList.remove('dragging');
  if(!scanning)openMedia(e.dataTransfer.files[0]);
};
const film=$('film'),figure=document.querySelector('.concept-video'),movie=figure.querySelector('video');
$('watch').onclick=()=>{
  clip.pause();
  film.querySelector('p').before(movie);
  film.showModal();
  movie.play().catch(()=>{});
};
$('dismiss').onclick=()=>film.close();
film.onclick=e=>{if(e.target===film)film.close()};
film.onclose=()=>{movie.pause();figure.prepend(movie)};
clip.onplay=()=>movie.pause();
movie.onplay=()=>clip.pause();
