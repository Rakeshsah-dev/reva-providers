'use strict';
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const {execFile} = require('node:child_process');
const {promisify} = require('node:util');
const exec=promisify(execFile);
const posts=require('./modules/revaPlaylist/posts');
const meta=require('./modules/revaPlaylist/meta');
const streams=require('./modules/revaPlaylist/stream');
(async()=>{
const dir=await fs.mkdtemp(path.join(os.tmpdir(),'reva-playlist-fixture-'));
let server;
try {
  await exec('ffmpeg',['-hide_banner','-loglevel','error','-f','lavfi','-i','testsrc2=size=160x90:rate=10','-t','3','-an','-c:v','libx264','-g','10','-pix_fmt','yuv420p',path.join(dir,'fixture.mp4')]);
  await exec('ffmpeg',['-hide_banner','-loglevel','error','-i',path.join(dir,'fixture.mp4'),'-c','copy','-hls_time','1','-hls_playlist_type','vod',path.join(dir,'fixture.m3u8')]);
  await exec('ffmpeg',['-hide_banner','-loglevel','error','-i',path.join(dir,'fixture.mp4'),'-c','copy','-seg_duration','1','-f','dash',path.join(dir,'fixture.mpd')]);
  await fs.writeFile(path.join(dir,'catalog.m3u'),'#EXTM3U\n#EXTINF:-1 group-title="Demo",Generated MP4\nfixture.mp4\n#EXTINF:-1 group-title="Demo",Generated HLS\nfixture.m3u8\n#EXTINF:-1 group-title="Demo",Generated DASH\nfixture.mpd\n');
  server=http.createServer(async(req,res)=>{
    const n=new URL(req.url,'http://localhost').pathname.slice(1);
    try{if(!/^[a-z0-9._-]+$/i.test(n))throw Error('invalid');const file=await fs.readFile(path.join(dir,n));res.end(file);}catch{res.writeHead(404).end();}
  });
  await new Promise((resolve,reject)=>server.listen(0,'127.0.0.1',resolve).once('error',reject));
  const addr='http://127.0.0.1:'+server.address().port+'/catalog.m3u';
  const providerContext={kvStore:{get:async()=>addr},axios:{get:async url=>{const r=await fetch(url);assert.ok(r.ok);return {data:await r.text(),request:{responseURL:r.url}};}}};
  const entries=await posts.getPosts({providerContext});
  assert.equal(entries.length,3);
  for(const e of entries){
    const detail=await meta.getMeta({providerContext,link:e.link});
    const [stream]=await streams.getStream({providerContext,link:detail.linkList[0].directLinks[0].link});
    const check=await exec('ffmpeg',['-hide_banner','-loglevel','error','-i',stream.link,'-map','0:v:0','-frames:v','10','-f','framemd5','-'],{timeout:15000});
    assert.ok(check.stdout.split('\n').filter(x=>x.startsWith('0,')).length>=5);
    console.log(stream.type+': provider catalogue -> details -> stream -> decoded video');
  }
}finally{
  if(server)await new Promise(r=>server.close(r));
  await fs.rm(dir,{recursive:true,force:true});
}
})().catch(e=>{console.error(e);process.exitCode=1;});
