import {YouTubePlayer as VideoPlayer,parseYouTubeURL} from '../music.js?v=20261105-app17';
const API='https://yt.chocolatemoo53.com';
// Keep queued songs in one real audio stream, without ending the browser's media session.
export class NativeAudioStream {
  static supported(type){return typeof MediaSource!=='undefined'&&MediaSource.isTypeSupported(type)}
  constructor(audio,type){
    this.audio=audio;this.media=new MediaSource();this.controller=new AbortController();this.segments=[];this.index=0;this.complete=false;this.busy=false;
    this.url=URL.createObjectURL(this.media);this.chain=Promise.resolve();
    this.ready=new Promise((resolve,reject)=>{
      const abort=()=>reject(new DOMException('Stopped','AbortError'));
      this.controller.signal.addEventListener('abort',abort,{once:true});
      this.media.addEventListener('sourceopen',()=>{
        try{this.buffer=this.media.addSourceBuffer(type);this.buffer.mode='sequence';this.media.duration=Infinity;resolve()}
        catch(error){reject(error)}
        this.controller.signal.removeEventListener('abort',abort);
      },{once:true});
    });
    audio.src=this.url;
  }
  write(bytes,removeBefore=0){
    return new Promise((resolve,reject)=>{
      if(this.controller.signal.aborted){reject(new DOMException('Stopped','AbortError'));return}
      const done=()=>{clean();resolve()},failed=()=>{clean();reject(Error('오디오를 이어 붙이지 못했어요.'))},aborted=()=>{clean();reject(new DOMException('Stopped','AbortError'))};
      const clean=()=>{this.buffer.removeEventListener('updateend',done);this.buffer.removeEventListener('error',failed);this.controller.signal.removeEventListener('abort',aborted)};
      this.buffer.addEventListener('updateend',done,{once:true});this.buffer.addEventListener('error',failed,{once:true});this.controller.signal.addEventListener('abort',aborted,{once:true});
      try{if(removeBefore>0)this.buffer.remove(0,removeBefore);else this.buffer.appendBuffer(bytes)}catch(error){clean();reject(error)}
    });
  }
  append(source,track){
    const task=this.chain.then(async()=>{
      await this.ready;
      if(this.controller.signal.aborted)throw new DOMException('Stopped','AbortError');
      if(this.buffer.buffered.length&&this.audio.currentTime>40&&this.buffer.buffered.start(0)<this.audio.currentTime-30)await this.write(null,this.audio.currentTime-30);
      const start=this.buffer.buffered.length?this.buffer.buffered.end(this.buffer.buffered.length-1):0;
      const segment={track,source,start,end:start+source.duration,duration:source.duration};this.segments.push(segment);
      const response=await fetch(source.url,{credentials:'omit',signal:this.controller.signal});
      if(!response.ok)throw Error('다음 곡의 음성을 불러오지 못했어요.');
      if(response.body?.getReader){
        const reader=response.body.getReader();
        for(;;){const {value,done}=await reader.read();if(done)break;if(value?.length)await this.write(value)}
      }else await this.write(await response.arrayBuffer());
      if(this.buffer.buffered.length){segment.end=this.buffer.buffered.end(this.buffer.buffered.length-1);segment.duration=segment.end-start}
      return segment;
    });
    this.chain=task;return task;
  }
  follow(){
    let advanced=false;
    while(this.index+1<this.segments.length&&this.audio.currentTime>=this.segments[this.index+1].start){this.index++;advanced=true}
    return advanced?this.segments[this.index]:null;
  }
  get current(){return this.segments[this.index]}
  async finish(){await this.chain;if(!this.controller.signal.aborted&&this.media.readyState==='open'){this.complete=true;this.media.endOfStream()}}
  destroy(){this.controller.abort();URL.revokeObjectURL(this.url)}
}
export class Web2Player {
  constructor(options={}){
    this.options=options;this.stream=null;this.streamDisabled=false;this.currentTrack=null;this.visible=!options.audioOnly;this.video=null;this.audio=document.createElement('audio');
    this.audio.hidden=true;this.audio.preload='none';this.audio.id='web2-music-audio';document.body.append(this.audio);
    this.request=0;this.controller=null;this.loading=false;this.wanted=false;this.dead=false;this.info=null;this.infoID='';this.list=null;this.startPosition=0;this.savedPlaylistIndex=0;this.duration=0;this.awaitingPosition=false;this.stopped=false;this.prepared=null;this.nextController=null;this.preloadInUse=null;
    this.session=navigator.mediaSession||null;
    this.actions={
      play:()=>{if(this.options.onPlay)this.options.onPlay();else this.resume()},
      pause:()=>{if(this.options.onPause)this.options.onPause();else this.pause()},
      previoustrack:()=>{if(this.options.onPrevious)this.options.onPrevious();else document.getElementById('previous')?.click()},
      nexttrack:()=>{if(this.options.onNext)this.options.onNext();else document.getElementById('next')?.click()},
      stop:()=>{if(this.options.onStop)this.options.onStop();else this.stop()},
      seekto:details=>this.seek(details.seekTime,details.fastSeek),
      seekbackward:details=>this.seek(this.position()-(details.seekOffset||10)),
      seekforward:details=>this.seek(this.position()+(details.seekOffset||10))
    };
    this.connectSession();
    this.audio.addEventListener('playing',()=>{
      if(this.visible||this.dead||this.stopped||this.loading)return;
      this.wanted=true;this.connectSession();this.sessionState('playing');this.updatePosition(true);
      this.clearPreload(this.preloadInUse);this.preloadInUse=null;
      this.hint('음성 전용 재생 중',false);this.emit(1);this.prepareNext();
    });
    this.audio.addEventListener('pause',()=>{
      if(this.visible||this.dead||this.stopped||this.loading||!this.audio.currentSrc||!this.audio.paused||this.audio.ended)return;
      if(!document.hidden)this.wanted=false;this.sessionState('paused');this.emit(2);this.updatePosition(true);
    });
    this.audio.addEventListener('waiting',()=>{if(!this.visible&&this.wanted&&!this.stopped)this.emit(3)});
    for(const event of ['loadedmetadata','durationchange','seeked'])this.audio.addEventListener(event,()=>{
      if(this.visible||this.dead||this.stopped)return;
      if(event==='loadedmetadata')this.applyAudioPosition();this.updatePosition(event==='seeked');
    });
    this.audio.addEventListener('timeupdate',()=>{if(!this.visible&&!this.loading&&!this.stopped){this.followStream();this.updatePosition()}});
    this.audio.addEventListener('ended',()=>{
      if(this.visible||this.dead||this.stopped||this.loading||!this.currentTrack||!this.audio.currentSrc)return;
      if(this.currentTrack.kind==='playlist'&&this.list&&(this.list.index+1<this.list.items.length||this.list.more)){this.stepList(1);return;}
      if(this.currentTrack.kind!=='playlist'&&this.options.onEnded?.(this.currentTrack)===true)return;
      this.wanted=false;this.sessionState('none');this.emit(0);
    });
    this.audio.addEventListener('error',()=>{if(!this.visible&&!this.loading&&!this.stopped&&this.audio.currentSrc)this.fail('음성 연결에 실패했어요. 다시 재생하거나 다음 곡을 선택해 주세요.')});
  }
  init(){return Promise.resolve(this)}
  connectSession(){for(const [action,handler] of Object.entries(this.actions||{}))try{this.session?.setActionHandler(action,handler)}catch{}}
  seek(time,fast=false){
    if(!Number.isFinite(time)||!this.currentTrack)return;
    const duration=this.visible?this.video?._player?.getDuration?.():this.stream?this.duration:this.audio.duration;
    this.startPosition=Math.max(0,Number.isFinite(duration)&&duration>0?Math.min(time,duration):time);
    if(this.visible){this.videoSeeking=false;this.video?._player?.seekTo(this.startPosition,true);}
    else if(!this.loading&&this.audio.readyState>0){if(fast&&typeof this.audio.fastSeek==='function')this.audio.fastSeek(this.startPosition+(this.stream?.current?.start||0));else this.audio.currentTime=this.startPosition+(this.stream?.current?.start||0);this.awaitingPosition=false;}
    else this.awaitingPosition=true;
    this.updatePosition(true);
  }
  applyAudioPosition(){
    const duration=this.stream?this.duration:this.audio.duration;
    if(!this.awaitingPosition||!Number.isFinite(duration)||duration<=0)return;
    this.audio.currentTime=(this.stream?.current?.start||0)+Math.min(this.startPosition,Math.max(0,duration-.1));this.awaitingPosition=false;
  }
  updatePosition(force=false){
    const duration=this.visible?this.video?._player?.getDuration?.():(this.stream?this.duration:Number.isFinite(this.audio.duration)?this.audio.duration:this.duration);
    const position=this.position();
    if(!this.videoSeeking&&Number.isFinite(duration)&&duration>0)try{this.session?.setPositionState?.({duration,playbackRate:this.visible?1:this.audio.playbackRate||1,position:Math.max(0,Math.min(position,duration))})}catch{}
    this.options.onProgress?.(force);
  }
  clearStream(){this.stream?.destroy();this.stream=null;delete this.audio.dataset.continuous}
  followStream(){
    const segment=this.stream?.follow();if(!segment)return;
    this.currentTrack=segment.track;this.duration=segment.duration;this.startPosition=Math.max(0,this.audio.currentTime-segment.start);this.awaitingPosition=false;
    this.audio.dataset.videoId=segment.track.videoId;this.metadata(segment.track);this.options.onAdvance?.(segment.track);this.emit(1);this.prepareStream();
  }
  async prepareStream(){
    const stream=this.stream;if(!stream||stream.busy||!stream.firstDone||stream.complete||this.stopped)return;
    stream.busy=true;
    try{
      while(this.stream===stream&&stream.segments.length-stream.index<2){
        const tail=stream.segments.at(-1),next=this.options.getNextTrack?.(tail.track),track=parseYouTubeURL(next?.url);
        if(!track||track.kind==='playlist'){await stream.finish();return}
        track.title=next.title||track.title;track.author=next.author||'';
        const source=await this.audioSource(track.videoId,stream.controller.signal);
        if(this.stream!==stream)return;
        if(source.type!==tail.source.type)throw Error('다음 곡의 음성 형식이 달라요. 다음 버튼으로 재생해 주세요.');
        await stream.append(source,track);
      }
    }catch(error){if(error.name!=='AbortError'&&this.stream===stream)this.hint('다음 곡을 미리 연결하지 못했어요. 다음 버튼으로 다시 재생해 주세요.',true)}
    finally{stream.busy=false}
  }
  clearPreload(audio){if(!audio)return;audio.pause();audio.removeAttribute('src');audio.load();audio.remove();}
  discardPrepared(){this.nextController?.abort();this.nextController=null;this.clearPreload(this.prepared?.audio);this.prepared=null;}
  async audioSource(id,signal,reload=false){
    const info=!reload&&this.infoID===id?this.info:await this.json('/api/v1/videos/'+id+'?local=true',signal);
    this.info=info;this.infoID=id;
    const formats=(info.adaptiveFormats||[]).filter(f=>String(f.type).startsWith('audio/')&&this.audio.canPlayType(f.type));
    const format=formats.find(f=>String(f.itag)==='140')||formats.find(f=>String(f.type).startsWith('audio/mp4'))||formats[0];
    if(!format)throw Error('이 영상은 음성 전용 재생을 지원하지 않아요. 다른 곡을 선택해 주세요.');
    const source=new URL(format.url,API);if(source.protocol!=='https:'||!(source.hostname==='yt.chocolatemoo53.com'||source.hostname.endsWith('.chocolatemoo53.com')))throw Error('음성 재생 주소를 확인해 주세요.');
    return {url:source.href,type:format.type,duration:Number(info.lengthSeconds)||0};
  }
  async prepareNext(){
    if(this.stream){this.prepareStream();return}
    if(this.visible||this.dead||this.stopped||!this.wanted||this.prepared||this.nextController)return;
    const controller=this.nextController=new AbortController(),request=this.request;
    try{
      let target=this.currentTrack,item,index=null,list=null;
      if(target.kind==='playlist'){index=this.list.index+1;item=await this.listItem(controller.signal,index);}
      else{
        const next=this.options.getNextTrack?.();target=parseYouTubeURL(next?.url);if(!target)return;
        target.title=next.title||target.title;target.author=next.author||'';
        if(target.kind==='playlist'){
          const data=await this.json('/api/v1/playlists/'+encodeURIComponent(target.listId)+'?page=1',controller.signal);
          const items=(data.videos||[]).filter(t=>/^[\w-]{11}$/.test(t.videoId||''));
          list={id:target.listId,items,index:0,page:2,more:items.length>0};index=0;item=items[0];
        }else item=target;
      }
      if(!item)return;
      const source=await this.audioSource(item.videoId,controller.signal);
      if(controller.signal.aborted||request!==this.request)return;
      const audio=document.createElement('audio');audio.hidden=true;audio.preload='auto';audio.id='web2-next-audio';audio.src=source.url;document.body.append(audio);
      this.prepared={trackId:target.id,index,item,list,source,audio};
    }catch{ /* 현재 곡은 그대로 재생하고, 다음 곡 선택 때 다시 연결한다. */ }
    finally{if(this.nextController===controller)this.nextController=null;}
  }
  sessionState(value){try{if(this.session)this.session.playbackState=value}catch{}}
  metadata(track){document.title=(track.title||'자두 음악')+' · 자두 웹 2';if(!this.session||typeof MediaMetadata!=='function')return;try{this.session.metadata=new MediaMetadata({title:track.title||'자두 음악',artist:track.author||'',album:this.options.audioOnly?'자두 음악':'자두 웹 2',artwork:[{src:'https://kt-soft.github.io/Jadu-Web/assets/jadu-paw-512-20261107-v2.png',sizes:'512x512',type:'image/png'}]});this.connectSession()}catch{}}
  emit(state){this.options.onStateChange?.({playing:state===1,state,pending:this.loading,track:this.currentTrack})}
  hint(message,retry=true){this.options.onPlaybackHint?.(message,{retry})}
  fail(message){this.loading=true;this.stopAudio();this.loading=false;this.infoID='';this.sessionState('paused');this.emit(-1);this.options.onError?.(message,{code:0,track:this.currentTrack})}
  stopAudio(){this.clearStream();this.audio.pause();this.audio.removeAttribute('src');this.audio.load()}
  getVideo(){
    if(this.video)return this.video;
    this.video=new VideoPlayer({...this.options,
      onReady:()=>{if(this.visible)this.options.onReady?.(this)},
      onStateChange:event=>{
        if(!this.visible)return;this.wanted=Boolean(this.video?._desiredPlaying);
        const continuing=event.state===0&&Boolean(this.options.getNextTrack?.());
        this.sessionState(event.playing||continuing?'playing':event.state===0?'none':'paused');
        if(event.playing){this.connectSession();this.updatePosition(true);}
        this.options.onStateChange?.({...event,pending:event.pending||continuing});
      },
      onEnded:track=>{if(this.visible)this.options.onEnded?.(track)},
      onError:(message,detail)=>{if(this.visible){this.sessionState('paused');this.options.onError?.(message,detail)}},
      onPlaybackHint:(message,detail)=>{if(this.visible)this.options.onPlaybackHint?.(message,detail)}
    });return this.video;
  }
  setVideoVisible(value){
    value=this.options.audioOnly?false:Boolean(value);if(this.visible===value)return;
    const track=this.currentTrack,autoplay=this.wanted;
    const position=this.position(),playlistIndex=this.playlistPosition();
    this.visible=value;this.request++;this.controller?.abort();this.loading=true;
    if(value)this.stopAudio();else{this.video?.destroy();this.video=null;this.options.mountEl.replaceChildren()}
    if(track)this.play(track,{autoplay,position,playlistIndex}).catch(error=>{if(error.name!=='AbortError')this.fail(error.message)});else this.loading=false;
  }
  async json(path,signal){const response=await fetch(API+path,{credentials:'omit',cache:'no-store',signal});if(!response.ok)throw Error('음성 서버에 연결하지 못했어요. 잠시 뒤 다시 재생해 주세요.');const data=await response.json();if(data.error)throw Error('이 노래의 음성을 불러오지 못했어요.');return data}
  async listItem(signal,index=this.list?.index??0){
    if(!this.list||this.list.id!==this.currentTrack.listId)this.list={id:this.currentTrack.listId,items:[],index:0,page:1,more:true};
    while(index>=this.list.items.length&&this.list.more){
      const data=await this.json('/api/v1/playlists/'+encodeURIComponent(this.list.id)+'?page='+this.list.page,signal);
      const items=(data.videos||[]).filter(t=>/^[\w-]{11}$/.test(t.videoId||''));this.list.page++;this.list.more=items.length>0;this.list.items.push(...items);
    }
    return this.list.items[index]||null;
  }
  async play(track,{reload=false,autoplay=true,position=0,playlistIndex=null}={}){
    if(this.dead)throw Error('재생 창을 닫았어요.');
    const parsed=parseYouTubeURL(typeof track==='string'?track:track?.url);if(!parsed)throw Error('유튜브 주소를 확인해 주세요.');
    if(track&&typeof track==='object'){parsed.title=track.title||parsed.title;parsed.author=track.author||''}
    const targetIndex=Number.isInteger(playlistIndex)?playlistIndex:this.list&&this.list.id===parsed.listId?this.list.index:0;
    const prepared=!this.visible&&this.prepared?.trackId===parsed.id&&(parsed.kind!=='playlist'||this.prepared.index===targetIndex)?this.prepared:null;
    this.nextController?.abort();this.nextController=null;
    if(prepared){this.prepared=null;this.clearPreload(this.preloadInUse);this.preloadInUse=prepared.audio;}else this.discardPrepared();
    this.clearStream();this.currentTrack=parsed;this.stopped=false;this.wanted=autoplay;this.startPosition=position;const request=++this.request;this.controller?.abort();
    if(Number.isInteger(playlistIndex)){this.savedPlaylistIndex=playlistIndex;if(parsed.kind==='playlist')this.list={id:parsed.listId,items:[],index:playlistIndex,page:1,more:true}}
    if(prepared?.list)this.list=prepared.list;
    if(this.visible){
      this.stopAudio();this.loading=false;this.metadata(parsed);this.sessionState('paused');const video=this.getVideo();
      this.videoSeeking=position>0;const pending=video.play(parsed,{reload,position,playlistIndex});if(!autoplay)video.pause();await pending;
      if(request!==this.request)return true;
      return true;
    }
    this.loading=true;this.videoSeeking=false;this.metadata(parsed);if(!autoplay)this.sessionState('paused');this.emit(3);this.hint('음성만 준비하고 있어요…',false);
    const controller=this.controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
    try{
      const item=prepared?prepared.item:parsed.kind==='playlist'?await this.listItem(controller.signal):parsed;
      if(request!==this.request)return true;
      if(!item){this.loading=false;this.wanted=false;this.emit(0);this.sessionState('none');this.hint('재생목록의 마지막 곡이에요.',false);return true}
      const id=item.videoId,source=prepared?prepared.source:await this.audioSource(id,controller.signal,reload);
      if(request!==this.request)return true;
      this.duration=source.duration;this.metadata({...item,title:item.title||parsed.title,author:item.author||parsed.author});
      this.audio.dataset.videoId=id;this.audio.dataset.mime=source.type;this.awaitingPosition=true;
      if(this.options.continuousAudio&&!this.streamDisabled&&parsed.kind==='video'&&NativeAudioStream.supported(source.type)){
        const stream=this.stream=new NativeAudioStream(this.audio,source.type);this.audio.dataset.continuous='buffering';this.loading=false;
        controller.signal.addEventListener('abort',()=>stream.destroy(),{once:true});
        const appended=stream.append(source,parsed);
        appended.then(()=>{if(this.stream===stream){stream.firstDone=true;this.duration=stream.current.duration;this.updatePosition(true);this.prepareStream()}},error=>{if(this.stream===stream&&stream.started&&error.name!=='AbortError')this.fail('오디오 연결이 중단됐어요. 다시 재생해 주세요.')});
        try{
          if(this.wanted)await Promise.race([this.audio.play(),appended.then(()=>this.audio.play())]);else await appended;
          if(request!==this.request)return true;
          stream.started=true;this.audio.dataset.continuous='ready';this.applyAudioPosition();this.updatePosition(true);this.emit(this.wanted?1:2);return true;
        }catch(error){
          if(request!==this.request)return true;
          if(error.name==='NotAllowedError'||error.name==='AbortError'&&!this.wanted&&!controller.signal.aborted){
            this.wanted=false;stream.started=true;this.sessionState('paused');this.emit(2);this.hint('재생 버튼을 한 번 더 눌러 주세요.');return true;
          }
          if(error.name==='AbortError')throw error;
          this.clearStream();this.streamDisabled=true;this.audio.dataset.continuous='unavailable';
        }
      }
      this.audio.src=source.url;this.loading=false;this.updatePosition();this.emit(this.wanted?3:2);
      if(this.wanted)try{await this.audio.play()}catch(error){if(error.name==='NotAllowedError'){this.wanted=false;this.sessionState('paused');this.emit(2);this.hint('재생 버튼을 한 번 더 눌러 주세요.')}else throw Error(error.name==='NotSupportedError'?'이 곡의 음성 연결을 열지 못했어요. 다른 곡을 선택하거나 다시 재생해 주세요.':error.message)}
      return true;
    }catch(error){if(request!==this.request)return true;this.loading=false;this.fail(error.name==='AbortError'?'음성 연결 시간이 초과됐어요. 다시 재생해 주세요.':error.message);return false}
    finally{clearTimeout(timer)}
  }
  position(){
    const time=this.visible?this.video?._player?.getCurrentTime?.():!this.loading&&!this.awaitingPosition&&this.audio.currentSrc&&this.audio.readyState>0?Math.max(0,this.audio.currentTime-(this.stream?.current?.start||0)):null;
    if(this.visible&&this.videoSeeking){if(!Number.isFinite(time)||time+2<this.startPosition)return this.startPosition;this.videoSeeking=false;}
    if(Number.isFinite(time))this.startPosition=Math.max(0,time);

    return this.startPosition;
  }
  playlistPosition(){return this.visible?(this.video?._player?.getPlaylistIndex?.()??this.savedPlaylistIndex):(this.list?.index??this.savedPlaylistIndex)}
  restore(track,{position=0,playlistIndex=0,stopped=false}={}){
    this.currentTrack=track;this.list=null;this.startPosition=position;this.savedPlaylistIndex=playlistIndex;this.stopped=stopped;this.wanted=false;if(!stopped)this.metadata(track);else if(this.session)this.session.metadata=null;this.emit(2);
  }
  stop(){
    this.startPosition=this.position();this.savedPlaylistIndex=this.playlistPosition();this.stopped=true;this.wanted=false;this.discardPrepared();this.clearPreload(this.preloadInUse);this.preloadInUse=null;
    this.request++;this.controller?.abort();this.loading=true;this.video?.destroy();this.video=null;this.stopAudio();
    this.loading=false;this.sessionState('none');if(this.session)this.session.metadata=null;this.hint('',false);this.emit(2);
  }
  resumeAfterHide(){if(this.wanted&&!this.visible&&!this.loading&&this.audio.paused)this.resume()}
  pause(){if(!this.currentTrack)return false;this.wanted=false;this.sessionState('paused');if(this.visible)return this.video?.pause()||false;this.audio.pause();this.emit(2);return true}
  resume(){
    if(!this.currentTrack)return false;this.wanted=true;
    if(this.visible&&this.video)return this.video.resume();
    if(this.visible||!this.audio.currentSrc||this.audio.error){
      this.play(this.currentTrack,{reload:true,position:this.position(),playlistIndex:this.playlistPosition()}).catch(error=>this.fail(error.message));return true;
    }
    this.sessionState('playing');if(this.loading)return true;
    this.audio.play().catch(()=>this.fail('재생 버튼이나 곡 제목을 다시 눌러 주세요.'));return true;
  }
  stepList(direction){if(this.currentTrack?.kind!=='playlist')return false;if(this.visible)return direction>0?this.video?.next():this.video?.previous();if(!this.list)return true;if(this.list.index+direction<0){this.hint('첫 곡이에요.',false);return true}this.list.index+=direction;this.play(this.currentTrack).catch(error=>this.fail(error.message));return true}
  next(){return this.stepList(1)}
  previous(){return this.stepList(-1)}
  destroy(){this.dead=true;this.discardPrepared();this.clearPreload(this.preloadInUse);this.preloadInUse=null;this.request++;this.controller?.abort();this.loading=true;this.video?.destroy();this.stopAudio();this.audio.remove();this.sessionState('none');this.options={}}
}