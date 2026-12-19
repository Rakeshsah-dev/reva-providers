'use strict';
const fs = require('node:fs');
const path = require('node:path');
const dist = path.join(__dirname, 'modules', 'revaPlaylist');
const lib = fs.readFileSync(path.join(__dirname, 'm3u-core.js'), 'utf8');
const header = '// @vega-provider revaPlaylist\n// @vega-version 0.1.0\n"use strict";\n';
const shared = (s) => header + '(function(){\n' + lib + '\n' + s + '\n})();\n';
const modules = {
  'catalog.js': shared('exports.catalog = async (args={}) => [{title:"All streams",filter:"all"}, ...[...new Set((await load(args)).map(x=>x.group).filter(Boolean))].slice(0,30).map(x=>({title:x,filter:"group:"+x}))]; exports.genres=[];'),
  'posts.js': shared('exports.getPosts = async (args={}) => { const list=await load(args); const f=args.filter; return page(list.filter(x=>!f||f==="all"||f==="group:"+x.group),args.page).map(post); }; exports.getSearchPosts = async (args={}) => { const words=clean(args.searchQuery).toLowerCase().split(/\\s+/).filter(Boolean); if(!words.length)return []; return page((await load(args)).filter(e=>words.every(w=>(e.title+" "+e.group).toLowerCase().includes(w))),args.page).map(post); };'),
  'meta.js': shared('exports.getMeta = async (args={}) => {const e=await item(args); if(!e) throw new Error("This item is no longer in the playlist."); return {title:e.title,image:e.image,poster:e.image,synopsis:e.group?"Playlist group: "+e.group:"From your M3U playlist.",type:"movie",populateMeta:false,quickDownload:false,tags:e.group?[e.group]:[],linkList:[{title:"Play",directLinks:[{title:"Play",link:e.ref,type:"movie",quickDownload:false}]}]}; };'),
  'stream.js': shared('exports.getStream = async (args={}) => { const e=await item(args); if(!e||args.isDownload)return []; return [{server:"Reva Playlist",link:e.url,type:e.format}]; };'),
  'episodes.js': header + 'exports.getEpisodes = async () => [];\n',
  'settings.js': header + 'exports.getSettingsSchema = async () => [{type:"text",key:"playlistUrl",label:"M3U playlist URL",description:"Paste a playlist you own or have permission to use. Keep signed or private links on your device.",defaultValue:"",placeholder:"https://example.com/playlist.m3u"}];\n',
};
fs.mkdirSync(dist, {recursive:true});
for (const name of Object.keys(modules)) fs.writeFileSync(path.join(dist,name),modules[name]);
