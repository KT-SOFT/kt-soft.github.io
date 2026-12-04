const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
export function dancePose(beats){
  const angle=beats*Math.PI*2,cycle=((beats%4)+4)%4;
  return {sway:Math.sin(angle/4)*0.7,head:Math.sin(angle)*1.7,
    lift:(1-Math.cos(angle))*0.55+(cycle<0.8?Math.sin(cycle/0.8*Math.PI)**2*5:0),
    left:Math.max(0,Math.sin(angle/2))*2,right:Math.max(0,-Math.sin(angle/2))*2,
    tail:Math.sin(angle/4)*2.8};
}
function eyeSurface(image){
  const source=document.createElement('canvas');source.width=source.height=256;
  const ctx=source.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);
  const original=ctx.getImageData(0,0,256,256),pixels=original.data;
  let x0=256,y0=256,x1=-1,y1=-1;
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){
    const at=(y*256+x)*4,r=pixels[at],g=pixels[at+1],b=pixels[at+2];
    if(pixels[at+3]>200&&g>65&&g>b+15&&r>b+20){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
  }
  if(x1<x0)return ()=>image;
  const cx=(x0+x1)/2,cy=(y0+y1)/2,rx=(x1-x0+1)/2,ry=(y1-y0+1)/2,cache=new Map();
  let pupilX=0,pupilY=0,pupilCount=0;
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
    const at=(y*256+x)*4;
    if(((x-cx)/rx)**2+((y-cy)/ry)**2<.55&&Math.max(pixels[at],pixels[at+1],pixels[at+2])<85){pupilX+=x;pupilY+=y;pupilCount++;}
  }
  const centerX=pupilCount?clamp(cx-pupilX/pupilCount,-1.2,1.2):0,centerY=pupilCount?clamp(cy-pupilY/pupilCount,-1.2,1.2):0;
  return (gx,gy)=>{
    gx=Math.round(clamp(gx,-5.2,5.2));gy=Math.round(clamp(gy,-2.8,5.2));
    if(!gx&&!gy&&!centerX&&!centerY)return image;
    const key=gx+','+gy;if(cache.has(key))return cache.get(key);
    const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
    const out=canvas.getContext('2d'),moved=new ImageData(new Uint8ClampedArray(pixels),256,256);
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const edge=Math.max(Math.abs((x-cx)/rx),Math.abs((y-cy)/ry));
      if(edge>=1)continue;
      const t=clamp((edge-.65)/.35,0,1),weight=1-t*t*(3-2*t);
      const sx=x-clamp(centerX+gx*.28,-2,2)*weight,sy=y-clamp(centerY+gy*.28,-2,2)*weight,ix=Math.floor(sx),iy=Math.floor(sy),fx=sx-ix,fy=sy-iy,at=(y*256+x)*4;
      for(let channel=0;channel<3;channel++)moved.data[at+channel]=
        pixels[(iy*256+ix)*4+channel]*(1-fx)*(1-fy)+pixels[(iy*256+ix+1)*4+channel]*fx*(1-fy)+
        pixels[((iy+1)*256+ix)*4+channel]*(1-fx)*fy+pixels[((iy+1)*256+ix+1)*4+channel]*fx*fy;
    }
    out.putImageData(moved,0,0);if(cache.size>=16)cache.delete(cache.keys().next().value);cache.set(key,canvas);return canvas;
  };
}

export function setupJaduMotion({button,image,sound,isPlaying,getBpm,setBpm,getPosition,getTrack}){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=256;canvas.className='jadu-motion-canvas';canvas.setAttribute('aria-hidden','true');
  const ctx=canvas.getContext('2d'),parts={},eyes={},reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const names=['tail','body','head','eyeLeft','eyeRight','eyeClosedLeft','eyeClosedRight','muzzle','pawLeft','pawRight','mouth'];
  let ready=false,request=0,lastPaint=0,started=performance.now()/1000,beatOffset=0,lastTrack='',lastPosition=-1,positionStamp=started;
  let gaze={x:0,y:0},pointer=null,lookUntil=0,taps=[],visible=true,lastMusic=false;
  function resize(){const size=Math.max(32,Math.min(512,Math.round(button.getBoundingClientRect().width*(window.devicePixelRatio||1))));canvas.width=canvas.height=size;ctx.setTransform(size/256,0,0,size/256,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';}
  function seconds(now){
    const value=Number(getPosition());
    if(Number.isFinite(value)&&value>=0&&value!==lastPosition){lastPosition=value;positionStamp=now;}
    return lastPosition>=0?lastPosition+Math.max(0,now-positionStamp):now-started;
  }
  function draw(now){
    const age=now-started,playing=isPlaying(),track=getTrack()||'';
    if(track!==lastTrack){lastTrack=track;beatOffset=0;lastPosition=-1;positionStamp=now;}
    if(playing&&!lastMusic){started=now;lastPosition=-1;positionStamp=now;}
    lastMusic=playing;
    const beats=seconds(now)*clamp(Number(getBpm())||96,60,180)/60+beatOffset;
    const pose=playing&&!reduced.matches?dancePose(beats):{sway:0,head:0,lift:0,left:0,right:0,tail:0};
    const target=pointer&&now<lookUntil?pointer:[0,0],blend=reduced.matches?1:.18;
    gaze.x+=(target[0]-gaze.x)*blend;gaze.y+=(target[1]-gaze.y)*blend;
    const blink=!reduced.matches&&age%4.7>4.52;
    ctx.clearRect(0,0,256,256);
    if(sound&&!sound.paused&&!sound.ended&&!sound.error){ctx.drawImage(parts.mouth,0,0,256,256);return;}
    ctx.save();ctx.translate(132,228-pose.lift);ctx.rotate(pose.sway*Math.PI/180);ctx.translate(-132,-228);
    for(const name of ['tail','body','head','eyeLeft','eyeRight','muzzle','pawLeft','pawRight']){
      ctx.save();
      if(name==='tail'){ctx.translate(85,215);ctx.rotate(pose.tail*Math.PI/180);ctx.translate(-85,-215);}
      if(['head','eyeLeft','eyeRight','muzzle'].includes(name)){ctx.translate(141,150);ctx.rotate(pose.head*Math.PI/180);ctx.translate(-141,-150);}
      if(name==='pawLeft')ctx.translate(0,-pose.left);if(name==='pawRight')ctx.translate(0,-pose.right);
      const item=name.startsWith('eye')?(blink?parts[name.replace('eye','eyeClosed')]:eyes[name](gaze.x,gaze.y)):parts[name];
      ctx.drawImage(item,0,0);ctx.restore();
    }
    ctx.restore();
  }
  function tick(ms){request=0;if(!ready||document.hidden||!visible)return;if(ms-lastPaint>=50){lastPaint=ms;draw(ms/1000);}request=requestAnimationFrame(tick);}
  function resume(){if(ready&&!request&&!document.hidden&&visible)request=requestAnimationFrame(tick);}
  Promise.all(names.map(async name=>{const item=new Image();item.src=name==='mouth'?'./assets/pet/Expressions/tilted-09.png':'./assets/pet/Rig/'+name+'.png?v=20261109-motion68';await item.decode();parts[name]=item;})).then(()=>{
    eyes.eyeLeft=eyeSurface(parts.eyeLeft);eyes.eyeRight=eyeSurface(parts.eyeRight);
    button.append(canvas);button.classList.add('has-jadu-motion');resize();if(typeof ResizeObserver==='function')new ResizeObserver(resize).observe(button);ready=true;resume();
  }).catch(()=>{button.classList.remove('has-jadu-motion');});
  document.addEventListener('pointerdown',e=>{const b=button.getBoundingClientRect();pointer=[clamp((e.clientX-(b.left+b.width*.5))/Math.max(1,b.width)*10,-5.2,5.2),clamp((e.clientY-(b.top+b.height*.4))/Math.max(1,b.height)*10,-2.8,5.2)];lookUntil=performance.now()/1000+2;});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(request);request=0;}else resume();});
  if(typeof IntersectionObserver==='function')new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(!visible){cancelAnimationFrame(request);request=0;}else resume();}).observe(button);
  const bpm=document.getElementById('pet-dance-bpm'),tap=document.getElementById('pet-dance-tap');
  if(bpm)bpm.addEventListener('change',()=>{const value=clamp(Number(bpm.value)||96,60,180);bpm.value=String(value);setBpm(value);});
  if(tap)tap.addEventListener('click',()=>{
    const now=performance.now()/1000;if(taps.length&&now-taps[taps.length-1]>2)taps=[];taps.push(now);if(taps.length>8)taps.shift();
    if(taps.length>=2){const value=Math.round(clamp(60*(taps.length-1)/(now-taps[0]),60,180));bpm.value=String(value);setBpm(value);}
    beatOffset=-seconds(now)*(Number(bpm.value)||96)/60;
    tap.textContent=taps.length<2?'한 번 더 눌러 주세요':'박자 맞추기 · '+bpm.value+' BPM';
  });
  return {canvas,setGaze(x,y){pointer=x===null?null:[clamp(x,-5.2,5.2),clamp(y,-2.8,5.2)];lookUntil=x===null?0:Infinity;},destroy(){cancelAnimationFrame(request);canvas.remove();button.classList.remove('has-jadu-motion');}};
}
