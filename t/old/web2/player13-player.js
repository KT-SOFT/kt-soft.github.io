import {Howl} from './vendor/howler.core-2.2.4.min.cjs';
import {YouTubePlayer as VideoPlayer,parseYouTubeURL} from '../music.js';
import {diagnostics as log} from './player13-diagnostics.js';

const API='https://yt.chocolatemoo53.com';
const cancelled=()=>Object.assign(new Error('요청 취소'),{name:'AbortError'});
const clock=()=>Math.round(performance.now());

export class Web2Player {
  constructor(options={}){
    this.options=options;this.currentTrack=null;this.visible=true;this.video=null;this.active=null;this.prepared=null;
    this.request=0;this.controller=null;this.nextController=null;this.list=null;this.savedPlaylistIndex=0;
    this.wanted=false;this.loading=false;this.stopped=false;this.dead=false;this.startPosition=0;this.duration=0;
    this.session=navigator.mediaSession||null;this.probe=document.createElement('audio');this.lastState=-1;
    this.actions={
      play:()=>this.options.onPlay?.(),pause:()=>this.options.onPause?.(),
      previoustrack:()=>this.options.onPrevious?.(),nexttrack:()=>this.options.onNext?.(),
      stop:()=>this.options.onStop?.(),seekto:d=>this.seek(d.seekTime),
      seekbackward:d=>this.seek(this.position()-(d.seekOffset||10)),
      seekforward:d=>this.seek(this.position()+(d.seekOffset||10))
    };
    this.connectSession();
    this.progressTimer=setInterval(()=>{if(!this.stopped&&this.wanted&&!this.loading){this.updatePosition();log.progress(this.snapshot());}},5000);
    log.attach(()=>this.snapshot());log.record('player.created',{engine:'howler.js 2.2.4',html5:true});
  }
  init(){return Promise.resolve(this);}
  snapshot(){return {mode:this.visible?'youtube':'howler',track:this.currentTrack?.id||'',state:this.lastState,wanted:this.wanted,loading:this.loading,
    position:Math.round(this.position()*10)/10,duration:Math.round(this.duration||0),soundState:this.active?.howl.state()||'none',
    playing:this.visible?this.lastState===1:Boolean(this.active?.howl.playing(this.active.id))};}
  connectSession(){
    for(const [action,handler] of Object.entries(this.actions))try{
      this.session?.setActionHandler(action,details=>{log.record('media.command',{action});handler(details||{});});
    }catch(error){log.record('media.unsupported',{action,error:error.name});}
  }
  sessionState(state){try{if(this.session)this.session.playbackState=state;}catch{}}
  metadata(track){
    document.title=(track?.title||'자두 음악')+' · 자두 시험 13';
    if(!this.session||typeof MediaMetadata!=='function')return;
    try{this.session.metadata=new MediaMetadata({title:track?.title||'자두 음악',artist:track?.author||'',album:'자두 시험 13',
      artwork:[{src:'https://kt-soft.github.io/Jadu-Web/assets/jadu-paw-512-20261107-v2.png',sizes:'512x512',type:'image/png'}]});this.connectSession();}catch{}
  }
  emit(state,pending=this.loading){
    this.lastState=state;this.options.onStateChange?.({playing:state===1,state,pending,track:this.currentTrack});
  }
  hint(text,retry=false){this.options.onPlaybackHint?.(text,{retry});}
  updatePosition(force=false){
    const duration=this.visible?Number(this.video?._player?.getDuration?.())||this.duration:this.active?.howl.duration()||this.duration;
    const position=this.position();this.duration=duration;
    if(duration>0)try{this.session?.setPositionState?.({duration,playbackRate:1,position:Math.max(0,Math.min(position,duration))});}catch{}
    this.options.onProgress?.(force);
  }
  position(){
    const value=this.visible?this.video?._player?.getCurrentTime?.():this.active?.howl.state()==='loaded'?this.active.howl.seek(this.active.id):null;
    if(this.videoSeeking&&(!Number.isFinite(value)||value+2<this.startPosition))return this.startPosition;
    if(Number.isFinite(value)){this.videoSeeking=false;this.startPosition=Math.max(0,value);}
    return this.startPosition;
  }
  seek(time){
    if(!Number.isFinite(time)||!this.currentTrack)return;
    const target=Math.max(0,this.duration>0?Math.min(time,this.duration-.05):time);this.startPosition=target;
    log.record('player.seek',{position:target});
    if(this.visible){this.videoSeeking=true;this.video?._player?.seekTo(target,true);}
    else if(this.active?.howl.state()==='loaded')this.active.howl.seek(target,this.active.id);
    this.updatePosition(true);
  }
  release(entry){
    if(!entry)return;
    entry.cancel?.();entry.cancel=null;entry.howl.off();entry.howl.unload();
  }
  discardPrepared(){
    this.nextController?.abort();this.nextController=null;
    this.release(this.prepared?.entry);this.prepared=null;
  }
  stopAudio(){const active=this.active;this.active=null;this.release(active);}
  async json(path,signal){
    const start=clock();
    try{
      const response=await fetch(API+path,{credentials:'omit',cache:'no-store',signal});
      log.record('source.response',{status:response.status,ms:clock()-start,kind:path.includes('/videos/')?'video':'playlist'});
      if(!response.ok)throw Error('음원 서버 응답 오류 ('+response.status+')');
      const data=await response.json();if(data.error)throw Error('이 곡의 음성을 불러오지 못했어요.');return data;
    }catch(error){log.record('source.failed',{error:error.name,ms:clock()-start});throw error;}
  }
  async audioSource(id,signal){
    const info=await this.json('/api/v1/videos/'+id+'?local=true',signal);
    const formats=(info.adaptiveFormats||[]).filter(f=>String(f.type).startsWith('audio/')&&this.probe.canPlayType(f.type));
    const format=formats.find(f=>String(f.itag)==='140')||formats.find(f=>String(f.type).startsWith('audio/mp4'))||formats[0];
    if(!format)throw Error('이 곡은 음성 연결을 지원하지 않아요. 유튜브 보기에서 재생해 주세요.');
    const url=new URL(format.url,API);
    if(url.protocol!=='https:'||!(url.hostname==='yt.chocolatemoo53.com'||url.hostname.endsWith('.chocolatemoo53.com')))throw Error('음원 주소를 확인해 주세요.');
    return {url:url.href,format:String(format.type).includes('mp4')?'mp4':String(format.type).includes('webm')?'webm':'ogg',
      duration:Number(info.lengthSeconds)||0};
  }
  createSound(source,item){
    let resolve,reject;
    const entry={id:undefined,track:item,ended:false,ready:new Promise((yes,no)=>{resolve=yes;reject=no;})};
    entry.cancel=()=>reject(cancelled());
    const active=()=>!this.visible&&!this.stopped&&!this.dead&&this.active===entry;
    entry.howl=new Howl({src:[source.url],format:[source.format],html5:true,preload:this.options.preloadAudio===true?'auto':'metadata',autoplay:false,
      onload:()=>{entry.cancel=null;log.record('audio.loaded',{track:item.videoId||item.id});resolve(entry);},
      onloaderror:(id,error)=>{entry.cancel=null;log.record('audio.loaderror',{code:String(error).slice(0,100)});reject(Error('음원을 읽지 못했어요. 다시 재생하거나 다른 곡을 선택해 주세요.'));},
      onplay:()=>{
        if(!active())return;
        this.loading=false;this.wanted=true;this.connectSession();this.sessionState('playing');this.updatePosition(true);
        log.record('audio.playing',this.snapshot());this.emit(1);this.hint('',false);this.prepareNext();
      },
      onpause:()=>{
        if(!active()||this.loading)return;
        this.startPosition=this.position();this.sessionState('paused');log.record('audio.paused',this.snapshot());this.emit(2);this.updatePosition(true);
      },
      onseek:()=>{if(active()){log.record('audio.seeked',this.snapshot());this.updatePosition(true);}},
      onplayerror:(id,error)=>{
        if(!active())return;
        log.record('audio.playerror',{reason:String(error).includes('not within a user interaction')?'gesture-required':'play-rejected'});
        this.wanted=false;this.loading=false;this.sessionState('paused');this.emit(2);this.hint('재생 버튼을 한 번 눌러 주세요.',true);
      },
      onend:()=>{
        if(!active()||entry.ended||!this.wanted)return;
        entry.ended=true;log.record('audio.ended',this.snapshot());this.finish();
      }
    });
    entry.ready.catch(()=>{});
    return entry;
  }
  async listItem(index,signal){
    if(!this.list||this.list.id!==this.currentTrack.listId)this.list={id:this.currentTrack.listId,items:[],index:0,page:1,more:true};
    while(index>=this.list.items.length&&this.list.more){
      const data=await this.json('/api/v1/playlists/'+encodeURIComponent(this.list.id)+'?page='+this.list.page,signal);
      const items=(data.videos||[]).filter(item=>/^[\w-]{11}$/.test(item.videoId||''));
      this.list.page++;this.list.more=items.length>0;this.list.items.push(...items);
    }
    return this.list.items[index]||null;
  }
  async prepareNext(){
    if(this.visible||this.stopped||!this.wanted||this.prepared||this.nextController)return;
    const controller=this.nextController=new AbortController(),generation=this.request;
    let entry=null;
    const timer=setTimeout(()=>controller.abort(),12000);
    try{
      let target,index=null,item;
      if(this.currentTrack.kind==='playlist'){target=this.currentTrack;index=this.list.index+1;item=await this.listItem(index,controller.signal);}
      else{const next=this.options.getNextTrack?.();target=parseYouTubeURL(next?.url);if(!target||target.kind==='playlist')return;item={...target,title:next.title,author:next.author};}
      if(!item)return;
      log.record('next.prepare',{track:item.videoId||item.id});
      const source=await this.audioSource(item.videoId,controller.signal);
      if(controller.signal.aborted||generation!==this.request)return;
      entry=this.createSound(source,item);this.prepared={trackId:target.id,index,item,source,entry};
      controller.signal.addEventListener('abort',()=>{if(this.prepared?.entry===entry){this.prepared=null;this.release(entry);}},{once:true});
      await entry.ready;
      if(this.prepared?.entry===entry)log.record('next.ready',{track:item.videoId||item.id,duration:entry.howl.duration()});
    }catch(error){
      if(this.prepared?.entry===entry){this.prepared=null;this.release(entry);}
      log.record(error.name==='AbortError'?'next.cancelled':'next.prepare-failed',{error:error.name});
    }finally{clearTimeout(timer);if(this.nextController===controller)this.nextController=null;}
  }
  finish(){
    const track=this.currentTrack,generation=this.request;
    log.record('queue.ended',{track:track?.id});
    if(track?.kind==='playlist'&&this.list&&(this.list.index+1<this.list.items.length||this.list.more)){this.stepList(1);return;}
    if(track?.kind!=='playlist'&&this.options.onEnded?.(track)===true)return;
    if(generation!==this.request)return;
    this.wanted=false;this.loading=false;this.sessionState('none');this.emit(0,false);this.updatePosition(true);
  }
  getVideo(){
    if(this.video)return this.video;
    this.video=new VideoPlayer({...this.options,
      onReady:()=>{if(this.visible)this.options.onReady?.(this);},
      onStateChange:event=>{
        if(!this.visible)return;
        this.loading=event.pending===true||event.state===3;this.wanted=Boolean(this.video?._desiredPlaying);
        if(event.playing){this.loading=false;this.wanted=true;this.connectSession();this.updatePosition(true);}
        this.lastState=event.state;this.sessionState(event.playing?'playing':event.state===0?'none':'paused');
        log.record('youtube.state',{state:event.state,playing:event.playing});this.options.onStateChange?.(event);
      },
      onEnded:()=>{if(this.visible)this.finish();},
      onError:(message,details)=>{if(this.visible){log.record('youtube.error',{code:details?.code});this.loading=false;this.wanted=false;this.sessionState('paused');this.options.onError?.(message,details);}},
      onPlaybackHint:(message,detail)=>{if(this.visible)this.options.onPlaybackHint?.(message,detail);}
    });return this.video;
  }
  setVideoVisible(value){
    value=Boolean(value);if(value===this.visible)return;
    const position=this.position(),track=this.currentTrack,autoplay=this.wanted,index=this.playlistPosition();
    this.visible=value;this.request++;this.controller?.abort();this.stopAudio();this.discardPrepared();this.video?.destroy();this.video=null;
    this.options.mountEl.replaceChildren();
    log.record('player.mode',{mode:value?'youtube':'howler',position});
    if(track&&!this.stopped)this.play(track,{position,autoplay,playlistIndex:index});else this.loading=false;
  }
  async play(input,{position=0,playlistIndex=null,autoplay=true}={}){
    if(this.dead)return false;
    const parsed=parseYouTubeURL(typeof input==='string'?input:input?.url);if(!parsed)throw Error('유튜브 주소를 확인해 주세요.');
    if(typeof input==='object'){parsed.title=input.title||parsed.title;parsed.author=input.author||'';}
    const index=Number.isInteger(playlistIndex)?playlistIndex:this.list&&this.list.id===parsed.listId?this.list.index:0;
    const prepared=this.prepared?.trackId===parsed.id&&(parsed.kind!=='playlist'||this.prepared.index===index)?this.prepared:null;
    if(prepared)this.prepared=null;
    this.discardPrepared();this.stopAudio();this.controller?.abort();
    const generation=++this.request,start=clock(),controller=this.controller=new AbortController();
    this.currentTrack=parsed;this.startPosition=Math.max(0,Number(position)||0);this.stopped=false;this.wanted=autoplay;this.loading=true;
    if(parsed.kind==='playlist'&&this.list?.id!==parsed.listId)this.list={id:parsed.listId,items:[],index,page:1,more:true};
    if(this.list&&parsed.kind==='playlist')this.list.index=index;this.savedPlaylistIndex=index;
    this.metadata(parsed);this.emit(3);log.record('player.request',{track:parsed.id,mode:this.visible?'youtube':'howler',prepared:Boolean(prepared),position:this.startPosition});
    if(this.visible){
      this.release(prepared?.entry);this.videoSeeking=position>0;
      try{const video=this.getVideo();const request=video.play(parsed,{position,playlistIndex});if(!autoplay)video.pause();await request;return true;}
      catch(error){if(generation===this.request)this.fail(error.message);return false;}
    }
    const timer=setTimeout(()=>{if(generation===this.request){controller.abort();this.fail('음원 연결 시간이 초과됐어요. 다시 재생해 주세요.');}},15000);
    try{
      const item=prepared?.item||(parsed.kind==='playlist'?await this.listItem(index,controller.signal):parsed);
      if(generation!==this.request)return false;
      if(!item){this.loading=false;this.wanted=false;this.sessionState('none');this.emit(0);this.hint('재생목록의 마지막 곡이에요.');return true;}
      const source=prepared?.source||await this.audioSource(item.videoId,controller.signal);
      if(generation!==this.request)return false;
      this.duration=source.duration;this.metadata({...item,title:item.title||parsed.title,author:item.author||parsed.author});
      const entry=this.active=prepared?.entry||this.createSound(source,item);
      controller.signal.addEventListener('abort',()=>entry.cancel?.(),{once:true});
      await entry.ready;
      if(generation!==this.request||controller.signal.aborted)return false;
      this.duration=entry.howl.duration()||source.duration;
      if(this.startPosition>0)entry.howl.seek(Math.min(this.startPosition,Math.max(0,this.duration-.1)));
      log.record('player.loaded',{ms:clock()-start,prepared:Boolean(prepared)});
      if(this.wanted)entry.id=entry.howl.play();
      else{this.loading=false;this.sessionState('paused');this.emit(2);this.updatePosition(true);}
      return true;
    }catch(error){if(generation===this.request&&!controller.signal.aborted&&error.name!=='AbortError')this.fail(error.message);return false;}
    finally{clearTimeout(timer);}
  }
  fail(message){
    this.stopAudio();this.loading=false;this.wanted=false;this.sessionState('paused');log.record('player.failed',{message});
    this.emit(-1);this.options.onError?.(message,{code:0,track:this.currentTrack});
  }
  playlistPosition(){return this.visible?(this.video?._player?.getPlaylistIndex?.()??this.savedPlaylistIndex):(this.list?.index??this.savedPlaylistIndex);}
  restore(track,{position=0,playlistIndex=0,stopped=false}={}){
    this.currentTrack=track;this.startPosition=position;this.savedPlaylistIndex=playlistIndex;this.list=null;this.stopped=stopped;this.wanted=false;
    if(!stopped)this.metadata(track);this.emit(2);log.record('player.restored',{position,stopped});
  }
  pause(){
    if(!this.currentTrack)return false;
    log.record('player.pause-request',this.snapshot());this.startPosition=this.position();this.wanted=false;this.sessionState('paused');
    if(this.visible)this.video?.pause();else this.active?.howl.pause(this.active.id);
    this.emit(2,false);return true;
  }
  resume(){
    if(!this.currentTrack)return false;log.record('player.resume-request',this.snapshot());this.wanted=true;this.stopped=false;
    if(this.visible&&this.video)return this.video.resume();
    if(!this.visible&&this.active?.howl.state()==='loaded'){
      this.active.ended=false;this.loading=true;this.emit(3);this.active.id=this.active.howl.play(this.active.id);return true;
    }
    this.play(this.currentTrack,{position:this.position(),playlistIndex:this.playlistPosition()});return true;
  }
  resumeAfterHide(){
    const state=this.snapshot();log.record('player.page-return',state);
    if(document.hidden||this.dead||this.stopped||!this.currentTrack||!this.wanted)return;
    this.connectSession();this.updatePosition(true);
    if(!this.loading&&!state.playing&&!this.video?._awaitingStart)this.resume();
  }
  stepList(direction){
    if(this.currentTrack?.kind!=='playlist')return false;
    if(this.visible)return direction>0?this.video?.next():this.video?.previous();
    if(!this.list)return true;
    const index=this.list.index+direction;if(index<0){this.hint('첫 곡이에요.');return true;}
    this.play(this.currentTrack,{playlistIndex:index});return true;
  }
  next(){log.record('queue.next-request');return this.stepList(1);}
  previous(){log.record('queue.previous-request');return this.stepList(-1);}
  stop(){
    this.startPosition=this.position();this.savedPlaylistIndex=this.playlistPosition();this.stopped=true;this.wanted=false;this.request++;
    this.controller?.abort();this.stopAudio();this.discardPrepared();this.video?.destroy();this.video=null;this.loading=false;
    this.sessionState('none');if(this.session)this.session.metadata=null;this.emit(2);this.hint('',false);log.record('player.stopped',this.snapshot());
  }
  destroy(){this.stop();this.dead=true;clearInterval(this.progressTimer);this.options={};}
}

