const fs = require('node:fs');
const path = require('node:path');
const {compile} = require('tailwindcss');
const root = path.resolve(__dirname, '..');
const tailwind = path.dirname(require.resolve('tailwindcss/package.json'));
async function run() {
  const source = fs.readFileSync(path.join(root,'assets/css/stitch-source.css'),'utf8');
  const compiler = await compile(source, {base: root, loadStylesheet: async (id) => {
    const file = id==='tailwindcss' ? path.join(tailwind,'index.css') : path.join(tailwind,id);
    return {content:fs.readFileSync(file,'utf8'),base:path.dirname(file)};
  }});
  const candidates = new Set();
  for (const name of fs.readdirSync(root).filter(n=>n.endsWith('.html'))) {
    const html=fs.readFileSync(path.join(root,name),'utf8');
    for(const match of html.matchAll(/class="([^"]*)"/g)) for(const cls of match[1].split(/\s+/)) if(cls) candidates.add(cls.replace(/&amp;/g,'&'));
  }
  fs.writeFileSync(path.join(root,'assets/css/stitch.css'), compiler.build([...candidates]));
}
run().catch(e=>{console.error(e);process.exit(1)});
