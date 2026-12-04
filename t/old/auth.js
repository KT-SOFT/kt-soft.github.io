import {nativeGoogleAvailable,nativeGoogleSignIn,nativeGoogleSignOut} from './native-auth.js';
import {firebaseConfig} from './auth-config.js?v=20261105-shared12b';

const configured=['apiKey','authDomain','projectId','appId'].every(key=>typeof firebaseConfig[key]==='string'&&firebaseConfig[key].trim());
export const youtubeLibraryEnabled=/\/(?:account-test|inapp)\/(?:index\.html)?$/.test(location.pathname);
const tokenKey='jadu:youtube-access:'+new URL('.',location.href).pathname;
const listeners=new Set();
let sdk,auth,initialization,unsubscribe;
let bearer=null,accessVersion=0,permissionVerified=false;
let status={configured:Boolean(configured),initializing:Boolean(configured),busy:false,signedIn:false,user:null,youtubeAccessAvailable:false,youtubeAuthorized:false,message:configured?'계정 상태를 확인하고 있어요.':'계정 연결 등록이 필요해요.'};

function copyStatus(){return {...status,youtubeAccessAvailable:hasAccess(),youtubeAuthorized:hasAccess()&&permissionVerified,user:status.user?{...status.user}:null};}
function emit(patch={}){
  status={...status,...patch,youtubeAccessAvailable:hasAccess(),youtubeAuthorized:hasAccess()&&permissionVerified};
  for(const callback of listeners)callback(copyStatus());
}
function hasAccess(){if(!youtubeLibraryEnabled)return false;if(bearer&&bearer.expiresAt<=Date.now()+10000)clearAccess();return Boolean(bearer&&bearer.uid===auth?.currentUser?.uid&&bearer.expiresAt>Date.now()+10000);}
function clearAccess(){bearer=null;permissionVerified=false;accessVersion++;try{sessionStorage.removeItem(tokenKey);}catch{}}
function restoreAccess(uid){
  if(!youtubeLibraryEnabled)return;
  if(bearer?.uid===uid&&bearer.expiresAt>Date.now()+10000)return;
  bearer=null;permissionVerified=false;
  try{
    const value=JSON.parse(sessionStorage.getItem(tokenKey)||'null');
    if(value&&value.uid===uid&&typeof value.token==='string'&&value.token.length>=20&&value.token.length<=4096&&!/[\r\n]/.test(value.token)&&Number.isFinite(value.expiresAt)&&value.expiresAt>Date.now()+10000&&value.expiresAt<Date.now()+3600000){bearer=value;return;}
    sessionStorage.removeItem(tokenKey);
  }catch{}
}
function errorMessage(error){
  const code=String(error?.code||'');
  if(/popup-blocked/.test(code))return '로그인 창을 열지 못했어요. 연결 버튼을 다시 눌러 주세요.';
  if(/popup-closed|cancelled-popup/.test(code))return '로그인을 취소했어요. 저장된 노래는 그대로예요.';
  if(/unauthorized-domain/.test(code))return '현재 자두 주소의 Google 로그인 등록이 필요해요.';
  if(/network-request-failed/.test(code))return 'Google에 연결하지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.';
  if(/operation-not-allowed/.test(code))return 'Google 로그인 연결 설정을 확인해야 해요.';
  if(/account-exists-with-different-credential/.test(code))return '이 계정의 기존 로그인 방법으로 연결해 주세요.';
  return '계정 연결을 완료하지 못했어요. 다시 눌러 주세요.';
}
export function getAuthStatus(){return copyStatus();}
export function subscribeAuth(callback){listeners.add(callback);callback(copyStatus());return()=>listeners.delete(callback);}
export function initAuth(){
  if(initialization)return initialization;
  if(!configured)return Promise.resolve(copyStatus());
  initialization=(async()=>{
    try{
      const [appSDK,authSDK]=await Promise.all([
        import('https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js'),
        import('https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js')
      ]);
      sdk=authSDK;
      const app=appSDK.getApps().find(app=>app.name==='jadu-web-auth')||appSDK.initializeApp(firebaseConfig,'jadu-web-auth');
      auth=sdk.getAuth(app);
      await sdk.setPersistence(auth,sdk.browserLocalPersistence);
      await new Promise((resolve,reject)=>{
        unsubscribe=sdk.onAuthStateChanged(auth,user=>{
          const oldUID=status.user?.uid;
          if(oldUID&&oldUID!==user?.uid)clearAccess();
          if(user)restoreAccess(user.uid);else clearAccess();
          emit({initializing:false,signedIn:Boolean(user),user:user?{uid:user.uid,name:user.displayName||'',email:user.email||'',photoURL:user.photoURL||''}:null,message:user?'이 기기에서 로그인을 기억하고 있어요.':'Google 계정으로 연결할 수 있어요.'});
          resolve();
        },reject);
      });
    }catch(error){
      emit({initializing:false,message:errorMessage(error)});initialization=null;
      throw new Error(status.message);
    }
    return copyStatus();
  })();
  return initialization;
}
export async function openGoogleLogin({switchAccount=false}={}){
  if(!configured)throw new Error(status.message);
  if(!auth||!sdk)throw new Error('계정 연결을 준비하고 있어요. 잠시 뒤 다시 눌러 주세요.');
  if(status.busy)return;
  const provider=new sdk.GoogleAuthProvider();
  if(youtubeLibraryEnabled)provider.addScope('https://www.googleapis.com/auth/youtube.readonly');
  if(switchAccount||!auth.currentUser)provider.setCustomParameters({prompt:'select_account'});
  else provider.setCustomParameters({login_hint:auth.currentUser.email||''});
  emit({busy:true,message:'Google 공식 로그인 창에서 연결을 확인해 주세요.'});
  try{
    let result,credential;
    if(nativeGoogleAvailable()){
      const native=await nativeGoogleSignIn({switchAccount,readYouTube:youtubeLibraryEnabled});
      credential=sdk.GoogleAuthProvider.credential(native.idToken,native.accessToken);
      result=await sdk.signInWithCredential(auth,credential);
    }else{
      result=await sdk.signInWithPopup(auth,provider);
      credential=sdk.GoogleAuthProvider.credentialFromResult(result);
    }
    if(!youtubeLibraryEnabled){emit({message:'이 기기에서 로그인을 기억해요.'});return;}
    if(!credential?.accessToken)throw new Error('no-youtube-access');
    clearAccess();
    bearer={uid:result.user.uid,token:credential.accessToken,expiresAt:Date.now()+50*60*1000};
    // Only this browser tab retains the short-lived Google API token. Never export or send it to Jadu's server.
    try{sessionStorage.setItem(tokenKey,JSON.stringify(bearer));}catch{}
    emit({message:'유튜브 목록 연결을 확인하고 있어요.'});
  }catch(error){emit({message:errorMessage(error)});throw new Error(status.message);}
  finally{emit({busy:false});}
}
export async function logout(){
  clearAccess();
  // Remove only Jadu YouTube access tokens, leaving saved music and preferences untouched.
  try{for(let i=sessionStorage.length-1;i>=0;i--){const key=sessionStorage.key(i);if(key?.startsWith('jadu:youtube-access:'))sessionStorage.removeItem(key);}}catch{}
  nativeGoogleSignOut();
  if(auth&&sdk)await sdk.signOut(auth);
  emit({message:'자두에서 로그아웃했어요. 저장된 노래는 그대로예요.'});
}
export async function youtubeGet(resource,parameters={}, {signal}={}){
  if(!youtubeLibraryEnabled)throw new Error('개인 재생목록 연결은 시험 주소에서 확인해 주세요.');
  if(!['channels','playlists','playlistItems'].includes(resource))throw new Error('지원하지 않는 유튜브 조회예요.');
  if(!hasAccess()){
    clearAccess();emit();
    const error=new Error('유튜브 목록을 보려면 연결하기를 눌러 주세요.');error.code='youtube-connect-required';throw error;
  }
  const epoch=accessVersion,uid=auth.currentUser.uid;
  const url=new URL('https://www.googleapis.com/youtube/v3/'+resource);
  for(const [key,value]of Object.entries(parameters))if(value!==undefined&&value!==null&&value!=='')url.searchParams.set(key,String(value));
  const controller=new AbortController();
  const abort=()=>controller.abort();signal?.addEventListener('abort',abort,{once:true});
  if(signal?.aborted)abort();
  const timer=setTimeout(abort,15000);
  try{
    const response=await fetch(url,{headers:{Authorization:'Bearer '+bearer.token,Accept:'application/json'},credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:controller.signal});
    const data=await response.json();
    if(epoch!==accessVersion||uid!==auth.currentUser?.uid){const error=new Error('계정이 변경되어 이전 조회를 멈췄어요.');error.name='AbortError';throw error;}
    if(!response.ok){
      const reason=String(data?.error?.errors?.[0]?.reason||data?.error?.status||'');
      let message='유튜브 목록을 불러오지 못했어요. 다시 눌러 주세요.',code='youtube-read-failed';
      if(response.status===401||/authError|UNAUTHENTICATED/.test(reason)){clearAccess();emit();message='유튜브 연결을 갱신해야 해요. 연결하기를 눌러 주세요.';code='youtube-connect-required';}
      else if(/insufficientPermissions|ACCESS_TOKEN_SCOPE_INSUFFICIENT/.test(reason)){clearAccess();emit();message='Google 연결에서 YouTube 계정 보기 권한을 허용해 주세요.';code='youtube-permission-required';}
      else if(/accessNotConfigured|SERVICE_DISABLED/.test(reason)){message='유튜브 목록 연결 등록이 아직 완료되지 않았어요.';code='youtube-api-disabled';}
      else if(/quotaExceeded|dailyLimitExceeded|rateLimitExceeded|RESOURCE_EXHAUSTED/.test(reason)){message='지금은 유튜브 조회 한도를 넘었어요. 잠시 후 다시 눌러 주세요.';code='youtube-quota';}
      else if(/youtubeSignupRequired/.test(reason)){message='공식 유튜브에서 채널 설정을 먼저 확인해 주세요.';code='youtube-channel-required';}
      else if(/playlistNotFound|playlistForbidden/.test(reason)){message='이 재생목록을 볼 수 없어요. 계정과 공개 범위를 확인해 주세요.';code='youtube-playlist-unavailable';}
      const error=new Error(message);error.code=code;throw error;
    }
    if(!permissionVerified){permissionVerified=true;emit();}
    return data;
  }catch(error){
    if(error?.name==='AbortError')throw error;
    if(error?.code)throw error;
    throw new Error('Google에 연결하지 못했어요. 잠시 후 다시 눌러 주세요.');
  }finally{clearTimeout(timer);signal?.removeEventListener('abort',abort);}
}
export function destroyAuth(){unsubscribe?.();listeners.clear();}
// ID token identifies this Jadu account only. No YouTube API token is sent.
export async function getIdentityToken(){await initAuth();return auth?.currentUser?auth.currentUser.getIdToken():null;}
