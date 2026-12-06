const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const root=path.resolve(__dirname,'..');
const urls=JSON.parse(fs.readFileSync(path.join(root,'docs/imagens-originais.json'),'utf8'));
async function run(){
 for(const [name, sources] of Object.entries(urls)){
  try {
   const response=await fetch(sources[0],{signal:AbortSignal.timeout(15000)});
   if(!response.ok)throw new Error(`HTTP ${response.status}`);
   const bytes=Buffer.from(await response.arrayBuffer());
   const original=sharp(bytes);const {width}=await original.metadata();
   const sizes=name.startsWith('logo')?[64,128]:[480,960];
   const actual=sizes.map(n=>Math.min(n,width));
   for(let i=0;i<2;i++)await original.clone().resize({width:actual[i]}).webp({quality:88}).toFile(path.join(root,`assets/img/${name}-${i?'large':'small'}.webp`));
   for(const page of fs.readdirSync(root).filter(f=>f.endsWith('.html'))){
    const file=path.join(root,page);let html=fs.readFileSync(file,'utf8');
    html=html.replace(new RegExp(`assets/img/${name}-small\\.webp \\d+w, assets/img/${name}-large\\.webp \\d+w`,'g'),`assets/img/${name}-small.webp ${actual[0]}w, assets/img/${name}-large.webp ${actual[1]}w`);
    fs.writeFileSync(file,html);
   }
   console.log('Original recuperada:',name);
  }catch(e){console.warn('Recorte preservado:',name,e.message);process.exitCode=1;}
 }
}
run();
