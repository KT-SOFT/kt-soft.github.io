import { createPlayer, preloadYouTubeAPI } from "./vendor/youtube-player.js";
// YouTube URL metadata, optional official search, and the real IFrame Player.
// State callback: { playing: Boolean, state: Number, track: Track|null }.
// onError receives (Korean message, { code, track }); onReady receives this player.
// Only YouTube's PLAYING event sets playing=true. No audio extraction or background guarantee.
const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
const LIST_ID = /^[A-Za-z0-9_-]{10,150}$/;
const YOUTUBE_HOSTS = new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com"]);
const EMBED_HOSTS = new Set(["youtube-nocookie.com", "www.youtube-nocookie.com"]);
let nextPlayerID = 0;
const searchCache = new Map();
const SEARCH_CACHE_MS = 10 * 60 * 1000;

function abortError() {
  const error = new Error("요청을 취소했습니다.");
  error.name = "AbortError";
  return error;
}
function checkAbort(signal) { if (signal?.aborted) throw abortError(); }
function plainText(value, maximum = 300) {
  if (typeof value !== "string") return "";
  const named = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " " };
  return value.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (match, entity) => {
    if (entity[0] !== "#") return named[entity.toLowerCase()] ?? match;
    const number = entity[1]?.toLowerCase() === "x" ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10);
    return Number.isFinite(number) && number > 0 && number <= 0x10ffff && !(number >= 0xd800 && number <= 0xdfff) ? String.fromCodePoint(number) : "";
  }).replace(/<[^>]*>/g, "").replace(/[\u0000-\u001f\u007f-\u009f]/g, " ").replace(/\s+/g, " ").trim().slice(0, maximum);
}
function makeTrack({ videoId, listId, title = "", author = "" }) {
  if (listId && (typeof listId !== "string" || !LIST_ID.test(listId))) return null;
  if (videoId && (typeof videoId !== "string" || !VIDEO_ID.test(videoId))) return null;
  if (!listId && !videoId) return null;
  const kind = listId ? "playlist" : "video";
  const id = `${kind}:${listId || videoId}`;
  const url = listId
    ? (videoId ? `https://www.youtube.com/watch?v=${videoId}&list=${listId}` : `https://www.youtube.com/playlist?list=${listId}`)
    : `https://www.youtube.com/watch?v=${videoId}`;
  const track = { id, kind, url, title: plainText(title) || `${kind === "playlist" ? "재생목록" : "동영상"} ${listId || videoId}`, author: plainText(author, 200), addedAt: new Date().toISOString() };
  if (videoId) track.videoId = videoId;
  if (listId) track.listId = listId;
  return track;
}

/** Only recognized HTTP(S) YouTube URLs are accepted. A valid list takes precedence. */
export function parseYouTubeURL(input) {
  if (typeof input !== "string") return null;
  let text = input.trim();
  if (!text || text.length > 4096 || /[\u0000-\u001f\u007f\\]/.test(text)) return null;
  if (/^(?:(?:www|m|music)\.)?youtube\.com\//i.test(text) || /^youtu\.be\//i.test(text)) text = `https://${text}`;
  let url;
  try { url = new URL(text); } catch { return null; }
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.port) return null;
  const host = url.hostname.toLowerCase();
  const parts = url.pathname.split("/").filter(Boolean);
  let videoId = "";
  let listId = url.searchParams.get("list") || "";
  if (listId && (typeof listId !== "string" || !LIST_ID.test(listId))) return null;
  if (host === "youtu.be" || host === "www.youtu.be") {
    if (parts.length !== 1) return null;
    videoId = parts[0];
  } else if (YOUTUBE_HOSTS.has(host)) {
    if (url.pathname === "/watch" || url.pathname === "/watch/") videoId = url.searchParams.get("v") || "";
    else if (url.pathname === "/playlist" || url.pathname === "/playlist/") { if (!listId) return null; }
    else if (["shorts", "live", "embed"].includes(parts[0]) && parts.length === 2) {
      if (parts[0] === "embed" && parts[1] === "videoseries") { if (!listId) return null; }
      else videoId = parts[1];
    } else return null;
  } else if (EMBED_HOSTS.has(host) && parts[0] === "embed" && parts.length === 2) {
    if (parts[1] === "videoseries") { if (!listId) return null; }
    else videoId = parts[1];
  } else return null;
  return makeTrack({ videoId, listId });
}
export function getWatchURL(trackOrURL) {
  return parseYouTubeURL(typeof trackOrURL === "string" ? trackOrURL : trackOrURL?.url)?.url || null;
}
export function getExternalSearchURL(query) {
  const text = typeof query === "string" ? query.trim().slice(0, 200) : "";
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(text)}`;
}
function requestScope(signal, milliseconds = 8000) {
  checkAbort(signal);
  const controller = new AbortController();
  let timedOut = false;
  const cancel = () => controller.abort();
  signal?.addEventListener("abort", cancel, { once: true });
  const timer = setTimeout(() => { timedOut = true; controller.abort(); }, milliseconds);
  return { signal: controller.signal, get timedOut() { return timedOut; }, cleanup() { clearTimeout(timer); signal?.removeEventListener("abort", cancel); } };
}
async function readJSON(response) {
  const text = await response.text();
  if (text.length > 2_000_000) throw new Error("응답이 너무 커서 처리하지 못했습니다.");
  try { return JSON.parse(text); } catch { throw new Error("서버가 올바른 JSON 응답을 보내지 않았습니다."); }
}

/** Metadata failure preserves a canonical URL with an honest ID-based title. */
export async function lookupTrack(input, { signal } = {}) {
  checkAbort(signal);
  const track = parseYouTubeURL(input);
  if (!track) throw new Error("올바른 YouTube 영상 또는 재생목록 주소를 붙여 넣어 주세요.");
  const scope = requestScope(signal);
  try {
    const response = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(track.url)}`, {
      signal: scope.signal, credentials: "omit", referrerPolicy: "strict-origin-when-cross-origin", headers: { Accept: "application/json" }
    });
    if (!response.ok) return track;
    const metadata = await readJSON(response);
    checkAbort(signal);
    if (!metadata || typeof metadata !== "object" || Array.isArray(metadata) || metadata.error || metadata.provider_name !== "YouTube") return track;
    track.title = plainText(metadata.title) || track.title;
    track.author = plainText(metadata.author_name, 200);
    return track;
  } catch (error) {
    if (signal?.aborted || error?.name === "AbortError" && !scope.timedOut) throw abortError();
    return track;
  } finally { scope.cleanup(); }
}

/** Search our fixed metadata endpoint; playback always uses the official IFrame. */
function normalizeSearchRows(rows) {
  const tracks=[],seen=new Set();
  for(const row of Array.isArray(rows)?rows.slice(0,200):[]) {
    const track=parseYouTubeURL(row?.url);if(!track||seen.has(track.id))continue;
    track.title=plainText(row.title)||track.title;track.author=plainText(row.author,200);
    seen.add(track.id);tracks.push(track);
  }
  return tracks;
}
function searchPage(token,pending=[]) {
  token=typeof token==='string'&&token.length<=16000&&!/[\u0000-\u0020\u007f]/.test(token)?token:'';
  return token||pending.length?{token,pending}:null;
}
function takeSearchPage(rows,token,limit) {
  return {available:true,tracks:rows.slice(0,limit),nextPage:searchPage(token,rows.slice(limit))};
}
async function searchServer(query,{endpoint,signal,maxResults,page=null}) {
  let url;try{url=new URL(endpoint);}catch{throw new Error('노래 검색 주소가 올바르지 않습니다.');}
  const local=['localhost','127.0.0.1'].includes(url.hostname);
  if((url.protocol!=='https:'&&!(local&&url.protocol==='http:'))||url.username||url.password||url.search||url.hash)throw new Error('노래 검색 주소가 올바르지 않습니다.');
  if(query.length>120)throw new Error('노래 제목이나 가수를 120자 이내로 입력해 주세요.');
  const limit=Math.max(1,Math.min(20,Math.trunc(Number(maxResults))||20));
  const token=page?.token||'',pending=normalizeSearchRows(page?.pending);
  if(typeof token!=='string'||token.length>16000||/[\u0000-\u0020\u007f]/.test(token))throw new Error('검색을 다시 시작해 주세요.');
  if(page&&(!token||pending.length>=limit))return takeSearchPage(pending,token,limit);
  const cacheID=JSON.stringify(['server',url.href,query.normalize('NFC'),limit,token]);
  const cached=searchCache.get(cacheID);
  if(cached&&Date.now()-cached.at<SEARCH_CACHE_MS)return takeSearchPage(normalizeSearchRows([...pending,...cached.rows]),cached.nextToken,limit);
  searchCache.delete(cacheID);
  url.searchParams.set('q',query);url.searchParams.set('limit',String(limit));if(token)url.searchParams.set('cursor',token);
  const scope=requestScope(signal,15000);
  try {
    const response=await fetch(url.href,{signal:scope.signal,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',headers:{Accept:'application/json'}});
    const data=await readJSON(response);checkAbort(signal);
    if(!response.ok){
      if(response.status===429)throw new Error('검색이 많아요. 잠시 후 다시 검색해 주세요.');
      if(data?.error==='invalid_cursor')throw new Error('검색이 오래되어 이어보기를 갱신해야 해요. 같은 검색어로 다시 검색해 주세요.');
      throw new Error('노래 검색에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.');
    }
    if(data?.available!==true||!Array.isArray(data.tracks))throw new Error('노래 검색 응답이 올바르지 않습니다.');
    const rows=normalizeSearchRows([...data.tracks,...(Array.isArray(data.overflowTracks)?data.overflowTracks:[])]);
    const nextToken=searchPage(data.nextPageToken)?.token||'';
    searchCache.set(cacheID,{at:Date.now(),rows,nextToken});while(searchCache.size>24)searchCache.delete(searchCache.keys().next().value);
    return takeSearchPage(normalizeSearchRows([...pending,...rows]),nextToken,limit);
  }catch(error){
    if(signal?.aborted||error?.name==='AbortError'&&!scope.timedOut)throw abortError();
    if(scope.timedOut)throw new Error('노래 검색이 지연되고 있어요. 잠시 후 다시 검색해 주세요.');
    if(error instanceof TypeError)throw new Error('노래 검색 서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.');
    throw error;
  }finally{scope.cleanup();}
}

/** Without a configured connection, return no in-page results. */
export async function searchYouTube(query, { apiKey = "", endpoint = "", signal, maxResults = 20, page = null } = {}) {
  checkAbort(signal);
  const text = typeof query === "string" ? query.trim().slice(0, 200) : "";
  if (!text) throw new Error("노래 제목이나 가수를 입력해 주세요.");
  if (typeof endpoint === "string" && endpoint.trim()) return searchServer(text,{endpoint:endpoint.trim(),signal,maxResults,page});
  const key = typeof apiKey === "string" ? apiKey.trim() : "";
  if (!key) return { available: false, externalURL: getExternalSearchURL(text), tracks: [] };
  const limit = Math.max(1, Math.min(20, Math.trunc(Number(maxResults)) || 20));
  const cacheID = JSON.stringify([key,text.normalize("NFC"),limit,page?.token||'']);
  const cached = searchCache.get(cacheID);
  if (cached && Date.now()-cached.at < SEARCH_CACHE_MS)
    return {available:true,tracks:JSON.parse(JSON.stringify(cached.tracks)),nextPage:cached.nextPage?JSON.parse(JSON.stringify(cached.nextPage)):null};
  searchCache.delete(cacheID);
  const parameters = new URLSearchParams({ part:"snippet",type:"video,playlist",q:text,
    maxResults:String(limit),relevanceLanguage:"ko",regionCode:"KR",key });
  if(page?.token)parameters.set("pageToken",String(page.token));
  const scope = requestScope(signal, 12000);
  try {
    const response = await fetch(`https://www.googleapis.com/youtube/v3/search?${parameters}`, {
      signal: scope.signal, credentials: "omit", cache: "no-store", referrerPolicy: "strict-origin-when-cross-origin", headers: { Accept: "application/json" }
    });
    const data = await readJSON(response);
    checkAbort(signal);
    if (!response.ok || data?.error) {
      const reason = data?.error?.errors?.[0]?.reason;
      if (["quotaExceeded", "dailyLimitExceeded", "rateLimitExceeded"].includes(reason)) throw new Error("YouTube 검색 사용량 한도에 도달했습니다. YouTube에서 직접 검색해 주세요.");
      if (["keyInvalid", "ipRefererBlocked", "accessNotConfigured", "forbidden"].includes(reason) || response.status === 400 || response.status === 403) throw new Error("YouTube 검색 키 또는 허용된 웹 주소 설정을 확인해 주세요.");
      throw new Error(`YouTube 검색에 실패했습니다. 잠시 후 다시 시도해 주세요. (${response.status})`);
    }
    if (!data || !Array.isArray(data.items)) throw new Error("YouTube 검색 응답의 형식이 올바르지 않습니다.");
    const tracks = [], seen = new Set();
    for (const item of data.items) {
      let track = null;
      if (item?.id?.kind === "youtube#video" && VIDEO_ID.test(item.id.videoId || "")) track = makeTrack({ videoId: item.id.videoId, title: item.snippet?.title, author: item.snippet?.channelTitle });
      else if (item?.id?.kind === "youtube#playlist" && LIST_ID.test(item.id.playlistId || "")) track = makeTrack({ listId: item.id.playlistId, title: item.snippet?.title, author: item.snippet?.channelTitle });
      if (track && !seen.has(track.id)) { seen.add(track.id); tracks.push(track); }
      if (tracks.length === limit) break;
    }
    const nextPage=searchPage(data.nextPageToken);
    searchCache.set(cacheID,{at:Date.now(),tracks:JSON.parse(JSON.stringify(tracks)),nextPage});
    while (searchCache.size>24) searchCache.delete(searchCache.keys().next().value);
    return { available: true, tracks, nextPage };
  } catch (error) {
    if (signal?.aborted || error?.name === "AbortError" && !scope.timedOut) throw abortError();
    if (scope.timedOut) throw new Error("YouTube 검색 연결 시간이 길어지고 있습니다. 다시 시도하거나 YouTube에서 직접 검색해 주세요.");
    if (error instanceof TypeError) throw new Error("YouTube 검색 서버에 연결하지 못했습니다. 인터넷 연결을 확인해 주세요.");
    throw error;
  } finally { scope.cleanup(); }
}

function invoke(callback, ...arguments_) {
  try { if (typeof callback === "function") callback(...arguments_); }
  catch { console.warn("Jadu YouTube UI callback failed."); }
}
function playbackMessage(code) {
  return ({
    2: "영상 주소가 올바르지 않아 재생하지 못했습니다.",
    5: "이 브라우저에서 영상을 재생하지 못했습니다. YouTube에서 열어 주세요.",
    100: "삭제되었거나 비공개인 영상입니다. 다른 영상을 선택해 주세요.",
    101: "게시자가 외부 재생을 허용하지 않은 영상입니다. YouTube에서 열어 주세요.",
    150: "게시자가 외부 재생을 허용하지 않은 영상입니다. YouTube에서 열어 주세요.",
    153: "YouTube가 재생 출처를 확인하지 못했습니다. 페이지를 새로 열거나 YouTube에서 재생해 주세요."
  })[code] || "YouTube 영상을 재생하지 못했습니다. YouTube에서 열거나 다른 영상을 선택해 주세요.";
}

export class YouTubePlayer {
  constructor({mountEl,onStateChange,onEnded,onError,onReady,onPlaybackHint}={}) {
    if(!mountEl||typeof mountEl.appendChild!=="function")throw new Error("YouTube 플레이어를 표시할 영역이 필요합니다.");
    this.mountEl=mountEl;this.currentTrack=null;this._preparedTrack=null;this._callbacks={onStateChange,onEnded,onError,onReady,onPlaybackHint};
    this._api=null;this._player=null;this._creating=null;this._destroyed=false;this._epoch=0;
    this._state=-1;this._hasPlayed=false;this._awaitingStart=false;this._desiredPlaying=false;this._startTimer=null;
    this._loadedID=null;this._startPlayRetried=false;this._playlistSteps=0;this._pendingPause=false;this._startSeconds=0;this._startIndex=0;
  }
  // Upstream youtube-player loads the API once; a real player is created only for a selected song.
  init(){return preloadYouTubeAPI().then(()=>this);}
  prepare(track){
    if(!this.currentTrack&&!this._player&&!this._creating){
      const parsed=parseYouTubeURL(typeof track==="string"?track:track?.url);
      if(!parsed)return this.init();
      this._preparedTrack=parsed;
    }
    return this._ensurePlayer();
  }
  _emitState(state){this._state=state;invoke(this._callbacks.onStateChange,{playing:state===1,state,pending:this._awaitingStart,track:this.currentTrack});}
  _hint(message,retry=true,blocked=false){invoke(this._callbacks.onPlaybackHint,message,{retry,blocked});}
  _clearTimer(){clearTimeout(this._startTimer);this._startTimer=null;}
  _watchStart(){
    this._clearTimer();const epoch=this._epoch;
    this._startTimer=setTimeout(()=>{if(!this._destroyed&&epoch===this._epoch&&this._desiredPlaying&&this._state!==1)this._hint("영상 연결을 기다리고 있어요. 다시 재생을 눌러도 현재 연결을 유지해요.");},8000);
  }
  _reportError(code,message=playbackMessage(code)){
    this._clearTimer();this._awaitingStart=false;this._emitState(-1);invoke(this._callbacks.onError,message,{code,track:this.currentTrack});
  }
  _prepareFrame(){
    const frame=this._player?.getIframe?.();
    if(!frame)return;
    frame.title=this.currentTrack?.title||"YouTube 음악 동영상";
    frame.setAttribute("allow","autoplay; encrypted-media; picture-in-picture; fullscreen");
    frame.setAttribute("allowfullscreen","");frame.referrerPolicy="strict-origin-when-cross-origin";
  }
  _applyTrack(){
    if(!this._player||!this.currentTrack)return;
    const track=this.currentTrack;this._loadedID=track.id;this._hasPlayed=false;this._startPlayRetried=false;this._prepareFrame();
    // Send load and play together inside the song/Next click. Mobile Safari can cue a load without starting it.
    const method=track.kind==="playlist"?(this._desiredPlaying?"loadPlaylist":"cuePlaylist"):(this._desiredPlaying?"loadVideoById":"cueVideoById");
    const request=track.kind==="playlist"?{listType:"playlist",list:track.listId,index:this._startIndex,startSeconds:this._startSeconds}:{videoId:track.videoId,startSeconds:this._startSeconds};
    this._player[method](request);
    if(this._desiredPlaying)this._player.playVideo();
  }
  _ensurePlayer(){
    if(this._player)return Promise.resolve(this);
    if(this._creating)return this._creating;
    const epoch=this._epoch;
    this._creating=this.init().then(()=>new Promise((resolve,reject)=>{
      if(this._destroyed||epoch!==this._epoch){reject(abortError());return;}
      const track=this.currentTrack||this._preparedTrack,slot=document.createElement("div");slot.id="jadu-youtube-"+(++nextPlayerID);
      this.mountEl.replaceChildren(slot);
      const playerVars={autoplay:this._desiredPlaying?1:0,playsinline:1,controls:1,enablejsapi:1,fs:1};
      if(this._startSeconds>0)playerVars.start=Math.floor(this._startSeconds);
      if(/^https?:\/\//.test(location.origin))playerVars.origin=location.origin;
      if(track?.listId){playerVars.listType="playlist";playerVars.list=track.listId;}
      this._loadedID=track?.id||null;
      // API-first construction is the mobile path used by lite-youtube-embed.
      // Keep this one frame when pausing, resuming, or moving to a different song.
      const options={width:"100%",height:"100%",host:"https://www.youtube-nocookie.com",playerVars};
      if(track?.videoId)options.videoId=track.videoId;
      const api=createPlayer(slot,options);
      this._api=api;
      api.on("ready",event=>{
        if(this._destroyed||epoch!==this._epoch){try{event.target.destroy();}catch{}reject(abortError());return;}
        this._player=event.target;this._prepareFrame();
        try{
          this._player.addEventListener?.("onAutoplayBlocked",()=>{
            if(this._destroyed||epoch!==this._epoch||!this._desiredPlaying||this._state===1)return;
            this._clearTimer();this._awaitingStart=false;
            this._hint("재생 버튼을 한 번 눌러 주세요.",true,true);
            this._emitState(5);
          });
          if(this.currentTrack){
            if(this._loadedID!==this.currentTrack.id||this.currentTrack.kind==="playlist"&&this._startIndex>0)this._applyTrack();
            else if(this._desiredPlaying)this._player.playVideo();
            else this._player.pauseVideo();
          }
          const steps=this._playlistSteps;this._playlistSteps=0;
          for(let step=0;step<Math.abs(steps);step++)this._player[steps>0?"nextVideo":"previousVideo"]();
          resolve(this);invoke(this._callbacks.onReady,this);
        }catch(error){reject(error);}
      });
      api.on("stateChange",event=>this._onState(Number(event.data),epoch));
      api.on("error",event=>{
        if(this._destroyed||epoch!==this._epoch)return;
        if(!this.currentTrack)return; // An idle cue must not show a playback error before a song is chosen.
        const code=Number(event?.data);this._reportError(code,Number.isFinite(code)?playbackMessage(code):"YouTube 재생 연결을 준비하지 못했어요.");
        if(!this._player)reject(new Error("YouTube 재생 연결을 준비하지 못했어요."));
      });
    })).finally(()=>{if(epoch===this._epoch)this._creating=null;});
    return this._creating;
  }
  _onState(state,epoch){
    if(this._destroyed||epoch!==this._epoch||!Number.isFinite(state)||!this.currentTrack)return;
    // A previous video's delayed event must not change the newly requested song.
    const actualID=this._player?.getVideoData?.()?.video_id||parseYouTubeURL(this._player?.getVideoUrl?.())?.videoId;
    if(this.currentTrack.kind==="video"&&actualID&&actualID!==this.currentTrack.videoId)return;
    // A mobile player may cue/pause the selected video after the initial load/play pair.
    // Once that video is ready, send one play command; an explicit pause always cancels it.
    if((state===5||state===2)&&this._awaitingStart&&this._desiredPlaying&&!this._pendingPause&&!this._startPlayRetried&&actualID===this.currentTrack.videoId){
      this._startPlayRetried=true;this._player?.playVideo();
    }
    if(state===2&&this._awaitingStart&&this._desiredPlaying)return;
    const previous=this._state,canEnd=!this._awaitingStart&&this._hasPlayed&&this._desiredPlaying;
    if(state===1){
      // A pause requested before readiness still takes effect when YouTube starts.
      if(this._pendingPause){this._player?.pauseVideo();return;}
      this._desiredPlaying=true;
      this._hasPlayed=true;this._clearTimer();this._awaitingStart=false;this._hint("",false);
    }
    if(state===2)this._pendingPause=false;
    if(state===2&&(this._hasPlayed||!this._desiredPlaying)){this._clearTimer();this._awaitingStart=false;this._desiredPlaying=false;this._hint("",false);}
    this._emitState(state);
    if(state===0&&previous!==0&&canEnd&&this.currentTrack?.kind==="video")invoke(this._callbacks.onEnded,this.currentTrack);
  }
  async play(track,{reload=false,position=0,playlistIndex=0}={}){
    if(this._destroyed)throw abortError();
    const parsed=parseYouTubeURL(typeof track==="string"?track:track?.url);
    if(!parsed)throw new Error("재생할 YouTube 주소가 올바르지 않습니다.");
    if(track&&typeof track==="object"){parsed.title=plainText(track.title)||parsed.title;parsed.author=plainText(track.author,200);}
    this._startSeconds=Number.isFinite(position)?Math.max(0,position):0;this._startIndex=Number.isInteger(playlistIndex)?Math.max(0,playlistIndex):0;
    const same=this.currentTrack?.id===parsed.id;this.currentTrack=parsed;this._desiredPlaying=true;this._pendingPause=false;
    this._awaitingStart=true;this._startPlayRetried=false;this._watchStart();this._hint("음악을 준비하고 있어요…",false);
    if(!same||reload){this._hasPlayed=false;this._playlistSteps=0;this._emitState(-1);}
    if(this._player){if(same&&!reload&&!this._startSeconds&&!this._startIndex)this._player.playVideo();else this._applyTrack();return true;}
    // While the first player loads, newer selections replace the pending song, not the iframe.
    await this._ensurePlayer();return true;
  }
  syncPlaybackState(){
    // Ads or mobile visibility changes can consume the PLAYING event. Read the actual
    // API state on the existing progress update; never restart or override a user's pause.
    if(this._player&&this.currentTrack&&this._desiredPlaying&&this._awaitingStart&&this._player.getPlayerState?.()===1)this._onState(1,this._epoch);
  }
  pause(){
    if(this._destroyed||!this.currentTrack)return false;
    this._playlistSteps=0;this._pendingPause=true;this._desiredPlaying=false;this._awaitingStart=false;this._clearTimer();
    this._player?.pauseVideo();this._hint("",false);this._emitState(2);return true;
  }
  resume(){
    if(this._destroyed||!this.currentTrack)return false;
    this._pendingPause=false;this._desiredPlaying=true;this._awaitingStart=true;this._watchStart();
    this._hint("재생을 준비하고 있어요…",false);this._emitState(3);
    // Native controls/background playback can invalidate the last event; always send the command.
    if(this._player){this._player.playVideo();if(this._player.getPlayerState?.()===1)this._onState(1,this._epoch);}
    else this._ensurePlayer().catch(error=>{if(error?.name!=="AbortError")this._reportError(0,error.message);});
    return true;
  }
  _stepPlaylist(direction){
    if(this._destroyed||this.currentTrack?.kind!=="playlist")return false;
    this._desiredPlaying=true;this._awaitingStart=true;this._hasPlayed=false;this._watchStart();
    if(this._player)this._player[direction>0?"nextVideo":"previousVideo"]();else this._playlistSteps+=direction;
    return true;
  }
  next(){return this._stepPlaylist(1);}
  previous(){return this._stepPlaylist(-1);}
  destroy(){
    if(this._destroyed)return;this._destroyed=true;this._epoch++;this._clearTimer();
    if(this._player){try{this._player.destroy();}catch{}}
    else this._api?.destroy().catch(()=>{});
    this.mountEl.replaceChildren();this._api=null;this._player=null;this.currentTrack=null;this._awaitingStart=false;this._callbacks={};
  }
}
