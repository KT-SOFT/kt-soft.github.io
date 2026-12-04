async function requestPlaylists(endpoint,path,params,signal){
  if(!endpoint)throw Error('재생목록 검색 연결을 준비하지 못했어요.');
  const url=new URL(path,endpoint);
  for(const [key,value] of Object.entries(params))if(value!==undefined&&value!==null&&value!=='')url.searchParams.set(key,String(value));
  const response=await fetch(url,{signal,credentials:'omit',cache:'no-store'});
  if(!response.ok)throw Error('재생목록을 불러오지 못했어요. ('+response.status+')');
  return response.json();
}
function collection(item){
  return {id:String(item.id),title:String(item.title||''),author:String(item.author||''),
    count:Number.isInteger(item.count)&&item.count>=0?item.count:null,thumbnail:typeof item.thumbnail==='string'?item.thumbnail:''};
}
export async function searchPublicPlaylists(query,{endpoint,signal,cursor=null}={}){
  const data=await requestPlaylists(endpoint,'/api/playlists',{q:query,cursor},signal);
  if(!Array.isArray(data.playlists))throw Error('재생목록 검색 응답을 확인하지 못했어요.');
  return {playlists:data.playlists.filter(item=>item&&typeof item.id==='string'&&item.id).map(collection),
    nextCursor:typeof data.nextCursor==='string'&&data.nextCursor?data.nextCursor:null};
}
export async function loadPublicPlaylist(id,{endpoint,signal,cursor=null}={}){
  const data=await requestPlaylists(endpoint,'/api/playlist',{id,cursor},signal);
  if(!data.playlist||data.playlist.id!==id||!Array.isArray(data.tracks))throw Error('재생목록의 곡 응답을 확인하지 못했어요.');
  const token=typeof data.nextCursor==='string'&&data.nextCursor?data.nextCursor:null;
  return {playlist:collection(data.playlist),tracks:data.tracks.filter(track=>track&&track.kind==='video'&&typeof track.id==='string'&&typeof track.url==='string'),
    nextPage:token?{playlistID:id,token}:null};
}

export function prefersPlaylistSearch(query){
  const text=String(query).normalize('NFKC');
  return /재생\s*목록|플레이\s*리스트|play\s*list|최신\s*(?:곡|가요)|인기\s*(?:곡|가요|차트)|추천\s*(?:곡|순위)|(?:k[\s-]*pop|빌보드|billboard|멜론|melon|가요|음원|음악)\s*(?:hot\s*|top\s*)?\d{2,3}|(?:top|hot)\s*\d{2,3}|(?:100|50|20|10)\s*(?:위|곡)|노래\s*모음|모아\s*듣기|차트/i.test(text);
}
export function publicPlaylistTrack(list){
  return {...list,id:'playlist:'+list.id,listId:list.id,kind:'playlist',url:'https://www.youtube.com/playlist?list='+encodeURIComponent(list.id)};
}
export async function searchPlaylistTracks(query,options){
  const result=await searchPublicPlaylists(query,options);
  return {tracks:result.playlists.map(publicPlaylistTrack),nextPage:result.nextCursor?{playlistQuery:query,token:result.nextCursor}:null};
}
