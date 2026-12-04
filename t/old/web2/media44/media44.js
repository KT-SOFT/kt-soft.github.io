(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const audio = $('audio');
  const session = navigator.mediaSession;
  const supported = Boolean(session && typeof session.setActionHandler === 'function');
  const tracks = ['시험 소리 1', '시험 소리 2'];
  const lines = [];
  let index = 0, wanted = false, commandCount = 0, registered = 0;
  function log(text) {
    lines.push(new Date().toLocaleTimeString('ko-KR') + ' ' + text);
    if (lines.length > 24) lines.shift();
    $('events').textContent = lines.join('\n');
  }
  function state(value) {
    if (session) try { session.playbackState = value; } catch (error) { log('상태 설정 오류: ' + error.name); }
  }
  function detail() {
    const duration = Number.isFinite(audio.duration) ? audio.duration.toFixed(1) : String(audio.duration);
    const ranges = [];
    for (let n = 0; n < audio.seekable.length; n++) ranges.push(audio.seekable.start(n).toFixed(1) + '–' + audio.seekable.end(n).toFixed(1));
    $('details').textContent = '파일 길이: ' + duration + '초 · 위치: ' + audio.currentTime.toFixed(1) + '초\n' +
      'paused=' + audio.paused + ' ended=' + audio.ended + ' readyState=' + audio.readyState + ' networkState=' + audio.networkState + '\n' +
      '이동 가능 범위: ' + (ranges.join(', ') || '없음');
  }
  function metadata() {
    document.title = tracks[index] + ' · 자두 미디어 확인 44';
    $('track').textContent = tracks[index] + ' · 30초';
    if (session && typeof MediaMetadata === 'function') {
      try { session.metadata = new MediaMetadata({ title: tracks[index], artist: '자두 미디어 확인 44', album: '직접 만든 시험 음원', artwork: [{ src: '../../assets/jadu-paw-512-20261107-v2.png', sizes: '512x512', type: 'image/png' }] }); }
      catch (error) { log('제목 설정 오류: ' + error.name); }
    }
  }
  async function play() {
    wanted = true;
    if (!audio.getAttribute('src') || audio.ended) audio.src = 'tone' + (index + 1) + '.wav';
    metadata();
    try { await audio.play(); } catch (error) { wanted = false; $('state').textContent = '재생 실패: ' + error.name; log('play 실패: ' + error.name); }
  }
  function pause() { wanted = false; audio.pause(); state('paused'); detail(); }
  function move(delta) { index = (index + delta + tracks.length) % tracks.length; audio.src = 'tone' + (index + 1) + '.wav'; play(); }
  const actions = { play, pause, previoustrack: () => move(-1), nexttrack: () => move(1), seekto: data => { if (Number.isFinite(data.seekTime) && Number.isFinite(audio.duration)) audio.currentTime = Math.max(0, Math.min(data.seekTime, audio.duration)); } };
  $('support').textContent = '웹 제어 API: ' + (supported ? '있음' : '없음');
  if (supported) for (const [action, handler] of Object.entries(actions)) {
    try {
      session.setActionHandler(action, data => { commandCount++; $('commands').textContent = '차량 명령 수신: ' + commandCount + '회 · ' + action; log('차량 명령: ' + action); handler(data || {}); });
      registered++; log('등록 성공: ' + action);
    } catch (error) { log('등록 실패: ' + action + ' · ' + error.name); }
  }
  $('registration').textContent = supported ? '명령 등록: ' + registered + ' / ' + Object.keys(actions).length : '브라우저가 Media Session API를 제공하지 않아요.';
  log('MediaMetadata: ' + (typeof MediaMetadata === 'function' ? '있음' : '없음'));
  audio.addEventListener('playing', () => { wanted = true; state('playing'); $('state').textContent = '재생 중'; $('play').textContent = '일시정지'; log('오디오 playing'); detail(); });
  audio.addEventListener('pause', () => { if (!audio.paused) return; if (!audio.ended) wanted = false; state('paused'); $('state').textContent = '일시정지'; $('play').textContent = '다시 재생'; log('오디오 pause'); detail(); });
  audio.addEventListener('ended', () => { log('오디오 ended'); if (wanted) move(1); });
  audio.addEventListener('error', () => { $('state').textContent = '음원 오류: ' + (audio.error?.code || '알 수 없음'); log($('state').textContent); detail(); });
  for (const event of ['loadedmetadata', 'durationchange', 'seeked', 'timeupdate']) audio.addEventListener(event, detail);
  $('play').addEventListener('click', () => { log('화면 버튼: 재생/일시정지'); audio.paused ? play() : pause(); });
  $('previous').addEventListener('click', () => { log('화면 버튼: 이전'); move(-1); });
  $('next').addEventListener('click', () => { log('화면 버튼: 다음'); move(1); });
  $('finish').addEventListener('click', () => { wanted = false; audio.pause(); audio.removeAttribute('src'); audio.load(); state('none'); if (session) session.metadata = null; $('state').textContent = '시험 종료'; $('play').textContent = '시험 소리 재생'; log('화면 버튼: 시험 종료'); detail(); });
  detail();
})();
