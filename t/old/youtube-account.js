import {youtubeGet} from './auth.js?v=20261105-shared12b';
import {parseYouTubeURL} from './music.js?v=20261105-shared12b';

const plain=(value,max=300)=>typeof value==='string'?value.replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,max):'';
function imageURL(value){try{const url=new URL(value);return url.protocol==='https:'&&(/(^|\.)ytimg\.com$|(^|\.)googleusercontent\.com$|(^|\.)ggpht\.com$/.test(url.hostname))?url.href:'';}catch{return '';}}
function playlist(item){
  const id=plain(item?.id,150);if(!/^[A-Za-z0-9_-]{2,150}$/.test(id))return null;
  return {id,title:plain(item.snippet?.title)||'이름 없는 재생목록',count:Number.isSafeInteger(item.contentDetails?.itemCount)?item.contentDetails.itemCount:null,privacy:plain(item.status?.privacyStatus,20),image:imageURL(item.snippet?.thumbnails?.medium?.url||item.snippet?.thumbnails?.default?.url)};
}
export async function getYouTubeLibrary({signal,pageToken='',withChannel=true}={}){
  const requests=[youtubeGet('playlists',{part:'snippet,contentDetails,status',mine:true,maxResults:50,pageToken},{signal})];
  if(withChannel)requests.push(youtubeGet('channels',{part:'snippet,contentDetails',mine:true,maxResults:1},{signal}));
  const [lists,channels]=await Promise.all(requests);
  const entries=(Array.isArray(lists.items)?lists.items:[]).map(playlist).filter(Boolean);
  const channel=channels?.items?.[0];
  const likes=plain(channel?.contentDetails?.relatedPlaylists?.likes,150);
  if(likes&&/^[A-Za-z0-9_-]{2,150}$/.test(likes)&&!entries.some(item=>item.id===likes))entries.unshift({id:likes,title:'좋아요 표시한 동영상',count:null,privacy:'private',image:''});
  return {playlists:entries,nextPageToken:plain(lists.nextPageToken,500),channel:withChannel?{name:plain(channel?.snippet?.title,200),image:imageURL(channel?.snippet?.thumbnails?.default?.url)}:null};
}
export async function getYouTubePlaylist(id,{signal,pageToken=''}={}){
  if(!/^[A-Za-z0-9_-]{2,150}$/.test(id||''))throw new Error('재생목록 주소를 확인해 주세요.');
  const result=await youtubeGet('playlistItems',{part:'snippet,contentDetails',playlistId:id,maxResults:50,pageToken},{signal});
  const tracks=[];let unavailable=0;
  for(const item of Array.isArray(result.items)?result.items:[]){
    const videoID=item.contentDetails?.videoId||item.snippet?.resourceId?.videoId;
    const track=typeof videoID==='string'?parseYouTubeURL('https://www.youtube.com/watch?v='+encodeURIComponent(videoID)):null;
    const title=plain(item.snippet?.title);
    if(!track||/^(Private video|Deleted video)$/i.test(title)){unavailable++;continue;}
    track.title=title||track.title;track.author=plain(item.snippet?.videoOwnerChannelTitle||item.snippet?.channelTitle,200);tracks.push(track);
  }
  return {tracks,nextPageToken:plain(result.nextPageToken,500),unavailable};
}