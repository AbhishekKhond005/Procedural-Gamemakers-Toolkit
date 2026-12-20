import {build} from '../procedural_house_generator/node_modules/esbuild/lib/main.js'
import {resolve} from 'node:path'
await build({entryPoints:['src/app.js'],bundle:true,minify:true,legalComments:'external',
 nodePaths:[resolve('../procedural_house_generator/node_modules')],outfile:'world.js'})
