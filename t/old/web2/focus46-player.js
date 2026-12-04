import {Flow37Player as BaseFlow37Player} from './flow37-player.js';
import {diagnostics as log} from './player13-diagnostics.js';
export const mediaControlsTrial=false;

// Independent, bounded demo-to-stream handoff experiment. Original flow37 is unchanged.
function makeConnectionCue(){
  const rate=16000,seconds=8,samples=rate*seconds,buffer=new ArrayBuffer(44+samples*2),view=new DataView(buffer);
  const word=(offset,value)=>{for(let i=0;i<value.length;i++)view.setUint8(offset+i,value.charCodeAt(i));};
  word(0,'RIFF');view.setUint32(4,36+samples*2,true);word(8,'WAVE');word(12,'fmt ');
  view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);
  view.setUint32(24,rate,true);view.setUint32(28,rate*2,true);view.setUint16(32,2,true);view.setUint16(34,16,true);word(36,'data');view.setUint32(40,samples*2,true);
  let seed=4605,stream=0;
  for(let i=0;i<samples;i++){
    seed=(1664525*seed+1013904223)>>>0;
    const time=i/rate,noise=seed/2147483648-1;
    stream=stream*.93+noise*.07;
    const envelope=Math.min(1,time/.12,(seconds-time)/.12);
    const ripple=Math.sin(time*610+Math.sin(time*9)*5)*Math.max(0,Math.sin(time*1.7))*.08;
    view.setInt16(44+i*2,Math.round(5200*envelope*(stream+ripple)),true);
  }
  return URL.createObjectURL(new Blob([buffer],{type:'audio/wav'}));
}
export class Flow37Player extends BaseFlow37Player{
  constructor(options){
    super(options);
    this.focusSerial=0;this.focusAbort=null;this.focusCue=null;this.focusCueURL='';this.focusPending=false;
    this.actions.play=()=>{if(this.currentTrack&&!this.stopped)this.resume();else this.options.onPlay?.();};
    this.connectSession();
    this.flowAudio.addEventListener('pause',()=>{
      if(!this.flowActive()||!this.flowAudio.getAttribute('src')||!this.flowAudio.paused||this.flowAudio.ended||!this.wanted)return;
      log.record('focus46.native-pause',this.snapshot());this.options.onPause?.();
    });
    this.flowAudio.addEventListener('playing',()=>{
      if(!this.flowActive())return;
      this.metadata(this.currentTrack);this.updatePosition(true);
    });
    log.record('focus46.ready',{method:'audible-cue-progress-before-existing-stream'});
  }
  restore(track,options={}){super.restore(track,options);this.duration=Math.max(0,Number(options.duration)||0);}
  metadata(track){super.metadata(track);document.title=(track?.title||'자두 음악')+' · 연결 시험 46';}
  cue(){
    if(!this.focusCue){
      this.focusCueURL=makeConnectionCue();this.focusCue=document.createElement('audio');
      this.focusCue.id='jadu-focus46-cue';this.focusCue.setAttribute('playsinline','');
      this.focusCue.preload='auto';this.focusCue.hidden=true;this.focusCue.loop=false;this.focusCue.volume=0.12;
      this.focusCue.src=this.focusCueURL;
      this.focusCue.addEventListener('pause',()=>{
        if(this.focusPending&&this.focusCue.paused&&!this.focusCue.ended&&this.wanted&&!this.focusAbort?.signal.aborted)this.options.onPause?.();
      });
      document.body.append(this.focusCue);
    }
    return this.focusCue;
  }
  cancelFocus(reason){
    this.focusSerial++;this.focusAbort?.abort();this.focusAbort=null;this.focusPending=false;
    if(this.focusCue){this.focusCue.pause();this.focusCue.currentTime=0;}
    if(reason)log.record('focus46.cancel',{reason});
  }
  advancing(audio,signal,limit){
    return new Promise(resolve=>{
      const direct=this.audioFallback&&audio===this.flowAudio;
      const position=()=>direct?this.position():Number(audio.currentTime||0);
      const initial=position();let done=false;
      const finish=value=>{if(done)return;done=true;clearTimeout(timer);clearInterval(poll);audio.removeEventListener('timeupdate',check);audio.removeEventListener('error',failed);signal.removeEventListener('abort',failed);resolve(value);};
      const check=()=>{if(signal.aborted||audio.error){finish(false);return;}const playing=direct?this.active?.howl.playing(this.active.id):!audio.paused;if(playing&&position()>initial+0.025)finish(true);};
      const failed=()=>finish(false);
      const timer=setTimeout(failed,limit),poll=setInterval(check,40);
      audio.addEventListener('timeupdate',check);audio.addEventListener('error',failed);signal.addEventListener('abort',failed,{once:true});check();
    });
  }
  async handoff(start){
    this.cancelFocus('new-request');
    const serial=this.focusSerial,abort=new AbortController();this.focusAbort=abort;this.focusPending=true;
    this.wanted=true;this.stopped=false;this.loading=true;this.emit(3,true);this.hint('음악 연결 준비 중이에요.',false);
    const cue=this.cue();cue.currentTime=0;
    try{
      // play() is invoked synchronously from the user's existing Play/track gesture.
      await cue.play();
      if(!await this.advancing(cue,abort.signal,2500)){
        if(!abort.signal.aborted){this.loading=false;this.wanted=false;this.sessionState('paused');this.emit(2,false);this.hint('연결 준비를 마치지 못했어요. 재생을 다시 눌러 주세요.',true);}
        return false;
      }
      if(serial!==this.focusSerial||abort.signal.aborted)return false;
      log.record('focus46.cue-advanced',{position:cue.currentTime});
      const result=await start();
      if(serial!==this.focusSerial||abort.signal.aborted||result===false)return false;
      // Retain the audible element through the handoff, until actual primary media advances.
      const advanced=await this.advancing(this.flowAudio,abort.signal,8000);
      if(serial!==this.focusSerial||abort.signal.aborted)return false;
      log.record('focus46.handoff',{advanced,connections:this.flowConnections,position:this.flowAudio.currentTime});
      if(advanced)this.hint('',false);
      return advanced;
    }catch(error){
      if(serial===this.focusSerial&&!abort.signal.aborted){
        log.record('focus46.error',{name:error.name,message:error.message});
        this.loading=false;this.wanted=false;this.sessionState('paused');this.emit(2,false);this.hint(error.name==='NotAllowedError'?'브라우저가 자동 재생을 막았어요. 재생을 눌러 이어 들어요.':'재생 버튼을 한 번 더 눌러 주세요.',true);
      }
      return false;
    }finally{
      if(serial===this.focusSerial){
        this.focusPending=false;this.focusAbort=null;cue.pause();cue.currentTime=0;
      }
    }
  }
  play(input,options={}){
    if(this.visible||options.autoplay===false)return super.play(input,options);
    if(this.audioFallback){
      if(this.prepared?.trackId===input?.id||this.active?.howl.playing(this.active.id))return super.play(input,options);
      return this.handoff(()=>super.play(input,options));
    }
    if(!this.flowAudio.paused&&!this.flowAudio.error&&!this.focusPending)return super.play(input,options);
    return this.handoff(()=>super.play(input,options));
  }
  resume(){
    if(this.visible)return super.resume();
    if(!this.currentTrack)return false;
    if(this.audioFallback){void this.handoff(()=>super.resume());return true;}
    if(!this.flowAudio.paused&&!this.flowAudio.error&&!this.focusPending)return true;
    if(this.flowAudio.error||!this.flowAudio.getAttribute('src')){void this.play(this.currentTrack,{position:this.position()});return true;}
    void this.handoff(()=>super.resume());return true;
  }
  pause(){this.cancelFocus('pause');return super.pause();}
  stop(){this.cancelFocus('stop');return super.stop();}
  setVideoVisible(value){if(Boolean(value)!==this.visible)this.cancelFocus('view-change');return super.setVideoVisible(value);}
  destroy(){this.cancelFocus('destroy');this.focusCue?.remove();if(this.focusCueURL)URL.revokeObjectURL(this.focusCueURL);super.destroy();}
}
