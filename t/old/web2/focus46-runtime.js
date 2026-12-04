// 목차: 1. 원래 저장공간 또는 임시 메모리 2. 시험본 보관함 분리 3. 저장 이벤트
import {JaduStore,STORAGE_KEY,defaultState} from '../store.js?v=20261105-app17';
export {createWeb2LibrarySync} from './player13-runtime.js';
const PREFIX='jadu-focus46:';
export class Web2Store extends JaduStore{
  constructor(){
    // 저장공간 접근이 거부된 경우에만 현재 화면 안에서 임시로 사용한다.
    let native,sessionOnly=false;
    try{native=globalThis.localStorage;}
    catch(error){
      if(error?.name!=='SecurityError')throw error;
      sessionOnly=true;
      let entries=new Map(),historyAllowed=true;
      try{if(Array.isArray(history.state?.jaduFocus46))entries=new Map(history.state.jaduFocus46);}
      catch{historyAllowed=false;}
      const remember=()=>{
        if(!historyAllowed)return;
        try{history.replaceState({...history.state,jaduFocus46:[...entries]},'');}
        catch{historyAllowed=false;}
      };
      native={getItem:key=>entries.get(key)??null,
        setItem(key,value){entries.set(key,String(value));remember();},
        removeItem(key){entries.delete(key);remember();}};
      if(!entries.size){
        const initial=defaultState();initial.settings.videoVisible=false;
        native.setItem(PREFIX+STORAGE_KEY,JSON.stringify({state:initial}));
      }
    }
    const storage={
      getItem(key){
        const own=native.getItem(PREFIX+key);if(own!==null)return own;
        if(key===STORAGE_KEY||key.startsWith(STORAGE_KEY+':account:')&&!key.endsWith(':playback')){
          const original=native.getItem('jadu-player13:'+key)||native.getItem('jadu-web2:'+key)||native.getItem(key);
          if(original!==null){native.setItem(PREFIX+key,original);return original;}
        }
        return null;
      },
      setItem(key,value){native.setItem(PREFIX+key,value);},
      removeItem(key){native.removeItem(PREFIX+key);}
    };
    super({storage});
    this.sessionOnly=sessionOnly;
    this.storageChanged=event=>{if(event.key===PREFIX+this.key&&event.newValue!==event.oldValue){this._read();this._emit();}};
  }
}
