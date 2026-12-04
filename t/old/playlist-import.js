import {parseYouTubeURL} from './music.js?v=20261105-app17';

export function parsePlaylistImport(data) {
  if (data?.format !== 'jadu-track-list' || data.version !== 1 ||
      !Array.isArray(data.tracks) || !data.tracks.length || data.tracks.length > 500)
    throw new Error('올바른 자두 곡 목록이 아니에요.');
  const tracks = [], seen = new Set();
  for (const item of data.tracks) {
    const track = parseYouTubeURL(item?.url);
    if (!track || track.kind !== 'video' || typeof item.title !== 'string' || typeof item.author !== 'string')
      throw new Error('가져올 곡의 영상 주소나 제목을 확인해 주세요.');
    if (seen.has(track.id)) continue;
    seen.add(track.id);
    track.title = item.title.trim().slice(0, 300) || track.title;
    track.author = item.author.trim().slice(0, 200);
    tracks.push(track);
  }
  const sourceURL = typeof data.sourceURL === 'string' &&
    /^https:\/\/open\.spotify\.com\/playlist\/[A-Za-z0-9]{22}$/.test(data.sourceURL) ? data.sourceURL : '';
  return {name: String(data.name || '가져온 목록').slice(0, 100), sourceURL, tracks,
    sourceCount: Math.max(data.tracks.length, Math.min(500, Number(data.sourceCount) || data.tracks.length)),
    duplicateCount: data.tracks.length - tracks.length,
    unresolved: Array.isArray(data.unresolved) ? data.unresolved.slice(0, 500).map(v => String(v).slice(0, 400)) : []};
}

export async function playlistImportFromHash(hash) {
  if (!hash.startsWith('#jadu-list=')) return null;
  const encoded = hash.slice(11);
  if (!encoded || encoded.length > 64000 || !/^[A-Za-z0-9_-]+$/.test(encoded))
    throw new Error('가져오기 링크가 잘렸어요. 원래 링크를 다시 열어 주세요.');
  if (typeof DecompressionStream !== 'function')
    throw new Error('이 브라우저에서 가져오기 링크를 열지 못했어요. 최신 Safari나 Brave에서 열어 주세요.');
  const binary = atob(encoded.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(encoded.length / 4) * 4, '='));
  const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
  const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
  const chunks = []; let size = 0;
  try {
    while (true) {
      const {value, done} = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 400000) { await reader.cancel(); throw new Error('가져올 곡 목록이 너무 커요.'); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const decoded = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { decoded.set(chunk, offset); offset += chunk.length; }
  return parsePlaylistImport(JSON.parse(new TextDecoder('utf-8', {fatal: true}).decode(decoded)));
}
