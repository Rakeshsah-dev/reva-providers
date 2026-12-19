// @vega-provider revaPlaylist
// @vega-version 0.1.0
"use strict";
(function(){
const MAX = 2 * 1024 * 1024;
const clean = value => typeof value === 'string' ? value.trim().slice(0,240) : '';
function web(value, base) {
  if (typeof value !== 'string' || value.length > 4096 || /[\u0000-\u001f|]/.test(value)) return null;
  try {
    const url = base ? new URL(value,base) : new URL(value);
    if (!['http:','https:'].includes(url.protocol) || url.username || url.password || !url.hostname) return null;
    url.hash = '';
    return url;
  } catch (_) { return null; }
}
function readExtInfo(line) {
  const payload = line.slice(8);
  let quote = false, comma = -1;
  for (let i=0;i<payload.length;i++) {
    if (payload[i] === '"') quote = !quote;
    if (payload[i] === ',' && !quote) { comma=i; break; }
  }
  if (comma < 0) return null;
  const attrs = Object.create(null);
  for (const m of payload.slice(0,comma).matchAll(/([a-z0-9_-]+)\s*=\s*"([^"]*)"/gi)) attrs[m[1].toLowerCase()] = clean(m[2]);
  return {title:clean(payload.slice(comma+1)) || attrs['tvg-name'] || '', group:attrs['group-title'] || '', logo:attrs['tvg-logo'] || ''};
}
// Stable reference only: no playlist or stream URL is put in catalogue/history links.
function ref(value) {
  let a=2166136261,b=0x5bd1e995;
  for(let i=0;i<value.length;i++){const c=value.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b^c,1597334677);}
  return 'https://reva-playlist.invalid/item/'+(a>>>0).toString(36)+'-'+(b>>>0).toString(36);
}
function parse(body, base) {
  if (typeof body !== 'string' || body.length > MAX) throw new Error('Playlist is too large or is not a text file.');
  const text=body.replace(/^\uFEFF/,'').trim();
  if (!/^#EXTM3U(?:[ \t]|\r?\n|$)/i.test(text)) throw new Error('Use an extended M3U playlist link, not a web page.');
  if (/^#EXT-X-(?:TARGETDURATION|STREAM-INF|MEDIA-SEQUENCE|PLAYLIST-TYPE|ENDLIST)\b/im.test(text)) throw new Error('Use the channel playlist URL, not a single HLS stream URL.');
  const entries=[], seen=new Set();
  let pending=null;
  for (const raw of text.split(/\r?\n/)) {
    const line=raw.trim();
    if (/^#EXTINF:/i.test(line)) {pending=line.length<8192?readExtInfo(line):null; continue;}
    if (!line || line.startsWith('#') || !pending) continue;
    const record=pending; pending=null;
    const uri=web(line,base);
    if (!uri || !record.title || seen.has(uri.href)) continue;
    const p=uri.pathname.toLowerCase();
    const format=p.endsWith('.m3u8')?'m3u8':p.endsWith('.mp4')?'mp4':p.endsWith('.mpd')?'dash':null;
    if(!format) continue;
    const logo=record.logo?web(record.logo,base):null;
    const image=logo&&logo.protocol==='https:'&&!logo.search?logo.href:'';
    entries.push({title:record.title,group:record.group,image,url:uri.href,format,ref:ref(uri.href)});
    seen.add(uri.href);
    if(entries.length>=2500)break;
  }
  return entries;
}
async function load(args) {
  const ctx=args.providerContext;
  const stored=await ctx?.kvStore?.get('playlistUrl');
  if (typeof stored!=='string' || !stored.trim()) return [];
  const src=web(stored.trim());
  if(!src) throw new Error('Enter a valid HTTP or HTTPS playlist URL.');
  if (!ctx?.axios?.get) throw new Error('The provider network client is unavailable.');
  let response;
  try {
    response=await ctx.axios.get(src.href,{responseType:'text',timeout:12000,maxContentLength:MAX,signal:args.signal});
  } catch (_) {throw new Error('Could not read your playlist. Check its address and availability.');}
  const responseUrl=web(response?.request?.responseURL||'') || src;
  return parse(response?.data,responseUrl.href);
}
const post=e=>({title:e.title,link:e.ref,image:e.image,provider:'revaPlaylist',tag:e.group});
const item=async(args)=>(typeof args.link==='string'&&args.link.startsWith('https://reva-playlist.invalid/item/'))?(await load(args)).find(e=>e.ref===args.link):undefined;
function page(items, n=1){const p=Number(n); if(!Number.isSafeInteger(p)||p<1||p>63)return [];return items.slice((p-1)*40,p*40);}


exports.getPosts = async (args={}) => { const list=await load(args); const f=args.filter; return page(list.filter(x=>!f||f==="all"||f==="group:"+x.group),args.page).map(post); }; exports.getSearchPosts = async (args={}) => { const words=clean(args.searchQuery).toLowerCase().split(/\s+/).filter(Boolean); if(!words.length)return []; return page((await load(args)).filter(e=>words.every(w=>(e.title+" "+e.group).toLowerCase().includes(w))),args.page).map(post); };
})();
