// 목차: 1. 곡 검증 2. 재생 위치·목록 읽기 3. 재생 위치·목록 저장
import {parseYouTubeURL} from '../music.js?v=20261105-app17';
function song(value){
  const parsed=parseYouTubeURL(value?.url);
  return parsed?{...parsed,title:String(value.title||parsed.title).slice(0,400),author:String(value.author||'').slice(0,200)}:null;
}
export function readPlayback(storage,key){
  try{
    const saved=JSON.parse(storage.getItem(key));
    if(saved?.version!==1)return null;
    const track=song(saved.track);if(!track)return null;
    return {track,queue:(Array.isArray(saved.queue)?saved.queue:[]).slice(0,10000).map(song).filter(Boolean),
      position:Number.isFinite(saved.position)?Math.max(0,saved.position):0,
      duration:Number.isFinite(saved.duration)?Math.max(0,saved.duration):0,
      playlistIndex:Number.isInteger(saved.playlistIndex)?Math.max(0,Math.min(9999,saved.playlistIndex)):0,
      playing:saved.playing===true,stopped:saved.stopped===true,libraryId:typeof saved.libraryId==='string'?saved.libraryId:'',
      mode:saved.mode==='search'?'search':'saved',query:typeof saved.query==='string'?saved.query.slice(0,500):''};
  }catch{return null}
}
export function writePlayback(storage,key,state){
  const track=song(state.track);if(!track)return;
  storage.setItem(key,JSON.stringify({version:1,track,queue:state.queue.slice(0,10000).map(song).filter(Boolean),
    position:state.position,duration:state.duration||0,playlistIndex:state.playlistIndex,playing:state.playing,stopped:state.stopped,libraryId:state.libraryId,
    mode:state.mode==='search'?'search':'saved',query:String(state.query||'').slice(0,500)}));
}
