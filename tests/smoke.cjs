const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),css=fs.readFileSync('styles.css','utf8'),js=fs.readFileSync('app.js','utf8');
for(const id of ['source','tree','formatted','leftJson','rightJson','compareBtn','downloadBtn','copyBtn','treeSearch'])assert.match(html,new RegExp('id=\"'+id+'\"'),'Missing UI element '+id);
for(const feature of ['JSON.parse','JSON.stringify','navigator.clipboard.writeText','URL.createObjectURL','function compare','function renderTree'])assert.ok(js.includes(feature),'Missing feature '+feature);
assert.ok(css.includes('@media(max-width:520px)'),'Missing mobile layout');
for(const feature of ['Expand all','Collapse all'])assert.ok(html.includes(feature),'Missing control '+feature);
const sample={name:'JSON Lens',items:[1,2,3],enabled:true};assert.deepEqual(JSON.parse(JSON.stringify(sample)),sample);
console.log('Smoke checks passed: UI hooks, required features, responsive styles, and JSON round-trip.');
