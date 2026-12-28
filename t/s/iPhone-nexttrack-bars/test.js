(() => {
  'use strict';
  const BUILD = '1228skip1', KEY = 'jadu.nexttrack-trial.1228skip1', MAX = 1000;
  const $ = id => document.getElementById(id);
  const audio = $('native-audio');
  const media = navigator.mediaSession || null;
  const session = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,7);
  let entries = [], serial = 0, index = 0, op = null, intent = false, phase = 'idle';
  let hiddenCommands = 0, hiddenConfirmed = 0, lastProgressAt = 0, storageOK = true;
  let engine = typeof Howl === 'function' ? 'howler' : 'native';
  let trackList = standardTracks(), allocatedURLs = [], howls = [];
  const bind = (id, fn) => $(id).addEventListener('click', fn);

  function standardTracks() {
    return [330,440,550].map((hz,i)=>({id:'tone-'+(i+1),title:'시험음 '+(i+1),desc:hz+' Hz · 90초',url:new URL('../iPhone-nexttrack/tone-'+(i+1)+'.mp3?v='+BUILD,location.href).href,format:'mp3',duration:90}));
  }
  try {
    const old = JSON.parse(localStorage.getItem(KEY)||'[]');
    if(Array.isArray(old)) entries = old.slice(-MAX);
  } catch(e) { storageOK=false; }
  function persist() {
    try { localStorage.setItem(KEY,JSON.stringify(entries)); } catch(e) {storageOK=false;}
  }
  function track() {return trackList[index];}
  function getPosition() {
    if(!op) return 0;
    try {
      const n=engine==='howler' ? (op.howl&&op.id!=null?op.howl.seek(op.id):0) : (audio.src===track()?.url?audio.currentTime:0);
      return Number.isFinite(n)?n:0;
    } catch(e){return 0;}
  }
  function getDuration() {
    let d=track()?.duration||0;
    try {
      const n=engine==='howler' && op?.howl ? op.howl.duration() : (engine==='native' && op && audio.src===track()?.url?audio.duration:0);
      if(Number.isFinite(n)&&n>0) d=n;
    } catch(e){}
    return d;
  }
  function playing() {
    if(!op) return false;
    try{return engine==='howler'?!!op.howl?.playing(op.id):audio.src===track()?.url&&!audio.paused&&!audio.ended&&audio.readyState>=2;}
    catch(e){return false;}
  }
  function record(event, extra={}) {
    const item = {time:new Date().toISOString(),session,event,hidden:document.hidden,
      visibility:document.visibilityState,engine,track:track()?.id||null,position:+getPosition().toFixed(3),
      duration:+getDuration().toFixed(3),playing:playing(),wanted:intent,phase,request:op?.seq??null,...extra};
    entries.push(item); if(entries.length>MAX) entries=entries.slice(-MAX);
    persist();
    $('count').textContent=entries.length+'건';
    $('log').textContent=entries.slice(-11).map(x=>x.time.slice(11,23)+' '+(x.hidden?'[숨김] ':'')+x.event+(x.action?' '+x.action:'')+(x.origin?' / '+x.origin:'')+' · '+(x.track||'')+' '+x.position+'s').join('\n');
    $('log').scrollTop=$('log').scrollHeight;
    return item;
  }
  const fmt = n=>Math.floor(Math.max(n||0,0)/60)+':'+String(Math.floor(Math.max(n||0,0)%60)).padStart(2,'0');
  function status() {
    $('title').textContent=track()?.title||'시험음';
    $('state').textContent=({idle:'재생 대기',request:'재생 요청 중',playing:'재생 중',paused:'일시정지',ended:'종료',error:'재생 실패'})[phase]||phase;
    $('play').textContent=intent?'⏸ 일시정지':'▶ 재생';
    $('position').textContent=fmt(getPosition());
    $('duration').textContent=fmt(getDuration());
    $('bar').style.width=Math.min(100,100*getPosition()/(getDuration()||1))+'%';
    $('previous').disabled=index===0; $('next').disabled=index===trackList.length-1;
    document.querySelectorAll('#tracks button').forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));
  }
  function showResult(text,type='') {
    $('result').textContent=text; $('result').className='result '+type;
  }
  function renderTracks() {
    $('tracks').replaceChildren();
    trackList.forEach((t,i)=>{
      const b=document.createElement('button'), label=document.createElement('span'), desc=document.createElement('small');
      label.textContent=t.title; desc.textContent=t.desc; b.append(label,desc);
      b.addEventListener('click',()=>{record('ui.track-select',{target:t.id});start(i,'ui.select');});
      $('tracks').append(b);
    });
    status();
  }
  function setMetadata() {
    if(!media) return;
    try {
      media.metadata=new MediaMetadata({title:track().title,artist:'자두 잠금 시험',album:'자두 곡 넘기기 시험 1228skip1'});
    }catch(e){record('media.metadata-error',{error:e.name});}
    setPosition();
  }
  function setMediaState(value) {
    try{if(media) media.playbackState=value;}catch(e){}
  }
  function setPosition() {
    try{const d=getDuration();if(media?.setPositionState&&d>0)media.setPositionState({duration:d,playbackRate:1,position:Math.max(0,Math.min(d,getPosition()))});}catch(e){}
  }
  // [잠금 화면 미디어 버튼 등록] Media Session API에 시스템 버튼 동작을 연결한다.
  function connect(initial=false) {
    if(!media) {if(initial)record('media.unavailable');return;}
    // [잠금 화면 버튼 모양 비교] 초 단위 뒤로/앞으로 이동 명령을 명시적으로 해제한다.
    // iOS가 곡 단위 |◀ / ▶| 버튼을 선택할 수 있도록 한다. 아이콘 자체는 OS가 결정한다.
    for (const action of ['seekbackward', 'seekforward']) {
      try {
        media.setActionHandler(action, null);
        if(initial)record('media.action-disabled',{action,enabled:false});
      } catch(e) {if(initial)record('media.unsupported',{action,error:e.name,message:String(e.message||e)});}
    }
    const actions={
      play:()=>resume('media.play'),
      pause:()=>pause('media.pause'),
      stop:()=>pause('media.stop'),
      // [이전 곡 |◀ / 다음 곡 ▶|] 탐색(초 단위 이동)이 아닌 곡 단위 이동 명령.
      previoustrack:()=>change(-1,'media.previoustrack'), // 이전 곡 버튼
      nexttrack:()=>change(1,'media.nexttrack'), // 다음 곡 버튼
      seekto:d=>seek(d.seekTime,'media.seekto')
    };
    for(const [action,fn] of Object.entries(actions)) {
      try{
        // 이 등록으로 iOS 시스템 미디어 컨트롤에 해당 동작을 제공한다.
        // 잠금 화면 아이콘의 실제 표시 모양은 iOS에서 결정한다.
        media.setActionHandler(action,d=>{
          // Record the actual system callback before the track or playback state changes.
          record('media.command',{action,origin:'system',seekTime:d?.seekTime??null});
          fn(d||{});
        });
        if(initial)record('media.registered',{action});
      } catch(e) {if(initial)record('media.unsupported',{action,error:e.name,message:String(e.message||e)});}
    }
  }
  function markPlaying(current,source) {
    if(current!==op || !intent) return;
    phase='playing';
    if(!current.reportedPlaying) {
      current.reportedPlaying=true;
      record('audio.playing',{origin:current.origin,source,ms:Date.now()-current.start,hiddenAtRequest:current.hiddenAtRequest,target:current.target});
    }
    setMediaState('playing'); connect(); setPosition(); status();
  }
  function fail(current,kind,error) {
    if(current!==op) return;
    clearTimeout(current.timer);
    phase='error';intent=false;setMediaState('paused');
    record(kind,{origin:current.origin,error:String(error?.name||error||'Unknown'),message:String(error?.message||error||''),target:current.target});
    if(current.origin==='media.nexttrack'&&current.hiddenAtRequest)
      showResult('잠금/숨김 중 다음 곡 명령을 받았지만 재생 실패했습니다. 로그를 보내 주세요.','bad');
    status();
  }
  function watch(current) {
    clearTimeout(current.timer);
    current.timer=setTimeout(()=>{
      if(current===op && intent&&!current.confirmed) {
        record('audio.start-timeout',{origin:current.origin,target:current.target,elapsedMs:Date.now()-current.start});
        if(current.origin==='media.nexttrack'&&current.hiddenAtRequest)
          showResult('다음 곡 명령 수신. 12초 안에 재생 진행은 확인되지 않았습니다.','bad');
      }
    },12000);
  }
  function checkProgress(source) {
    if(!op) return;
    const p=getPosition(), now=Date.now();
    if(intent&&playing()&&!op.confirmed&&p>op.startPosition+0.20) {
      clearTimeout(op.timer); op.confirmed=true;
      markPlaying(op,source);
      record('audio.progress-confirmed',{origin:op.origin,target:op.target,source,elapsedMs:now-op.start,hiddenAtRequest:op.hiddenAtRequest});
      if(op.origin==='media.nexttrack'&&op.hiddenAtRequest) {
        if(document.hidden) {
          hiddenConfirmed++;
          showResult('성공: 숨김 중 시스템 다음 곡 명령 수신 → '+track().title+' 재생 진행 확인 ('+((now-op.start)/1000).toFixed(2)+'초)\n명령 '+hiddenCommands+'회 / 숨김 중 재생 확인 '+hiddenConfirmed+'회','good');
        } else {
          showResult('시스템 다음 곡 명령은 숨김 중 수신했지만 재생 진행은 화면 복귀 후 확인되었습니다.\n로그로 구분하여 확인합니다.','bad');
        }
      }
    }
    if(intent&&now-lastProgressAt>=4000) {
      lastProgressAt=now;record('player.progress',{origin:op.origin,source});
    }
    status();setPosition();
  }
  function end(current) {
    if(current!==op)return;
    clearTimeout(current.timer);intent=false;phase='ended';
    setMediaState('paused');record('audio.ended',{origin:current.origin,autoNext:false});status();
  }
  function clearActive() {
    const old=op; op=null; intent=false;
    if(old){clearTimeout(old.timer);if(old.howl&&old.id!=null)try{old.howl.stop(old.id);}catch(e){}}
    try{audio.pause();}catch(e){}
  }
  function destroyHowls() {howls.forEach(h=>{try{h.unload();}catch(e){}});howls=[];}
  function prepare() {
    if(engine!=='howler')return;
    trackList.forEach((t,i)=>{
      const h=new Howl({src:[t.url],format:t.format?[t.format]:undefined,html5:true,preload:true,volume:1,
        onload:()=>{record('next.ready',{preparedTrack:t.id,preparedDuration:h.duration()});},
        onloaderror:(id,err)=>{record('audio.loaderror',{failedTrack:t.id,error:String(err)});if(op?.howl===h)fail(op,'audio.loaderror',err);},
        onplay:id=>{if(op?.howl===h&&op.id===id){attachNode(op);markPlaying(op,'howler.onplay');}},
        onplayerror:(id,err)=>{if(op?.howl===h&&op.id===id)fail(op,'audio.playerror',err);},
        onpause:id=>{if(op?.howl===h&&op.id===id)record('audio.paused');},
        onend:id=>{if(op?.howl===h&&op.id===id)end(op);}
      });
      howls[i]=h;
      record('next.prepare',{preparedTrack:t.id});
    });
  }
  // Howler's play callback can precede actual progression: also inspect the HTML5 node.
  function attachNode(current) {
    if(!current?.howl || current!==op)return;
    const node=current.howl._sounds?.find(s=>s._id===current.id)?._node;
    if(!node||current.node===node)return;current.node=node;
    const active=()=>current===op&&current.node===node;
    node.addEventListener('playing',()=>{if(active())markPlaying(current,'html5.playing');});
    node.addEventListener('timeupdate',()=>{if(active())checkProgress('html5.timeupdate');});
    ['waiting','stalled','suspend','seeking','seeked','pause'].forEach(event=>{
      node.addEventListener(event,()=>{if(active())record('html5.'+event);});
    });
    node.addEventListener('error',()=>{if(active())record('html5.error',{code:node.error?.code||0,message:node.error?.message||''});});
  }
  function start(i,origin) {
    if(i<0||i>=trackList.length){record('queue.boundary',{origin});return;}
    const hiddenAtRequest=document.hidden;
    if(origin==='media.nexttrack'&&hiddenAtRequest) {
      hiddenCommands++;
      showResult('숨김 중 시스템 다음 곡 명령 수신. 재생 진행 확인 중…');
    }
    clearActive(); index=i; phase='request'; intent=true;
    const current={seq:++serial,target:track().id,origin,start:Date.now(),startPosition:0,
      hiddenAtRequest,confirmed:false,reportedPlaying:false,howl:null,id:null,timer:null,node:null};
    op=current; lastProgressAt=0;
    record('player.request',{origin,target:current.target,hiddenAtRequest,prepared:engine==='howler'&&howls[i]?.state()==='loaded'});
    setMetadata(); status();watch(current);
    try{
      if(engine==='howler') {
        const h=howls[i]; if(!h)throw Error('Howler not prepared');
        current.howl=h; current.id=h.play(); attachNode(current);
      }else{
        audio.src=track().url;audio.load();
        audio.play().catch(e=>{if(op===current&&intent)fail(current,'audio.playerror',e);});
      }
    }catch(e){fail(current,'audio.playerror',e);}
  }
  // [곡 넘기기 실행] 이전/다음 요청 기록 후 해당 곡을 처음부터 재생한다.
  function change(delta,origin) {
    record(delta>0?'queue.next-request':'queue.previous-request',{origin,target:trackList[index+delta]?.id||null});
    start(index+delta,origin);
  }
  function pause(origin) {
    record('player.pause-request',{origin});intent=false;
    if(op)clearTimeout(op.timer);
    try{if(engine==='howler'&&op?.howl)op.howl.pause(op.id);else audio.pause();}catch(e){record('audio.pauseerror',{error:e.name});}
    phase='paused';setMediaState('paused');status();
  }
  function resume(origin) {
    record('player.resume-request',{origin});
    if(!op||phase==='ended'||phase==='error'){start(index,origin);return;}
    if(intent&&playing())return;
    phase='request';intent=true;const current=op;current.reportedPlaying=false;
    if(!current.confirmed)watch(current);
    try{
      if(engine==='howler'){current.id=current.howl.play(current.id);attachNode(current);}
      else audio.play().catch(e=>{if(op===current&&intent)fail(current,'audio.playerror',e);});
    }catch(e){fail(current,'audio.playerror',e);}
    status();
  }
  function seek(time,origin) {
    if(!op||!Number.isFinite(time))return;
    time=Math.max(0,Math.min(getDuration()||time,time));
    record('player.seek-request',{origin,to:time});
    // Seeking cannot itself count as evidence of playback progression.
    if(!op.confirmed)op.startPosition=time;
    try{if(engine==='howler')op.howl.seek(time,op.id);else audio.currentTime=time;}catch(e){record('audio.seekerror',{error:e.name});}
    status();setPosition();
  }
  function replaceTracks(tracks) {
    clearActive();destroyHowls();audio.removeAttribute('src');audio.load();
    allocatedURLs.forEach(u=>URL.revokeObjectURL(u));allocatedURLs=[];
    trackList=tracks;
    allocatedURLs=tracks.filter(t=>t.local).map(t=>t.url);
    index=0;phase='idle';setMediaState('none');renderTracks();prepare();setMetadata();
    record('queue.replaced',{count:tracks.length});showResult('시스템 다음 곡 명령 대기 중');
  }
  const nativeActive=()=>engine==='native'&&op&&audio.src===track().url;
  audio.addEventListener('playing',()=>{if(nativeActive())markPlaying(op,'native.playing');});
  audio.addEventListener('timeupdate',()=>{if(nativeActive())checkProgress('native.timeupdate');});
  audio.addEventListener('ended',()=>{if(nativeActive())end(op);});
  audio.addEventListener('error',()=>{if(nativeActive())fail(op,'audio.loaderror',audio.error?.message||audio.error?.code);});
  ['loadedmetadata','canplay','pause','waiting','stalled','seeking','seeked'].forEach(event=>audio.addEventListener(event,()=>{if(nativeActive()){record('native.'+event);status();}}));
  bind('play',()=>intent?pause('ui.pause'):resume('ui.play'));
  bind('previous',()=>change(-1,'ui.previous'));
  bind('next',()=>change(1,'ui.next'));
  $('engine').value=engine;
  if(engine==='native'&&typeof Howl!=='function')$('engine').options[0].disabled=true;
  $('engine').addEventListener('change',()=>{
    const old=engine;clearActive();destroyHowls();audio.removeAttribute('src');audio.load();engine=$('engine').value;phase='idle';
    setMediaState('none');prepare();setMetadata();status();record('player.mode',{from:old,to:engine});
  });
  $('files').addEventListener('change',()=>{
    const files=[...$('files').files];
    if(files.length<2){showResult('비교하려면 음원 파일 2개 이상을 선택해 주세요.','bad');return;}
    replaceTracks(files.map((f,i)=>({id:'local-'+(i+1),title:f.name,desc:'내 기기 음원',url:URL.createObjectURL(f),local:true,format:f.name.split('.').pop().toLowerCase(),duration:0})));
  });
  bind('defaults',()=>{$('files').value='';replaceTracks(standardTracks());});
  function report() {return JSON.stringify({format:'jadu-nexttrack-trial-diagnostics',version:1,build:BUILD,exportedAt:new Date().toISOString(),
    browser:navigator.userAgent,storageOK,entries},null,2);}
  bind('copy',async()=>{
    checkProgress('copy');const value=report();
    try {if(!navigator.clipboard)throw Error('clipboard not available');await navigator.clipboard.writeText(value);$('copy-status').textContent='전체 기록 '+entries.length+'건을 복사했습니다.';$('manual').hidden=true;}
    catch(e){$('manual').hidden=false;$('manual').value=value;$('manual').focus();$('manual').select();$('manual').setSelectionRange(0,value.length);
      try{if(document.execCommand('copy')){$('copy-status').textContent='전체 기록을 복사했습니다.';return;}}catch(e){}
      $('copy-status').textContent='아래 전체 기록을 길게 눌러 복사해 주세요.';}
  });
  bind('clear',()=>{if(!confirm('이 시험판의 진단 기록만 비울까요?'))return;entries=[];hiddenCommands=hiddenConfirmed=0;record('diagnostics.cleared');showResult('시스템 다음 곡 명령 대기 중');});
  document.addEventListener('visibilitychange',()=>{record('page.visibility');checkProgress('visibility');});
  window.addEventListener('pagehide',e=>record('page.hide',{persisted:e.persisted}));
  window.addEventListener('pageshow',e=>record('page.show',{persisted:e.persisted}));
  document.addEventListener('freeze',()=>record('page.freeze'));
  document.addEventListener('resume',()=>record('page.resume'));
  window.addEventListener('error',e=>record('script.error',{message:e.message||'error'}));
  window.addEventListener('unhandledrejection',e=>record('script.rejection',{message:String(e.reason?.message||e.reason||'error')}));
  // No synthetic play or visibility-triggered auto-resume: only real button callbacks.
  setInterval(()=>checkProgress('timer'),1000);
  renderTracks();record('page.start',{build:BUILD,mediaSession:!!media,howler:typeof Howl==='function',online:navigator.onLine});connect(true);
  prepare();setMetadata();status();
})();
