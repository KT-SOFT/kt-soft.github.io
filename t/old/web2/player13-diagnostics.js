const KEY='jadu-player13:diagnostics',LIMIT=1200;
const clean=value=>typeof value==='string'?value.replace(/https?:\/\/\S+/g,'[주소]').replace(/Bearer\s+\S+/gi,'[인증값]').slice(0,300):value;
class Diagnostics {
  constructor(){
    this.entries=[];this.getSnapshot=()=>({});this.lastProgress=0;
    try{const data=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(data))this.entries=data.slice(-LIMIT);}catch{}
    this.session=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7);
    document.addEventListener('visibilitychange',()=>this.record('page.visibility',{hidden:document.hidden,...this.getSnapshot()}));
    window.addEventListener('pagehide',event=>this.record('page.hide',{persisted:event.persisted,...this.getSnapshot()}));
    window.addEventListener('pageshow',event=>this.record('page.show',{persisted:event.persisted,...this.getSnapshot()}));
    for(const name of ['freeze','resume'])document.addEventListener(name,()=>this.record('page.'+name,this.getSnapshot()));
    for(const name of ['online','offline'])window.addEventListener(name,()=>this.record('network.'+name,this.getSnapshot()));
    window.addEventListener('error',event=>{if(event.message)this.record('script.error',{error:event.error?.name||'Error',line:event.lineno});});
    window.addEventListener('unhandledrejection',event=>this.record('script.rejection',{error:event.reason?.name||'Error'}));
    this.record('page.start',{version:13,online:navigator.onLine});
  }
  attach(getSnapshot){this.getSnapshot=getSnapshot;}
  record(event,data={}){
    const safe={};for(const [key,value] of Object.entries(data))if(['string','boolean','number'].includes(typeof value))safe[key]=clean(value);
    this.entries.push({time:new Date().toISOString(),session:this.session,event,hidden:document.hidden,...safe});
    if(this.entries.length>LIMIT)this.entries.splice(0,this.entries.length-LIMIT);
    try{localStorage.setItem(KEY,JSON.stringify(this.entries));}catch{}
    window.dispatchEvent(new Event('jadu-diagnostics'));
  }
  progress(snapshot){if(Date.now()-this.lastProgress<15000)return;this.lastProgress=Date.now();this.record('player.progress',snapshot);}
  report(){return {format:'jadu-player-diagnostics',version:1,playerVersion:13,exportedAt:new Date().toISOString(),browser:navigator.userAgent,entries:[...this.entries]};}
}
export const diagnostics=new Diagnostics();
const descriptions={
 'page.start':'시험본 시작','page.visibility':'화면 표시 상태 변경','page.hide':'페이지에서 나감','page.show':'페이지로 돌아옴',
 'page.freeze':'페이지 실행 정지 알림','page.resume':'페이지 실행 재개 알림','player.created':'재생기 준비','player.request':'곡 열기 요청',
 'player.loaded':'곡 준비 완료','audio.playing':'음성 재생 시작','audio.paused':'음성 일시정지','audio.ended':'음성 곡 종료',
 'queue.ended':'종료 후 목록 확인','next.prepare':'다음 곡 준비 시작','next.ready':'다음 곡 준비 완료','next.prepare-failed':'다음 곡 준비 실패',
 'source.response':'음원 서버 응답','source.failed':'음원 서버 요청 실패','audio.loaderror':'음원 읽기 실패','audio.playerror':'재생 시작 거절',
 'player.failed':'재생 실패','media.command':'차량·시스템 미디어 버튼','media.unsupported':'지원하지 않는 미디어 명령',
 'player.progress':'재생 위치 기록','player.mode':'유튜브 표시 전환','player.restored':'마지막 위치 복원','player.stopped':'재생 종료'
};
export function installDiagnostics(){
  const dialog=document.getElementById('diagnostics-dialog'),output=document.getElementById('diagnostics-output'),summary=document.getElementById('diagnostics-summary');
  if(!dialog)return;
  let imported=null;
  function render(){
    const entries=imported?.entries||diagnostics.entries;
    summary.textContent=(imported?'불러온 기록':'이 기기의 기록')+' · '+entries.length+'건';
    output.textContent=entries.slice(-200).map(item=>{
      const fields=Object.entries(item).filter(([key])=>!['time','session','event'].includes(key)).map(([key,value])=>key+'='+String(value)).join(' ');
      return String(item.time).replace('T',' ').replace('Z','')+'  '+(descriptions[item.event]||item.event)+'  '+fields;
    }).join('\n')||'기록이 없어요.';
    output.scrollTop=output.scrollHeight;
  }
  document.getElementById('diagnostics-open').addEventListener('click',()=>{imported=null;dialog.showModal();render();});
  document.getElementById('diagnostics-close').addEventListener('click',()=>dialog.close());
  window.addEventListener('jadu-diagnostics',()=>{if(dialog.open&&!imported)render();});
  document.getElementById('diagnostics-save').addEventListener('click',()=>{
    const report=imported||diagnostics.report(),blob=new Blob([JSON.stringify(report,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='Jadu-player13-diagnostics-'+Date.now()+'.json';link.click();
    setTimeout(()=>URL.revokeObjectURL(url),10000);
  });
  const file=document.getElementById('diagnostics-file');
  document.getElementById('diagnostics-load').addEventListener('click',()=>file.click());
  file.addEventListener('change',async()=>{
    try{
      const chosen=file.files[0];if(!chosen)return;if(chosen.size>2000000)throw Error('기록 파일이 너무 커요.');
      const data=JSON.parse(await chosen.text());
      if(data.format!=='jadu-player-diagnostics'||!Array.isArray(data.entries)||data.entries.length>LIMIT)throw Error('자두 재생 진단 파일을 선택해 주세요.');
      imported=data;render();
    }catch(error){summary.textContent=error.message;}finally{file.value='';}
  });
  document.getElementById('diagnostics-clear').addEventListener('click',()=>{
    if(!confirm('이 기기에 남긴 시험 13 진단 기록만 지울까요?'))return;
    diagnostics.entries=[];imported=null;diagnostics.record('diagnostics.cleared');render();
  });
}
