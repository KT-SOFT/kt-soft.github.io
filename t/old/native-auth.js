export function nativeGoogleAvailable(){
  return location.origin==='https://kt-soft.github.io'&&location.pathname.startsWith('/Jadu-Web/inapp/')&&typeof window.jaduNativeAuth?.signIn==='function';
}
export async function nativeGoogleSignIn(options){
  const result=await window.jaduNativeAuth.signIn(options);
  if(!result||typeof result.idToken!=='string'||typeof result.accessToken!=='string'||result.idToken.length<20||result.accessToken.length<20)
    throw Object.assign(new Error('Google 연결을 확인하지 못했어요.'),{code:'auth/invalid-credential'});
  return result;
}
export function nativeGoogleSignOut(){
  if(nativeGoogleAvailable()) window.jaduNativeAuth.signOut().catch(()=>{});
}
