'use strict';
const LINES=[[0, "前奏", 1], [5.44, "速度七十迈"], [8.28, "心情是自由自在"], [11.88, "希望终点是爱琴海"], [15.71, "全力奔跑 梦在彼岸"], [19.72, "我们想漫游世界"], [23.59, "看奇迹就在眼前"], [27.19, "等待夕阳染红了天"], [30.97, "肩并着肩 许下心愿"], [36.85, "随风奔跑 自由是方向"], [40.78, "追逐雷和闪电的力量"], [44.36, "把浩瀚的海洋装进我胸膛"], [48.39, "即使再小的帆也能远航"], [52.1, "随风飞翔 有梦做翅膀"], [55.99, "敢爱敢做 勇敢闯一闯"], [59.78, "哪怕遇见再大的风险"], [63.14, "再大的浪也会有默契的目光"], [67.44, "间奏", 1], [77.4, "对爱我的人别紧张"], [81.55, "我的固执很善良"], [84.65, "我的手越肮脏"], [86.55, "眼神越是发光"], [89.59, "你不在乎我的过往"], [93.87, "看到了我的翅膀"], [96.96, "你说被火烧过"], [98.84, "才能出现凤凰"], [101.87, "逆风的方向"], [105.03, "更适合飞翔"], [108.06, "我不怕千万人阻挡"], [111.2, "只怕自己投降"], [114.23, "我和我最后的倔强"], [117.35, "握紧双手绝对不放"], [120.45, "下一站是不是天堂"], [123.3, "就算失望 不能绝望"], [126.62, "我和我骄傲的倔强"], [129.65, "我在风中大声地唱"], [132.68, "这一次为自己疯狂"], [135.55, "就这一次 我和我的倔强"], [140.12, "间奏", 1], [145.82, "哦——哦——"], [150.65, "想飞上天 和太阳肩并肩"], [154.89, "世界等着我去改变"], [159.18, "想做的梦 从不怕别人看见"], [163.25, "在这里我都能实现"], [167.81, "大声欢笑 让你我肩并肩"], [172.08, "何处不能欢乐无限"], [176.35, "抛开烦恼 勇敢地大步向前"], [180.42, "我就站在舞台中间"], [184.96, "我相信我就是我"], [187.11, "我相信明天"], [189.21, "我相信青春没有地平线"], [193.18, "在日落的海边"], [195.39, "在热闹的大街"], [197.27, "都是我心中最美的乐园"], [202.09, "我相信自由自在"], [204.24, "我相信希望"], [206.35, "我相信伸手就能碰到天"], [210.41, "有你在我身边"], [212.53, "让生活更新鲜"], [214.67, "每一刻都精彩万分"], [218.14, "I do believe"], [221.85, "间奏", 1], [238.4, "我喜欢一回家"], [242.3, "就有暖洋洋的灯光在等待"], [246.2, "我喜欢一起床"], [249.65, "就看到大家微笑的脸庞"], [253.6, "我喜欢一出门"], [256.6, "就为了家人和自己的理想打拼"], [260.8, "我喜欢一家人"], [262.6, "心朝着同一个方向眺望"], [268.45, "我喜欢快乐时"], [271.85, "马上就想要和你一起分享"], [275.75, "我喜欢受伤时"], [279.25, "就想起你们温暖的怀抱"], [283.15, "我喜欢生气时"], [286.15, "就想到你们永远包容多么伟大"], [290.35, "我喜欢旅行时"], [292.2, "为你把美好际遇带回家"], [297.45, "因为我们是一家人"], [301.5, "相亲相爱的一家人"], [305.3, "有缘才能相聚"], [307.15, "有心才会珍惜"], [308.8, "何必让满天乌云遮住眼睛"], [312.7, "因为我们是一家人"], [316.35, "相亲相爱的一家人"], [320.1, "有福就该同享"], [321.95, "有难必然同当"], [323.55, "用相知相守换地久天长"], [327.92, "因为我们是一家人"], [331.97, "相亲相爱的一家人"], [335.77, "有缘才能相聚"], [337.62, "有心才会珍惜"], [339.27, "何必让满天乌云遮住眼睛"], [343.17, "因为我们是一家人"], [346.82, "相亲相爱的一家人"], [350.57, "有福就该同享"], [352.42, "有难必然同当"], [354.02, "用相知相守换地久天长"], [359.96, "尾奏", 1]],TRACKS=[{"label": "奔跑", "start": 0, "jump": 0}, {"label": "倔强", "start": 67.44, "jump": 73.97}, {"label": "我相信", "start": 140.12, "jump": 141.7}, {"label": "相亲相爱一家人", "start": 221.85, "jump": 234.55}],WAVE=[0, 0, 51, 52, 38, 23, 50, 26, 22, 45, 41, 38, 20, 31, 41, 37, 55, 50, 37, 43, 53, 39, 34, 62, 54, 32, 72, 63, 41, 55, 55, 18, 60, 31, 44, 81, 31, 41, 35, 49, 50, 34, 52, 45, 46, 67, 54, 25, 78, 45, 45, 80, 60, 53, 59, 65, 76, 69, 46, 41, 53, 63, 62, 66, 59, 70, 73, 74, 71, 69, 61, 65, 67, 52, 65, 67, 61, 59, 71, 77, 62, 78, 75, 73, 70, 51, 73, 73, 81, 72, 73, 77, 73, 70, 79, 58, 66, 64, 63, 68, 73, 64, 53, 70, 61, 67, 76, 71, 78, 61, 50, 29, 53, 62, 55, 47, 49, 53, 52, 52, 56, 53, 64, 62, 57, 63, 65, 72, 69, 40, 56, 67, 67, 55, 41, 59, 73, 65, 48, 34, 48, 53, 57, 58, 48, 55, 65, 73, 77, 51, 56, 71, 74, 61, 47, 62, 64, 62, 65, 42, 58, 62, 54, 55, 65, 56, 73, 64, 79, 82, 76, 70, 46, 60, 68, 65, 74, 70, 68, 65, 62, 64, 55, 65, 59, 64, 63, 68, 68, 70, 66, 63, 55, 62, 62, 58, 68, 55, 56, 54, 57, 68, 55, 52, 63, 57, 66, 69, 60, 76, 72, 72, 66, 57, 73, 69, 65, 59, 61, 56, 59, 72, 61, 56, 58, 54, 56, 68, 72, 65, 54, 60, 74, 65, 54, 52, 62, 60, 53, 68, 48, 65, 71, 70, 64, 85, 80, 82, 66, 67, 55, 55, 49, 41, 63, 41, 56, 58, 53, 63, 55, 36, 48, 76, 80, 52, 77, 68, 75, 54, 75, 72, 55, 80, 76, 53, 51, 58, 63, 67, 51, 45, 63, 49, 64, 53, 51, 56, 58, 49, 45, 62, 63, 62, 68, 65, 77, 53, 70, 58, 65, 65, 96, 81, 62, 72, 65, 45, 63, 46, 53, 65, 65, 62, 59, 67, 58, 69, 50, 66, 70, 71, 64, 71, 70, 57, 59, 60, 58, 77, 99, 100, 59, 67, 54, 62, 60, 54, 49, 79, 61, 64, 71, 66, 64, 74, 56, 55, 66, 63, 66, 58, 52, 63, 58, 77, 78, 71, 81, 76, 67, 66, 66, 65, 64, 70, 49, 51, 54, 69, 56, 31, 25, 59, 55, 35, 43, 44, 47, 61, 51, 47, 49, 63, 52, 42, 41, 42, 35, 49, 47, 46, 38, 30, 42, 35, 24, 18, 14, 2, 29, 35, 30, 42, 23, 9, 27, 56, 39, 25, 53, 5, 20, 28, 19, 29, 21, 19, 15, 33, 41, 57, 29, 25, 35, 20, 18, 31, 57, 59, 24, 63, 49, 27, 41, 51, 40, 46, 34, 32, 34, 15, 4, 25, 48, 52, 54, 35, 47, 58, 66, 50, 45, 45, 35, 45, 100, 60, 64, 71, 32, 58, 96, 71, 51, 58, 42, 49, 73, 61, 48, 49, 50, 56, 52, 67, 78, 85, 55, 51, 68, 70, 67, 73, 64, 84, 76, 63, 49, 39, 18, 83, 96, 72, 74, 100, 53, 41, 83, 83, 68, 78, 50, 34, 66, 53, 51, 66, 48, 67, 84, 64, 64, 67, 75, 47, 83, 91, 67, 80, 85, 40, 47, 95, 71, 92, 100, 37, 55, 79, 46, 56, 79, 60, 77, 78, 63, 74, 88, 69, 38, 66, 92, 94, 82, 91, 74, 45, 74, 96, 80, 80, 62, 42, 59, 61, 56, 65, 58, 56, 88, 72, 83, 65, 85, 64, 73, 100, 66, 86, 100, 57, 48, 91, 95, 90, 100, 56, 57, 83, 62, 61, 91, 84, 88, 81, 70, 86, 85, 89, 80, 75, 66, 51, 13, 1, 0, 0, 0, 0];
const linkURL="https://andyhuangzz01.github.io/choir-rehearsal-06/";
const $=id=>document.getElementById(id), q=(root,sel)=>root.querySelector(sel);
const duration=363.5, REF=327.92, body=document.body, panel=$('words'), seek=$('seek'), playBtn=$('play');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(x,min,max)=>Math.max(min,Math.min(x,max));
const two=n=>String(n).padStart(2,'0');
const clock=t=>two(Math.floor(Math.max(t,0)/60))+':'+two(Math.floor(Math.max(0,t)%60));
const icon=(button,name)=>q(button,'use').setAttribute('href','#i-'+name);
const currentSong=t=>TRACKS.reduce((active,track,i)=>t>=track.start?i:active,0);
const preference=name=>{try{return localStorage.getItem('chorus06.'+name)}catch(e){return null}};
function save(name,value){try{localStorage.setItem('chorus06.'+name,value)}catch(e){}}
let toastTimer;
function note(text,ms=2250){
  $('notice').textContent=text;$('notice').hidden=false;
  clearTimeout(toastTimer);if(ms)toastTimer=setTimeout(()=>$('notice').hidden=true,ms);
}
// The browser reads a single, sample-aligned stream. Left = backing, right = guide.
// Split before the level controls and duplicate the mono sum to both outputs.
const audio=new Audio();audio.preload='metadata';audio.setAttribute('playsinline','');audio.preservesPitch=true;audio.webkitPreservesPitch=true;
let ctx,src,split,bus,vols={},loading=false,dragTime=null,pendingTime=null;
function makeBus(){
  if(ctx && bus)return;
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)throw Error('unsupported');
  ctx=new AC({latencyHint:'interactive'});
  src=ctx.createMediaElementSource(audio);split=ctx.createChannelSplitter(2);src.connect(split);
  bus=ctx.createChannelMerger(2);
  ['backing','voice'].forEach((id,i)=>{
    const g=ctx.createGain();g.gain.value=Number($(id).value)/100;
    split.connect(g,i,0);g.connect(bus,0,0);g.connect(bus,0,1);vols[id]=g;
  });
  bus.connect(ctx.destination)
}
// Do not change audio.playbackRate to transpose. The speed menu owns tempo.
// The dry path stays connected during initialization and on unsupported devices.
const pitchLimit=6;
let semitones=0, pitchNode=null, pitchPending=null, pitchLatency=0;
function displayPitch(){
  $('pitchValue').textContent=semitones ?
    (semitones>0?'+':'−')+Math.abs(semitones)+' 半音' : '原调';
  $('pitchDown').disabled=semitones<=-pitchLimit;
  $('pitchUp').disabled=semitones>=pitchLimit;
  $('pitchReset').disabled=!semitones;
  $('pitchControl').setAttribute('aria-busy',String(!!pitchPending));
}
function pitchFallback(){
  if(pitchNode){
    pitchNode.disconnect();
    bus.disconnect(pitchNode);
    bus.connect(ctx.destination);
    pitchNode.port.close();
    pitchNode=null;
  }
  semitones=0;pitchLatency=0;
  displayPitch();
  note('升降调暂不可用，已保留原调。请刷新或用系统浏览器打开。',4600);
}
async function loadPitchNode(){
  if(!ctx.audioWorklet||!window.AudioWorkletNode||!window.WebAssembly)throw Error('no worklet');
  let fetchTimer;
  try{
    await Promise.race([
      ctx.audioWorklet.addModule('./pitch-shift.js'),
      new Promise((_,reject)=>{fetchTimer=setTimeout(()=>reject(Error('pitch download')),14000)})
    ]);
  }finally{clearTimeout(fetchTimer)}
  if(!semitones)return;
  const node=new AudioWorkletNode(ctx,'choir-pitch',{
    channelCount:1,channelCountMode:'explicit',outputChannelCount:[1]
  });
  let timer;
  try{
    const latency=await new Promise((resolve,reject)=>{
      timer=setTimeout(()=>reject(Error('pitch startup')),5000);
      node.onprocessorerror=reject;
      node.port.onmessage=({data})=>{
        if(!(data.latency>0&&data.latency<.5))reject(Error('pitch engine'));
        else resolve(data.latency);
      };
    });
    node.port.onmessage=null;
    node.onprocessorerror=()=>{if(pitchNode===node)pitchFallback()};
    // One mono sum goes through the same shifter to both speakers.
    bus.connect(node);
    node.connect(ctx.destination);
    bus.disconnect(ctx.destination);
    pitchNode=node;
    pitchLatency=latency;
  }catch(e){
    node.disconnect();node.port.close();
    throw e;
  }finally{clearTimeout(timer)}
}
function sendPitch(){
  pitchNode?.port.postMessage({semitones,playing:!audio.paused});
}
function choosePitch(n){
  semitones=clamp(n,-pitchLimit,pitchLimit);
  if(pitchNode)sendPitch();
  else if(!pitchPending&&semitones){
    try{
      makeBus();
      if(ctx.state!=='running')ctx.resume().catch(()=>{});
      // A single async setup even for rapid taps. Apply the most recent choice.
      const slow=setTimeout(()=>{if(semitones)note('正在加载升降调功能…',0)},600);
      pitchPending=loadPitchNode().then(sendPitch).catch(()=>{
        if(semitones)pitchFallback();
      }).finally(()=>{
        clearTimeout(slow);
        if($('notice').textContent==='正在加载升降调功能…')$('notice').hidden=true;
        pitchPending=null;displayPitch();
      });
    }catch(e){pitchFallback()}
  }
  displayPitch();
}
// Old cached HTML may still be served during the service worker upgrade.
if($('pitchControl')){
  $('pitchDown').onclick=()=>choosePitch(semitones-1);
  $('pitchUp').onclick=()=>choosePitch(semitones+1);
  $('pitchReset').onclick=()=>choosePitch(0);
  displayPitch();
}
for(const [id,button,key,symbol,txt] of [['voice','mv','ov','mic','人声'],['backing','mb','ob','song','伴奏']]){
  const el=$(id),btn=$(button);let last=Number(preference(id+'Restore'))||Number(el.value);
  if(preference(id)!==null)el.value=preference(id);
  function change(){
    const n=Number(el.value);
    $(key).textContent=n+'%';el.style.setProperty('--amount',n+'%');el.setAttribute('aria-valuetext',n+'%');
    if(n>0){last=n;save(id+'Restore',n)}
    btn.setAttribute('aria-pressed',String(!n));btn.setAttribute('aria-label',n?'静音'+txt:'恢复'+txt);
    icon(btn,n?symbol:'mute');
    if(vols[id]){const gain=vols[id].gain;gain.cancelScheduledValues(ctx.currentTime);gain.setTargetAtTime(n/100,ctx.currentTime,.012)}
    save(id,n);
  }
  change();el.oninput=change;
  btn.onclick=()=>{el.value=Number(el.value)?0:last;change();note(Number(el.value)?txt+'已恢复':txt+'已静音',1200)}
}
if(Number($('voice').value)===0&&Number($('backing').value)===0){$('backing').value=100;$('backing').oninput()}
function current(){return dragTime??pendingTime??audio.currentTime??0}
function setPosition(t){
  t=clamp(t,0,duration);
  if(audio.readyState<1||audio.error||fetching){pendingTime=t;return}
  pendingTime=null;audio.currentTime=Math.min(t,audio.duration||duration)
}
function syncPlay(){
  const active=playQueued||(!audio.paused&&!audio.ended&&!audio.error);
  body.classList.toggle('running',active);
  playBtn.setAttribute('aria-label',active?'暂停':'播放');icon(playBtn,active?'pause':'play');
}
async function play(){
  if(loading&&!audio.paused)return;
  if(!localStream||audio.error||problem||fetching){queuePlay();return}
  if(manual)follow();
  if(current()>=duration-.01||(audio.ended&&pendingTime===null))setPosition(loop?.from??0);
  loading=true;
  try{
    makeBus();
    const p=ctx.state==='running'?Promise.resolve():ctx.resume();
    if(audio.readyState<3)buffering();
    audio.preservesPitch=true;audio.webkitPreservesPitch=true;
    await Promise.all([audio.play(),p])
  }catch(e){
    if(e.name!=='AbortError'&&!audio.error){
      audio.pause();note('请再点一次播放，或用系统浏览器打开链接。',5200);
    }
  }finally{loading=false;syncPlay()}
}
function toggle(){if(playQueued){playQueued=false;syncPlay();return}if(audio.error||problem){retryAudio();return}if(audio.paused||audio.ended)play();else audio.pause()}
playBtn.onclick=toggle;
audio.onloadedmetadata=()=>{if(pendingTime!==null)setPosition(pendingTime);draw(true)};
audio.onplay=audio.onplaying=audio.onpause=syncPlay;
audio.onended=()=>{
  if(loop){setPosition(loop.from);play();return}
  syncPlay();draw(true);
};
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden){if(ctx&&ctx.state!=='running'&&!audio.paused)ctx.resume().catch(()=>{});draw(true)}
});
const chapters=TRACKS.map((s,i)=>{
  const btn=document.createElement('button');btn.type='button';btn.title='从 '+clock(s.jump)+' 开始练习';
  btn.innerHTML='<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span><span></span>';
  btn.lastElementChild.textContent=s.label;
  btn.onclick=()=>{
    if(loop?.type==='song')setSongLoop(i);
    else if(loop||mark!==null)resetLoop();
    go(s.jump,true)
  };
  $('songs').append(btn);return btn
});
let requested=-1;
let lineNodes=[],cues=[],tween,manual=false,autoTimer,latest=-1,lastSong=-1,lastCount='',focused=-1,layoutTimer;
const singing=LINES.map((l,i)=>l[2]?null:i).filter(i=>i!==null);
const lineAt=t=>{
  let low=0,high=LINES.length;
  while(low<high){const mid=(low+high)>>1;if(LINES[mid][0]<=t)low=mid+1;else high=mid}
  return Math.max(0,low-1);
};
for(const [i,line] of LINES.entries()){
  let node=document.createElement('button');node.className='line';node.type='button';node.textContent=line[1];
  if(line[2]){node.classList.add('cue');cues.push(i)}
  node.title=clock(line[0])+' · 从这里播放';
  node.setAttribute('aria-label',clock(line[0])+' '+line[1]);
  node.addEventListener('click',()=>go(Math.max(0,line[0]-(line[2]?0:.34)),true,false,i));
  node.addEventListener('focus',()=>{if(node.matches(':focus-visible'))browse()});
  $('lines').append(node);lineNodes.push(node)
}
function browse(){
  cancelAnimationFrame(tween);manual=true;$('resume').hidden=false;
  clearTimeout(autoTimer);autoTimer=setTimeout(()=>{if(!audio.paused)follow()},4700)
}
function follow(instant=false){
  clearTimeout(autoTimer);manual=false;$('resume').hidden=true;center(instant)
}
panel.addEventListener('wheel',browse,{passive:true});panel.addEventListener('touchmove',browse,{passive:true});
panel.addEventListener('keydown',e=>{if(['PageDown','PageUp','Home','End'].includes(e.key))browse()});
$('resume').onclick=()=>follow();
function center(instant=false){
  if(manual||focused<0)return;
  const el=lineNodes[focused],h=panel.clientHeight,base=panel.scrollTop;
  const target=clamp(el.offsetTop+el.offsetHeight/2-h*(focused===1?.30:focused===2?.39:.465),0,panel.scrollHeight-h);
  cancelAnimationFrame(tween);
  if(instant||reduced||Math.abs(base-target)>h*.88||Math.abs(base-target)<1){panel.scrollTop=target;return}
  const start=performance.now();
  function animate(now){
    const a=clamp((now-start)/370,0,1);
    panel.scrollTop=base+(target-base)*(1-Math.pow(1-a,3));
    if(a<1&&!manual)tween=requestAnimationFrame(animate)
  }tween=requestAnimationFrame(animate)
}
function lyrics(t,force){
  if(requested>=0&&(Math.abs(LINES[requested][0]-t)>.39||t+.13>=LINES[requested][0]))requested=-1;
  const i=requested>=0?requested:lineAt(t+.13),cue=LINES[i][2],next=LINES[i+1],n=cue&&next?i+1:i;
  if(i!==latest||force){
    for(const j of [latest-1,latest,latest+1,focused-1,focused,focused+1]){
      if(lineNodes[j]){lineNodes[j].classList.remove('live','near','leading');lineNodes[j].removeAttribute('aria-current')}
    }
    if(latest>=0&&LINES[latest][2])lineNodes[latest].textContent=LINES[latest][1];
    focused=n;latest=i;lastCount='';
    lineNodes[n].classList.add('live');lineNodes[n].setAttribute('aria-current','true');
    lineNodes[n-1]?.classList.add('near');lineNodes[n+1]?.classList.add('near');
    if(cue)lineNodes[i].classList.add('leading');
    center(force)
  }
  if(cue&&next){
    const left=Math.max(1,Math.ceil((next[0]-t)/audio.playbackRate-.03));
    const count=audio.paused&&t<.1?'前奏  ·  准备进唱':LINES[i][1]+'  ·  '+left+' 秒后进唱';
    if(count!==lastCount){lineNodes[i].textContent=count;lastCount=count}
  }
  const song=currentSong(t);
  if(lastSong!==song||force){
    chapters.forEach((b,k)=>b.setAttribute('aria-current',String(k===song)));lastSong=song
  }
}
function go(t,autoplay=false,fromArrow=false,choose=-1){
  requested=choose;
  t=clamp(t,0,duration);
  if(loop&&(t<loop.from||t>=loop.to)){
    if(fromArrow)t=clamp(t,loop.from,Math.max(loop.from,loop.to-.05));
    else resetLoop()
  }
  dragTime=null;setPosition(t);manual=false;$('resume').hidden=true;draw(true);
  if(autoplay)play()
}
function stepLine(direction){
  let index=requested>=0?requested:lineAt(current()+.13);
  let target=direction<0?singing.slice().reverse().find(n=>n<index):singing.find(n=>n>index);
  if(target===undefined)go(direction<0?0:LINES[singing[singing.length-1]][0]-.34,false,true);
  else go(LINES[target][0]-.34,false,true,target)
}
$('prev').onclick=()=>stepLine(-1);$('next').onclick=()=>stepLine(1);
$('back').onclick=()=>go(current()-5,false,true);$('forward').onclick=()=>go(current()+5,false,true);
$('refrain').onclick=()=>{if(loop?.type==='song')setSongLoop(3);else resetLoop();go(REF-1.65,true);note('结尾复唱 · 05:28',1400)};
let loop=null,mark=null;
function refreshLoop(){
  const ab=$('ab'),isAB=loop?.type==='part',song=loop?.type==='song';
  $('songloop').setAttribute('aria-pressed',String(song));
  ab.setAttribute('aria-pressed',String(isAB||mark!==null));
  q(ab,'b').textContent=mark!==null?'B':isAB?'A–B':'A–B';
  q(ab,'span').textContent=mark!==null?'设终点':isAB?'取消':'循环';
  ab.title=isAB?'点击取消选段循环':mark!==null?'点击设置终点 B，或在 A 之前点击取消':'点击设置循环起点 A';
  paint(current())
}
function resetLoop(){loop=null;mark=null;refreshLoop()}
function setSongLoop(i){
  mark=null;loop={from:TRACKS[i].start,to:TRACKS[i+1]?.start??duration,type:'song'};
  refreshLoop();note('循环《'+TRACKS[i].label+'》',1600)
}
$('songloop').onclick=()=>{
  if(loop?.type==='song'){resetLoop();note('已关闭单曲循环',1400)}
  else setSongLoop(currentSong(Math.min(duration-.01,current())))
};
$('ab').onclick=()=>{
  const now=current();
  if(loop?.type==='part'){resetLoop();note('已取消选段循环',1400);return}
  if(mark===null){
    loop=null;mark=now;note('起点 A  '+clock(now)+'，播放或拖到终点后点「B 设终点」',3700);
  }else if(now-mark<.8){
    resetLoop();note('已取消起点，两点至少间隔 0.8 秒')
  }else{
    loop={from:mark,to:now,type:'part'};mark=null;
    note('循环 '+clock(loop.from)+' – '+clock(loop.to));go(loop.from,true)
  }
  refreshLoop()
};
function loopCheck(){
  if(loop&&dragTime===null&&!audio.paused&&!audio.seeking&&audio.currentTime>=loop.to-.012){
    setPosition(loop.from);follow(true);draw(true)
  }
}
audio.ontimeupdate=loopCheck;
const speeds=[.75,.85,.9,1,1.1,1.25];
const speedText=n=>(n===1?'1.0':String(n))+'×';
function menu(show){$('rates').hidden=!show;$('speed').setAttribute('aria-expanded',String(show))}
function applySpeed(v){
  audio.defaultPlaybackRate=v;audio.playbackRate=v;audio.preservesPitch=true;audio.webkitPreservesPitch=true;
  q($('speed'),'span').textContent=speedText(v);
  Array.from($('rates').children).forEach((el,i)=>{el.setAttribute('aria-pressed',String(speeds[i]===v));q(el,'svg').style.opacity=speeds[i]===v?'1':'0'})
}
for(const rate of speeds){
  const b=document.createElement('button');b.textContent=speedText(rate);b.insertAdjacentHTML('beforeend','<svg><use href="#i-check"/></svg>');
  b.onclick=()=>{applySpeed(rate);menu(false)};$('rates').append(b)
}
applySpeed(1);$('speed').onclick=()=>menu($('rates').hidden);
document.addEventListener('click',e=>{if(!e.target.closest('.ratebox'))menu(false)});
const canvas=$('wave'),pen=canvas.getContext('2d');
let cw=0,ch=0,bars=[],lastPixel=-1;
function sizeWave(){
  let rect=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,3);
  cw=rect.width;ch=rect.height;if(!cw||!ch)return;
  canvas.width=Math.round(cw*d);canvas.height=Math.round(ch*d);pen.setTransform(d,0,0,d,0,0);
  const count=Math.ceil(cw/(cw>550?4.3:3.25));
  bars=Array.from({length:count},(_,i)=>{
    let idx=Math.round(i/count*WAVE.length);
    const value=WAVE[idx]??0;
    return Math.max(2,(ch-6)*value/100*(.77+.22*Math.sin(i*40.57)**2))
  });paint(current())
}
function paint(t){
  if(!cw)return;
  const ratio=clamp(t/duration,0,1),progress=cw*ratio;
  $('cursor').style.left=(ratio*100)+'%';lastPixel=Math.round(progress*2);
  pen.clearRect(0,0,cw,ch);
  if(loop){pen.fillStyle='#ffb7801a';pen.fillRect(loop.from/duration*cw,0,(loop.to-loop.from)/duration*cw,ch)}
  const spacing=cw/bars.length;
  pen.lineCap='round';pen.lineWidth=spacing*.53;
  for(let i=0;i<bars.length;i++){
    const x=(i+.5)*spacing;let h=bars[i];
    pen.strokeStyle=x<=progress?'#ffaf7b':'#99929f9c';
    pen.beginPath();pen.moveTo(x,(ch-h)/2);pen.lineTo(x,(ch+h)/2);pen.stroke();
  }
  for(const x of TRACKS.slice(1).map(s=>Math.round(s.start/duration*cw))){
    pen.clearRect(x-3,0,6,ch);pen.fillStyle=x<progress?'#ffcdad':'#e6d9e0ba';pen.fillRect(x-.7,4,1.4,ch-8)
  }
  for(const pos of (loop?[loop.from,loop.to]:mark===null?[]:[mark])){
    const x=pos/duration*cw;
    pen.fillStyle='#ffc599';pen.fillRect(x-1.3,0,2.6,ch);
    pen.beginPath();pen.arc(x,3.5,3.4,0,2*Math.PI);pen.fill()
  }
}
function hint(t){
  const el=$('preview');el.hidden=false;
  el.style.left=clamp(t/duration*cw,42,cw-42)+'px';
  el.textContent=clock(t)+'  '+TRACKS[currentSong(t)].label;
}
seek.onpointermove=e=>{if(e.pointerType!=='touch'&&dragTime===null){
 const r=seek.getBoundingClientRect();hint(clamp((e.clientX-r.x)/r.width*duration,0,duration))}};
seek.onpointerleave=()=>{if(dragTime===null)$('preview').hidden=true};
seek.oninput=()=>{
  dragTime=Number(seek.value);hint(dragTime);manual=false;$('resume').hidden=true;draw(true)
};
function commitSeek(){
  $('preview').hidden=true;if(dragTime!==null){const t=dragTime;dragTime=null;go(t)}
}
seek.onchange=commitSeek;seek.onpointerup=()=>setTimeout(commitSeek,0);seek.onblur=commitSeek;
seek.onpointercancel=()=>{dragTime=null;$('preview').hidden=true;draw(true)};
let lastSeconds=-1;
function draw(force=false){
  let t=current();
  if(!Number.isFinite(t))return;
  if(dragTime===null)seek.value=t;
  if(force||lastSeconds!==Math.floor(t)){
    lastSeconds=Math.floor(t);$('elapsed').textContent=clock(t);seek.setAttribute('aria-valuetext',clock(t)+' / 06:03')
  }
  if(force||Math.round(t/duration*cw*2)!==lastPixel)paint(t);
  // Keep the lyric cue lead relative to sound, not the pre-effect clock.
  const lag=semitones&&pitchNode&&!audio.paused&&dragTime===null ? pitchLatency*audio.playbackRate : 0;
  lyrics(Math.max(0,t-lag),force)
}
function update(){
  if(!audio.paused && !audio.ended && dragTime===null){loopCheck();draw()}
  requestAnimationFrame(update)
}
function layout(){
  const h=panel.clientHeight;
  $('lines').style.setProperty('--pad',Math.floor(h*.29)+'px');
  $('lines').style.setProperty('--pad2',Math.ceil(h*.51)+'px');
  draw(true);sizeWave()
}
let scale=clamp(Number(preference('size'))||0,-2,4);
function changeSize(n){
  scale=clamp(scale+n,-2,4);
  document.documentElement.style.setProperty('--adj',1+scale*.12);
  $('larger').disabled=scale===4;$('smaller').disabled=scale===-2;
  save('size',scale);layout()
}
$('larger').onclick=()=>changeSize(1);$('smaller').onclick=()=>changeSize(-1);
function focusView(on){
  body.classList.toggle('focus',on);
  const b=$('fullscreen');icon(b,on?'closefull':'full');q(b,'span').textContent=on?'退出全屏':'全屏';
  b.setAttribute('aria-label',on?'退出全屏':'全屏排练');b.title=(on?'退出全屏':'全屏排练')+' (F)';requestAnimationFrame(layout)
}
const full=()=>document.fullscreenElement||document.webkitFullscreenElement;
const syncFullscreen=()=>focusView(!!full());
document.addEventListener('fullscreenchange',syncFullscreen);document.addEventListener('webkitfullscreenchange',syncFullscreen);
$('fullscreen').onclick=async()=>{
  const d=document.documentElement,request=d.requestFullscreen||d.webkitRequestFullscreen;
  if(full()){
    try{await (document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}
    focusView(false)
  }else if(body.classList.contains('focus'))focusView(false);
  else{
    focusView(true);try{if(request)await request.call(d)}catch(e){focusView(true)}
  }
};
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||$('sharing').hasAttribute('open'))return;
  const key=e.key;
  if(key==='Escape'){
    if(!$('rates').hidden)menu(false);
    else if(body.classList.contains('focus')&&!full())focusView(false);
    else if(manual)follow();
    else if(loop||mark!==null){resetLoop();note('已清除循环')}
    return
  }
  if(e.target.tagName==='INPUT'&&key.startsWith('Arrow'))return;
  if(key===' '&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&e.target!==playBtn)return;
  const shortcuts={' ':toggle,ArrowLeft:()=>$('back').click(),ArrowRight:()=>$('forward').click(),ArrowUp:()=>$('prev').click(),ArrowDown:()=>$('next').click(),v:()=>$('mv').click(),f:()=>$('fullscreen').click()};
  const fn=shortcuts[key]||shortcuts[key.toLowerCase()];if(fn){e.preventDefault();fn()}
});
window.onresize=()=>{cancelAnimationFrame(layoutTimer);layoutTimer=requestAnimationFrame(layout)};
if(window.ResizeObserver){const observer=new ResizeObserver(window.onresize);observer.observe(panel);observer.observe(canvas)}

// The public host can return a whole file for a byte-range request. Use a single
// local object URL to support precise jumps and looping on every browser.
const audioUrl='./chorus-06.mp3', audioBytes=8725776;
const offlineCache='choir-rehearsal-06-media-v1';
async function localAudio(){
  if(!('caches' in window))return null;
  try{
    const cache=await caches.open(offlineCache);
    const hit=await cache.match(audioUrl);
    if(!hit)return null;
    const stored=await hit.blob();
    if(stored.size===audioBytes)return stored;
  }catch(e){}
  return null;
}
async function rememberAudio(blob){
  if(!('caches' in window))return;
  try{
    const cache=await caches.open(offlineCache);
    await cache.put(audioUrl,new Response(blob,{headers:{'Content-Type':'audio/mpeg'}}));
  }catch(e){}
}
let waiting=null, problem=false, lastKnown=0, localStream=null, fetching=false, playQueued=false;
function network(message='',failed=false){
  const el=$('network');el.hidden=!message;
  q(el,'span').textContent=message;$('retry').hidden=!failed;
  el.classList.toggle('failure',failed);
}
function buffering(){
  clearTimeout(waiting);waiting=setTimeout(()=>{
    if(!problem&&!fetching&&!audio.paused&&(audio.readyState<3||audio.seeking))network('正在缓冲音频…')
  },550)
}
function clearNetwork(){
  clearTimeout(waiting);if(!problem&&!fetching)network()
}
function failAudio(){
  if(problem)return;
  if(!pendingTime&&lastKnown>0)pendingTime=lastKnown;
  playQueued=false;fetching=false;loading=false;problem=true;clearTimeout(waiting);
  network(navigator.onLine===false?'网络已断开':'音频加载失败',true);syncPlay()
}
async function download(){
  if(fetching)return;
  const retrying=problem;
  fetching=true;problem=false;loading=false;syncPlay();
  network('正在加载音频…');
  const ac=new AbortController();let timer;
  const monitor=()=>{clearTimeout(timer);timer=setTimeout(()=>ac.abort(),28000)};
  try{
    let blob=retrying?null:await localAudio();
    if(!blob){
    monitor();
    const r=await fetch(audioUrl,{signal:ac.signal,cache:retrying?'reload':'default'});
    if(!r.ok)throw Error('status');
    const pieces=[];let count=0;
    if(r.body?.getReader){
      const reader=r.body.getReader();
      let percent=-1;
      while(true){
        const {done,value}=await reader.read();
        if(done)break;
        monitor();pieces.push(value);count+=value.byteLength;
        const n=Math.min(99,Math.floor(count*100/audioBytes));
        if(n!==percent){network('正在加载音频 '+n+'%');percent=n}
      }
    }else{
      const data=await r.arrayBuffer();pieces.push(data);count=data.byteLength
    }
    if(count!==audioBytes)throw Error('size');
    blob=new Blob(pieces,{type:'audio/mpeg'});
    rememberAudio(blob);
    }
    if(localStream)URL.revokeObjectURL(localStream);
    localStream=URL.createObjectURL(blob);
    const rate=audio.playbackRate||1;
    audio.preload='auto';audio.src=localStream;audio.load();applySpeed(rate);
    fetching=false;clearNetwork();
    if(playQueued){playQueued=false;play()}
    else syncPlay()
  }catch(e){failAudio()}
  finally{clearTimeout(timer)}
}
function queuePlay(){
  try{
    makeBus();
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
    playQueued=true;
    if(!fetching)download();
    syncPlay()
  }catch(e){note('请使用系统浏览器打开链接以播放音频。',4200)}
}
function retryAudio(){queuePlay()}
$('retry').onclick=retryAudio;
audio.addEventListener('waiting',buffering);
audio.addEventListener('seeking',buffering);
audio.addEventListener('stalled',buffering);
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden||audio.paused||!ctx)return;
  setTimeout(()=>{
    if(!document.hidden&&!audio.paused&&ctx.state!=='running'){
      audio.pause();note('点播放继续排练')
    }
  },1000)
});
audio.addEventListener('seeked',()=>{lastKnown=audio.currentTime;if(audio.readyState>=3)clearNetwork()});
audio.addEventListener('playing',clearNetwork);
audio.addEventListener('canplay',clearNetwork);
audio.addEventListener('pause',clearNetwork);
audio.addEventListener('timeupdate',()=>{
  if(audio.currentTime>0&&!audio.error&&!audio.seeking)lastKnown=audio.currentTime
});
audio.addEventListener('error',()=>{if(!fetching)failAudio()});
window.addEventListener('online',()=>{if(problem)network('网络已恢复',true)});
const sharing=$('sharing');
function closeShare(){
  if(typeof sharing.close==='function')sharing.close();else sharing.removeAttribute('open');
  $('share').focus({preventScroll:true})
}
$('share').onclick=()=>{
  $('copyText').hidden=true;q($('copy'),'span').textContent='复制排练链接';icon($('copy'),'link');
  menu(false);
  if(typeof sharing.showModal==='function')sharing.showModal();else sharing.setAttribute('open','');
};
$('dismiss').onclick=closeShare;
sharing.onclick=e=>{if(e.target===sharing){const b=sharing.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeShare()}};
$('copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText(linkURL);
    q($('copy'),'span').textContent='链接已复制';icon($('copy'),'check')
  }catch(err){
    const field=$('copyText');field.hidden=false;field.value=linkURL;field.focus();field.select();field.setSelectionRange(0,linkURL.length);
    try{if(document.execCommand('copy')){field.hidden=true;q($('copy'),'span').textContent='链接已复制';icon($('copy'),'check');return}}catch(e){}
    q($('copy'),'span').textContent='长按下方链接复制'
  }
};
let wake=null;
async function keepAwake(){
  if(document.hidden||audio.paused){const old=wake;wake=null;if(old)old.release().catch(()=>{});return}
  if(!wake&&navigator.wakeLock)try{
    const lock=await navigator.wakeLock.request('screen');
    if(document.hidden||audio.paused){await lock.release();return}
    wake=lock;lock.addEventListener('release',()=>{if(wake===lock)wake=null})
  }catch(e){}
}
document.addEventListener('visibilitychange',keepAwake);
audio.addEventListener('playing',keepAwake);audio.addEventListener('pause',keepAwake);
download();

changeSize(0);syncPlay();requestAnimationFrame(update);document.fonts?.ready.then(layout);

if('serviceWorker' in navigator && location.protocol==='https:'){
  navigator.serviceWorker.register('./rehearsal-sw.js',{scope:'./'}).catch(()=>{});
}
