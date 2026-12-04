import {subscribeAuth,getAuthStatus,getIdentityToken,openGoogleLogin} from './auth.js?v=20261105-shared12b';
import {libraryDocument,checkLibraryDocument,emptyLibraryDocument,sameLibraries,libraryPatch,mergeLibraries} from './library-data.js';
const defaultIdentity={subscribeAuth,getAuthStatus,getIdentityToken,openGoogleLogin};
const libraryEndpoint='https://jadu-music-search-20261105.kangjae17.chatgpt.site/api/library';
export function createLibrarySync({store,onStatus,onAccountChange=()=>{},identity=defaultIdentity,storage=store.storage,fetchImpl=fetch,endpoint=libraryEndpoint,delay=1500,events=globalThis}){
  let uid=null,epoch=0,base=emptyLibraryDocument(),revision=null,loaded=false,busy=false,muted=false,timer,controller;
  let pending=false,pendingPull=false,lastLocal='',authState=identity.getAuthStatus(),phase='local',message='Google 계정으로 연결하면 다른 브라우저에서도 같은 보관함을 불러와요.';
  const cacheKey=()=> 'jadu:github-library:'+encodeURIComponent(uid);
  function notify(next=phase,text=message){phase=next;message=text;onStatus?.({phase,message,signedIn:Boolean(uid),busy:busy||authState.busy||authState.initializing,account:authState.user?.name||authState.user?.email||'',label:{local:'이 기기에 저장',loading:'GitHub 불러오는 중',saving:'GitHub 저장 중',saved:'GitHub에 저장됨',error:'GitHub 연결 확인'}[phase]||'이 기기에 저장'});}
  function active(version){if(version!==epoch||identity.getAuthStatus().user?.uid!==uid){const error=new Error('계정이 바뀌었어요.');error.name='AbortError';throw error;}}
  function apply(document){muted=true;try{store.patch(libraryPatch(document,store.getState()));lastLocal=JSON.stringify(libraryDocument(store.getState()));}finally{muted=false;}}
  function remember(){storage.setItem(cacheKey(),JSON.stringify({revision,document:base}));}
  async function request(version,{body}={}){
    const token=await identity.getIdentityToken();active(version);
    if(!token)throw new Error('Google 계정으로 연결해 주세요.');
    const requestController=controller,timeout=setTimeout(()=>requestController.abort(),20000);
    try{
      const response=await fetchImpl(endpoint,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+token,...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:requestController.signal});
      const data=await response.json();active(version);
      if(!response.ok){const error=new Error(data.message||'GitHub 보관함에 연결하지 못했어요.');error.code=data.error;throw error;}
      if(data.revision!==null&&!/^[a-f0-9]{40}$/.test(data.revision||''))throw new Error('GitHub 저장 정보를 확인해 주세요.');
      return {...data,document:checkLibraryDocument(data.document)};
    }finally{clearTimeout(timeout);}
  }
  function schedule(pull=false){pendingPull||=pull;clearTimeout(timer);timer=setTimeout(()=>{const refresh=pendingPull;pendingPull=false;syncNow({pull:refresh});},delay);}
  async function syncNow({pull=false}={}){
    clearTimeout(timer);
    if(!uid){notify('local','Google 계정으로 연결하면 보관함을 GitHub에 저장해요.');return;}
    if(busy){pending=true;pendingPull||=pull;return;}
    const version=epoch;busy=true;pending=false;controller=new AbortController();let failed=false;
    try{
      if(store.readBlocked)throw new Error('기기 저장 자료를 먼저 확인해 주세요. 원문은 보존했어요.');
      if(!loaded||pull){
        notify('loading','GitHub에서 내 보관함을 불러오고 있어요.');
        const remote=await request(version);
        apply(mergeLibraries(remote.exists===false?emptyLibraryDocument():base,libraryDocument(store.getState()),remote.document));
        base=remote.document;revision=remote.revision;loaded=true;remember();
      }
      let sent=libraryDocument(store.getState()),before=base;
      if(!sameLibraries(sent,base)){
        notify('saving','GitHub에 내 보관함을 저장하고 있어요.');
        let result;
        try{result=await request(version,{body:{revision,document:sent}});}
        catch(error){
          if(error.code!=='library_conflict')throw error;
          const remote=await request(version);
          apply(mergeLibraries(remote.exists===false?emptyLibraryDocument():before,libraryDocument(store.getState()),remote.document));
          base=remote.document;revision=remote.revision;sent=libraryDocument(store.getState());
          result=sameLibraries(sent,base)?remote:await request(version,{body:{revision,document:sent}});
        }
        const current=libraryDocument(store.getState());base=result.document;revision=result.revision;
        const combined=mergeLibraries(sent,current,base);apply(combined);remember();pending=!sameLibraries(combined,base);
      }
      notify(pending?'saving':'saved',pending?'새로 바뀐 곡도 이어서 저장할게요.':'내 보관함을 GitHub에 저장했어요. 같은 Google 계정으로 이어서 사용할 수 있어요.');
    }catch(error){
      failed=true;
      if(version===epoch)notify('error',error.name==='AbortError'?'연결이 늦어졌어요. 기기에 저장한 곡은 유지했어요.':/[가-힣]/.test(error.message||'')?error.message:'GitHub에 연결하지 못했어요. 기기에 저장한 곡은 유지했어요.');
    }finally{if(version===epoch){busy=false;notify();if(pending&&!failed)schedule(pendingPull);}}
  }
  function accountChanged(state){
    authState=state;
    if(state.initializing){notify();return;}
    const next=state.user?.uid||'';
    if(next===uid){notify();return;}
    epoch++;controller?.abort();clearTimeout(timer);uid=next;busy=false;pending=false;pendingPull=false;loaded=false;base=emptyLibraryDocument();revision=null;
    try{
      muted=true;store.selectAccount(uid);lastLocal=JSON.stringify(libraryDocument(store.getState()));
      if(uid){const cached=storage.getItem(cacheKey());if(cached){const saved=JSON.parse(cached);base=checkLibraryDocument(saved.document);revision=saved.revision;}}
    }catch(error){notify('error',/[가-힣]/.test(error.message||'')?error.message:'기기의 계정별 보관함을 확인해 주세요.');return;}
    finally{muted=false;}
    onAccountChange();
    if(uid)syncNow({pull:true});else notify('local','Google 계정으로 연결하면 다른 브라우저에서도 같은 보관함을 불러와요.');
  }
  const stopStore=store.subscribe(state=>{if(muted||!uid)return;const next=JSON.stringify(libraryDocument(state));if(next===lastLocal)return;lastLocal=next;notify('saving','기기에 저장했어요. GitHub에도 저장할게요.');schedule();});
  const stopAuth=identity.subscribeAuth(accountChanged),online=()=>{if(uid)syncNow({pull:true});};events.addEventListener?.('online',online);
  return {refresh:()=>syncNow({pull:true}),save:()=>syncNow(),connect:()=>identity.openGoogleLogin(),destroy(){epoch++;controller?.abort();clearTimeout(timer);stopStore();stopAuth();events.removeEventListener?.('online',online);}};
}
