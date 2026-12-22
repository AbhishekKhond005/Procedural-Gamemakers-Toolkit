import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('../../',import.meta.url))
for(const [dir,file] of [['map-maker','geometry.mjs'],['world-maker','walls.mjs'],['world-maker','terrain.mjs']]){
 const result=spawnSync(process.execPath,['tests/'+file],{cwd:root+dir,encoding:'utf8'})
 console.log(dir+'/'+file+'\
'+result.stdout+result.stderr)
 if(result.status!==0)process.exit(result.status||1)
}
