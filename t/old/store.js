import {parseYouTubeURL} from "./music.js?v=20261105-shared12b";

export const STORAGE_KEY = "jadu-web:v1:guest";
const FIELDS = ["tracks","recent","settings","pet","chats","library","otherLibraries"];
const clone = value=>JSON.parse(JSON.stringify(value));
const isRecord = value=>value!==null && typeof value==="object" && !Array.isArray(value);
const text = (value,limit)=>typeof value==="string"
  ? value.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g,"").slice(0,limit) : "";
function sanitizeTracks(items) {
  if (!Array.isArray(items) || items.length > 500) throw new Error("한 보관함에는 500곡까지 보관할 수 있어요.");
  const tracks=[],seen=new Set();
  for (const item of items) {
    const parsed=isRecord(item) && parseYouTubeURL(item.url);
    if (!parsed || typeof item.title!=="string" || typeof item.author!=="string")
      throw new Error("올바른 YouTube 저장곡 자료가 아니에요.");
    if (seen.has(parsed.id)) continue;
    seen.add(parsed.id);
    parsed.title=text(item.title,300).trim()||parsed.title;
    parsed.author=text(item.author,200).trim();
    parsed.addedAt=Number.isFinite(Date.parse(item.addedAt))?new Date(item.addedAt).toISOString():new Date().toISOString();
    tracks.push(parsed);
  }
  return tracks;
}
function sanitizeLibrary(value) {
  if (!isRecord(value) || typeof value.id!=="string" || !/^[A-Za-z0-9_-]{1,80}$/.test(value.id) ||
      typeof value.name!=="string" || !text(value.name,40).trim())
    throw new Error("보관함 이름을 확인해 주세요.");
  return {id:value.id,name:text(value.name,40).trim()};
}

export function defaultState() {
  return {version:1,tracks:[],recent:[],settings:{videoVisible:true,listVisible:true},
    pet:{version:1,mealCount:50,treatCount:50,soundEnabled:true,volume:0.35,
      danceBpm:96,size:"medium",tone:"friend",mood:"neutral",activeFeed:null},
    chats:[],library:{id:"default",name:"기본 보관함"},otherLibraries:[],updatedAt:0};
}
export function sanitizeState(input) {
  if (!isRecord(input) || ![1,2].includes(input.version)) throw new Error("지원하지 않는 자두 저장 자료예요.");
  if (!Array.isArray(input.tracks) || input.tracks.length>500 ||
      !Array.isArray(input.recent) || input.recent.length>10 ||
      !Array.isArray(input.chats) || input.chats.length>100 ||
      !isRecord(input.settings) || !isRecord(input.pet))
    throw new Error("자두 저장 자료의 항목을 확인해 주세요.");
  const pet=input.pet;
  if (pet.version!==1 ||
      !["mealCount","treatCount"].every(key=>Number.isSafeInteger(pet[key]) && pet[key]>=0 && pet[key]<=1000000) ||
      typeof pet.soundEnabled!=="boolean" || !Number.isFinite(pet.volume) || pet.volume<0 || pet.volume>1 ||
      !["small","medium","large"].includes(pet.size) ||
      !["friend","prickly","affectionate","calm"].includes(pet.tone) ||
      !["neutral","happy","annoyed","sleepy"].includes(pet.mood))
    throw new Error("자두 먹이 수량이나 설정이 올바르지 않아요. 기존 자료는 유지했어요.");
  if (typeof input.settings.videoVisible!=="boolean" || typeof input.settings.listVisible!=="boolean")
    throw new Error("자두 화면 설정이 올바르지 않아요.");
  const result=defaultState();
  result.tracks=sanitizeTracks(input.tracks);
  result.library=input.library===undefined?result.library:sanitizeLibrary(input.library);
  const others=input.otherLibraries===undefined?[]:input.otherLibraries;
  if(!Array.isArray(others)||others.length>49)throw new Error("보관함 자료를 확인해 주세요.");
  const libraryIDs=new Set([result.library.id]);
  for(const item of others){
    const library=sanitizeLibrary(item);
    if(libraryIDs.has(library.id))throw new Error("보관함 번호가 중복되어 있어요. 기존 자료를 유지했어요.");
    libraryIDs.add(library.id);
    result.otherLibraries.push({...library,tracks:sanitizeTracks(item.tracks)});
  }
  if (!input.recent.every(value=>typeof value==="string")) throw new Error("최근 검색어 자료가 올바르지 않아요.");
  result.recent=[...new Set(input.recent.map(value=>text(value,200).trim()).filter(Boolean))];
  result.settings={videoVisible:input.settings.videoVisible,listVisible:input.settings.listVisible};
  if (!result.settings.videoVisible && !result.settings.listVisible) result.settings.listVisible=true;
  result.pet={version:1,mealCount:pet.mealCount,treatCount:pet.treatCount,
    soundEnabled:pet.soundEnabled,volume:pet.volume,danceBpm:Number.isFinite(pet.danceBpm)?Math.max(60,Math.min(180,Math.round(pet.danceBpm))):96,size:pet.size,tone:pet.tone,mood:pet.mood,activeFeed:null};
  const feed=pet.activeFeed, now=Date.now();
  if (feed!=null) {
    if (!isRecord(feed) || !["treat","meal","water"].includes(feed.kind) ||
        !Number.isFinite(feed.startedAt) || !Number.isFinite(feed.endsAt) ||
        feed.endsAt-feed.startedAt<=0 || feed.endsAt-feed.startedAt>10000 ||
        feed.startedAt>now+1000 || feed.endsAt>now+11000)
      throw new Error("먹는 동작의 저장 자료가 올바르지 않아요.");
    if (feed.endsAt>now) result.pet.activeFeed={id:text(feed.id,100)||"restored",
      kind:feed.kind,startedAt:feed.startedAt,endsAt:feed.endsAt};
  }
  for (const item of input.chats) {
    if (!isRecord(item) || !["user","assistant"].includes(item.role) ||
        typeof item.text!=="string" || !Number.isFinite(item.at))
      throw new Error("대화 저장 자료가 올바르지 않아요.");
    result.chats.push({role:item.role,text:text(item.text,2000),at:item.at});
  }
  result.version=input.version===2||result.otherLibraries.length||result.library.id!=="default"?2:1;
  result.updatedAt=Number.isFinite(input.updatedAt)?Math.max(0,input.updatedAt):0;
  return result;
}

/** Device-local data only. No login, credentials, cloud SDK or account upload. */
export class JaduStore {
  constructor({storage}={}) {
    try { this.storage=storage ?? globalThis.localStorage; } catch { this.storage=null; }
    this.key=STORAGE_KEY;this.accountUID="";
    this.state=defaultState(); this.listeners=new Set(); this.accountListeners=new Set();
    this.account={configured:false,signedIn:false,user:null,sync:"local",message:"이 기기에 저장돼요."};
    this.corruptRaw=null; this.readBlocked=false;
    this.storageChanged=event=>{
      if (event.key===this.key && event.newValue!==event.oldValue) { this._read(); this._emit(); }
    };
  }
  async init() {
    this._read(); this._emit();
    globalThis.addEventListener?.("storage",this.storageChanged);
    return this.getState();
  }
  getState() { return clone(this.state); }
  subscribe(callback) {
    this.listeners.add(callback); callback(this.getState());
    return ()=>this.listeners.delete(callback);
  }
  // Compatibility status channel; all data stays on this device.
  subscribeAccount(callback) {
    this.accountListeners.add(callback); callback(clone(this.account));
    return ()=>this.accountListeners.delete(callback);
  }
  _emit() { for (const callback of this.listeners) callback(this.getState()); }
  _status(sync,message) {
    this.account={...this.account,sync,message};
    for (const callback of this.accountListeners) callback(clone(this.account));
  }
  _read(raw) {
    if (!this.storage) { this._status("error","기기 저장 공간을 사용할 수 없어요. 설정에서 자료를 내보내 주세요."); return; }
    try {
      if(raw===undefined)raw=this.storage.getItem(this.key);
      if (raw===null) { this.corruptRaw=null; this.readBlocked=false; this.state=defaultState(); this._status("local","이 기기에 저장돼요."); return; }
      const parsed=JSON.parse(raw);
      const next=sanitizeState(parsed.state || parsed);
      this.state=next; this.corruptRaw=null; this.readBlocked=false;
      this._status("local","이 기기에 저장한 자료를 불러왔어요.");
    } catch {
      this.corruptRaw=typeof raw==="string"?raw:null; this.readBlocked=true;
      this._status("error","기기 저장 자료를 읽지 못했어요. 기존 원문을 보존하고 자동 저장을 멈췄어요. 설정에서 내보낸 뒤 확인해 주세요.");
    }
  }
  _commit(next,{recover=false}={}) {
    if ((this.corruptRaw!==null || this.readBlocked) && !recover) throw new Error("기존 저장 자료를 먼저 내보내 주세요. 올바른 자두 자료를 가져오면 다시 저장할 수 있어요.");
    const serialized=JSON.stringify({state:next});
    if (new TextEncoder().encode(serialized).length>1500000) throw new Error("저장 자료가 너무 커요. 일부 곡이나 대화를 줄여 주세요.");
    try {
      if (!this.storage) throw new Error("storage unavailable");
      if (recover && this.corruptRaw!==null)
        this.storage.setItem(this.key+":recovery:"+Date.now(),this.corruptRaw);
      this.storage.setItem(this.key,serialized);
    } catch {
      const message="이 기기에 저장하지 못했어요. 기존 상태를 유지했어요. 저장 공간과 Safari 설정을 확인해 주세요.";
      this._status("error",message); throw new Error(message);
    }
    this.state=next; this.corruptRaw=null; this.readBlocked=false; this._emit();
    this._status("local","이 기기에 저장했어요.");
    return this.getState();
  }
  patch(partial) {
    if (!isRecord(partial)) return this.getState();
    const candidate={...this.state,version:1,updatedAt:Date.now()};
    for (const field of FIELDS) if (Object.hasOwn(partial,field)) candidate[field]=partial[field];
    if (isRecord(partial.settings)) candidate.settings={...this.state.settings,...partial.settings};
    const next=sanitizeState(candidate);
    if (FIELDS.every(field=>JSON.stringify(next[field])===JSON.stringify(this.state[field]))) return this.getState();
    return this._commit(next);
  }
  selectAccount(uid="") {
    if(typeof uid!=="string"||uid.length>128)throw new Error("로그인 계정을 확인해 주세요.");
    const key=uid?STORAGE_KEY+":account:"+encodeURIComponent(uid):STORAGE_KEY;
    if(key===this.key)return this.getState();
    if(!this.storage)throw new Error("기기 저장 공간을 확인해 주세요.");
    let raw;
    try {
      raw=this.storage.getItem(key);
      if(raw===null&&uid){
        const first=this.storage.getItem(STORAGE_KEY+":first-account");
        const migrate=this.key===STORAGE_KEY&&(!first||first===uid);
        if(migrate&&(this.corruptRaw!==null||this.readBlocked))throw new Error("기존 저장 자료를 먼저 내보내 주세요.");
        if(migrate&&!first)this.storage.setItem(STORAGE_KEY+":first-account",uid);
        raw=JSON.stringify({state:migrate?this.state:defaultState()});
        this.storage.setItem(key,raw);
      }
    }catch(error){throw new Error(/[가-힣]/.test(error.message)?error.message:"기기 저장 공간을 확인해 주세요. 기존 보관함은 유지했어요.");}
    this.key=key;this.accountUID=uid;this.state=defaultState();this.corruptRaw=null;this.readBlocked=false;
    this._read(raw);this._emit();
    if(this.readBlocked)throw new Error("이 계정의 기기 저장 자료를 확인해 주세요. 원문을 보존했어요.");
    return this.getState();
  }
  createLibrary(name, activate=false) {
    name=typeof name==="string"?name.trim().normalize("NFC"):"";
    if (!name || name.length>40) throw new Error("보관함 이름을 40자 이내로 적어 주세요.");
    const libraries=[this.state.library,...this.state.otherLibraries];
    if(libraries.some(item=>item.name===name)) throw new Error("이미 있는 보관함 이름이에요.");
    if(libraries.length>=50) throw new Error("보관함은 50개까지 만들 수 있어요.");
    const id="lib-"+(globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+Math.random().toString(36).slice(2,8));
    const candidate=clone(this.state);candidate.updatedAt=Date.now();
    if(activate){
      candidate.otherLibraries.push({...candidate.library,tracks:candidate.tracks});
      candidate.library={id,name};candidate.tracks=[];
    }else candidate.otherLibraries.push({id,name,tracks:[]});
    this._commit(sanitizeState(candidate));return id;
  }
  selectLibrary(id) {
    if(id===this.state.library.id)return this.getState();
    const target=this.state.otherLibraries.find(item=>item.id===id);
    if(!target)throw new Error("보관함을 다시 선택해 주세요.");
    const candidate={...this.state,library:{id:target.id,name:target.name},tracks:target.tracks,
      otherLibraries:[...this.state.otherLibraries.filter(item=>item.id!==id),{...this.state.library,tracks:this.state.tracks}],
      updatedAt:Date.now()};
    return this._commit(sanitizeState(candidate));
  }
  addTracksToLibrary(tracks,id) {
    const target=id===this.state.library.id?{...this.state.library,tracks:this.state.tracks}:
      this.state.otherLibraries.find(item=>item.id===id);
    if(!target)throw new Error("저장할 보관함을 선택해 주세요.");
    const seen=new Set(target.tracks.map(track=>track.id));
    const additions=sanitizeTracks(tracks).filter(track=>!seen.has(track.id));
    if(target.tracks.length+additions.length>500)throw new Error("선택한 보관함에는 500곡까지 보관할 수 있어요.");
    const candidate={...this.state,library:{id:target.id,name:target.name},tracks:[...additions,...target.tracks],
      otherLibraries:id===this.state.library.id?this.state.otherLibraries:
        [...this.state.otherLibraries.filter(item=>item.id!==id),{...this.state.library,tracks:this.state.tracks}],
      updatedAt:Date.now()};
    this._commit(sanitizeState(candidate));return additions.length;
  }
  moveTracksToLibrary(ids,id) {
    if(id===this.state.library.id)throw new Error("다른 보관함을 선택해 주세요.");
    const target=this.state.otherLibraries.find(item=>item.id===id);
    if(!target)throw new Error("옮길 보관함을 다시 선택해 주세요.");
    const selected=new Set(ids),chosen=this.state.tracks.filter(track=>selected.has(track.id));
    if(!chosen.length)throw new Error("옮길 노래를 다시 선택해 주세요.");
    const existing=new Set(target.tracks.map(track=>track.id));
    const additions=chosen.filter(track=>!existing.has(track.id));
    if(target.tracks.length+additions.length>500)throw new Error("선택한 보관함에는 500곡까지 보관할 수 있어요.");
    const moved=new Set(chosen.map(track=>track.id));
    const candidate={...this.state,tracks:this.state.tracks.filter(track=>!moved.has(track.id)),
      otherLibraries:this.state.otherLibraries.map(lib=>lib.id===id?{...lib,tracks:[...additions,...lib.tracks]}:lib),updatedAt:Date.now()};
    this._commit(sanitizeState(candidate));return chosen.length;
  }
  exportData() { return this.corruptRaw ?? JSON.stringify(this.getState(),null,2); }
  importData(json) {
    if (typeof json!=="string" || json.length>1500000) throw new Error("자두 자료 파일이 너무 커요.");
    let input; try { input=JSON.parse(json); } catch { throw new Error("자두 JSON 자료 파일을 선택해 주세요."); }
    const next=sanitizeState(input.state || input);
    next.updatedAt=Date.now();
    return this._commit(next,{recover:true});
  }
  destroy() {
    globalThis.removeEventListener?.("storage",this.storageChanged);
    this.listeners.clear(); this.accountListeners.clear();
  }
}
