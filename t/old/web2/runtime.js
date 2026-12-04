import {JaduStore,STORAGE_KEY} from '../store.js?v=20261105-app17';
import {createLibrarySync} from '../library-sync.js?v=20261107-app29';
const prefix='jadu-web2:';
export class Web2Store extends JaduStore {
  constructor(){
    let native;try{native=globalThis.localStorage}catch{}
    const storage={
      getItem(key){const own=native.getItem(prefix+key);if(own!==null)return own;const original=native.getItem(key);if(original!==null)native.setItem(prefix+key,original);return original},
      setItem(key,value){native.setItem(prefix+key,value)},removeItem(key){native.removeItem(prefix+key)}
    };
    super({storage});
    this.storageChanged=event=>{if(event.key===prefix+this.key&&event.newValue!==event.oldValue){this._read();this._emit()}};
  }
  async init(){
    const fresh=this.storage.getItem(this.key)===null;await super.init();
    if(fresh)this.patch({settings:{videoVisible:false}});return this.getState();
  }
  selectAccount(uid=''){
    const key=uid?STORAGE_KEY+':account:'+encodeURIComponent(uid):STORAGE_KEY;
    const fresh=this.storage.getItem(key)===null;const state=super.selectAccount(uid);
    return fresh?this.patch({settings:{videoVisible:false}}):state;
  }
}
export function createWeb2LibrarySync(options){
  async function copyFirst(input,request){
    const response=await fetch(input,request);
    if(request.method!=='GET'||!response.ok)return response;
    const data=await response.clone().json();
    if(!data.copyRequired)return response;
    const created=await fetch(input,{...request,method:'POST',headers:{...request.headers,'Content-Type':'application/json'},body:JSON.stringify({revision:null,document:data.document})});
    if(created.status===409)return fetch(input,request);
    return created;
  }
  return createLibrarySync({...options,endpoint:'https://jadu-music-search-20261105.kangjae17.chatgpt.site/api/library-web2',fetchImpl:copyFirst});
}