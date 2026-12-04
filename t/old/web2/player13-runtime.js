import {JaduStore,STORAGE_KEY} from '../store.js?v=20261105-app17';
import {subscribeAuth,getAuthStatus,getIdentityToken,openGoogleLogin} from '../auth.js?v=20261105-shared12b';
import {checkLibraryDocument,libraryPatch} from '../library-data.js';
const PREFIX='jadu-player13:';
export class Web2Store extends JaduStore {
  constructor(){
    const native=globalThis.localStorage;
    const storage={
      getItem(key){
        const own=native.getItem(PREFIX+key);if(own!==null)return own;
        if(key===STORAGE_KEY||key.startsWith(STORAGE_KEY+':account:')&&!key.endsWith(':playback')){
          const original=native.getItem('jadu-web2:'+key)||native.getItem(key);
          if(original!==null){native.setItem(PREFIX+key,original);return original;}
        }
        return null;
      },
      setItem(key,value){native.setItem(PREFIX+key,value);},removeItem(key){native.removeItem(PREFIX+key);}
    };
    super({storage});
    this.storageChanged=event=>{if(event.key===PREFIX+this.key&&event.newValue!==event.oldValue){this._read();this._emit();}};
  }
}
export function createWeb2LibrarySync({store,onStatus,onAccountChange}){
  let uid=null,epoch=0,busy=false,auth=getAuthStatus();
  const importedKey=()=> 'trial-imported:'+uid;
  function notify(message='시험본 변경은 이 기기에만 저장해요.'){
    onStatus?.({signedIn:Boolean(uid),busy:busy||auth.initializing||auth.busy,label:'시험본 · 기기에 저장',
      account:auth.user?.name||auth.user?.email||'',message});
  }
  async function pull(explicit=false){
    if(!uid){notify('Google 계정을 연결하면 원본 보관함을 한 번 복사해요.');return;}
    if(busy)return;
    if(explicit&&!confirm('원본 보관함을 다시 복사할까요? 이 시험본의 보관함은 원본 내용으로 바뀌어요.'))return;
    const generation=epoch;busy=true;notify('원본 보관함을 시험본으로 복사하고 있어요.');
    try{
      const token=await getIdentityToken();if(!token)throw Error('계정을 연결해 주세요.');
      const response=await fetch('https://jadu-music-search-20261105.kangjae17.chatgpt.site/api/library-web2',
        {method:'GET',credentials:'omit',cache:'no-store',headers:{Authorization:'Bearer '+token}});
      if(!response.ok)throw Error('원본 보관함을 불러오지 못했어요. 이 기기의 복사본은 유지해요.');
      const data=await response.json();if(generation!==epoch)return;
      const document=checkLibraryDocument(data.document);store.patch(libraryPatch(document,store.getState()));
      store.storage.setItem(importedKey(),'1');notify('원본 보관함을 복사했어요. 시험본의 변경은 이 기기에만 저장해요.');
    }catch(error){if(generation===epoch)notify(error.message);}
    finally{if(generation===epoch){busy=false;notify();}}
  }
  const unsubscribe=subscribeAuth(state=>{
    auth=state;if(state.initializing){notify();return;}
    const next=state.user?.uid||'';
    if(next===uid){notify();return;}
    uid=next;epoch++;busy=false;store.selectAccount(uid);onAccountChange?.();notify();
    if(uid&&!store.storage.getItem(importedKey()))pull();
  });
  return {refresh:()=>pull(true),save:()=>notify('시험본은 이미 이 기기에 저장되어 있어요. 원본에는 올리지 않아요.'),
    connect:()=>openGoogleLogin(),destroy(){epoch++;unsubscribe();}};
}
