import {defaultState,sanitizeState} from './store.js?v=20261105-app17';
const copy=value=>JSON.parse(JSON.stringify(value));
export function libraryDocument(state){
  const libraries=[{...state.library,tracks:state.tracks},...state.otherLibraries].map(lib=>({id:lib.id,name:lib.name,tracks:lib.tracks.map(({url,title,author,addedAt})=>({url,title,author,addedAt}))})).sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
  return {format:'jadu-libraries',version:1,libraries};
}
export function checkLibraryDocument(value){
  if(value?.format!=='jadu-libraries'||value.version!==1||!Array.isArray(value.libraries)||!value.libraries.length||value.libraries.length>50)throw new Error('GitHub 보관함 자료를 확인해 주세요.');
  const first=value.libraries.find(lib=>lib.id==='default');
  if(!first)throw new Error('기본 보관함 자료를 확인해 주세요.');
  return libraryDocument(sanitizeState({...defaultState(),library:{id:first.id,name:first.name},tracks:first.tracks,otherLibraries:value.libraries.filter(lib=>lib.id!==first.id)}));
}
export const emptyLibraryDocument=()=>libraryDocument(defaultState());
export const sameLibraries=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
export function libraryPatch(document,state){
  const data=checkLibraryDocument(document),active=data.libraries.find(lib=>lib.id===state.library.id)||data.libraries.find(lib=>lib.id==='default');
  return {library:{id:active.id,name:active.name},tracks:active.tracks,otherLibraries:data.libraries.filter(lib=>lib.id!==active.id)};
}
// Apply only changes made since the last shared version. A stale device cannot
// bring back a song that another device deleted while it was closed.
export function mergeLibraries(base,local,remote){
  base=checkLibraryDocument(base);local=checkLibraryDocument(local);remote=checkLibraryDocument(remote);
  const before=new Map(base.libraries.map(lib=>[lib.id,lib])),here=new Map(local.libraries.map(lib=>[lib.id,lib])),there=new Map(remote.libraries.map(lib=>[lib.id,lib]));
  const libraries=[];
  for(const id of new Set([...there.keys(),...here.keys(),...before.keys()])){
    const b=before.get(id),l=here.get(id),r=there.get(id);
    if(!l&&b&&id!=='default')continue;
    if(!r&&b&&l&&sameLibraries(l,b)&&id!=='default')continue;
    if(!l){if(r)libraries.push(copy(r));continue;}
    if(!r){libraries.push(copy(l));continue;}
    const previous=new Map((b?.tracks||[]).map(t=>[t.url,t])),current=new Map(l.tracks.map(t=>[t.url,t])),tracks=new Map(r.tracks.map(t=>[t.url,t]));
    for(const url of previous.keys())if(!current.has(url))tracks.delete(url);
    const additions=[];
    for(const song of l.tracks){
      const old=previous.get(song.url),changed=!old||!sameLibraries(old,song);
      if(changed){if(!tracks.has(song.url))additions.push(song.url);tracks.set(song.url,copy(song));}
    }
    const ordered=[...additions.map(url=>tracks.get(url)),...Array.from(tracks).filter(([url])=>!additions.includes(url)).map(([,song])=>song)];
    libraries.push({id,name:!b||l.name!==b.name?l.name:r.name,tracks:ordered});
  }
  return checkLibraryDocument({format:'jadu-libraries',version:1,libraries});
}
