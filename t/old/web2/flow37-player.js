// 목차: 1. 연속 연결 준비 2. 재생 상태 3. 곡 열기·일반 음성 대체 4. 재생 조작
import {Web2Player} from './player13-player.js';
import {parseYouTubeURL} from '../music.js';
import {diagnostics as log} from './player13-diagnostics.js';
const FLOW_ROOT=new URL('./flow37/',import.meta.url);
const FLOW_WORKER=new URL('flow37-sw.js',FLOW_ROOT);
const flowWorkerReady=(async()=>{
  if(!('serviceWorker' in navigator))throw Error('Service Worker unavailable');
  await navigator.serviceWorker.register(FLOW_WORKER.href,{scope:FLOW_ROOT.href,updateViaCache:'none'});
  await navigator.serviceWorker.ready;
  if(navigator.serviceWorker.controller?.scriptURL===FLOW_WORKER.href)return;
  await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>{navigator.serviceWorker.removeEventListener('controllerchange',changed);reject(Error('Playback worker did not control this page'));},10000);
    function changed(){if(navigator.serviceWorker.controller?.scriptURL===FLOW_WORKER.href){clearTimeout(timer);navigator.serviceWorker.removeEventListener('controllerchange',changed);resolve();}}
    navigator.serviceWorker.addEventListener('controllerchange',changed);changed();
  });
})();
flowWorkerReady.catch(()=>{});
const SOURCE='https://yt.chocolatemoo53.com';
export const mediaControlsTrial=new URL(location.href).searchParams.get('controls')==='43';

export class Flow37Player extends Web2Player {
  constructor(options){
    super(options);
    this.audioFallback=false;
    this.flowAudio=document.createElement('audio');this.flowAudio.preload='auto';this.flowAudio.setAttribute('playsinline','');this.flowAudio.hidden=true;
    this.flowAudio.id='jadu-flow37-audio';document.body.append(this.flowAudio);
    if(mediaControlsTrial){
      this.actions.play=()=>{if(this.currentTrack&&!this.stopped)this.resume();else this.options.onPlay?.();};
      for(const action of ['stop','seekbackward','seekforward']){
        delete this.actions[action];
        try{this.session?.setActionHandler(action,null);}catch(error){log.record('media.unsupported',{action,error:error.name});}
      }
      this.connectSession();
      this.flowAudio.addEventListener('pause',()=>{
        if(!this.flowActive()||!this.flowAudio.getAttribute('src')||!this.flowAudio.paused||this.flowAudio.ended||!this.wanted)return;
        log.record('media43.native-pause',this.snapshot());this.options.onPause?.();
      });
      log.record('media43.ready',{actions:Object.keys(this.actions).join(',')});
    }
    this.flowQueue=[];this.flowInfo=new Map();this.flowIndex=0;this.flowStart=0;this.flowOffset=0;this.flowPosition=0;this.flowConnections=0;this.flowNotifiedIndex=-1;this.flowGeneration=0;
    this.flowAudio.addEventListener('playing',()=>{if(!this.flowActive())return;this.loading=false;this.wanted=true;if(mediaControlsTrial){this.metadata(this.currentTrack);this.updatePosition(true);}this.sessionState('playing');this.emit(1,false);this.hint('',false);log.record('flow.playing',this.snapshot());});
    this.flowAudio.addEventListener('waiting',()=>{if(this.flowActive()&&this.wanted){this.loading=true;this.emit(3,true);}});
    this.flowAudio.addEventListener('timeupdate',()=>{if(this.flowActive()){this.syncFlow(true);this.updatePosition();}});
    this.flowAudio.addEventListener('ended',()=>{if(!this.flowActive()||!this.wanted)return;this.syncFlow(true);this.wanted=false;this.loading=false;this.sessionState('none');this.emit(0,false);this.hint('목록의 재생을 마쳤어요.');log.record('flow.finished',this.snapshot());});
    this.flowAudio.addEventListener('error',()=>{if(this.flowActive()&&this.wanted)this.flowFail('연속 음원 연결을 읽지 못했어요. 다시 재생해 주세요.');});
  }
  restore(track,options={}){super.restore(track,options);this.flowPosition=options.position||0;}
  flowActive(){return !this.audioFallback&&!this.visible&&!this.stopped&&!this.dead;}
  metadata(track){super.metadata(track);document.title=(track?.title||'자두 음악')+(mediaControlsTrial?' · 자두 미디어 시험 43':' · 자두 연속 재생 37');}
  prepareNext(){if(this.visible||this.audioFallback)return super.prepareNext();}
  discardPrepared(){return super.discardPrepared();}
  snapshot(){
    if(this.visible||this.audioFallback||!this.flowAudio)return super.snapshot();
    return {mode:'flow37',track:this.currentTrack?.id||'',state:this.lastState,wanted:this.wanted,loading:this.loading,
      position:Math.round(this.position()*10)/10,duration:Math.round(this.duration||0),playing:!this.flowAudio.paused,
      flowIndex:this.flowIndex,flowCount:this.flowQueue.length,flowConnections:this.flowConnections};
  }
  syncFlow(notify=false){
    if(this.visible||this.audioFallback||!this.flowQueue.length)return;
    let index=this.flowStart,position=this.flowAudio.currentTime+this.flowOffset;
    while(index+1<this.flowQueue.length){const info=this.flowInfo.get(this.flowQueue[index].videoId);if(!info?.duration||position<info.duration)break;position-=info.duration;index++;}
    this.flowPosition=Math.max(0,position);this.duration=this.flowInfo.get(this.flowQueue[index].videoId)?.duration||0;
    if(index!==this.flowIndex){this.flowIndex=index;this.currentTrack=this.flowQueue[index];this.metadata(this.currentTrack);}
    if(notify&&this.flowNotifiedIndex!==index){this.flowNotifiedIndex=index;log.record('flow.advance',{track:this.currentTrack.id,index,connections:this.flowConnections});this.options.onAdvance?.(this.currentTrack);}
  }
  position(){if(this.visible||this.audioFallback||!this.flowAudio)return super.position();this.syncFlow(false);return this.flowPosition||0;}
  updatePosition(force=false){
    if(this.visible||this.audioFallback||!this.flowAudio)return super.updatePosition(force);
    const position=this.position(),duration=this.duration;
    if(duration>0)try{this.session?.setPositionState?.({duration,playbackRate:1,position:Math.min(position,duration)});}catch{}
    this.options.onProgress?.(force);
  }
  async fillFlowInfo(generation,signal){
    let cursor=this.flowStart;
    const next=async()=>{
      while(cursor<this.flowQueue.length&&generation===this.flowGeneration&&!signal.aborted){
        const item=this.flowQueue[cursor++];if(this.flowInfo.has(item.videoId))continue;
        try{
          const response=await fetch(SOURCE+'/api/v1/videos/'+item.videoId+'?local=true',{signal,credentials:'omit'});
          if(!response.ok)continue;const info=await response.json();
          if(generation!==this.flowGeneration)return;
          this.flowInfo.set(item.videoId,{duration:Number(info.lengthSeconds)||0});this.syncFlow(true);
        }catch(error){if(error.name==='AbortError')return;}
      }
    };
    await Promise.all([next(),next(),next()]);
  }
  async play(input,options={}){
    if(this.visible||this.audioFallback)return super.play(input,options);
    if(this.dead)return false;
    const parsed=parseYouTubeURL(typeof input==='string'?input:input?.url);if(!parsed)return false;
    const generation=++this.flowGeneration;this.request++;this.controller?.abort();this.controller=new AbortController();
    const signal=this.controller.signal;this.wanted=false;this.stopped=true;this.flowAudio.pause();this.flowAudio.removeAttribute('src');this.flowAudio.load();
    this.stopAudio();super.discardPrepared();this.video?.destroy();this.video=null;
    let queue=(this.options.getQueue?.()||[]).map(item=>({...parseYouTubeURL(item.url),title:item.title,author:item.author})).filter(item=>item.videoId&&item.kind==='video');
    if(parsed.kind==='playlist'){
      const data=await this.json('/api/v1/playlists/'+encodeURIComponent(parsed.listId)+'?page=1',signal);
      if(generation!==this.flowGeneration)return false;
      queue=(data.videos||[]).filter(item=>/^[\w-]{11}$/.test(item.videoId||'')).map(item=>({...parseYouTubeURL('https://www.youtube.com/watch?v='+item.videoId),title:item.title,author:item.author}));
    }
    let index=parsed.kind==='playlist'?Math.max(0,options.playlistIndex||0):queue.findIndex(item=>item.id===parsed.id);
    if(index<0){queue=[{...parsed,title:input.title||parsed.title,author:input.author||''}];index=0;}
    if(!queue[index])return false;
    if(queue.length-index>100){this.hint('이번 연속 재생 시험은 선택한 위치부터 100곡까지 이어져요.');queue=queue.slice(0,index+100);}
    this.flowQueue=queue;this.flowStart=index;this.flowIndex=index;this.flowNotifiedIndex=index;this.flowOffset=Math.max(0,options.position||0);this.flowPosition=this.flowOffset;
    this.currentTrack=queue[index];this.stopped=false;this.wanted=options.autoplay!==false;this.loading=this.wanted;this.metadata(this.currentTrack);this.options.onAdvance?.(this.currentTrack);this.emit(this.wanted?3:2,this.wanted);
    try{await flowWorkerReady;}
    catch(error){
      if(generation!==this.flowGeneration||signal.aborted)return false;
      if(this.options.fallbackAudio===true){
        this.audioFallback=true;
        log.record('flow.fallback',{error:error.name,reason:error.message});
        return super.play(input,options);
      }
      this.flowFail('이 브라우저에서 연속 재생 준비를 마치지 못했어요. 새로고침 후 다시 눌러 주세요.');return false;
    }if(generation!==this.flowGeneration)return false;
    const url=new URL('flow37.aac',FLOW_ROOT);url.searchParams.set('ids',queue.slice(index).map(item=>item.videoId).join(','));if(this.flowOffset)url.searchParams.set('offset',String(this.flowOffset));
    this.flowConnections++;this.flowAudio.src=url.href;this.flowAudio.crossOrigin='anonymous';
    const playback=this.wanted?this.flowAudio.play():Promise.resolve();
    this.fillFlowInfo(generation,signal).catch(()=>{});log.record('flow.request',{count:queue.length-index,connections:this.flowConnections});
    try{await playback;return generation===this.flowGeneration;}catch(error){if(generation===this.flowGeneration&&error.name!=='AbortError'){if(error.name==='NotAllowedError'){this.loading=false;this.wanted=false;this.sessionState('paused');this.emit(2,false);this.hint('재생 버튼을 한 번 눌러 주세요.',true);}else this.flowFail('연속 음원을 재생하지 못했어요. 다시 재생해 주세요.');}return false;}
  }
  flowFail(message){this.loading=false;this.wanted=false;this.sessionState('paused');this.emit(-1,false);this.hint(message,true);this.options.onError?.(message,{code:0,track:this.currentTrack});}
  pause(){if(this.visible||this.audioFallback)return super.pause();this.wanted=false;this.loading=false;this.flowAudio.pause();this.sessionState('paused');this.emit(2,false);this.updatePosition(true);return true;}
  resume(){
    if(this.visible||this.audioFallback)return super.resume();if(!this.currentTrack)return false;
    if(this.flowAudio.error||!this.flowAudio.getAttribute('src')){this.play(this.currentTrack,{position:this.position()});return true;}
    this.wanted=true;this.stopped=false;this.flowAudio.play().catch(()=>this.flowFail('재생 버튼을 한 번 눌러 주세요.'));return true;
  }
  seek(time){if(this.visible||this.audioFallback)return super.seek(time);if(this.currentTrack&&Number.isFinite(time))this.play(this.currentTrack,{position:Math.max(0,time),autoplay:this.wanted});}
  next(){if(this.visible||this.audioFallback)return super.next();const next=this.flowQueue[this.flowIndex+1];if(next)this.play(next);else this.hint('목록의 마지막 곡이에요.');return true;}
  previous(){if(this.visible||this.audioFallback)return super.previous();const previous=this.flowQueue[this.flowIndex-1];if(previous)this.play(previous);else this.seek(0);return true;}
  playlistPosition(){return this.visible||this.audioFallback?super.playlistPosition():this.flowIndex;}
  setVideoVisible(value){
    if(this.audioFallback)return super.setVideoVisible(value);
    value=Boolean(value);if(value===this.visible)return;
    const track=this.currentTrack,position=this.position(),autoplay=this.wanted;
    this.flowGeneration++;this.controller?.abort();this.stopped=true;this.wanted=false;this.flowAudio.pause();this.flowAudio.removeAttribute('src');this.flowAudio.load();
    this.stopAudio();super.discardPrepared();this.video?.destroy();this.video=null;this.visible=value;this.options.mountEl.replaceChildren();
    if(track)this.play(track,{position,autoplay});
  }
  stop(){
    this.flowGeneration++;if(this.flowAudio){this.stopped=true;this.wanted=false;this.flowAudio.pause();this.flowAudio.removeAttribute('src');this.flowAudio.load();}
    super.stop();
  }
  destroy(){super.destroy();this.flowAudio.remove();}
}
