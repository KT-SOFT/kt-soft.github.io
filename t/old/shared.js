import {getIdentityToken,subscribeAuth,getAuthStatus} from './auth.js?v=20261105-shared12b';
export const sharedSections={recommendations:'recommendations',sharedlibrary:'library',sharedhistory:'history'};
const endpoint='https://jadu-music-search-20261105.kangjae17.chatgpt.site/api/sync/';
let identity='',version=0,authState=null,identityChanged=()=>{};
export async function sharedRequest(path,{body,signal}={}){
  const epoch=version,token=await getIdentityToken();
  if(!token)throw new Error('목록 공유에서 같은 Google 계정으로 연결해 주세요.');
  const controller=new AbortController(),abort=()=>controller.abort();signal?.addEventListener('abort',abort,{once:true});if(signal?.aborted)abort();const timer=setTimeout(abort,20000);
  try{
    const response=await fetch(endpoint+path,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+token,...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:controller.signal});
    const data=await response.json();if(epoch!==version){const error=new Error('계정이 바뀌어 목록을 닫았어요.');error.name='AbortError';throw error;}
    if(!response.ok)throw new Error(data.message||'공유 목록을 불러오지 못했어요.');return data;
  }finally{clearTimeout(timer);signal?.removeEventListener('abort',abort);}
}
export async function loadShared(section,{cursor='',signal}={}){const data=await sharedRequest('items?section='+encodeURIComponent(section)+'&cursor='+encodeURIComponent(cursor),{signal});return {tracks:data.tracks,nextPage:data.nextCursor?{token:data.nextCursor,shared:section}:null,count:data.count,total:data.total,updatedAt:data.updatedAt};}
export async function publishShared(section,tracks){for(let i=0;i<tracks.length;i+=40){const items=tracks.slice(i,i+40).map(track=>({title:track.title,url:track.url,author:track.author||'',addedAt:track.addedAt||new Date().toISOString()}));await sharedRequest('publish',{body:{section,items,offset:i}});}}
export function setupSharing({onIdentityChange,onMessage,openAccount,getSaved}){
  const $=id=>document.getElementById(id);identityChanged=onIdentityChange;
  const dialog=$('sharing-dialog'),message=$('sharing-message');
  function showMessage(text){message.textContent=text;}
  function paint(){const state=authState||getAuthStatus();$('sharing-account').textContent=state.signedIn?(state.user.name||state.user.email||'연결된 계정')+' · 같은 계정의 기기끼리 공유':'PC·아이폰·TV에서 같은 Google 계정으로 연결해 주세요.';$('sharing-login').textContent=state.signedIn?'계정 확인·변경':'Google 계정 연결';$('sharing-claim').disabled=!state.signedIn;$('sharing-publish').disabled=!state.signedIn;}
  async function devices(){try{const data=await sharedRequest('devices');const fragment=document.createDocumentFragment();for(const device of data.devices){const row=document.createElement('div');row.className='sharing-device';const label=document.createElement('span');label.textContent=device.label+(device.role==='publisher'?' · 목록 올리기':' · 목록 보기');const revoke=document.createElement('button');revoke.textContent='연결 해제';revoke.type='button';revoke.onclick=async()=>{revoke.disabled=true;try{await sharedRequest('devices/revoke',{body:{id:device.id}});await devices();showMessage('기기 연결을 해제했어요. 저장곡은 그대로예요.');}catch(error){showMessage(error.message);revoke.disabled=false;}};row.append(label,revoke);fragment.append(row);}$('sharing-devices').replaceChildren(fragment);}catch(error){showMessage(error.message);}}
  function open(){paint();dialog.showModal();if(authState?.signedIn)devices();}
  $('sharing-open').addEventListener('click',open);
  $('sharing-login').addEventListener('click',()=>{dialog.close();openAccount();});
  $('sharing-claim').addEventListener('click',async()=>{$('sharing-claim').disabled=true;showMessage('기기를 연결하고 있어요…');try{const result=await sharedRequest('pair/claim',{body:{code:$('sharing-code').value}});showMessage(result.label+' 연결 완료. PC에서 동기화를 누르면 폰·TV에서도 보여요.');$('sharing-code').value='';history.replaceState(history.state,'',location.pathname+location.search);await devices();}catch(error){showMessage(error.message);}finally{paint();}});
  $('sharing-publish').addEventListener('click',async()=>{$('sharing-publish').disabled=true;try{const saved=getSaved();await publishShared('library',saved);showMessage(saved.length+'곡을 공유 보관함에 올렸어요.');onMessage(message.textContent);}catch(error){showMessage(error.message);}finally{paint();}});
  subscribeAuth(state=>{authState=state;const next=state.user?.uid||'';if(next!==identity){identity=next;version++;identityChanged();$('sharing-devices').replaceChildren();showMessage('');}paint();if(dialog.open&&state.signedIn)devices();});
  const code=/^#pair=([a-fA-F0-9]{10})$/.exec(location.hash)?.[1];if(code){$('sharing-code').value=code;open();}
  $('sharing-tv').href=new URL('./shared-tv/',import.meta.url).href;
}
