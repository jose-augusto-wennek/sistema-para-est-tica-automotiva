// Materialize é instalado pelo NPM. Mantemos apenas grid, botão, sidenav, modal e waves
// para evitar que os seletores globais do framework alterem o layout original do Stitch.
const fs = require('node:fs');
const path = require('node:path');
const postcss = require('postcss');
const file = require.resolve('materialize-css/dist/css/materialize.css');
const root = postcss.parse(fs.readFileSync(file,'utf8'));
const component = /\.(?:row|col|btn(?:-small|-large|-flat|-floating)?|sidenav(?:-overlay|-trigger)?|drag-target|modal(?:-overlay|-content|-footer|-close|-fixed-footer)?|waves-[\w-]+)(?![\w-])/;
root.walkRules(rule => {
  const selectors = rule.selectors.filter(s=>component.test(s));
  if (selectors.length) rule.selectors = selectors;
  else rule.remove();
});
root.walkAtRules(rule=>{if (rule.nodes && !rule.nodes.length)rule.remove();});
fs.writeFileSync(path.join(__dirname,'../assets/css/materialize-selecionado.css'), '/*! Materialize CSS 1.0.0 — MIT; regras selecionadas de materialize.css */\n'+root.toString());
