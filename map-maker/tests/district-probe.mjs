// Stress the layout separately from the Gable batch cost. Use one real
// catalogue across the matrix so only the planning seed changes.
import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {moduleFiles} from '../../shared/build-tools.mjs'
const root=fileURLToPath(new URL('../../',import.meta.url))
const modules=['./asset-maker/src/assets.js',...moduleFiles('grove'),...moduleFiles('asset-maker')]
const result=await build({
 stdin:{contents:modules.map(path=>'import '+JSON.stringify(path)).join('\n')+`
 import {cityLibrary} from './map-maker/src/city-library.js'
 import {generateDistrict} from './map-maker/src/district/index.js'
 import {serialize,parse} from './map-maker/src/files.js'
 Object.assign(window,{cityLibrary,generateDistrict,serialize,parse})`,resolveDir:root},
 bundle:true,write:false,nodePaths:['gable','map-maker'].map(d=>resolve(root,d,'node_modules'))
})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage()
 await page.goto(new URL('../index.html',import.meta.url).href)
 await page.addScriptTag({content:result.outputFiles[0].text})
 await page.evaluate(async()=>{window.assets=await cityLibrary(21,[],undefined,true)})
 for(let k=0;k<44;k++){
  const settings={size:1+k%6,rows:1+Math.floor(k/6)%6,seed:k*244+7,
   theme:['works','residential','mixed','commercial','mixed'][k%5],transit:k%5===0?'off':'cross'}
  await page.evaluate(options=>{
   try{
    const {doc,geo}=generateDistrict(options,assets)
    const loaded=parse(JSON.stringify(serialize(doc,geo)))
    if(!loaded.objects.length||!loaded.roads.some(r=>r.type==='alley'))throw Error('Empty district or missing alley')
    const hasRail=loaded.objects.some(o=>loaded.assets[o.assetKey].silhouette.rail)
    if(hasRail!==(options.transit==='cross'))throw Error('Unexpected transit')
   }catch(error){throw Error(JSON.stringify(options)+' '+error.message)}
  },settings)
 }
 console.log('44 districts across all 36 dimensions generated, validated and reopened')
}finally{await browser.close()}
