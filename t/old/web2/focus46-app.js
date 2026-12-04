// 목차: 1. 모듈·상태 2. 재생 위치·화면 3. 검색·보관함·재생 4. 입력·설정 연결 5. 시작(기기자료→표시→계정)
import {setupJaduMotion} from '../jadu-motion.js';
import {diagnostics,installDiagnostics} from './player13-diagnostics.js';
import {createWeb2LibrarySync as createLibrarySync,Web2Store as JaduStore} from './focus46-runtime.js';
import {parsePlaylistImport, playlistImportFromHash} from '../playlist-import.js?v=20261107-app29';
import {sharedSections,loadShared,publishShared,setupSharing} from '../shared.js?v=20261105-app17';
import { createAccountPanel } from '../account-panel.js?v=20261105-app17';

import {parseYouTubeURL,lookupTrack,searchYouTube} from '../music.js?v=20261105-app17';
import {Flow37Player as YouTubePlayer,mediaControlsTrial} from './focus46-player.js';
import {readPlayback,writePlayback} from './focus46-playback.js';
import {searchPublicPlaylists,loadPublicPlaylist,prefersPlaylistSearch,searchPlaylistTracks} from './public-playlists.js';
import { youtubeApiKey, searchEndpoint } from '../music-config.js?v=20261105-app17';

const $ = (id) => document.getElementById(id);
document.querySelector('.brand-title h1').textContent='자두 연결 시험 46';
// Keep the large layout; the YouTube checkbox chooses the original video/audio playback path.
const carLayout = true;
window.jaduStartupStep='기기 저장공간';
const store = new JaduStore();
const ui = {
  state: null, browse: true, renderedBrowse: '', renderedLibraries: '', browseSource: 'auto',
  sharedResults:false, homeCategory: 'all', homeResults: [], homeCache: new Map(), homeLoading: false, homeError: '', homeGeneration: 0, homeController: null,
  publicPlaylist:null,playlistBack:null, searchPage: null, homePage: null, moreLoading: false, moreSource: '', moreGeneration: 0, moreController: null,
  mode: 'saved', youtubeTracks: [], youtubePlaylist: null, results: [], searchTerm: '', savedQuery: '', selected: new Set(), queue: [], current: null,
  history: [], historyIndex: -1, playing: false, loading: false, searching: false, ended: false,
  searchGeneration: 0, searchController: null, renderedTracks: '',
  contextIDs: new Set(), recentTarget: 'music', searchRecentSource: '', confirmResolve: null, petSignature: '',
  pendingRemovals: new Set(), pendingLibrary: '', orderMode: 'original', randomOrder: [],
  playGeneration: 0, saveNotice: null, playerNotice: '', playerRetry: false, playerFailed: false,
  exited: false, storageError: '', statusMessage: '', statusIsPlayback: false, searchFeedback: '', searchFailed: false,
};
let pet = null;
let petEpoch = 0;
let petHydrating = false;
let pendingPet = null;
let toastTimer;
let saveNoticeTimer;
let player;
let progressDragging=false;
let accountPanel;
let librarySync;
let playbackKey='',restoringPlayback='',lastPlaybackWrite=0;
function savePlayback(force=false){
  if(!playbackKey||restoringPlayback||!ui.current||!player)return;
  const now=Date.now();if(!force&&now-lastPlaybackWrite<5000)return;
  try{
    writePlayback(store.storage,playbackKey,{track:ui.current,queue:ui.queue,position:player.position(),duration:player.duration||0,playlistIndex:player.playlistPosition(),
      playing:player.wanted,stopped:ui.exited,libraryId:ui.state?.library.id||'',mode:ui.mode==='saved'?'saved':'search',query:$('query').value});lastPlaybackWrite=now;
  }catch{setStatus('마지막 재생 위치를 이 기기에 저장하지 못했어요.');}
}
async function restorePlayback(autoplay=true){
  const key=store.key+':flow37-playback';if(key===playbackKey)return;
  savePlayback(true);restoringPlayback=key;
  player.stop();player.currentTrack=null;ui.current=null;ui.queue=[];ui.playing=false;ui.loading=false;ui.exited=false;setPlayerNotice('',false);
  playbackKey=key;lastPlaybackWrite=0;
  const saved=readPlayback(store.storage,key);
  if(!saved){restoringPlayback='';render();return;}
  const libraries=[ui.state.library,...ui.state.otherLibraries];
  if(libraries.some(lib=>lib.id===saved.libraryId))store.selectLibrary(saved.libraryId);
  ui.mode=saved.mode;$('query').value=saved.query;
  if(ui.mode==='search'){ui.results=saved.queue;ui.searchTerm=saved.query;ui.publicPlaylist=null;ui.renderedTracks='';}
  else ui.savedQuery=saved.query;
  ui.queue=saved.queue;ui.current=saved.track;ui.browse=false;ui.exited=saved.stopped;ui.selected.clear();
  player.restore(saved.track,saved);render();showCurrentTrack();
  try{
    if(saved.playing&&autoplay)await playTrack(saved.track,{useQueue:false,addHistory:false,position:saved.position,playlistIndex:saved.playlistIndex});
    else{setPlayerNotice('마지막 위치부터 이어 들어요. 재생을 눌러 주세요.',true);setStatus('마지막 곡과 재생 위치를 불러왔어요.');}
  }finally{if(playbackKey===key){restoringPlayback='';savePlayback(true);}}
}
function exitPlayback(closeWindow=false){
  ui.playGeneration++;ui.exited=true;restoringPlayback='';player.stop();ui.playing=false;ui.loading=false;
  savePlayback(true);renderTransport();setStatus('음악을 종료했어요. 재생을 누르면 마지막 위치부터 이어 들어요.',true);
  if(closeWindow)window.close();
}
let librarySyncState={signedIn:false,busy:true,label:'이 기기에 저장',message:'계정 연결을 준비하고 있어요.',account:''};
function paintLibrarySync(){
  $('storage-status').textContent=store.sessionOnly?'임시 사용 · 저장 안 됨':ui.storageError?'기기 저장 확인 필요':librarySyncState.label;
  $('github-library-user').textContent=librarySyncState.signedIn?librarySyncState.account+' · 내 보관함':'Google 계정으로 연결해 주세요.';
  $('github-library-message').textContent=store.sessionOnly?'차량 저장공간이 차단되어 이 탭에서 임시로 사용해요. 브라우저가 탭 기록을 유지하면 이전 상태를 복원해요.':librarySyncState.message;
  $('github-library-connect').textContent=librarySyncState.signedIn?'계정 확인·변경':'Google로 연결';
  $('github-library-connect').disabled=librarySyncState.busy;
  for(const id of ['github-library-refresh','github-library-save'])$(id).disabled=!librarySyncState.signedIn||librarySyncState.busy;
}

const returnQueryKey = 'jadu:youtube-return:' + new URL('.', import.meta.url).pathname;

let listScroll={list:0,column:0,page:0,left:0},scrollFrame=0;
let followCurrentTrack=true,followFrame=0,manualSavedScroll=0;
function rememberListScroll(){
  if(document.hidden||document.querySelector('.app').hidden||scrollFrame)return {...listScroll};
  const list=$('tracks'),column=document.querySelector('.video-column');
  if(list.clientHeight>0){listScroll.list=list.scrollTop;if(ui.mode==='saved'&&!followCurrentTrack)manualSavedScroll=list.scrollTop;}
  if(column.clientHeight>0)listScroll.column=column.scrollTop;
  if(window.innerHeight>0){listScroll.page=window.scrollY;listScroll.left=window.scrollX;}
  return {...listScroll};
}
function restoreListScroll(saved={...listScroll}){
  listScroll={...saved};
  const apply=()=>{
    if($('tracks').clientHeight>0)$('tracks').scrollTop=saved.list;
    const column=document.querySelector('.video-column');if(column.clientHeight>0)column.scrollTop=saved.column;
    if(!document.hidden&&window.innerHeight>0)window.scrollTo({top:saved.page,left:saved.left,behavior:'instant'});
  };
  apply();cancelAnimationFrame(scrollFrame);
  scrollFrame=requestAnimationFrame(()=>{apply();listScroll={...saved};scrollFrame=0;});
}




function pauseTrackFollow(){
  followCurrentTrack=false;cancelAnimationFrame(followFrame);followFrame=0;
  if(ui.mode==='saved')manualSavedScroll=$('tracks').scrollTop;
}
function showCurrentTrack(){
  cancelAnimationFrame(followFrame);
  if(!followCurrentTrack||document.hidden||!ui.current)return;
  followFrame=requestAnimationFrame(()=>{
    followFrame=0;
    if(!followCurrentTrack||document.hidden)return;
    const list=$('tracks'),row=[...list.children].find(item=>item.dataset.id===ui.current?.id);
    if(!row||list.clientHeight<=0)return;
    const bounds=list.getBoundingClientRect(),item=row.getBoundingClientRect();
    if(item.top<bounds.top||item.bottom>bounds.bottom){
      list.scrollTop+=item.top-bounds.top-(list.clientHeight-item.height)/2;
      rememberListScroll();
    }
  });
}

let incomingPlaylist = null;

let libraryCreateContext='current';
let libraryMoveContext=null;
function renderLibrarySelectors() {
  if(!ui.state)return;
  const libraries=[ui.state.library,...ui.state.otherLibraries];
  const signature=JSON.stringify(libraries.map(item=>[item.id,item.name]));
  if(signature===ui.renderedLibraries)return;
  ui.renderedLibraries=signature;
  for(const id of ['library-select','playlist-import-library']){
    const select=$(id),selected=id==='library-select'?ui.state.library.id:(select.value||ui.state.library.id);
    const options=libraries.map(item=>new Option(item.name,item.id));
    options.push(new Option('＋ 보관함 추가','__new__'));
    select.replaceChildren(...options);
    select.value=libraries.some(item=>item.id===selected)?selected:ui.state.library.id;
  }
}
function openSavedLibrary(id=ui.state?.library.id) {
  if(!ui.state)return;
  if(id!==ui.state.library.id&&!commitSongRemovals())return;
  cancelMoreResults();accountPanel?.cancelTracks();
  ui.searchController?.abort();ui.searchGeneration++;ui.searching=false;setSearchFeedback('');
  ui.mode='saved';ui.savedQuery='';ui.selected.clear();ui.renderedTracks='';
  try {
    const top=id===ui.state.library.id?manualSavedScroll:0;
    store.selectLibrary(id);render();
    if(!followCurrentTrack){$('tracks').scrollTop=top;rememberListScroll();}
    showCurrentTrack();
    setStatus(ui.state.library.name+' · 저장곡 '+ui.state.tracks.length+'개');
  } catch(error) {
    $('library-select').value=ui.state.library.id;
    toast(readableError(error,'보관함을 열지 못했어요.'));
  }
}
function openCreateLibrary(context) {
  libraryCreateContext=context;
  $('library-name').value='';
  $('library-name-error').textContent='';
  showDialog('library-name-dialog');$('library-name').focus();
}
function renderMoveDestinations(selected='') {
  const select=$('library-move-target');
  select.replaceChildren(new Option('옮길 보관함 선택',''),...ui.state.otherLibraries.map(lib=>new Option(lib.name,lib.id)),new Option('＋ 보관함 추가','__new__'));
  select.value=selected;$('library-move-submit').disabled=!selected;
}
function openLibraryMove() {
  const chosen=savedSelection(ui.contextIDs);
  if(!chosen.length)return;
  libraryMoveContext={account:store.accountUID,source:ui.state.library.id,ids:chosen.map(track=>track.id)};
  $('library-move-summary').textContent=ui.state.library.name+'에서 선택한 '+chosen.length+'곡을 옮겨요. 원래 보관함에서는 빠져요.';
  $('library-move-error').textContent='';renderMoveDestinations();
  closeDialog('track-menu');showDialog('library-move-dialog');
}
function moveSelectedLibrary(event) {
  event.preventDefault();
  try{
    const context=libraryMoveContext;
    if(!context||context.account!==store.accountUID||context.source!==ui.state.library.id)throw new Error('보관함이 바뀌었어요. 옮길 노래를 다시 선택해 주세요.');
    const id=$('library-move-target').value,target=ui.state.otherLibraries.find(lib=>lib.id===id);
    const count=store.moveTracksToLibrary(context.ids,id);
    ui.selected.clear();ui.renderedTracks='';libraryMoveContext=null;
    closeDialog('library-move-dialog');render();toast(count+'곡을 '+target.name+' 보관함으로 옮겼어요.');
  }catch(error){$('library-move-error').textContent=readableError(error,'노래를 옮기지 못했어요.');}
}
function updatePlaylistImportTarget() {
  if(!incomingPlaylist)return;
  const id=$('playlist-import-library').value;
  const tracks=id===ui.state.library.id?ui.state.tracks:ui.state.otherLibraries.find(item=>item.id===id)?.tracks||[];
  const seen=new Set(tracks.map(track=>track.id));
  const count=incomingPlaylist.tracks.filter(track=>!seen.has(track.id)).length;
  $('playlist-import-summary').textContent=incomingPlaylist.sourceCount+'곡 중 '+incomingPlaylist.tracks.length+'곡 준비 · 새로 추가할 곡 '+count+'개';
  $('playlist-import-add').textContent=count?count+'곡 추가':'모두 저장되어 있어요';
  $('playlist-import-add').disabled=!count;
}
function createNamedLibrary(event) {
  event.preventDefault();
  try{
    if(libraryCreateContext==='move'&&(!libraryMoveContext||libraryMoveContext.account!==store.accountUID||libraryMoveContext.source!==ui.state.library.id))throw new Error('보관함이 바뀌었어요. 옮길 노래를 다시 선택해 주세요.');
    const id=store.createLibrary($('library-name').value,libraryCreateContext==='current');
    closeDialog('library-name-dialog');
    if(libraryCreateContext==='import'){$('playlist-import-library').value=id;updatePlaylistImportTarget();}
    else if(libraryCreateContext==='move'){renderMoveDestinations(id);showDialog('library-move-dialog');}
    else openSavedLibrary(id);
  }catch(error){$('library-name-error').textContent=readableError(error,'보관함을 만들지 못했어요.');}
}

function showPlaylistImport(list, importHash = "") {
  incomingPlaylist = list;
  renderLibrarySelectors();$('playlist-import-library').value=ui.state.library.id;
  $('playlist-import-title').textContent = list.name + ' · 목록 가져오기';
  const notices = [];
  if (list.duplicateCount) notices.push('같은 영상 ' + list.duplicateCount + '곡 중복 제외');
  if (list.sourceCount > list.tracks.length + list.duplicateCount)
    notices.push('연결하지 못한 곡 ' + (list.sourceCount - list.tracks.length - list.duplicateCount) + '개');
  $('playlist-import-note').textContent = ['기존 저장곡과 설정은 유지해요.', ...notices].join(' ');
  const sourceLink = $('playlist-import-source');
  sourceLink.hidden = !list.sourceURL; sourceLink.href = list.sourceURL || '#';
  const braveLink = $('playlist-import-brave'); braveLink.hidden = !importHash;
  if (importHash) {
    const address = new URL('./', import.meta.url); address.searchParams.set('v', '20261107-app29'); address.hash = importHash;
    braveLink.href = 'brave://open-url?url=' + encodeURIComponent(address.href);
  }
  const rows = $('playlist-import-tracks'); rows.replaceChildren();
  for (const track of list.tracks) {
    const row = document.createElement('li'), title = document.createElement('strong'), artist = document.createElement('small');
    title.textContent = track.title; artist.textContent = track.author;
    row.append(title, artist); rows.append(row);
  }
  $('playlist-import-unresolved').textContent = list.unresolved.length ? '연결 확인 필요: ' + list.unresolved.join(' / ') : '';
  updatePlaylistImportTarget();
  closeDialog('settings-dialog'); closeDialog('track-menu'); showDialog('playlist-import-dialog');
}
async function openIncomingPlaylist() {
  const addToDefault = location.hash.startsWith('#jadu-add=');
  if (!addToDefault && !location.hash.startsWith('#jadu-list=')) return false;
  const hash = location.hash;
  try {
    const list = await playlistImportFromHash(addToDefault ? '#jadu-list=' + hash.slice(10) : hash);
    if (addToDefault) {
      const count = store.addTracksToLibrary(list.tracks, 'default');
      ui.mode='saved';ui.selected.clear();ui.renderedTracks='';
      if (!ui.state.settings.listVisible) setVisibility('listVisible', true); else render();
      toast(count ? '기본 보관함에 ' + count + '곡을 넣었어요.' : '이미 기본 보관함에 모두 저장되어 있어요.');
    } else showPlaylistImport(list, hash);
  } catch (error) { toast(readableError(error, '가져오기 링크를 읽지 못했어요. 원래 링크를 다시 열어 주세요.')); }
  finally { history.replaceState(history.state, '', location.pathname + location.search); }
  return true;
}
function addIncomingPlaylist() {
  if (!incomingPlaylist) return;
  try {
    const count=store.addTracksToLibrary(incomingPlaylist.tracks,$('playlist-import-library').value);
    ui.mode='saved';ui.selected.clear();ui.renderedTracks='';render();
    closeDialog('playlist-import-dialog');toast(ui.state.library.name+'에 '+count+'곡을 추가했어요.');
  } catch(error) { toast(readableError(error,'선택한 보관함에 저장하지 못했어요.')); }
}


function paintSearchFeedback() {
  for (const id of ['player-search-feedback', 'list-search-feedback']) {
    const notice = $(id);
    notice.textContent = ui.searchFeedback;
    notice.hidden = true;
    notice.dataset.state = ui.searchFailed ? 'error' : (ui.searching ? 'busy' : 'done');
  }
}
function setSearchFeedback(message, failed = false) {
  ui.searchFeedback = String(message || '');
  ui.searchFailed = failed;
  paintSearchFeedback();
}
function paintStatus() { $('status').textContent = ui.storageError || ui.statusMessage; $('status').hidden = ui.statusIsPlayback && !ui.storageError; }
function setStatus(message, playback = false) { ui.statusMessage = String(message || ''); ui.statusIsPlayback = playback; paintStatus(); }
function toast(message) {
  clearTimeout(toastTimer);
  $('toast').textContent = message;
  $('toast').hidden = false;
  toastTimer = setTimeout(() => { $('toast').hidden = true; }, 3000);
}
function readableError(error, fallback = '완료하지 못했어요. 다시 시도해 주세요.') {
  const message = error?.message;
  return typeof message === 'string' && /[가-힣]/.test(message) && !/api.?key|client_secret|firebase|permission-denied|https?:\/\//i.test(message)
    ? message.slice(0, 180) : fallback;
}
function patch(value, { propagate = false } = {}) {
  try {
    return store.patch(value);
  } catch (error) {
    setStatus(readableError(error, '변경 내용을 저장하지 못했어요.'));
    ui.state = store.getState(); render();
    if (propagate) throw error;
    return null;
  }
}
function visibleTracks() {
  if(ui.mode==='youtube')return ui.youtubeTracks;
  if(ui.mode!=='saved')return ui.results;
  const tracks=ui.state?.tracks||[];
  const words=ui.savedQuery.normalize('NFKC').toLowerCase().trim().split(/\s+/).filter(Boolean);
  if(!words.length)return orderedTracks(tracks);
  return orderedTracks(tracks).filter(track=>{const text=(track.title+' '+track.author).normalize('NFKC').toLowerCase();return words.every(word=>text.includes(word));});
}
function orderedTracks(tracks) {
  if(ui.orderMode==='alpha')return [...tracks].sort((a,b)=>a.title.localeCompare(b.title,'ko',{numeric:true,sensitivity:'base'}));
  if(ui.orderMode!=='random')return tracks;
  const positions=new Map(ui.randomOrder.map((id,index)=>[id,index]));
  return [...tracks].sort((a,b)=>(positions.get(a.id)??Number.MAX_SAFE_INTEGER)-(positions.get(b.id)??Number.MAX_SAFE_INTEGER));
}
function selectedTracks() { return visibleTracks().filter((track) => ui.selected.has(track.id)); }
function savedSelection(ids = ui.selected) { return (ui.state?.tracks || []).filter((track) => ids.has(track.id)); }
function addRecent(term) {
  const value = term.trim().slice(0, 200);
  if (!value || !ui.state) return;
  patch({ recent: [value, ...ui.state.recent.filter((item) => item !== value)].slice(0, 10) });
}
function addChat(role, text) {
  if (!ui.state || !text) return;
  const chats = [...ui.state.chats, { role, text: String(text).slice(0, 500), at: Date.now() }].slice(-100);
  return patch({ chats });
}
function showDialog(id) {
  const dialog = $(id);
  if (!dialog.open) dialog.showModal();
}
function closeDialog(id) { if ($(id).open) $(id).close(); }
function confirmAction(title, message, action = '삭제') {
  if (ui.confirmResolve) { ui.confirmResolve(false); ui.confirmResolve = null; }
  $('confirm-title').textContent = title;
  $('confirm-message').textContent = message;
  $('confirm-action').textContent = action;
  showDialog('confirm-dialog');
  $('confirm-cancel').focus();
  return new Promise((resolve) => { ui.confirmResolve = resolve; });
}
function finishConfirmation(accepted) {
  const resolve = ui.confirmResolve;
  ui.confirmResolve = null;
  closeDialog('confirm-dialog');
  resolve?.(accepted);
}
function rememberPlayerTrack(track) {
  if (!track) return;
  ui.current = track;
  $('video-empty').hidden = true;
}
function setPlayerNotice(message,retry=false,failed=false){ui.playerNotice=String(message||'');ui.playerRetry=Boolean(retry);ui.playerFailed=Boolean(failed);renderPlayerNotice();}
function renderPlayerNotice(){
  const hasNotice=Boolean(ui.playerNotice&&ui.current);
  $('player-notice').hidden=!hasNotice||ui.browse;
  $('library-player-notice').hidden=!hasNotice||ui.state?.settings.videoVisible!==false;
  for(const id of ['player-notice-text','library-player-notice-text']) $(id).textContent=ui.playerNotice;
  for(const id of ['player-retry','library-player-retry']) $(id).hidden=!ui.playerRetry;
}
function playbackTime(seconds){
  const total=Math.max(0,Math.floor(Number(seconds)||0)),hours=Math.floor(total/3600),minutes=Math.floor(total/60)%60,rest=String(total%60).padStart(2,'0');
  return hours?hours+':'+String(minutes).padStart(2,'0')+':'+rest:minutes+':'+rest;
}
function renderPlaybackProgress(){
  const seek=$('playback-seek'),position=player?.position()||0;
  const duration=Number.isFinite(player?.duration)?Math.max(0,player.duration):0;
  seek.disabled=!ui.current||ui.exited||duration<=0;
  if(progressDragging)return;
  seek.max=String(duration);seek.value=String(Math.min(Math.max(0,position),duration));
  const text=playbackTime(Number(seek.value))+' / '+playbackTime(duration);
  seek.setAttribute('aria-valuetext',text);$('playback-time').textContent=text;
}
function renderTransport() {
  renderPlayerNotice();
  const jadu=$('simple-jadu'),wasPlaying=jadu.classList.contains('is-listening');
  jadu.classList.toggle('is-listening',ui.playing);
  if(wasPlaying!==ui.playing)jadu.dispatchEvent(new Event('jadu-music-change'));
  const chosen = Boolean(ui.current) || playbackTracks().length > 0;
  for (const id of ['play', 'player-play']) $(id).disabled = !chosen;
  const pausable=ui.playing||ui.loading&&player?.wanted;
  for(const id of ['play','player-play']){
    $(id).textContent=pausable?'일시정지 Ⅱ':'재생 ▶';
    $(id).setAttribute('aria-label',pausable?'일시정지':'재생');
  }
  for (const id of ['previous', 'player-previous', 'next', 'player-next']) $(id).disabled = !ui.current;
  $('player-back').disabled = ui.historyIndex <= 0;
  $('player-forward').disabled = ui.historyIndex < 0 || ui.historyIndex >= ui.history.length - 1;
  const playbackLabel = ui.exited ? '종료됨' : ui.playerFailed ? '재생 불가' : ui.loading ? '음악 여는 중' : ui.playing ? '재생 중' : ui.current ? '일시정지' : '재생 대기';
  const title = $('playing-label');
  title.classList.toggle('is-save-notice', Boolean(ui.saveNotice&&!ui.searching));
  if(ui.searching){title.textContent='자두 음악 - 노래 찾는 중';title.title='노래 찾는 중';}
  else if (ui.saveNotice) {
    const songTitle = document.createElement('span');
    songTitle.className = 'saved-song-title'; songTitle.textContent = ui.saveNotice.title;
    title.replaceChildren(document.createTextNode('자두 음악 - '), songTitle, document.createTextNode(ui.saveNotice.suffix));
    title.title = ui.saveNotice.title + ui.saveNotice.suffix;
  } else {
    title.textContent = '자두 음악 · ' + playbackLabel;
    title.title = ui.current?.title || '';
  }
  $('player-playing-label').textContent = ui.searching?'노래 찾는 중':ui.saveNotice?(store.sessionOnly?'임시 추가':'저장됨'):playbackLabel;
  $('youtube-video-title').textContent = ui.current?.title || '노래를 선택해 주세요.';
  $('youtube-video-title').title = ui.current?.title || '';
  $('youtube-channel').textContent = ui.current?.author || 'YouTube';
  const watch = $('youtube-watch');
  watch.hidden = !ui.current;
  watch.href = ui.current?.url && parseYouTubeURL(ui.current.url) ? ui.current.url : 'https://www.youtube.com/';
  renderPlaybackProgress();
}
function renderRows() {
  const rows = visibleTracks();
  const signature = JSON.stringify([ui.mode, ui.searchTerm, ui.publicPlaylist, Boolean(ui.playlistBack), ui.orderMode, rows, [...ui.selected].sort(), ui.current?.id, ui.state.tracks.map(track=>track.id), [...ui.pendingRemovals].sort()]);
  if (signature === ui.renderedTracks) return;
  ui.renderedTracks = signature;
  $('list-heading').textContent = ui.mode==='search'&&ui.publicPlaylist ? (ui.publicPlaylist.title||'재생목록')+' - 이전' : ui.mode==='youtube' ? (ui.youtubePlaylist?.title||'내 유튜브')+' · '+rows.length+'곡' : ui.mode==='saved' ? (ui.savedQuery?'저장곡 검색 '+rows.length+'개 - '+ui.savedQuery:'저장곡 '+rows.length+'개') : '유튜브 검색 '+rows.length+'개'+(ui.searchTerm?' - '+ui.searchTerm:'');
  if(ui.mode==='saved')$('list-heading').textContent+=ui.orderMode==='random'?' - 정렬':' - 무작위';
  $('list-heading').title=$('list-heading').textContent;
  $('list-heading').classList.toggle('is-saved-order',ui.mode==='saved');
  const count=$('list-heading'),back=ui.mode==='search'&&Boolean(ui.publicPlaylist&&ui.playlistBack);
  count.classList.toggle('is-playlist-back',back);
  if(back)paintPlaylistBackTitle(count);
  if(back||ui.mode==='saved'){count.setAttribute('role','button');count.tabIndex=back||rows.length>1?0:-1;count.setAttribute('aria-disabled',String(!back&&rows.length<2));}
  else{count.removeAttribute('role');count.removeAttribute('tabindex');count.removeAttribute('aria-disabled');}
  const fragment = document.createDocumentFragment();
  if (!rows.length) {
    const empty = document.createElement('li'); empty.className = 'empty-list';
    const title = document.createElement('strong');
    title.textContent = ui.mode === 'youtube' ? '이 목록에 재생할 동영상이 없어요.' : ui.mode === 'saved' ? (ui.savedQuery?'저장 목록에서 찾은 노래가 없어요.':'저장한 노래가 없어요.') : '목록에 표시할 검색 결과가 없어요.';
    const detail = document.createElement('span');
    detail.textContent = ui.mode === 'youtube' ? '계정에서 다른 재생목록을 골라 보세요.' : ui.mode === 'saved' ? (ui.savedQuery?'검색어를 지우면 저장곡 전체가 나와요.':'유튜브 검색에서 노래를 찾아 +로 저장해 보세요.') : '다른 검색어나 YouTube 주소를 넣어 보세요.';
    empty.append(title, detail); fragment.append(empty);
  }
  const saved = new Set((ui.state?.tracks || []).map((track) => track.id));
  for (const track of rows) {
    const row = document.createElement('li'); row.className = 'track-row'; row.dataset.id = track.id;
    row.classList.toggle('is-selected', ui.selected.has(track.id));
    row.classList.toggle('is-playing', track.id === ui.current?.id);
    if(track.kind==='playlist'&&ui.mode==='search'&&!ui.publicPlaylist){
      row.classList.add('is-playlist');
      const open=document.createElement('button');open.type='button';open.className='track-main';
      open.setAttribute('aria-label',track.title+' 재생목록 열기');open.title=track.title;
      const title=document.createElement('strong');title.textContent=[track.title,Number.isInteger(track.count)?track.count+'곡':'재생목록'].join(' · ');
      open.append(title);open.addEventListener('click',()=>openPublicPlaylist(track));row.append(open);fragment.append(row);continue;
    }
    const label = document.createElement('label'); label.className = 'track-check';
    const check = document.createElement('input'); check.type = 'checkbox'; check.checked = ui.selected.has(track.id);
    check.setAttribute('aria-label', `${track.title} 선택`);
    check.addEventListener('change', () => {
      pauseTrackFollow();
      if (check.checked) ui.selected.add(track.id); else ui.selected.delete(track.id);
      render();
    }); label.append(check);
    const body = document.createElement('button'); body.type = 'button'; body.className = 'track-main'; body.title = track.title;
    const title = document.createElement('strong'); title.textContent = [track.title, track.author].filter(Boolean).join(' · ');
    const subtitle = document.createElement('small');
    subtitle.textContent = [track.author, track.kind === 'playlist' ? '재생목록' : '', saved.has(track.id) ? (store.sessionOnly?'임시 추가':'저장됨') : ''].filter(Boolean).join(' · ') || 'YouTube';
    body.append(title, subtitle);
    body.setAttribute('aria-label',track.title+(track.kind==='playlist'?' 재생목록 열기':' 재생'));
    body.addEventListener('click', (event) => {
      // A long press opens the menu without starting playback on release.
      if ($('track-menu').open) return;
      if(track.kind==='playlist'){openPublicPlaylist(track);return;}
      followCurrentTrack=true;ui.browse=false;playTrack(track);
    });
    row.addEventListener('contextmenu', (event) => { event.preventDefault(); openTrackMenu(track.id); });
    let held = null; let origin = null;
    row.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' || event.target.closest('input,.track-save')) return;
      origin = [event.clientX, event.clientY];
      held = setTimeout(() => { held = null; openTrackMenu(track.id); }, 600);
    });
    const release = () => { clearTimeout(held); held = null; };
    row.addEventListener('pointermove', (event) => { if (origin && Math.hypot(event.clientX - origin[0], event.clientY - origin[1]) > 10) release(); });
    for (const name of ['pointerup', 'pointercancel', 'pointerleave']) row.addEventListener(name, release);
    const save = document.createElement('button'); save.type = 'button'; save.className = 'track-save';
    const isSaved = saved.has(track.id) && !ui.pendingRemovals.has(track.id);
    save.textContent = isSaved ? '✓' : '+'; save.classList.toggle('is-saved', isSaved);
    save.setAttribute('aria-pressed', String(isSaved));
    save.setAttribute('aria-label', track.title + (isSaved ? ' 저장 해제' : ui.pendingRemovals.has(track.id) ? ' 삭제 취소' : ' 저장 목록에 추가'));
    save.title = isSaved ? (store.sessionOnly?'임시 추가됨 · 누르면 해제':'저장됨 · 누르면 저장 해제') : ui.pendingRemovals.has(track.id) ? '다시 누르면 삭제 취소' : '저장 목록에 추가';
    save.addEventListener('click', event => { event.stopPropagation();pauseTrackFollow();toggleSavedTrack(track); });
    row.append(label, body, save); fragment.append(row);
  }
  const scrollTop = document.hidden||$('tracks').clientHeight===0?listScroll.list:$('tracks').scrollTop;
  $('tracks').replaceChildren(fragment);
  $('tracks').scrollTop = scrollTop;
}
const browseCategories = {
  all: { label: '전체', query: '인기 동영상' },
  news: { label: '뉴스', query: '오늘 뉴스' },
  podcasts: { label: '팟캐스트', query: '한국 팟캐스트' },
  music: { label: '음악', query: '한국 인기 음악' },
  mixes: { label: '믹스', query: '노래 모음 믹스' },
  recommendations: {label:'추천 · PC에서 동기화',query:''},
  sharedlibrary: {label:'공유 보관함',query:''},
  sharedhistory: {label:'공유 최근 재생',query:''},
  recent: { label: '최근 재생', query: '' },
};
async function openBrowseHome(category = 'all') {
  if(!commitSongRemovals())return;
  ui.selected.clear();
  cancelMoreResults();
  accountPanel?.cancelTracks();
  if (!Object.keys(browseCategories).includes(category)) category = 'all';
  ui.searchController?.abort(); ui.searchGeneration++; ui.searching = false; setSearchFeedback('');
  ui.homeController?.abort(); const version = ++ui.homeGeneration;
  ui.browseSource = 'home'; ui.browse = true; ui.homeCategory = category; ui.homeError = '';
  if (category === 'recent') {
    const seen = new Set();
    ui.homePage=null;ui.homeResults = [...ui.history].reverse().filter((track) => { if (seen.has(track.id)) return false; seen.add(track.id); return true; }).slice(0, 20);
    ui.homeLoading = false; render(); return;
  }
  if (sharedSections[category]) {
    const controller=new AbortController();ui.homeController=controller;ui.homeResults=[];ui.homePage=null;ui.homeLoading=true;render();
    try{const result=await loadShared(sharedSections[category],{signal:controller.signal});if(version!==ui.homeGeneration||controller.signal.aborted)return;ui.homeResults=result.tracks;ui.homePage=result.nextPage;setStatus(result.count+'개 · 공유 자료 '+result.total+'/10,000건'+(result.updatedAt?' · '+new Date(result.updatedAt).toLocaleString():''));}
    catch(error){if(error?.name!=='AbortError'&&version===ui.homeGeneration)ui.homeError=readableError(error,'공유 목록에 연결하지 못했어요.');}
    finally{if(version===ui.homeGeneration){ui.homeLoading=false;render();}}return;
  }
  if (ui.homeCache.has(category)) { const saved=ui.homeCache.get(category);ui.homeResults=saved.tracks;ui.homePage=saved.page;ui.homeLoading=false;render();return; }
  const controller = new AbortController(); ui.homeController = controller;
  ui.homeResults = []; ui.homePage=null; ui.homeLoading = true; render();
  try {
    const result = await searchYouTube(browseCategories[category].query, { apiKey: youtubeApiKey, endpoint: searchEndpoint, signal: controller.signal, maxResults: 20 });
    if (version !== ui.homeGeneration || controller.signal.aborted || ui.browseSource !== 'home') return;
    ui.homeResults = Array.isArray(result.tracks) ? result.tracks : [];
    ui.homePage=result.nextPage||null;ui.homeCache.set(category,{tracks:ui.homeResults,page:ui.homePage});
  } catch (error) {
    if (error?.name !== 'AbortError' && version === ui.homeGeneration) ui.homeError = readableError(error, '목록을 불러오지 못했어요. 분류를 다시 눌러 주세요.');
  } finally {
    if (version === ui.homeGeneration && ui.browseSource === 'home') { ui.homeLoading = false; render(); }
  }
}
function renderBrowse() {
  const home = ui.browseSource === 'home';
  const mine = ui.browseSource === 'youtube';
  const searching = !home && !mine && (Boolean(ui.publicPlaylist)||ui.results.length>0);
  const tiles = mine ? ui.youtubeTracks : home ? ui.homeResults : searching ? ui.results : (ui.state?.tracks || []);
  const showingGrid = ui.browse || !ui.current;
  $('browse-pane').hidden = !showingGrid;
  renderPlayerNotice();
  document.querySelector('.video-stage').hidden = showingGrid;
  document.querySelector('.youtube-details').hidden = showingGrid;
  $('video-view-actions').hidden = showingGrid || !tiles.length;
  $('show-current-video').hidden = !ui.current;
  $('browse-categories').hidden = !home;
  $('shared-refresh').hidden=!(home&&sharedSections[ui.homeCategory]);$('shared-refresh').disabled=ui.homeLoading;
  for (const button of document.querySelectorAll('[data-browse-category]')) {
    const active = home && button.dataset.browseCategory === ui.homeCategory;
    button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active));
  }
  $('browse-title').textContent = searching&&ui.publicPlaylist ? (ui.publicPlaylist.title||'재생목록')+' - 이전' : mine ? (ui.youtubePlaylist?.title || '내 유튜브') + ' · ' + tiles.length + '곡' : home ? browseCategories[ui.homeCategory].label + (ui.homeLoading ? ' · 불러오는 중…' : ' · ' + tiles.length + '개') : tiles.length ? (searching ? '검색 결과 ' : '저장곡 ') + tiles.length + '개' + (searching && ui.searchTerm ? ' · ' + ui.searchTerm : '') : '노래를 검색해 보세요.';
  const browseHeading=$('browse-title'),back=searching&&Boolean(ui.publicPlaylist&&ui.playlistBack);
  browseHeading.classList.toggle('is-playlist-back',back);
  if(back)paintPlaylistBackTitle(browseHeading);
  if(back){browseHeading.setAttribute('role','button');browseHeading.tabIndex=0;}
  else{browseHeading.removeAttribute('role');browseHeading.removeAttribute('tabindex');}
  $('browse-empty').hidden = tiles.length > 0;
  $('browse-empty').textContent = home ? ui.homeLoading ? '목록을 불러오고 있어요…' : ui.homeError || (ui.homeCategory === 'recent' ? '자두에서 재생한 동영상이 아직 없어요.' : '불러온 동영상이 없어요. 다른 분류를 눌러 보세요.') : ui.publicPlaylist&&searching ? '이 재생목록에 표시할 곡이 없어요.' : '노래 제목이나 가수를 검색하면 여기에 목록이 나와요.';
  $('search-total').textContent = ui.results.length ? String(ui.results.length) : '';
  $('show-search-mode').disabled = false;
  $('show-search-mode').classList.toggle('is-active', ui.mode === 'search');
  $('show-saved-mode').classList.toggle('is-active', ui.mode === 'saved');
  $('show-search-mode').setAttribute('aria-pressed', String(ui.mode === 'search'));
  $('show-saved-mode').setAttribute('aria-pressed', String(ui.mode === 'saved'));
  $('show-youtube-mode').classList.toggle('is-active', ui.mode === 'youtube');
  $('show-youtube-mode').setAttribute('aria-pressed', String(ui.mode === 'youtube'));
  renderMoreResults();
  // Do not rebuild hidden thumbnail grids or start image requests while listening.
  if(!showingGrid||ui.state?.settings.videoVisible===false)return;
  const signature = JSON.stringify([tiles, ui.current?.id, searching, home, mine, ui.homeCategory]);
  if (signature === ui.renderedBrowse) return;
  ui.renderedBrowse = signature;
  const fragment = document.createDocumentFragment();
  for (const track of tiles) {
    const button = document.createElement('button'); button.type = 'button'; button.className = 'browse-tile';
    button.setAttribute('aria-label',track.title+(track.kind==='playlist'?' 재생목록 열기':' 영상 재생'));
    button.classList.toggle('is-current', track.id === ui.current?.id);
    const cover = document.createElement('span'); cover.className = 'browse-cover';
    const mark = document.createElement('span'); mark.className = 'browse-play'; mark.textContent = track.kind==='playlist'?'≡':'▶'; mark.setAttribute('aria-hidden', 'true'); cover.append(mark);
    const canonical = parseYouTubeURL(track.url);
    if (canonical?.videoId||track.kind==='playlist'&&track.thumbnail) {
      const image = document.createElement('img'); image.alt = ''; image.loading = 'lazy'; image.referrerPolicy = 'no-referrer';
      image.src = canonical?.videoId?'https://i.ytimg.com/vi/'+canonical.videoId+'/mqdefault.jpg':track.thumbnail;
      image.addEventListener('error', () => { image.hidden = true; }); cover.append(image);
    }
    const title = document.createElement('strong'); title.textContent = track.title;
    const author = document.createElement('small'); author.textContent = [track.author,track.kind==='playlist'?(Number.isInteger(track.count)?track.count+'곡 · 재생목록':'재생목록'):''].filter(Boolean).join(' · ')||'YouTube';
    button.append(cover, title, author);
    button.addEventListener('click', () => {
      if(track.kind==='playlist'){openPublicPlaylist(track);return;}
      if (mine) ui.mode = 'youtube';
      else if (home) { ui.publicPlaylist=null;ui.results = [...tiles]; ui.sharedResults=Boolean(sharedSections[ui.homeCategory]); ui.searchPage=ui.sharedResults?ui.homePage:null;ui.searchTerm = browseCategories[ui.homeCategory].label; ui.mode = 'search'; }
      else ui.mode = searching ? 'search' : 'saved';
      ui.queue = tiles.filter(item=>item.kind!=='playlist');playTrack(track,{useQueue:false});
    });
    fragment.append(button);
  }
  $('browse-results').replaceChildren(fragment);
}
function renderPetSettings() {
  const state = ui.state?.pet;
  if (!state) return;
  for (const node of document.querySelectorAll('.treat-count')) node.textContent = `${state.treatCount}개`;
  for (const node of document.querySelectorAll('.meal-count')) node.textContent = `${state.mealCount}개`;
  $('pet-sound').checked = state.soundEnabled;
  if(document.activeElement!==$('pet-dance-bpm'))$('pet-dance-bpm').value=state.danceBpm||96;
  $('jadu-meow').volume = state.volume;
  $('pet-size').value = state.size;
  $('pet-tone').value = state.tone;
  if (document.activeElement !== $('pet-volume')) $('pet-volume').value = state.volume;
  const feeding = Boolean(state.activeFeed && state.activeFeed.endsAt > Date.now());
  for (const button of document.querySelectorAll('[data-feed]')) button.disabled = !pet || feeding;
  $('pet-feeding-state').textContent = feeding ? '먹는 중 · 잠깐 기다려 줘' : '';
}
function renderChats() {
  const fragment = document.createDocumentFragment();
  for (const turn of ui.state?.chats || []) {
    const line = document.createElement('p');
    const speaker = document.createElement('b'); speaker.textContent = turn.role === 'user' ? '나 · ' : '자두 · ';
    line.append(speaker, document.createTextNode(turn.text)); fragment.append(line);
  }
  $('chat-history').replaceChildren(fragment);
}
function render() {
  renderLibrarySelectors();
  if (!ui.state) return;
  const ids = new Set(visibleTracks().map((track) => track.id));
  ui.selected = new Set([...ui.selected].filter((id) => ids.has(id)));
  renderRows(); renderTransport(); renderPetSettings(); renderBrowse();
  accountPanel?.setTrackViewActive(ui.mode==='youtube');
  renderMoreResults();
  $('quality-open-player').disabled = !ui.current;
  const video = ui.state.settings.videoVisible !== false;
  player?.setVideoVisible(video);
  const list = ui.state.settings.listVisible !== false;
  $('video-transport').hidden=list||!video;
  const transport = list ? $('play').parentElement : $('video-transport');
  const progress = $('playback-seek').parentElement;
  if (progress.nextElementSibling !== transport) transport.before(progress);
  $('workspace').classList.toggle('no-video', !video);
  $('workspace').classList.toggle('no-list', !list);
  document.querySelector('.app').classList.toggle('is-video-hidden', !video);
  document.querySelector('.app').classList.toggle('is-single-pane', video !== list);
  $('player-pane').classList.toggle('is-watching', !ui.browse && Boolean(ui.current));
  for (const id of ['video-visible', 'settings-video']) $(id).checked = video;
  for (const id of ['list-visible', 'settings-list']) $(id).checked = list;
  if (ui.searching) closeSearchRecent();
  for (const id of ['recent-open', 'player-recent-open']) $(id).disabled = ui.searching;
  $('query').disabled = ui.searching;
  $('search-button').disabled = ui.searching;
  $('search-button').textContent = '검색';
  const savedSearch=ui.mode==='saved';
  $('music-category-open').disabled=ui.searching;
  $('music-search-tab').classList.toggle('is-active',ui.mode==='search');
  if(ui.searching||ui.mode!=='search')closeMusicCategories();
  $('query').placeholder=savedSearch?'이 보관함의 노래 · 가수 검색':'YouTube 노래 · 가수 · 주소';
  $('query').setAttribute('aria-label',savedSearch?'저장 목록에서 노래·가수 검색':'유튜브 노래·가수 또는 주소 검색');
  $('search-button').title=savedSearch?'현재 저장 목록에서 검색':'유튜브에서 검색';
  if ($('player-query').value !== $('query').value) $('player-query').value = $('query').value;
  $('player-query').disabled = ui.searching;
  $('player-search-button').disabled = ui.searching;
  $('player-search-button').setAttribute('aria-label', ui.searching ? '노래를 찾는 중' : '유튜브 음악 검색하기');
  $('search-form').setAttribute('aria-busy', String(ui.searching));
  $('player-search-form').setAttribute('aria-busy', String(ui.searching));
  document.querySelector('.app').classList.toggle('is-busy', ui.searching);
  paintSearchFeedback();
}
function setVisibility(key, value) {
  if (!ui.state) return;
  const next = { ...ui.state.settings, [key]: value };
  if (!next.videoVisible && !next.listVisible) {
    next[key === 'videoVisible' ? 'listVisible' : 'videoVisible'] = true;
  }
  patch({ settings: next });
}
async function runSearch(source = $('query'), playlistOnly = false) {
  pauseTrackFollow();
  closeSearchRecent();
  accountPanel?.cancelTracks();
  if (ui.searching) return;
  cancelMoreResults();
  const query = source.value.trim();
  if (!ui.state) { setSearchFeedback('화면을 준비하지 못했어요. 다시 불러와 주세요.', true); return; }
  if(source.id!=='player-query'&&ui.mode==='saved'){
    if(!commitSongRemovals())return;
    ui.searchController?.abort();ui.searchGeneration++;ui.searching=false;
    ui.savedQuery=query;ui.selected.clear();ui.renderedTracks='';
    $('query').value=query;$('player-query').value=query;
    if(query)addRecent(query);
    const count=visibleTracks().length;diagnostics.record('search.saved',{matches:count,total:ui.state.tracks.length});
    render();setSearchFeedback(query?'저장 목록에서 '+count+'곡을 찾았어요.':'저장곡 전체 '+count+'개');
    setStatus(query?'현재 보관함의 제목·가수에서 찾았어요.':'현재 보관함의 모든 노래예요.');return;
  }
  if (!query) { setSearchFeedback('노래 제목이나 가수를 입력해 주세요.', true); source.focus(); return; }
  if(!commitSongRemovals())return;
  ui.homeController?.abort(); ui.homeGeneration++; ui.homeLoading = false; ui.browseSource = 'auto';
  $('query').value = query; $('player-query').value = query;
  if (window.matchMedia('(orientation: portrait), (max-width: 599px)').matches) source.blur();
  diagnostics.record('search.youtube-request');
  const parsed = parseYouTubeURL(query);
  if (!parsed && !youtubeApiKey && !searchEndpoint) {
    setStatus('노래 검색 연결을 준비하고 있어요. 페이지를 다시 열어 주세요.');
    setSearchFeedback(ui.statusMessage, true);
    return;
  }
  ui.searchController?.abort();
  const controller = new AbortController(); ui.searchController = controller;
  const version = ++ui.searchGeneration;
  ui.searching = true; setStatus('',true); setSearchFeedback('노래를 찾고 있어요…'); render();
  try {
    let result;
    if(playlistOnly)result=await searchPlaylistTracks(query,{endpoint:searchEndpoint,signal:controller.signal});
    else if(parsed)result={tracks:[await lookupTrack(query,{signal:controller.signal})],nextPage:null};
    else{
      if(prefersPlaylistSearch(query)&&searchEndpoint)result=await searchPlaylistTracks(query,{endpoint:searchEndpoint,signal:controller.signal});
      if(!result?.tracks.length)result=await searchYouTube(query,{apiKey:youtubeApiKey,endpoint:searchEndpoint,signal:controller.signal,maxResults:20});
    }
    const tracks=result.tracks;
    if (version !== ui.searchGeneration || controller.signal.aborted) return;
    ui.publicPlaylist=null;ui.playlistBack=null;ui.sharedResults=false;ui.results = Array.isArray(tracks) ? tracks : [];ui.searchPage=result.nextPage||null;
    ui.browse = true; ui.mode = 'search'; ui.searchTerm = query; ui.selected.clear();
    addRecent(query);
    setSearchFeedback(ui.results.length ? '검색 결과 ' + ui.results.length + '개 · ' + query : '찾은 노래가 없어요. 검색어를 바꿔 보세요.');
    setStatus('',true);
  } catch (error) {
    if (error?.name !== 'AbortError') {
      const message = readableError(error, '노래를 찾지 못했어요. 주소나 연결을 확인해 주세요.');
      setStatus(message); setSearchFeedback(message, true);
    }
  }
  finally { if (version === ui.searchGeneration) { ui.searching = false; render(); } }
}
function hasMoreResults(page){return Boolean(page&&(page.token||page.pending?.length));}
function cancelMoreResults(){ui.moreGeneration++;ui.moreController?.abort();ui.moreController=null;ui.moreLoading=false;ui.moreSource='';}
function renderMoreResults(){
  const home=ui.browseSource==='home';
  $('search-more').hidden=ui.mode!=='search'||!hasMoreResults(ui.searchPage);
  $('search-more').disabled=ui.moreLoading||ui.searching;
  $('search-more').textContent=ui.moreLoading&&ui.moreSource==='search'?'불러오는 중…':'더 보기';
  const page=home?ui.homePage:ui.searchPage;
  $('browse-more').hidden=ui.browseSource==='youtube'||!hasMoreResults(page);
  $('browse-more').disabled=ui.moreLoading||ui.searching||ui.homeLoading;
  $('browse-more').textContent=ui.moreLoading&&ui.moreSource===(home?'home':'search')?'불러오는 중…':'더 보기';
}
async function loadMoreResults(source='search'){
  if(ui.moreLoading||ui.searching)return;
  const home=source==='home',category=ui.homeCategory;
  const page=home?ui.homePage:ui.searchPage,query=home?browseCategories[category]?.query:ui.searchTerm;
  if(page?.playlistID)return loadMorePublicPlaylist(page);
  if(page?.shared)return loadMoreShared(category,page,source);
  if(!query||!hasMoreResults(page))return;
  const controller=new AbortController(),epoch=++ui.moreGeneration;
  ui.moreController=controller;ui.moreLoading=true;ui.moreSource=source;renderMoreResults();
  try{
    const result=page.playlistQuery?await searchPlaylistTracks(query,{endpoint:searchEndpoint,signal:controller.signal,cursor:page.token}):await searchYouTube(query,{apiKey:youtubeApiKey,endpoint:searchEndpoint,signal:controller.signal,maxResults:20,page});
    if(epoch!==ui.moreGeneration||controller.signal.aborted||home&&(ui.browseSource!=='home'||ui.homeCategory!==category)||!home&&ui.searchTerm!==query)return;
    const before=home?ui.homeResults:ui.results,merged=[...new Map([...before,...result.tracks].map(track=>[track.id,track])).values()];
    const followsQueue=ui.queue.length===before.length&&ui.queue.every((track,index)=>track.id===before[index].id);
    if(home){ui.homeResults=merged;ui.homePage=result.nextPage||null;ui.homeCache.set(category,{tracks:merged,page:ui.homePage});}
    else{ui.results=merged;ui.searchPage=result.nextPage||null;setSearchFeedback('검색 결과 '+merged.length+'개 · '+query);}
    if(followsQueue&&!page.playlistQuery)ui.queue=[...merged];
    const scroll={page:window.scrollY,list:$('tracks').scrollTop,column:document.querySelector('.video-column').scrollTop};
    render();$('tracks').scrollTop=scroll.list;document.querySelector('.video-column').scrollTop=scroll.column;window.scrollTo({top:scroll.page,left:window.scrollX,behavior:'instant'});
    const added=merged.length-before.length;
    setStatus(added?added+'개를 더 불러왔어요. · 총 '+merged.length+'개':hasMoreResults(result.nextPage)?'겹치는 결과를 제외했어요. 더 보기로 계속 찾아보세요.':'마지막 검색 결과까지 확인했어요.');
  }catch(error){
    if(error?.name!=='AbortError'&&epoch===ui.moreGeneration){const message=readableError(error,'추가 결과를 불러오지 못했어요. 다시 눌러 주세요.');setStatus(message);if(!home)setSearchFeedback(message,true);else toast(message);}
  }finally{if(epoch===ui.moreGeneration){ui.moreLoading=false;ui.moreController=null;ui.moreSource='';renderMoreResults();}}
}
async function loadMoreShared(category,page,source='home'){
  if(!page?.token)return;const home=source==='home',controller=new AbortController(),epoch=++ui.moreGeneration;
  ui.moreController=controller;ui.moreLoading=true;ui.moreSource=source;renderMoreResults();
  try{const result=await loadShared(page.shared,{cursor:page.token,signal:controller.signal});if(epoch!==ui.moreGeneration||home&&category!==ui.homeCategory||controller.signal.aborted)return;const before=home?ui.homeResults:ui.results,merged=[...new Map([...before,...result.tracks].map(t=>[t.id,t])).values()];if(home){ui.homeResults=merged;ui.homePage=result.nextPage;}else{ui.results=merged;ui.searchPage=result.nextPage;}if(ui.queue.length===before.length&&ui.queue.every((t,i)=>t.id===before[i].id))ui.queue=[...merged];render();setStatus(merged.length+'개 표시 · 전체 '+result.count+'개');}
  catch(error){if(error?.name!=='AbortError'&&epoch===ui.moreGeneration)setStatus(readableError(error,'공유 목록을 불러오지 못했어요.'));}
  finally{if(epoch===ui.moreGeneration){ui.moreLoading=false;ui.moreController=null;renderMoreResults();}}
}
function saveTrack(track) {
  const now = new Date().toISOString();
  if (!patch({ tracks: [{...track,addedAt:now},...ui.state.tracks.filter(item=>item.id!==track.id)] })) return;
  ui.saveNotice = { title: track.title, suffix: store.sessionOnly?' 이 화면에 임시로 추가됨':' 노래가 저장됨' };
  clearTimeout(saveNoticeTimer); ui.renderedTracks = ''; render();
  saveNoticeTimer = setTimeout(() => { ui.saveNotice = null; renderTransport(); }, 3000);
}
function toggleSavedTrack(track) {
  if(ui.pendingRemovals.delete(track.id)) { render(); toast(track.title+' · 삭제 취소'); return; }
  if(ui.state.tracks.some(item=>item.id===track.id)) {
    ui.pendingRemovals.add(track.id); render(); toast(track.title+' · 삭제 대기'); return;
  }
  saveTrack(track);
}
function commitSongRemovals() {
  if(!ui.state||!ui.pendingRemovals.size)return true;
  const removed = new Set(ui.pendingRemovals);
  if(!patch({tracks:ui.state.tracks.filter(track=>!removed.has(track.id))}))return false;
  ui.pendingRemovals.clear(); ui.renderedTracks='';
  ui.queue=ui.queue.filter(track=>!removed.has(track.id));
  ui.selected=new Set([...ui.selected].filter(id=>!removed.has(id)));
  return true;
}
async function deleteTracks(ids, all = false, title = '선택 목록 삭제') {
  const chosen = savedSelection(ids);
  if (!chosen.length) return;
  closeDialog('track-menu');
  const accepted = await confirmAction(all ? '전체 목록 삭제' : title, all ? `저장한 ${chosen.length}곡의 주소를 목록에서 모두 지울까요?` : `선택한 ${chosen.length}곡의 저장 주소를 지울까요?`);
  if (!accepted) return;
  const remove = new Set(chosen.map((track) => track.id));
  if (!patch({ tracks: ui.state.tracks.filter((track) => !remove.has(track.id)) })) return;
  for(const id of remove)ui.pendingRemovals.delete(id);
  ui.queue = ui.queue.filter((track) => !remove.has(track.id));
  ui.selected = new Set([...ui.selected].filter((id) => !remove.has(id)));
  render(); setStatus(`${chosen.length}곡을 목록에서 삭제했어요.`);
}
async function playTrack(track, { addHistory = true, useQueue = true, reload = false, position = 0, playlistIndex = null } = {}) {
  if (!track || !parseYouTubeURL(track.url)) return;
  if(track.kind==='playlist')return openPublicPlaylist(track);
  const savedScroll=rememberListScroll();
  const request=++ui.playGeneration;
  if(ui.homeLoading){ui.homeController?.abort();ui.homeGeneration++;ui.homeLoading=false;}
  if (useQueue) ui.queue = visibleTracks().filter(item=>item.kind!=='playlist');
  ui.ended=false;
  if (addHistory) {
    ui.history = ui.history.slice(0, ui.historyIndex + 1);
    if (ui.history.at(-1)?.id !== track.id) ui.history.push(track);
    if (ui.history.length > 100) ui.history.shift();
    ui.historyIndex = ui.history.length - 1;
  }
  ui.exited=false;ui.browse = false; rememberPlayerTrack(track); ui.loading = true;
  setStatus('음악을 준비하고 있어요…', true);
  try {
    // Reveal the video before inserting the iframe. iPhone must not start inside the hidden browse view.
    $('browse-pane').hidden=true;
    document.querySelector('.video-stage').hidden=false;
    document.querySelector('.youtube-details').hidden=false;
    const playback=player.play(track,{reload,position,playlistIndex});
    render();restoreListScroll(savedScroll);showCurrentTrack();
    await playback;
  }
  catch (error) { if(request!==ui.playGeneration||error?.name==='AbortError')return; ui.loading = false; const message=readableError(error,'재생하지 못했어요. 다시 눌러 주세요.'); setStatus(message, true); setPlayerNotice(message,true,true); renderTransport(); }
}
function playbackTracks() {
  const tracks=visibleTracks().filter(track=>track.kind!=='playlist'),checked=tracks.filter(track=>ui.selected.has(track.id));
  return checked.length?checked:tracks;
}
function playSelection() {
  const tracks=playbackTracks();
  const ids=new Set(tracks.map(track=>track.id));
  const sameQueue=tracks.length===ui.queue.length&&ui.queue.every(track=>ids.has(track.id));
  const canResume=!ui.exited&&!ui.ended&&ui.current&&player.currentTrack?.id===ui.current.id&&(!tracks.length||sameQueue&&tracks.some(track=>track.id===ui.current.id));
  ui.exited=false;
  if(canResume&&player.resume()){savePlayback(true);renderTransport();showCurrentTrack();return;}
  if(!tracks.length)return;
  ui.queue=[...tracks];diagnostics.record('queue.selection',{count:tracks.length,checked:ui.selected.size});
  playTrack(tracks[0],{useQueue:false});
}
function togglePlayback() {
  if(ui.playing||ui.loading&&player.wanted)pauseMusic();else{followCurrentTrack=true;playSelection();}
}
function reorderSavedList() {
  if(ui.mode!=='saved'||visibleTracks().length<2)return;
  pauseTrackFollow();
  if(ui.orderMode==='random'){ui.orderMode='alpha';ui.randomOrder=[];}
  else{
    const tracks=[...ui.state.tracks];
    for(let i=tracks.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[tracks[i],tracks[j]]=[tracks[j],tracks[i]];}
    ui.randomOrder=tracks.map(track=>track.id);ui.orderMode='random';
  }
  const rows=visibleTracks();
  if(ui.current&&rows.some(track=>track.id===ui.current.id)){
    const queued=new Set(ui.queue.map(track=>track.id));ui.queue=rows.filter(track=>queued.has(track.id));
    player.discardPrepared();player.prepareNext();savePlayback(true);
  }
  ui.renderedTracks='';render();diagnostics.record('list.order',{mode:ui.orderMode,count:rows.length});
  setStatus(ui.orderMode==='random'?'목록을 무작위로 섞었어요.':'노래 제목을 가나다순으로 정렬했어요.');
}
function pauseMusic() {
  ui.playGeneration++;player.pause(); ui.loading = false;savePlayback(true);
  setStatus('음악을 잠시 멈췄어요.', true);
}
function queuedTrack(direction,after=ui.current){
  const position=ui.queue.findIndex(track=>track.id===after?.id);
  return position>=0?ui.queue[position+direction]||null:null;
}
function moveInQueue(direction) {
  const handled = direction > 0 ? player.next() : player.previous();
  if (handled) return;
  const position = ui.queue.findIndex((track) => track.id === ui.current?.id);
  const next = position + direction;
  if (next < 0 || next >= ui.queue.length) { setStatus(direction > 0 ? '목록의 마지막 곡이에요.' : '목록의 첫 곡이에요.'); return; }
  playTrack(ui.queue[next], { useQueue: false });
}
function navigateHistory(direction) {
  const index = ui.historyIndex + direction;
  if (index < 0 || index >= ui.history.length) return;
  ui.historyIndex = index;
  playTrack(ui.history[index], { addHistory: false, useQueue: false });
}
function openTrackMenu(id) {
  ui.contextIDs=id&&!ui.selected.has(id)?new Set([id]):new Set(ui.selected);render();
  const chosen = visibleTracks().filter((track) => ui.contextIDs.has(track.id));
  $('track-menu-title').textContent = chosen.length === 1 ? chosen[0].title : chosen.length ? '선택한 ' + chosen.length + '곡' : '목록';
  $('copy-address').disabled = !chosen.length;
  $('open-youtube').disabled = !chosen.length;
  $('context-move-library').disabled = savedSelection(ui.contextIDs).length === 0;
  $('context-delete-list').disabled = savedSelection(ui.contextIDs).length === 0;
  $('context-clear-list').disabled = ui.state.tracks.length === 0;
  showDialog('track-menu');
}
const musicCategories=[
  {label:'추천순위',query:'인기 노래 추천'},
  {label:'K-pop 100',query:'K-pop 100'},
  {label:'발라드',query:'발라드'},
  {label:'댄스',query:'댄스 음악'},
  {label:'락',query:'락 음악'},
  {label:'빌보드 100',query:'Billboard Hot 100'}
];
function closeMusicCategories(restoreFocus=false){
  $('music-category-menu').hidden=true;$('music-category-open').setAttribute('aria-expanded','false');
  if(restoreFocus)$('music-category-open').focus();
}
function positionMusicCategories(){
  const menu=$('music-category-menu');if(menu.hidden)return;
  const rect=$('music-category-open').getBoundingClientRect(),viewport=window.visualViewport;
  const left=viewport?.offsetLeft||0,top=viewport?.offsetTop||0;
  const width=viewport?.width||document.documentElement.clientWidth,height=viewport?.height||window.innerHeight;
  if(rect.bottom<top||rect.top>top+height){closeMusicCategories();return;}
  const below=top+height-rect.bottom-8,above=rect.top-top-8,flip=below<120&&above>below;
  const menuWidth=Math.min(Math.max(200,$('music-search-tab').getBoundingClientRect().width),Math.max(0,width-16));
  menu.style.width=menuWidth+'px';menu.style.left=Math.max(left+8,Math.min(rect.right-menuWidth,left+width-menuWidth-8))+'px';
  menu.style.maxHeight=Math.min(360,Math.max(64,flip?above:below))+'px';
  menu.style.top=Math.max(top+4,flip?rect.top-menu.offsetHeight-5:rect.bottom+5)+'px';
}
function openMusicCategories(){
  if(ui.searching)return;
  closeSearchRecent();$('show-search-mode').click();if(ui.mode!=='search')return;
  const menu=$('music-category-menu');menu.hidden=false;menu.scrollTop=0;
  $('music-category-open').setAttribute('aria-expanded','true');positionMusicCategories();
}
function publicPlaylistSummary(){
  const list=ui.publicPlaylist;
  return (list.title||'재생목록')+' · '+ui.results.length+'곡 표시'+(list.count===null?'':' / 전체 '+list.count+'곡');
}
async function openPublicPlaylists(category){
  closeMusicCategories();closeSearchRecent();
  if(!ui.state||ui.searching)return;
  ui.mode='search';$('query').value=category.query;
  await runSearch($('query'),true);
}
async function openPublicPlaylist(playlist){
  if(ui.searching||!commitSongRemovals())return;
  const previous={results:ui.results,searchPage:ui.searchPage,publicPlaylist:ui.publicPlaylist,searchTerm:ui.searchTerm,
    mode:ui.mode,browse:ui.browse,browseSource:ui.browseSource,sharedResults:ui.sharedResults,
    selected:[...ui.selected],query:$('query').value,scroll:$('tracks').scrollTop,column:document.querySelector('.video-column').scrollTop};
  pauseTrackFollow();cancelMoreResults();accountPanel?.cancelTracks();
  ui.homeController?.abort();ui.homeGeneration++;ui.homeLoading=false;
  ui.searchController?.abort();const controller=new AbortController(),version=++ui.searchGeneration;ui.searchController=controller;
  ui.searching=true;setSearchFeedback('재생목록의 곡을 불러오고 있어요…');setStatus('',true);render();
  try{
    const result=await loadPublicPlaylist(playlist.listId||playlist.id,{endpoint:searchEndpoint,signal:controller.signal});
    if(version!==ui.searchGeneration||controller.signal.aborted)return;
    ui.results=[...new Map(result.tracks.map(track=>[track.id,track])).values()];ui.searchPage=result.nextPage;ui.playlistBack=previous;
    ui.publicPlaylist={...result.playlist,title:result.playlist.title||playlist.title,author:result.playlist.author||playlist.author,count:result.playlist.count??playlist.count};
    ui.sharedResults=false;ui.browseSource='auto';ui.browse=true;ui.mode='search';
    ui.searchTerm=ui.publicPlaylist.title;ui.selected.clear();$('query').value=ui.searchTerm;$('player-query').value=ui.searchTerm;
    setSearchFeedback(publicPlaylistSummary());setStatus('',true);
  }catch(error){if(error?.name!=='AbortError'&&version===ui.searchGeneration){const message=readableError(error,'재생목록의 곡을 불러오지 못했어요.');setSearchFeedback(message,true);setStatus(message);}}
  finally{if(version===ui.searchGeneration){ui.searching=false;render();if(ui.playlistBack===previous){$('tracks').scrollTop=0;document.querySelector('.video-column').scrollTop=0;}}}
}
function paintPlaylistBackTitle(heading){
  const title=document.createElement('span');title.className='playlist-heading-title';title.textContent=ui.publicPlaylist.title||'재생목록';
  const previous=document.createElement('span');previous.className='playlist-heading-previous';previous.textContent='- 이전';
  heading.replaceChildren(title,previous);
}
function previousPlaylistResults(){
  const previous=ui.playlistBack;if(!previous)return;
  pauseTrackFollow();cancelMoreResults();ui.searchController?.abort();ui.searchGeneration++;ui.searching=false;
  ui.results=previous.results;ui.searchPage=previous.searchPage;ui.publicPlaylist=previous.publicPlaylist;ui.playlistBack=null;
  ui.searchTerm=previous.searchTerm;ui.mode=previous.mode;ui.browse=previous.browse;ui.browseSource=previous.browseSource;ui.sharedResults=previous.sharedResults;
  ui.selected=new Set(previous.selected);$('query').value=previous.query;$('player-query').value=previous.query;
  setSearchFeedback('');setStatus('',true);render();$('tracks').scrollTop=previous.scroll;document.querySelector('.video-column').scrollTop=previous.column;
}
async function loadMorePublicPlaylist(page){
  if(!page.token||ui.publicPlaylist?.id!==page.playlistID)return;
  const controller=new AbortController(),epoch=++ui.moreGeneration;
  ui.moreController=controller;ui.moreLoading=true;ui.moreSource='search';renderMoreResults();
  try{
    const result=await loadPublicPlaylist(page.playlistID,{endpoint:searchEndpoint,signal:controller.signal,cursor:page.token});
    if(epoch!==ui.moreGeneration||controller.signal.aborted||ui.searchPage!==page||ui.publicPlaylist?.id!==page.playlistID)return;
    const before=ui.results,merged=[...new Map([...before,...result.tracks].map(track=>[track.id,track])).values()];
    const followsQueue=ui.queue.length===before.length&&ui.queue.every((track,index)=>track.id===before[index].id);
    ui.results=merged;ui.searchPage=result.nextPage;
    ui.publicPlaylist={...result.playlist,title:result.playlist.title||ui.publicPlaylist.title,author:result.playlist.author||ui.publicPlaylist.author,count:result.playlist.count??ui.publicPlaylist.count};
    if(followsQueue&&!page.playlistQuery)ui.queue=[...merged];
    const scroll=rememberListScroll();setSearchFeedback(publicPlaylistSummary());render();restoreListScroll(scroll);
    const added=merged.length-before.length;setStatus(added?added+'곡을 더 불러왔어요. · '+publicPlaylistSummary():result.nextPage?'겹치는 곡을 제외했어요. 더 보기로 계속 불러올 수 있어요.':'재생목록의 마지막 곡까지 불러왔어요.');
  }catch(error){if(error?.name!=='AbortError'&&epoch===ui.moreGeneration){const message=readableError(error,'추가 곡을 불러오지 못했어요. 다시 눌러 주세요.');setSearchFeedback(message,true);setStatus(message);}}
  finally{if(epoch===ui.moreGeneration){ui.moreLoading=false;ui.moreController=null;ui.moreSource='';renderMoreResults();}}
}
const searchRecentControls = {
  query: 'recent-open', 'player-query': 'player-recent-open',
};
function closeSearchRecent(restoreFocus = false) {
  const source = ui.searchRecentSource;
  ui.searchRecentSource = '';
  $('search-recent-menu').hidden = true;
  for (const button of Object.values(searchRecentControls)) $(button).setAttribute('aria-expanded', 'false');
  if (restoreFocus && source) $(source).focus();
}
function positionSearchRecent() {
  if (!ui.searchRecentSource) return;
  const menu = $('search-recent-menu');
  const rect = $(ui.searchRecentSource).closest('.search-input-wrap').getBoundingClientRect();
  const viewport = window.visualViewport;
  const left = viewport?.offsetLeft || 0, top = viewport?.offsetTop || 0;
  const width = viewport?.width || document.documentElement.clientWidth;
  const height = viewport?.height || window.innerHeight;
  if (rect.bottom < top || rect.top > top + height) { closeSearchRecent(); return; }
  const below = top + height - rect.bottom - 8, above = rect.top - top - 8;
  const flip = below < 120 && above > below;
  const available = Math.max(64, flip ? above : below);
  const menuWidth = Math.min(rect.width, Math.max(0, width - 16));
  menu.style.width = menuWidth + 'px';
  menu.style.left = Math.max(left + 8, Math.min(rect.left, left + width - menuWidth - 8)) + 'px';
  menu.style.maxHeight = Math.min(360, available) + 'px';
  menu.style.top = Math.max(top + 4, flip ? rect.top - menu.offsetHeight - 5 : rect.bottom + 5) + 'px';
}
function openSearchRecent(source, focusEdge = '') {
  if (!ui.state || ui.searching) return;
  closeMusicCategories();
  if (ui.searchRecentSource === source && !focusEdge) { closeSearchRecent(); return; }
  closeSearchRecent(); ui.searchRecentSource = source;
  const menu = $('search-recent-menu'), fragment = document.createDocumentFragment();
  menu.setAttribute('aria-label','최근 검색어');
  const heading = document.createElement('p'); heading.className = 'recent-menu-title'; heading.textContent = '최근 검색어'; fragment.append(heading);
  for (const term of ui.state.recent.slice(0, 10)) {
    const row = document.createElement('div'); row.className = 'recent-menu-row'; row.setAttribute('role', 'none');
    const button = document.createElement('button'); button.type = 'button'; button.className = 'recent-query'; button.setAttribute('role', 'menuitem'); button.textContent = term;
    button.addEventListener('click', () => {
      $('query').value = term; $('player-query').value = term;
      closeSearchRecent(); render(); $(source).focus();
    });
    const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'recent-delete'; remove.setAttribute('role', 'menuitem'); remove.textContent = '×';
    remove.setAttribute('aria-label', term + ' 검색 기록 삭제'); remove.title = '이 검색 기록 삭제';
    remove.addEventListener('click', () => {
      if (patch({ recent: ui.state.recent.filter(item => item !== term) })) openSearchRecent(source, 'first');
    });
    row.append(button, remove); fragment.append(row);
  }
  if (!ui.state.recent.length) { const empty = document.createElement('p'); empty.textContent = '최근 검색어가 없어요.'; fragment.append(empty); }
  menu.replaceChildren(fragment); menu.hidden = false; menu.scrollTop=0;
  $(searchRecentControls[source]).setAttribute('aria-expanded', 'true'); positionSearchRecent();
  if (focusEdge) { const buttons = menu.querySelectorAll('button'); ((focusEdge === 'last' ? buttons[buttons.length - 1] : buttons[0]) || $(searchRecentControls[source]))?.focus(); }
}
function setupSearchRecent() {
  for (const [source, toggle] of Object.entries(searchRecentControls)) {
    $(toggle).addEventListener('click', () => openSearchRecent(source));
    for (const id of [source, toggle]) $(id).addEventListener('keydown', event => {
      if (event.isComposing) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); openSearchRecent(source, event.key === 'ArrowUp' ? 'last' : 'first'); }
      else if (event.key === 'Escape' && ui.searchRecentSource) { event.preventDefault(); closeSearchRecent(true); }
    });
    $(source).addEventListener('input', () => closeSearchRecent());
  }
  const menu = $('search-recent-menu');
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); closeSearchRecent(true); return; }
    const buttons = [...menu.querySelectorAll('button')], index = buttons.indexOf(document.activeElement);
    if (!buttons.length || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length;
    buttons[next].focus();
  });
  const outside = event => {
    if (!ui.searchRecentSource || menu.contains(event.target)) return;
    const field = $(ui.searchRecentSource), button = $(searchRecentControls[ui.searchRecentSource]);
    if (event.target !== field && !button.contains(event.target)) closeSearchRecent();
  };
  document.addEventListener('pointerdown', outside); document.addEventListener('focusin', outside);
  window.addEventListener('resize', positionSearchRecent); window.addEventListener('scroll', positionSearchRecent, true);
  window.visualViewport?.addEventListener('resize', positionSearchRecent); window.visualViewport?.addEventListener('scroll', positionSearchRecent);
}

function openRecent(target) {
  ui.recentTarget = target;
  const fragment = document.createDocumentFragment();
  for (const term of ui.state?.recent || []) {
    const button = document.createElement('button'); button.textContent = term;
    button.addEventListener('click', () => {
      if (target === 'chat') { $('chat-text').value = `${term} 노래 틀어줘`.slice(0, 300); $('chat-send').disabled = false; }
      else { $('query').value = term; render(); }
      closeDialog('recent-dialog'); $(target === 'chat' ? 'chat-text' : 'query').focus();
    }); fragment.append(button);
  }
  if (!fragment.childNodes.length) { const empty = document.createElement('p'); empty.textContent = '최근 검색어가 없어요.'; fragment.append(empty); }
  $('recent-items').replaceChildren(fragment); showDialog('recent-dialog');
}
function showHelp(query = '', installOnly = false) {
  const topics = installOnly ? [
    ['아이폰 홈 화면에 추가', 'Safari에서 자두를 연 뒤 공유 버튼을 누르고 ‘홈 화면에 추가’를 선택해 주세요. 홈 화면 아이콘으로 자두를 다시 열 수 있어요.'],
  ] : [
    ['노래 찾기', '노래 제목이나 가수를 입력하고 검색하면 자두 안에 결과가 20개까지 나와요. 골라서 재생하거나 노래 저장을 눌러 주세요. YouTube 주소를 붙여 넣어도 돼요.'],
    ['저장과 삭제', '곡을 선택하고 ‘＋ 노래 저장’을 누르면 주소가 저장돼요. 체크로 여러 곡을 골라 한 번에 저장하거나 삭제할 수 있어요. 저장목록 열기는 저장한 곡을 보여줘요.'],
    ['재생하기', '목록의 곡 제목을 한 번 누르면 바로 재생돼요. 체크박스는 여러 곡 선택용이에요. 아래 이전·다음으로 곡을 바꾸고 일시정지로 멈출 수 있어요. 재생할 때는 인터넷 연결이 필요해요.'],
    ['유튜브 로그인', '영상 위 유튜브 계정 버튼은 새 탭의 공식 유튜브 계정 화면을 열어요. 로그인 후에도 버튼 이름은 유튜브 계정으로 유지돼요. 계정을 확인한 뒤 자두 탭으로 돌아오세요. 자두의 노래 목록은 기기에만 저장돼요.'],
    ['이 기기에 저장', '저장곡·최근 검색어·자두 설정은 지금 사용하는 기기에 보관돼요. 다른 폰으로 옮기려면 설정의 저장 자료 내보내기와 가져오기를 사용해 주세요. 브라우저 자료를 지우기 전에도 필요한 자료를 내보내 주세요.'],
    ['자두와 놀기', '자두를 살살 만지거나 아래 입력칸으로 말해 봐요. ‘자두와 대화’를 누르면 더 넓게 볼 수 있어요. 설정에서 츄르·밥·물을 주고 소리와 크기, 말투를 바꿀 수 있어요.'],
    ['화면과 음악', '유튜브 보기를 끄면 영상 영역만 숨겨요. 재생 중인 음악은 재생 상태를 유지해요. 화면 잠금이나 다른 앱으로 이동했을 때의 재생은 브라우저와 YouTube에 따라 달라질 수 있어요.'],
  ];
  const terms = query.trim().split(/\s+/).filter(Boolean);
  const matching = terms.length ? topics.filter(([title, body]) => terms.some((word) => `${title} ${body}`.includes(word))) : topics;
  const fragment = document.createDocumentFragment();
  for (const [title, body] of matching.length ? matching : topics) { const heading = document.createElement('h3'); heading.textContent = title; const paragraph = document.createElement('p'); paragraph.textContent = body; fragment.append(heading, paragraph); }
  $('help-content').replaceChildren(fragment); $('help-title').textContent = installOnly ? '홈 화면에 추가' : '사용 방법'; showDialog('help-dialog');
}
function hydratePet(snapshot) { ui.petSignature = JSON.stringify(snapshot); renderPetSettings(); }
function openPet() {
  $('pet-expanded').append($('pet-content')); showDialog('pet-dialog');
}
function rememberYouTubeReturn() {
  try { sessionStorage.setItem(returnQueryKey, $('query').value.trim().slice(0, 500)); } catch {}
}

function braveJaduAddress() {
  // Only the public app address is handed to Brave. No songs, chats or account data.
  const address = new URL('./', location.href);
  return address.href;
}
function openBraveGuide() {
  const address = braveJaduAddress();
  $('brave-address').value = address;
  $('brave-copy-status').hidden = true;
  $('brave-launch').href = `brave://open-url?url=${encodeURIComponent(address)}`;
  showDialog('brave-dialog');
}

let meowNoticeTimer=null,meowAttempt=0;
function meowNotice(message){
  clearTimeout(meowNoticeTimer);
  const notice=$('meow-status');notice.textContent=message;notice.hidden=!message;
  if(message)meowNoticeTimer=setTimeout(()=>{notice.hidden=true;},3500);
}
let headerJaduMotion=null;
function setupSimpleJaduMotion() {
  headerJaduMotion=setupJaduMotion({
    button:$('simple-jadu'),image:$('simple-jadu').querySelector('img'),sound:$('jadu-meow'),
    isPlaying:()=>ui.playing===true,getBpm:()=>ui.state?.pet.danceBpm||96,
    setBpm:value=>patch({pet:{...ui.state.pet,danceBpm:value}}),
    getPosition:()=>ui.current?Number(($('music-seek')||$('playback-seek'))?.value):NaN,
    getTrack:()=>ui.current?.id||''
  });
}

function setupMeow(){
  const sound=$('jadu-meow'),button=$('simple-jadu');
  button.addEventListener('click',()=>{
    if(!ui.state?.pet.soundEnabled){meowNotice('야옹 소리가 꺼져 있어요.');return;}
    const attempt=++meowAttempt;
    // Seeking before metadata can fail on iPhone. Never let it cancel the user's play gesture.
    try{if(sound.readyState>0)sound.currentTime=0;}catch{}
    sound.muted=false;
    sound.volume=ui.state.pet.volume>0?ui.state.pet.volume:0.35;
    meowNotice('야옹 준비 중…');
    try{
      const pending=sound.play();
      pending?.catch(error=>{if(attempt===meowAttempt&&error?.name!=='AbortError')meowNotice('소리가 안 나오면 자두를 한 번 더 눌러 주세요.');});
    }catch{meowNotice('야옹을 다시 눌러 주세요.');}
  });
  sound.addEventListener('playing',()=>{button.classList.add('is-meowing');meowNotice('야옹');});
  for(const type of ['ended','pause'])sound.addEventListener(type,()=>button.classList.remove('is-meowing'));
  sound.addEventListener('error',()=>{button.classList.remove('is-meowing');meowNotice('야옹 소리를 불러오지 못했어요. 다시 눌러 주세요.');});
  $('pet-sound').addEventListener('change',()=>{
    const enabled=$('pet-sound').checked;
    patch({pet:{...ui.state.pet,soundEnabled:enabled,volume:enabled&&ui.state.pet.volume<=0?0.35:ui.state.pet.volume}});
    if(!enabled){meowAttempt++;sound.pause();try{sound.currentTime=0;}catch{}meowNotice('야옹 소리 꺼짐');}
    else meowNotice('자두를 누르면 야옹해요.');
  });
}

function setupEvents() {
  for(const category of musicCategories){
    const button=document.createElement('button');button.type='button';button.className='recent-query';button.setAttribute('role','menuitem');button.textContent=category.label;
    button.addEventListener('click',()=>{closeMusicCategories();openPublicPlaylists(category);});$('music-category-menu').append(button);
  }
  $('music-category-open').addEventListener('click',()=>{if($('music-category-menu').hidden)openMusicCategories();else closeMusicCategories();});
  $('music-category-open').addEventListener('keydown',event=>{
    if(event.key==='ArrowDown'){event.preventDefault();openMusicCategories();$('music-category-menu').querySelector('button')?.focus();}
  });
  $('music-category-menu').addEventListener('keydown',event=>{
    const buttons=[...$('music-category-menu').querySelectorAll('button')],index=buttons.indexOf(document.activeElement);
    if(!['ArrowDown','ArrowUp','Home','End'].includes(event.key))return;
    event.preventDefault();buttons[event.key==='Home'?0:event.key==='End'?buttons.length-1:(index+(event.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length]?.focus();
  });
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!$('music-category-menu').hidden){event.preventDefault();closeMusicCategories(true);}});
  const outsideCategories=event=>{if(!$('music-category-menu').contains(event.target)&&!$('music-category-open').contains(event.target))closeMusicCategories();};
  document.addEventListener('pointerdown',outsideCategories);document.addEventListener('focusin',outsideCategories);
  window.addEventListener('resize',positionMusicCategories);window.addEventListener('scroll',positionMusicCategories,true);
  window.visualViewport?.addEventListener('resize',positionMusicCategories);window.visualViewport?.addEventListener('scroll',positionMusicCategories);
  $('shared-refresh').addEventListener('click',()=>openBrowseHome(ui.homeCategory));
  $('youtube-home').addEventListener('click', () => openBrowseHome('all'));
  for (const button of document.querySelectorAll('[data-browse-category]')) button.addEventListener('click', () => openBrowseHome(button.dataset.browseCategory));
  for (const id of ['youtube-account-settings', 'account-official']) $(id).addEventListener('click', rememberYouTubeReturn);
  $('search-form').addEventListener('submit', (event) => { event.preventDefault(); runSearch(); });
  for (const type of ['input', 'change', 'search', 'compositionend']) {
    $('query').addEventListener(type,()=>{if(ui.mode==='saved'&&!$('query').value.trim()){ui.savedQuery='';setSearchFeedback('');}render();});
    $('player-query').addEventListener(type, () => { $('query').value = $('player-query').value; render(); });
  }
  $('player-search-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    if (ui.searching) return;
    $('query').value = $('player-query').value;

    await runSearch($('player-query'));
    if (ui.mode === 'search' && window.matchMedia('(orientation: portrait), (max-width: 599px)').matches) {
      $('browse-pane').scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  });
  setupSearchRecent();
  $('chat-recent').addEventListener('click', () => openRecent('chat'));
  for (const id of ['play', 'player-play']) $(id).addEventListener('click', togglePlayback);
  $('list-heading').addEventListener('click',()=>{if(ui.mode==='search'&&ui.publicPlaylist&&ui.playlistBack)previousPlaylistResults();else if(ui.mode==='saved')reorderSavedList();});
  $('list-heading').addEventListener('keydown',event=>{if(!event.repeat&&['Enter',' '].includes(event.key)){event.preventDefault();$('list-heading').click();}});
  $('browse-title').addEventListener('click',()=>{if(ui.publicPlaylist&&ui.playlistBack)previousPlaylistResults();});
  $('browse-title').addEventListener('keydown',event=>{if(!event.repeat&&['Enter',' '].includes(event.key)&&ui.publicPlaylist&&ui.playlistBack){event.preventDefault();previousPlaylistResults();}});
  const seek=$('playback-seek');
  seek.addEventListener('input',()=>{
    progressDragging=true;
    const text=playbackTime(Number(seek.value))+' / '+playbackTime(Number(seek.max));
    seek.setAttribute('aria-valuetext',text);$('playback-time').textContent=text;
  });
  seek.addEventListener('change',()=>{
    progressDragging=false;
    if(player&&ui.current&&!seek.disabled){player.seek(Math.max(0,Math.min(Number(seek.value),Number(seek.max)-.05)));savePlayback(true);}
    renderPlaybackProgress();
  });
  for(const type of ['pointercancel','blur'])seek.addEventListener(type,()=>{progressDragging=false;renderPlaybackProgress();});
  for (const id of ['next', 'player-next']) $(id).addEventListener('click', () => moveInQueue(1));
  for(const id of ['previous','player-previous'])$(id).addEventListener('click',()=>moveInQueue(-1));
  $('player-back').addEventListener('click', () => navigateHistory(-1));
  $('player-forward').addEventListener('click', () => navigateHistory(1));
  for (const id of ['video-visible', 'settings-video']) $(id).addEventListener('change', (event) => setVisibility('videoVisible', event.target.checked));
  for (const id of ['list-visible', 'settings-list']) $(id).addEventListener('change', (event) => setVisibility('listVisible', event.target.checked));
  setupMeow(); setupSimpleJaduMotion();
  $('library-more').addEventListener('click', () => {closeDialog('settings-dialog');openTrackMenu([...ui.selected][0]);});
  for(const id of ['github-library-open','github-library-settings'])$(id).addEventListener('click',()=>{closeDialog('track-menu');closeDialog('settings-dialog');paintLibrarySync();showDialog('github-library-dialog');});
  $('github-library-connect').addEventListener('click',()=>{
    if(librarySyncState.signedIn){closeDialog('github-library-dialog');accountPanel.open();return;}
    librarySync?.connect().catch(error=>{$('github-library-message').textContent=readableError(error,'계정 연결을 확인해 주세요.');});
  });
  $('github-library-refresh').addEventListener('click',()=>librarySync?.refresh());
  $('github-library-save').addEventListener('click',()=>librarySync?.save());
  $('youtube-my-playlists').addEventListener('click', () => { closeDialog('track-menu'); accountPanel?.openLibrary(); });
  $('library-export').addEventListener('click', () => { closeDialog('track-menu'); $('export-data').click(); });
  $('library-import').addEventListener('click', () => { closeDialog('track-menu'); $('import-file').click(); });
  $('search-more').addEventListener('click',()=>loadMoreResults('search'));
  $('browse-more').addEventListener('click',()=>loadMoreResults(ui.browseSource==='home'?'home':'search'));
  for(const id of ['player-retry','library-player-retry']) $(id).addEventListener('click',()=>{if(ui.current){if(player.resume())setStatus('재생을 다시 요청했어요.', true);else playTrack(ui.current,{addHistory:false,useQueue:false,reload:true});}});
  $('show-browse').addEventListener('click', () => { ui.browse = true; render(); });
  $('show-current-video').addEventListener('click', () => { ui.browse = false; render(); });
  $('show-search-mode').addEventListener('click', () => { if(!commitSongRemovals())return; cancelMoreResults(); accountPanel?.cancelTracks(); ui.mode = 'search'; ui.selected.clear();setSearchFeedback('');render(); });
  $('show-saved-mode').addEventListener('click', () => openSavedLibrary());
  $('show-youtube-mode').addEventListener('click', () => { if (ui.youtubePlaylist) { ui.mode='youtube'; ui.selected.clear(); render(); } else accountPanel?.open(); });
  $('settings-open').addEventListener('click', () => showDialog('settings-dialog'));
  $('quality-open-player').addEventListener('click', () => {
    if (!ui.current) return;
    closeDialog('settings-dialog'); ui.browse = false;
    if (ui.state.settings.videoVisible === false) setVisibility('videoVisible', true); else render();
    $('player-pane').scrollIntoView({block:'start',behavior:'smooth'});
    setStatus('영상의 설정 → 화질에서 가장 낮은 화질을 선택해 주세요.');
  });
  for (const id of ['brave-guide-open', 'brave-open-toolbar']) $(id).addEventListener('click', () => { closeDialog('settings-dialog'); openBraveGuide(); });
  $('brave-launch').addEventListener('click', () => {
    if (ui.current) pauseMusic();
    // Requesting the native app is not evidence that Brave opened or its Shields are on.
  });
  $('brave-copy-address').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(braveJaduAddress()); $('brave-copy-status').textContent = '주소를 복사했어요. Brave 주소창에 붙여 넣어 주세요.'; }
    catch { $('brave-address').focus(); $('brave-address').select(); $('brave-copy-status').textContent = '표시된 주소를 길게 눌러 복사해 주세요.'; }
    $('brave-copy-status').hidden = false;
  });
  $('pet-open').addEventListener('click', openPet);
  $('pet-dialog').addEventListener('close', () => $('pet-home').append($('pet-content')));
  for (const button of document.querySelectorAll('[data-close]')) button.addEventListener('click', () => button.closest('dialog').close());
  $('confirm-cancel').addEventListener('click', () => finishConfirmation(false));
  $('confirm-action').addEventListener('click', () => finishConfirmation(true));
  $('confirm-dialog').addEventListener('cancel', (event) => { event.preventDefault(); finishConfirmation(false); });
  $('confirm-dialog').addEventListener('close', () => { if (ui.confirmResolve) finishConfirmation(false); });
  $('copy-address').addEventListener('click', async () => {
    const text = visibleTracks().filter((track) => ui.contextIDs.has(track.id)).map((track) => track.url).join('\n');
    try { await navigator.clipboard.writeText(text); closeDialog('track-menu'); toast('주소를 복사했어요.'); }
    catch { toast('주소를 복사하지 못했어요.'); }
  });
  $('open-youtube').addEventListener('click', () => {
    const track = visibleTracks().find((item) => ui.contextIDs.has(item.id));
    if (track && parseYouTubeURL(track.url)) window.open(track.url, '_blank', 'noopener,noreferrer');
    closeDialog('track-menu');
  });
  $('context-delete-list').addEventListener('click', () => deleteTracks(new Set(ui.contextIDs)));
  $('context-clear-list').addEventListener('click', () => deleteTracks(new Set(ui.state.tracks.map((track) => track.id)), true));
  for (const id of ['pet-size', 'pet-tone', 'pet-volume']) $(id).addEventListener('change', () => {
    pet?.setSettings({ soundEnabled: $('pet-sound').checked, size: $('pet-size').value, tone: $('pet-tone').value, volume: Number($('pet-volume').value) });
  });
  for (const button of document.querySelectorAll('[data-feed]')) button.addEventListener('click', () => pet?.feed(button.dataset.feed));
  for (const button of document.querySelectorAll('[data-touch]')) button.addEventListener('click', () => pet?.touch(button.dataset.touch));
  $('chat-text').addEventListener('input', () => { $('chat-send').disabled = !$('chat-text').value.trim(); });
  $('chat-form').addEventListener('submit', (event) => {
    event.preventDefault(); const text = $('chat-text').value.trim();
    if (!text || !pet) return;
    if (!addChat('user', text)) return; $('chat-text').value = ''; $('chat-send').disabled = true;
    try { pet.send(text); } catch (error) { $('pet-bubble').textContent = readableError(error, '조금만 있다가 다시 말해 줄래?'); }
  });
  $('help-open').addEventListener('click', () => showHelp());
  $('install-help').addEventListener('click', () => showHelp('', true));
  $('export-data').addEventListener('click', () => {
    try {
      const url = URL.createObjectURL(new Blob([store.exportData()], { type: 'application/json' }));
      const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'Jadu-playlist.json'; anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000); toast('저장 자료를 내보냈어요.');
    } catch (error) { toast(readableError(error, '저장 자료를 내보내지 못했어요.')); }
  });
  $('library-select').addEventListener('change',()=>{
    const id=$('library-select').value;
    if(id==='__new__'){$('library-select').value=ui.state.library.id;openCreateLibrary('current');return;}
    openSavedLibrary(id);
  });
  $('playlist-import-library').addEventListener('change',()=>{
    if($('playlist-import-library').value==='__new__'){$('playlist-import-library').value=ui.state.library.id;openCreateLibrary('import');}
    else updatePlaylistImportTarget();
  });
  $('library-name-form').addEventListener('submit',createNamedLibrary);
  $('context-move-library').addEventListener('click',openLibraryMove);
  $('library-move-form').addEventListener('submit',moveSelectedLibrary);
  $('library-move-target').addEventListener('change',()=>{
    const value=$('library-move-target').value;
    if(value==='__new__'){closeDialog('library-move-dialog');openCreateLibrary('move');}
    else $('library-move-submit').disabled=!value;
  });
  $('library-name-dialog').addEventListener('close',()=>{
    if(libraryCreateContext==='move'&&libraryMoveContext&&!$('library-move-dialog').open){renderMoveDestinations();showDialog('library-move-dialog');}
  });
  $('playlist-import-add').addEventListener('click', addIncomingPlaylist);
  $('playlist-import-dialog').addEventListener('close', () => { incomingPlaylist = null; });
  window.addEventListener('hashchange', () => { openIncomingPlaylist(); });
  $('import-data').addEventListener('click', () => $('import-file').click());
  $('import-file').addEventListener('change', async () => {
    const file = $('import-file').files?.[0]; $('import-file').value = '';
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) { toast('3MB 이하의 자두 저장 자료를 골라 주세요.'); return; }
    try {
      const text = await file.text();
      const incoming = JSON.parse(text);
      if (incoming?.format === 'jadu-track-list') { showPlaylistImport(parsePlaylistImport(incoming)); return; }
      if (!await confirmAction('저장 자료 가져오기', '가져온 자료로 현재 저장 목록과 설정을 바꿀까요? 필요한 자료는 먼저 내보내 주세요.', '가져오기')) return;
      await store.importData(text); ui.mode = 'saved'; ui.selected.clear(); render(); toast('저장 자료를 가져왔어요.');
    } catch (error) { toast(readableError(error, '올바른 자두 저장 자료인지 확인해 주세요.')); }
  });
}

async function start() {
  window.jaduStartupStep='화면 준비';
  if(carLayout){
    document.querySelector('.app').classList.add('car-layout');
    $('list-visible').closest('label').after(document.querySelector('.library-title-tools'));
    document.querySelector('#library>.pane-title').hidden=true;
    const videoLabel=$('video-visible').closest('label');videoLabel.lastChild.textContent='유튜브 보기';
    $('player-pane').setAttribute('aria-label','YouTube 동영상');
    $('settings-video').closest('label').firstChild.textContent='유튜브 보기';
  }
  window.jaduStartupStep='버튼 연결';
  setupEvents();
  installDiagnostics();
  $('app-exit').addEventListener('click',()=>exitPlayback(true));
  $('tracks').addEventListener('scroll',rememberListScroll,{passive:true});
  for(const type of ['wheel','touchmove'])$('tracks').addEventListener(type,pauseTrackFollow,{passive:true});
  $('tracks').addEventListener('pointerdown',event=>{if(event.target===$('tracks'))pauseTrackFollow();});
  $('tracks').addEventListener('keydown',event=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(event.key))pauseTrackFollow();});
  document.querySelector('.video-column').addEventListener('scroll',rememberListScroll,{passive:true});
  window.addEventListener('scroll',rememberListScroll,{passive:true});
  document.addEventListener('visibilitychange',()=>{savePlayback(true);if(!document.hidden){restoreListScroll();showCurrentTrack();player?.resumeAfterHide();}});
  window.addEventListener('pagehide',()=>{commitSongRemovals();savePlayback(true);});
  setInterval(()=>{if(player?.visible&&ui.current)player.updatePosition();},5000);
  window.addEventListener('pageshow',()=>{if(!document.hidden){restoreListScroll();showCurrentTrack();player?.resumeAfterHide();}});
  window.addEventListener('online',()=>{if(player?.wanted&&ui.current&&!ui.playing&&!ui.loading)player.resume();});
  window.jaduStartupStep='계정 화면 준비';
  accountPanel=createAccountPanel({
    onMessage:setStatus,
    onIdentityChange(){
      ui.youtubeTracks=[];ui.youtubePlaylist=null;
      if(ui.mode==='youtube'){ui.mode='saved';ui.selected.clear();}
      if(ui.browseSource==='youtube'){ui.browseSource='auto';ui.browse=true;}
      render();
    },
    onPlaylist({playlist,tracks,append}){
      cancelMoreResults();
      ui.searchController?.abort();ui.searchGeneration++;ui.searching=false;
      ui.homeController?.abort();ui.homeGeneration++;ui.homeLoading=false;
      ui.youtubePlaylist=playlist;
      ui.youtubeTracks=append?[...new Map([...ui.youtubeTracks,...tracks].map(track=>[track.id,track])).values()]:tracks;
      ui.mode='youtube';ui.browseSource='youtube';ui.browse=true;ui.selected=new Set();render();
    }
  });
  window.jaduStartupStep='재생기 준비';
  player = new YouTubePlayer({ mountEl: $('video-mount'),continuousAudio:false,audioOnly:false,fallbackAudio:true,preloadAudio:true,
    onReady() { renderTransport(); },
    onProgress(force){renderPlaybackProgress();savePlayback(force);},
    onPlay:playSelection,onPause:pauseMusic,onPrevious:()=>moveInQueue(-1),onNext:()=>moveInQueue(1),
    getNextTrack:after=>queuedTrack(1,after),getQueue:()=>ui.queue,
    onAdvance(track){const scroll=rememberListScroll();ui.current=ui.queue.find(item=>item.id===track.id)||track;ui.loading=false;ui.playing=true;ui.exited=false;render();restoreListScroll(scroll);showCurrentTrack();savePlayback(true);},
    onStop(){exitPlayback();},
    onStateChange({ playing, state, pending, track }) {
      ui.playing = playing === true;
      if(state===0)ui.ended=true;
      ui.loading = state === 3 || pending === true && !playing;
      if (track) rememberPlayerTrack(track);
      pet?.setMusicPlaying(ui.playing);
      renderTransport();
      if (ui.playing) {ui.exited=false;setStatus('재생 중이에요.', true);}
      savePlayback(true);
    },
    onEnded(track) {
      if (ui.exited||track?.kind === 'playlist') return false;
      const next=queuedTrack(1);
      diagnostics.record("queue.advance",{hasNext:Boolean(next),track:track?.id||""});
      if(next){playTrack(next,{useQueue:false});return true;}
      ui.playing=false;ui.loading=false;pet?.setMusicPlaying(false);renderTransport();
      setStatus('목록의 재생을 마쳤어요.',true);return false;
    },
    onError(message) { ui.playing = false; ui.loading = false; pet?.setMusicPlaying(false); setPlayerNotice(message,true,true); renderTransport(); setStatus(message, true); },
    onPlaybackHint(message,{retry}) { setPlayerNotice(message,retry); },
  });
  // Fetch controls alongside storage startup, without creating an empty video frame.
  const controlsReady=player.init();
  controlsReady.catch(()=>{});
  window.jaduStartupStep='저장자료 읽기';
  await store.init();
  ui.state = store.getState();
  window.jaduStartupStep='목록 표시';
  store.subscribe((state) => {
    ui.state = state || store.getState();
    const library=JSON.stringify([store.accountUID,ui.state.library.id]);
    if(library!==ui.pendingLibrary){ui.pendingRemovals.clear();ui.selected.clear();ui.orderMode='original';ui.randomOrder=[];ui.pendingLibrary=library;ui.renderedTracks='';}
    render();
    if (JSON.stringify(ui.state.pet) !== ui.petSignature) hydratePet(ui.state.pet);
  });
  // Device-write errors take priority over GitHub synchronization status.
  store.subscribeAccount?.((status) => {
    const failed = status?.sync === 'error';
    ui.storageError = store.sessionOnly?'차량 저장공간 접근 차단 · 현재 탭에 임시 보관 중이에요.':failed ? readableError({ message: status.message }, '기기 저장 상태를 확인해 주세요.') : '';
    paintStatus();paintLibrarySync();
  });
  render(); setStatus('YouTube 주소를 넣거나 노래를 검색해 보세요.');
  // 기기 설정으로 먼저 표시하고, 계정 연결은 아래에서 계속한다.
  document.querySelector('.app').hidden=false;window.dispatchEvent(new Event('jadu-ready'));
  if (new URLSearchParams(location.search).get('brave') === '1') {
    openBraveGuide();
    const current = new URL(location.href); current.searchParams.delete('brave');
    history.replaceState(history.state, '', current.href);
  }
  let previousQuery = '';
  try { previousQuery = sessionStorage.getItem(returnQueryKey) || ''; sessionStorage.removeItem(returnQueryKey); } catch {}
  const hasIncomingPlaylist = await openIncomingPlaylist();
  if (!hasIncomingPlaylist && previousQuery) { $('query').value = previousQuery;ui.mode='search';runSearch(); }
  else if (!hasIncomingPlaylist) openBrowseHome('all');
  if(!hasIncomingPlaylist&&!previousQuery)await restorePlayback();
  setupSharing({openAccount:()=>accountPanel.open(),getSaved:()=>ui.state?.tracks||[],onMessage:setStatus,onIdentityChange(){
    if(sharedSections[ui.homeCategory]||ui.sharedResults){ui.homeController?.abort();ui.homeGeneration++;cancelMoreResults();ui.homeResults=[];ui.homePage=null;ui.searchPage=null;ui.homeLoading=false;ui.homeError='계정을 확인한 뒤 새로고침해 주세요.';ui.queue=[];ui.results=[];ui.sharedResults=false;ui.selected.clear();ui.renderedBrowse='';render();}
  }});
  librarySync=createLibrarySync({store,onAccountChange:()=>{if(playbackKey!==store.key+':flow37-playback'){openSavedLibrary();restorePlayback(!hasIncomingPlaylist&&!previousQuery);}},onStatus(state){librarySyncState=state;paintLibrarySync();}});
  accountPanel.init();

  // Preload only the control script. The actual video iframe is created by the song click.
  controlsReady.catch(() => setStatus('영상 연결을 준비하지 못했어요. 재생할 때 다시 시도해 주세요.'));
  if ('serviceWorker' in navigator && location.protocol !== 'file:' && !location.pathname.includes('/web2/')) {
    navigator.serviceWorker.register('./sw.js?v=20261105-app17', { updateViaCache: 'none' }).catch(() => { /* The online app remains usable. */ });
  }
}
start().catch((error) => { window.dispatchEvent(new CustomEvent('jadu-start-failed',{detail:String(error?.name||'Error')+': '+String(error?.message||'시작 오류')})); setStatus(readableError(error, '자두를 시작하지 못했어요. 새로 고침해 주세요.')); $('pet-bubble').textContent = '잠깐, 다시 불러와 줄래?'; });
