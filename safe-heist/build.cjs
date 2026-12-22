const fs = require('node:fs');
const path = require('node:path');
const modules = path.resolve(__dirname, '../gable/node_modules');
const esbuild = require(path.join(modules,'esbuild'));
const js = esbuild.buildSync({
  absWorkingDir: __dirname, entryPoints:['scene.js'], bundle:true, write:false,
  minify:true, legalComments:'inline', nodePaths:[modules], target:'es2020'
}).outputFiles[0].text;
const license = fs.readFileSync(path.join(modules,'three/LICENSE'),'utf8');
const html = fs.readFileSync(path.join(__dirname,'player.html'),'utf8');
fs.writeFileSync(path.join(__dirname,'Safe Heist.html'),html.replace('/*SCENE*/', () => '/*\n'+license+'\n*/\n'+js.replace(/<\/script/gi,'<\\/script')));
