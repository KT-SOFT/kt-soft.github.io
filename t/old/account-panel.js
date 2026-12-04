import {initAuth,getAuthStatus,subscribeAuth,openGoogleLogin,logout,youtubeLibraryEnabled} from './auth.js?v=20261105-shared12b';
import {getYouTubeLibrary,getYouTubePlaylist} from './youtube-account.js?v=20261105-shared12b';

const $=id=>document.getElementById(id);
function avatar(value){try{const u=new URL(value);return u.protocol==='https:'&&/(^|\.)googleusercontent\.com$|(^|\.)ggpht\.com$/.test(u.hostname)?u.href:'';}catch{return '';}}
export function createAccountPanel({onPlaylist,onIdentityChange,onMessage}){
  let account=getAuthStatus(),uid=null,channel=null,playlists=[],pageToken='',activePlaylist=null,trackToken='';
  let libraryLoading=false,tracksLoading=false,connecting=false,autoLoaded=false,trackViewActive=false,error='',libraryController,trackController,libraryEpoch=0,trackEpoch=0;
  function message(value){error=value||'';render();}
  function cancelTracks(){trackEpoch++;trackController?.abort();tracksLoading=false;}
  function render(){
    const fresh=getAuthStatus();account={...account,...fresh};
    const name=channel?.name||account.user?.name||account.user?.email||'';
    $('youtube-account-label').textContent=account.signedIn?(name||'내 계정'):'로그인';
    $('youtube-account').title=account.signedIn?(youtubeLibraryEnabled?(account.youtubeAuthorized?'유튜브 목록 연결됨':'Google 로그인됨 · 유튜브 목록 연결 확인'):'Google 로그인됨'):(youtubeLibraryEnabled?'Google 계정으로 유튜브 목록 연결':'Google 계정으로 로그인');
    const picture=avatar(channel?.image||account.user?.photoURL||'');
    for(const id of ['youtube-account-avatar','account-avatar']){$(id).hidden=!picture;if(picture)$(id).src=picture;else $(id).removeAttribute('src');}
    $('youtube-account-icon').hidden=Boolean(picture);
    $('account-title').textContent=youtubeLibraryEnabled?'유튜브 계정 · 개인 시험':'계정';
    $('account-name').textContent=account.signedIn?(name||'로그인한 계정'):(youtubeLibraryEnabled?'유튜브 계정 연결':'Google 로그인');
    $('account-note').textContent=youtubeLibraryEnabled?'내 유튜브 목록은 읽기만 해요. 저장곡은 내 GitHub 보관함에 이어서 보관해요.':'Google 로그인으로 내 GitHub 보관함을 불러오고 저장해요. 유튜브 공식 화면의 로그인과 재생기 상태는 별도로 관리돼요.';
    $('account-lists-heading').hidden=!youtubeLibraryEnabled;$('account-playlists').hidden=!youtubeLibraryEnabled;
    $('account-status').textContent=account.initializing?'계정 상태를 확인하고 있어요.':account.signedIn?(!youtubeLibraryEnabled?'로그인을 기억하고 있어요.':account.youtubeAuthorized?'유튜브 목록을 읽을 수 있어요. 로그인은 이 기기에 기억해요.':'로그인을 기억하고 있어요. 내 목록을 보려면 연결하기를 눌러 주세요.'):(youtubeLibraryEnabled?'Google 공식 창에서 로그인하고 YouTube 계정 보기 권한을 허용해 주세요.':'Google 공식 창에서 로그인할 수 있어요.');
    $('account-connect').textContent=(account.busy||connecting)?'연결 중…':account.signedIn?(youtubeLibraryEnabled?'유튜브 연결하기':'로그인 확인'):(youtubeLibraryEnabled?'Google로 연결하기':'Google로 로그인');
    $('account-connect').hidden=!youtubeLibraryEnabled&&account.signedIn&&!account.busy;
    $('account-connect').disabled=account.initializing||account.busy||connecting;
    $('account-cancel').hidden=!(account.busy||connecting);
    $('account-change').hidden=!account.signedIn;$('account-logout').hidden=!account.signedIn;
    $('account-change').disabled=account.busy||connecting;$('account-logout').disabled=account.busy||connecting;
    $('account-refresh').disabled=!youtubeLibraryEnabled||!account.signedIn||account.busy||libraryLoading;
    $('account-more').hidden=!youtubeLibraryEnabled||!pageToken;$('account-more').disabled=libraryLoading;
    $('youtube-tracks-more').hidden=!trackViewActive||!trackToken||!activePlaylist;$('youtube-tracks-more').disabled=tracksLoading;
    $('account-message').textContent=error||(libraryLoading?'내 재생목록을 불러오고 있어요…':account.signedIn&&!playlists.length&&account.youtubeAuthorized?'내 계정에 만든 재생목록이 없어요.':'');
    $('account-playlists').setAttribute('aria-busy',String(libraryLoading));
    $('show-youtube-mode').hidden=!youtubeLibraryEnabled||!account.signedIn;
    const fragment=document.createDocumentFragment();
    for(const item of playlists){
      const button=document.createElement('button');button.type='button';button.className='account-playlist';button.setAttribute('aria-label',item.title+' 목록 열기');
      if(item.image){const img=document.createElement('img');img.src=item.image;img.alt='';img.loading='lazy';img.referrerPolicy='no-referrer';button.append(img);}
      const info=document.createElement('span'),title=document.createElement('strong'),meta=document.createElement('small');
      title.textContent=item.title;meta.textContent=[item.count===null?'':item.count+'개',item.privacy==='private'?'비공개':item.privacy==='unlisted'?'일부 공개':''].filter(Boolean).join(' · ');
      info.append(title,meta);button.append(info);button.disabled=tracksLoading;
      button.addEventListener('click',()=>loadPlaylist(item));fragment.append(button);
    }
    $('account-playlists').replaceChildren(fragment);
  }
  async function refreshLibrary(more=false){
    if(!youtubeLibraryEnabled)return;
    account=getAuthStatus();
    if(!account.youtubeAccessAvailable){message('내 재생목록을 보려면 연결하기를 눌러 주세요.');return;}
    if(libraryLoading)return;
    libraryController?.abort();libraryController=new AbortController();const epoch=++libraryEpoch,requestUID=account.user?.uid;
    libraryLoading=true;error='';render();
    try{
      const result=await getYouTubeLibrary({signal:libraryController.signal,pageToken:more?pageToken:'',withChannel:!more});
      if(epoch!==libraryEpoch||getAuthStatus().user?.uid!==requestUID)return;
      if(result.channel)channel=result.channel;
      const all=more?[...playlists,...result.playlists]:result.playlists;
      playlists=[...new Map(all.map(item=>[item.id,item])).values()];pageToken=result.nextPageToken;
    }catch(reason){if(reason?.name!=='AbortError'&&epoch===libraryEpoch)error=reason.message||'내 목록을 불러오지 못했어요.';}
    finally{if(epoch===libraryEpoch){libraryLoading=false;render();}}
  }
  async function loadPlaylist(item,append=false){
    if(!youtubeLibraryEnabled)return;
    account=getAuthStatus();
    if(!account.youtubeAccessAvailable){message('유튜브 연결을 갱신한 뒤 목록을 다시 눌러 주세요.');if(!$('account-dialog').open)$('account-dialog').showModal();return;}
    cancelTracks();trackController=new AbortController();const epoch=trackEpoch,requestUID=account.user?.uid;
    tracksLoading=true;error='';render();onMessage?.('유튜브 목록을 불러오고 있어요…');
    try{
      const result=await getYouTubePlaylist(item.id,{signal:trackController.signal,pageToken:append?trackToken:''});
      if(epoch!==trackEpoch||getAuthStatus().user?.uid!==requestUID)return;
      activePlaylist=item;trackToken=result.nextPageToken;
      onPlaylist?.({playlist:item,tracks:result.tracks,append,hasMore:Boolean(trackToken)});
      if($('account-dialog').open)$('account-dialog').close();
      onMessage?.(result.unavailable?'재생할 수 없는 일부 동영상은 제외했어요.':'곡 제목을 누르면 바로 재생돼요.');
    }catch(reason){if(reason?.name!=='AbortError'&&epoch===trackEpoch){error=reason.message||'유튜브 목록을 불러오지 못했어요.';onMessage?.(error);}}
    finally{if(epoch===trackEpoch){tracksLoading=false;render();}}
  }
  function open(){
    account=getAuthStatus();error='';render();if(!$('account-dialog').open)$('account-dialog').showModal();
    if(youtubeLibraryEnabled&&account.youtubeAccessAvailable&&!playlists.length&&!libraryLoading)refreshLibrary();
  }
  async function connect(switchAccount=false){
    if(connecting)return;
    connecting=true;error='';render();
    try{
      await openGoogleLogin({switchAccount});
      libraryEpoch++;libraryController?.abort();libraryLoading=false;playlists=[];pageToken='';channel=null;
      autoLoaded=true;if(youtubeLibraryEnabled)await refreshLibrary();
    }catch(reason){error=reason.message||'계정 연결을 완료하지 못했어요.';if(/준비/.test(error))initAuth().catch(()=>{});}
    finally{connecting=false;render();}
  }
  for(const id of ['youtube-account','youtube-account-toolbar'])$(id).addEventListener('click',open);
  $('account-cancel').addEventListener('click',()=>location.reload());
  $('account-connect').addEventListener('click',()=>connect());$('account-change').addEventListener('click',()=>connect(true));
  $('account-logout').addEventListener('click',async()=>{cancelTracks();libraryController?.abort();try{await logout();}catch{message('로그아웃을 완료하지 못했어요. 다시 눌러 주세요.');}});
  $('account-refresh').addEventListener('click',()=>refreshLibrary());$('account-more').addEventListener('click',()=>refreshLibrary(true));
  $('youtube-tracks-more').addEventListener('click',()=>{if(activePlaylist)loadPlaylist(activePlaylist,true);});
  const unsubscribe=subscribeAuth(next=>{
    const nextUID=next.user?.uid||null;
    if(nextUID!==uid){
      uid=nextUID;libraryEpoch++;libraryController?.abort();cancelTracks();libraryLoading=false;
      channel=null;playlists=[];pageToken='';activePlaylist=null;trackToken='';error='';autoLoaded=false;onIdentityChange?.();
    }
    account=next;render();
    if(!next.youtubeAccessAvailable)autoLoaded=false;
    if(youtubeLibraryEnabled&&next.youtubeAccessAvailable&&!connecting&&!autoLoaded){autoLoaded=true;refreshLibrary();}
  });
  render();
  function openLibrary(){if(youtubeLibraryEnabled)open();else $('account-official').click();}
  return {open,openLibrary,cancelTracks,setTrackViewActive(active){trackViewActive=Boolean(active);$('youtube-tracks-more').hidden=!trackViewActive||!trackToken||!activePlaylist;$('youtube-tracks-more').disabled=tracksLoading;},init:()=>initAuth().catch(reason=>message(reason.message)),destroy:()=>{unsubscribe();libraryController?.abort();cancelTracks();}};
}