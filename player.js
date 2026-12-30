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
// Disconnect the guide after its fade. Leave the backing gain connected
// even at zero, so Chromium keeps the media clock running with both muted.
let guideConnected=false,guideCut;
function routeGuide(active){
  if(active===guideConnected)return;
  if(active){
    vols.voice.connect(bus,0,0);vols.voice.connect(bus,0,1);
  }else vols.voice.disconnect(bus);
  guideConnected=active;
}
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
    split.connect(g,i,0);vols[id]=g;
    if(id==='voice')routeGuide(g.gain.value>0);
    else{g.connect(bus,0,0);g.connect(bus,0,1)}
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
// Apply real gain to each stem, including an exact zero. Flush any prior
// ramp before scheduling the next one when the thumb moves rapidly.
function applyLevel(id){
  const gain=vols[id]?.gain;
  if(!gain)return;
  const value=Number($(id).value)/100;
  if(id==='voice'){
    clearTimeout(guideCut);
    if(value>0)routeGuide(true);
    else guideCut=setTimeout(()=>{if(Number($('voice').value)===0)routeGuide(false)},35);
  }
  const t=ctx.currentTime;
  if(ctx.state!=='running'||audio.paused){
    gain.cancelScheduledValues(t);
    gain.setValueAtTime(value,t);
    return;
  }
  const start=gain.value;
  gain.cancelScheduledValues(t);
  gain.setValueAtTime(start,t);
  gain.linearRampToValueAtTime(value,t+.012);
}
function refreshLevels(){applyLevel('voice');applyLevel('backing')}
for(const [id,button,key,symbol,txt] of [['voice','mv','ov','mic','人声'],['backing','mb','ob','song','伴奏']]){
  const el=$(id),btn=$(button),initial=Number(el.defaultValue);
  const savedLevel=Number(preference(id+'Restore'));
  // Older versions persisted the last tiny drag step before zero as the
  // unmute level. Only migrate that stale restore value, not a live setting.
  let last=Number(preference(id+'Unmute'))||(savedLevel>=10?savedLevel:initial);
  if(preference(id)!==null)el.value=preference(id);
  function change(){
    const n=Number(el.value);
    $(key).textContent=n+'%';el.style.setProperty('--amount',n+'%');el.setAttribute('aria-valuetext',n+'%');
    btn.setAttribute('aria-pressed',String(!n));btn.setAttribute('aria-label',n?'静音'+txt:'恢复'+txt);
    icon(btn,n?symbol:'mute');
    applyLevel(id);
  }
  function commit(){
    const n=Number(el.value);
    if(n>0){last=n;save(id+'Unmute',n)}
    save(id,n);
    change();
  }
  // Preview during a gesture, but remember only the final selected volume.
  // Some mobile webviews send change without input, or only a touch release.
  change();el.oninput=change;el.onchange=commit;
  el.addEventListener('pointerup',()=>requestAnimationFrame(commit));
  el.addEventListener('touchend',()=>requestAnimationFrame(commit),{passive:true});
  el.addEventListener('blur',commit);
  btn.onclick=()=>{
    if(Number(el.value)>0){last=Number(el.value);save(id+'Unmute',last);el.value=0}
    else el.value=last;
    commit();
    note(Number(el.value)?txt+'已恢复到 '+el.value+'%':txt+'已静音',1200)
  };
}
if(Number($('voice').value)===0&&Number($('backing').value)===0){$('backing').value=100;$('backing').onchange()}
audio.addEventListener('playing',refreshLevels);
function current(){return dragTime??pendingTime??audio.currentTime??0}
function setPosition(t){
  t=clamp(t,0,duration);
  if(stream)wantPart(t);
  if(audio.readyState<1||audio.error||fetching){pendingTime=t;return}
  if(nativeMode&&t>0&&(!audio.seekable.length||audio.seekable.end(audio.seekable.length-1)<t)){
    loadSeekableOriginal(t);return;
  }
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
function toggle(){if(playQueued){playQueued=false;syncPlay();return}if(audio.error||problem){queuePlay();return}if(audio.paused||audio.ended)play();else audio.pause()}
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

// One continuous AAC-LC encode, cut on MP4 fragment boundaries without
// re-encoding individual clips. Each pair = base media decode time and bytes.
// The first file also contains the init segment. Left = backing, right = guide.
const parts=[[0,65243],[176128,130832],[528384,131094],[880640,132392],[1232896,130573],[1585152,130284],[1937408,130339],[2289664,130577],[2641920,130899],[2994176,129350],[3346432,130431],[3698688,130051],[4050944,130609],[4403200,130449],[4755456,129859],[5107712,130271],[5459968,130156],[5812224,130422],[6164480,130481],[6516736,129982],[6868992,129892],[7221248,129909],[7573504,129836],[7925760,129828],[8278016,130057],[8630272,129834],[8982528,129960],[9334784,129936],[9687040,129547],[10039296,129782],[10391552,130337],[10743808,129846],[11096064,129832],[11448320,129894],[11800576,129795],[12152832,129814],[12505088,129927],[12857344,129893],[13209600,130302],[13561856,130025],[13914112,129751],[14266368,129872],[14618624,129921],[14970880,129831],[15323136,129953],[15675392,131150]];
const mime='audio/mp4; codecs="mp4a.40.2"';
// play.html is a separate entry for embedded browsers stuck on the old
// offline shell. Isolate its media cache; never clear a user's normal cache.
const modeButton=$('mode');
const alternate=modeButton?'?compat=1':'';
const partCache='choir-rehearsal-06-aac-v1'+alternate, oldCache='choir-rehearsal-06-media-v1';
const original='./chorus-06.mp3'+alternate, originalSize=8725776;
const partUrl=i=>'./mix06/'+two(i)+'.m4s'+alternate;
const partStart=i=>i>=parts.length ? duration : Math.max(0,(parts[i][0]-1024)/44100);
function partAt(t){
  let i=0;
  while(i+1<parts.length&&partStart(i+1)<=t)++i;
  return i;
}

let waiting=null,problem=false,lastKnown=0,localStream=null,fetching=false,playQueued=false;
let stream=null, nativeMode=false;
function network(message='',failed=false){
  const el=$('network');el.hidden=!message;
  q(el,'span').textContent=message;$('retry').hidden=!failed;
  el.classList.toggle('failure',failed);
}
function buffering(){
  if(waiting||problem)return;
  waiting=setTimeout(()=>{
    waiting=null;
    if(!problem&&!audio.paused&&(audio.readyState<3||audio.seeking))network('正在缓冲这一段…');
  },450);
}
function clearNetwork(){
  clearTimeout(waiting);waiting=null;
  if(!problem&&!fetching)network();
}
function failAudio(){
  if(problem)return;
  const t=pendingTime??(audio.currentTime||lastKnown);
  problem=true;playQueued=false;fetching=false;loading=false;
  audio.pause();pendingTime=t;
  clearTimeout(waiting);waiting=null;
  network(navigator.onLine===false?'网络已断开':'音频加载失败',true);
  syncPlay();
}
// Private / embedded browsers can reject storage or leave a cache request
// pending. A slow cache must never hold the play button hostage.
async function cacheRead(job){
  let timer;
  try{
    return await Promise.race([job(),new Promise(resolve=>{timer=setTimeout(()=>resolve(null),1250)})]);
  }catch(e){return null}
  finally{clearTimeout(timer)}
}
function openCache(name){return cacheRead(()=>caches.open(name))}
async function cachedFile(cache,url,size){
  if(!cache)return null;
  try{
    const hit=await cacheRead(()=>cache.match(url));
    if(hit){
      const blob=await cacheRead(()=>hit.blob());
      if(blob?.size===size)return blob;
      if(blob)cache.delete(url).catch(()=>{});
    }
  }catch(e){}
  return null;
}
async function readPart(i,controller,retry){
  // A timeout measures inactivity, not the total time on a slow connection.
  let timeout;
  const reset=()=>{clearTimeout(timeout);timeout=setTimeout(()=>controller.abort(),9000)};
  const size=parts[i][1];
  try{
    reset();
    const r=await fetch(partUrl(i),{signal:controller.signal,cache:retry?'reload':'default'});
    if(!r.ok)throw Error('HTTP '+r.status);
    let bytes;
    if(r.body?.getReader){
      const reader=r.body.getReader();
      bytes=new Uint8Array(size);
      let count=0;
      while(true){
        const {done,value}=await reader.read();
        if(done)break;
        reset();
        bytes.set(value,count);count+=value.length;
      }
      if(count!==size)throw Error('truncated fragment');
    }else bytes=new Uint8Array(await r.arrayBuffer());
    if(bytes.length!==size||String.fromCharCode(...bytes.subarray(4,8))!==(i?'moof':'ftyp'))throw Error('bad fragment');
    return bytes;
  }finally{clearTimeout(timeout)}
}
let cachedSource=false;
function useSource(url,fromCache=false){
  cachedSource=fromCache;
  if(localStream?.startsWith('blob:'))URL.revokeObjectURL(localStream);
  localStream=url;
  const rate=audio.playbackRate||1;
  audio.preload='auto';audio.src=url;audio.load();applySpeed(rate);
  fetching=false;
  if(playQueued){playQueued=false;play()}
  else syncPlay();
}
function stopStream(){
  const s=stream;
  if(!s)return;
  stream=null;
  clearTimeout(s.openTimer);clearTimeout(s.retry);
  s.request?.abort();
}
function useOriginal(){
  // Native progressive playback for older webviews without AAC MediaSource.
  if(nativeMode)return failAudio();
  const resume=playQueued||!audio.paused;
  pendingTime=pendingTime??(audio.currentTime||lastKnown);
  stopStream();nativeMode=true;
  playQueued=resume;audio.disableRemotePlayback=false;
  useSource(original);
}
// Some embedded players can stream MP3 but cannot seek when the host
// ignores HTTP Range. Only in that situation, switch to the original
// complete-file path, remember the requested position, and keep the mix.
async function loadSeekableOriginal(t){
  pendingTime=t;
  if(fetching)return;
  fetching=true;
  playQueued=playQueued||!audio.paused;
  audio.pause();syncPlay();
  network('正在准备跳转…');
  const ac=new AbortController();
  let timer;
  const monitor=()=>{clearTimeout(timer);timer=setTimeout(()=>ac.abort(),26000)};
  try{
    const cache=await openCache(oldCache);
    let blob=await cachedFile(cache,original,originalSize);
    if(!blob){
      monitor();
      const r=await fetch(original,{signal:ac.signal});
      if(!r.ok)throw Error('original');
      if(r.body?.getReader){
        const reader=r.body.getReader(),blocks=[];
        while(true){
          const {value,done}=await reader.read();if(done)break;
          monitor();blocks.push(value);
        }
        blob=new Blob(blocks,{type:'audio/mpeg'});
      }else blob=await r.blob();
      if(blob.size!==originalSize)throw Error('incomplete');
      if(cache)cache.put(original,new Response(blob,{headers:{'Content-Type':'audio/mpeg'}})).catch(()=>{});
    }
    nativeMode=false;useSource(URL.createObjectURL(blob));clearNetwork();
  }catch(e){failAudio()}finally{clearTimeout(timer)}
}
function wantPart(t){
  const s=stream;
  if(!s)return;
  const target=partAt(t);
  // ManagedMediaSource may evict buffered media on a phone under pressure.
  // Refill a missing target from the per-part cache without a page reload.
  if(s.appended.has(target)&&s.buffer&&!s.buffer.updating){
    const probe=(partStart(target)+partStart(target+1))/2;
    const ranges=s.buffer.buffered;
    let kept=false;
    for(let j=0;j<ranges.length;++j)if(ranges.start(j)<=probe&&ranges.end(j)>probe)kept=true;
    if(!kept)s.appended.delete(target);
  }
  if(s.target!==target){
    s.target=target;
    if(s.request&&s.index!==0&&s.index!==target&&!s.appended.has(target)){
      // A jump must not wait for a slow download at the old position.
      s.cancel=true;s.request.abort();
    }
    clearTimeout(s.retry);s.retry=null;
  }
  pump(s);
}
function nextPart(s){
  if(!s.appended.has(0))return 0;
  for(let k=0;k<parts.length;k++){
    const i=(s.target+k)%parts.length;
    if(!s.appended.has(i)&&(!s.failed.has(i)||i===s.target))return i;
  }
  return -1;
}
async function pump(s){
  if(s!==stream||!s.buffer||s.busy||s.buffer.updating||s.retry||problem||s.media.readyState==='closed')return;
  const i=nextPart(s);
  if(i<0){
    if(s.appended.size===parts.length&&s.media.readyState==='open')s.media.endOfStream();
    return;
  }
  s.busy=true;s.index=i;s.cancel=false;
  const ac=s.request=new AbortController();
  let bytes;
  try{
    const cache=await s.cache;
    const url=partUrl(i);
    const blob=await cachedFile(cache,url,parts[i][1]);
    if(s!==stream||s.cancel)return;
    bytes=blob ? new Uint8Array(await blob.arrayBuffer()) : await readPart(i,ac,s.attempts.has(i));
    if(!blob&&cache){
      const res=new Response(bytes,{headers:{'Content-Type':'audio/mp4'}});
      cache.put(url,res).catch(()=>{});
    }
    s.failed.delete(i);s.attempts.delete(i);
  }catch(e){
    if(s!==stream||s.cancel)return;
    const n=(s.attempts.get(i)||0)+1;
    s.attempts.set(i,n);
    const urgent=i===0||i===s.target;
    if(n<3){
      if(urgent)network('正在重新连接…');
      s.retry=setTimeout(()=>{s.retry=null;pump(s)},400*n);
    }else if(urgent)failAudio();
    else s.failed.add(i); // Never interrupt audio because a future part failed.
    return;
  }finally{
    s.request=null;
    if(!bytes||s.cancel){
      s.busy=false;
      if(s===stream&&!s.retry&&!problem)queueMicrotask(()=>pump(s));
    }
  }
  if(s!==stream||s.cancel)return;
  try{s.buffer.appendBuffer(bytes)}catch(e){useOriginal()}
}
function beginStream(Media){
  const media=new Media();
  const s=stream={media,cache:openCache(partCache),target:partAt(pendingTime??0),
    appended:new Set(),failed:new Set(),attempts:new Map()};
  if(Media===window.ManagedMediaSource)audio.disableRemotePlayback=true;
  s.openTimer=setTimeout(()=>{if(s===stream&&!s.buffer)useOriginal()},6000);
  media.addEventListener('sourceopen',()=>{
    if(s!==stream||s.buffer)return;
    clearTimeout(s.openTimer);
    try{
      const buffer=s.buffer=media.addSourceBuffer(mime);
      media.duration=duration;
      // Compensate the single AAC encoder priming frame, including on jumps.
      buffer.timestampOffset=-1024/44100;
      buffer.addEventListener('error',()=>{if(s===stream)useOriginal()});
      buffer.addEventListener('updateend',()=>{
        if(s!==stream)return;
        s.appended.add(s.index);s.busy=false;
        if(s.appended.has(s.target))clearNetwork();
        pump(s);
      });
      pump(s);
    }catch(e){useOriginal()}
  });
  useSource(URL.createObjectURL(media));
}
// In WebKit an MSE element may be audibly playing while its Web Audio
// source is silent. A normal audio file (or a complete local Blob) feeds
// the actual two channels to the splitter on those devices.
const ua=navigator.userAgent;
const appleMedia=/iPhone|iPad|iPod/.test(ua)||
  (/AppleWebKit/.test(ua)&&!/Chrome\/|Chromium\/|Android/.test(ua))||
  (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const fileMix=appleMedia||new URLSearchParams(location.search).get('mix')==='1';

async function joinedRehearsal(){
  // Reuse the existing lightweight download. No new audio request is
  // needed if the complete AAC was cached on a previous rehearsal.
  const c=await openCache(partCache);
  if(!c)return null;
  const keys=await cacheRead(()=>c.keys());
  if(!keys||keys.length<parts.length)return null;
  const chunks=await Promise.all(parts.map((p,i)=>cachedFile(c,partUrl(i),p[1])));
  return chunks.every(Boolean)?new Blob(chunks,{type:'audio/mp4'}):null;
}

// Catch other embedded players that bypass the mixer, or collapse the
// channels to mono, before the user has to discover this by muting a stem.
let checkInput=null;
function monitorStems(){
  if(checkInput||!stream||!ctx||!split)return;
  const taps=[0,1].map(i=>{
    const meter=ctx.createAnalyser();meter.fftSize=512;
    split.connect(meter,i);
    return meter;
  });
  const l=new Float32Array(512),r=new Float32Array(512);
  let bad=0,good=0,last=-1;
  function done(){
    audio.removeEventListener('timeupdate',checkInput);
    for(const tap of taps)split.disconnect(tap);
    checkInput=null;
  }
  checkInput=()=>{
    if(!stream){done();return}
    const t=audio.currentTime;
    if(audio.paused||audio.seeking||audio.readyState<2||ctx.state!=='running'||t<.6||t>359.8){
      last=-1;bad=0;return;
    }
    if(t-last<.08&&t>=last)return;
    if(t<last||t-last>1)bad=0;
    last=t;
    taps[0].getFloatTimeDomainData(l);taps[1].getFloatTimeDomainData(r);
    let delta=0;
    for(let i=0;i<l.length;i++)delta+=Math.abs(l[i]-r[i]);
    if(delta>.01){bad=0;if(++good>=3)done();return}
    if(++bad>=7){
      done();
      note('已切换播放方式，保持人声和伴奏独立。',2300);
      useOriginal();
    }
  };
  audio.addEventListener('timeupdate',checkInput);
}
audio.addEventListener('playing',monitorStems);

async function download(){
  if(fetching)return;
  fetching=true;problem=false;loading=false;syncPlay();
  network('正在准备音频…');
  // Reuse a complete download first. Stream fragments only on browsers
  // that can route the two audio channels through the level controls.
  const saved=modeButton?null:await cachedFile(await openCache(oldCache),original,originalSize);
  if(saved){
    useSource(URL.createObjectURL(saved),true);clearNetwork();return;
  }
  if(fileMix){
    const joined=await cacheRead(joinedRehearsal);
    if(joined){
      useSource(URL.createObjectURL(joined),true);clearNetwork();return;
    }
    useOriginal();return;
  }
  try{
    const Media=[window.MediaSource,window.ManagedMediaSource].find(m=>m?.isTypeSupported?.(mime));
    if(Media){beginStream(Media);return}
  }catch(e){}
  useOriginal();
}
if(modeButton){
  modeButton.onclick=()=>{
    // Recreate the audio element source on the current gesture, retaining
    // the gain controls and pitch shifter. Don't wait for a stalled request.
    if(fetching){
      note('若长时间没有声音，请用手机自带浏览器打开。',4500);
      return;
    }
    const resumeAt=pendingTime??(audio.currentTime||lastKnown);
    if(fileMix&&nativeMode){
      playQueued=true;loadSeekableOriginal(resumeAt);return;
    }
    const useMP3=!!stream||fileMix;
    stopStream();
    problem=false;nativeMode=false;loading=false;
    clearNetwork();
    pendingTime=resumeAt;
    playQueued=true;
    if(useMP3){
      useOriginal();
      note('已切换到 MP3 直接播放');
    }else{
      download();
      note('正在重新加载音频');
    }
  };
}
function queuePlay(){
  try{
    makeBus();
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
    playQueued=true;
    if(!fetching)restartLoading();
    syncPlay();
  }catch(e){note('请使用系统浏览器打开链接以播放音频。',4200)}
}
function restartLoading(){
  problem=false;
  if(stream&&!audio.error){
    stream.attempts.clear();stream.failed.clear();
    playQueued=false;network('正在重新连接…');
    setPosition(pendingTime??lastKnown);play();return;
  }
  stopStream();nativeMode=false;download();
}
$('retry').onclick=queuePlay;
audio.addEventListener('waiting',()=>{
  if(stream&&!problem&&!audio.seeking&&pendingTime===null)wantPart(audio.currentTime+.05);
  buffering();
});
audio.addEventListener('seeking',buffering);
audio.addEventListener('stalled',buffering);
audio.addEventListener('timeupdate',()=>{
  if(stream&&!problem&&!audio.seeking&&pendingTime===null)wantPart(audio.currentTime+.05);
});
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
audio.addEventListener('error',()=>{
  if(fetching)return;
  if(stream||cachedSource)useOriginal();
  else if(nativeMode)loadSeekableOriginal(pendingTime??lastKnown);
  else failAudio();
});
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

if('serviceWorker' in navigator && window.isSecureContext){
  navigator.serviceWorker.register('./rehearsal-sw.js',{scope:'./'}).catch(()=>{});
}
