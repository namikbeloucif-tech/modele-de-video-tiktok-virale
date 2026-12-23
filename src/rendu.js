// node rendu.js planche t1,t2.. dossier | node rendu.js film debut fin dossier
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path');
(async()=>{const [mode,a,b,c]=process.argv.slice(2);const ty={'.js':'text/javascript','.html':'text/html','.json':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':ty[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)})}).listen(0);await new Promise(r=>srv.once('listening',r));
const br=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await br.newPage();p.on('console',m=>{if(m.type()==='error')console.log(m.text())});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`http://localhost:${srv.address().port}/index.html?ep=${process.env.EP||""}&s=${mode==='planche'?.33:(process.env.S||.6667)}`);await p.waitForFunction('window.READY',null,{timeout:60000});if(await p.evaluate('READY')<0)throw Error('film.js ne se charge pas');
const out=mode==='planche'?b:c;fs.mkdirSync(out,{recursive:true});const T0=Date.now();
if(mode==='planche'){let ts=a==='auto'?await p.evaluate(()=>CUTS.map((x,i)=>x+((CUTS[i+1]??DUR)-x)*.72)):a.split(',').map(Number);let i=0;for(const t of ts)fs.writeFileSync(`${out}/${String(i++).padStart(4,'0')}.jpg`,Buffer.from(await p.evaluate(t=>shot(t),t),'base64'));console.log(ts.length,'images',Date.now()-T0,'ms',ts.map(x=>x.toFixed(1)).join(' '))}
else{for(let i=+a;i<+b;i++){const f=`${out}/${String(i).padStart(5,'0')}.jpg`;if(fs.existsSync(f))continue;fs.writeFileSync(f+'.tmp',Buffer.from(await p.evaluate(t=>shot(t),i/30),'base64'));fs.renameSync(f+'.tmp',f)}console.log('ok',a,b,Date.now()-T0)}
await br.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)});
