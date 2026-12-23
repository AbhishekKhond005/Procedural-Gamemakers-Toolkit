// @ts-check
import {lstatSync,realpathSync} from 'node:fs'
import {join} from 'node:path'
export const uuid=/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/
export const collections=new Set(['assets','prefabs','materials','districts','gameplay'])

/** Walk one component at a time, including nonexistent write targets.
 * @param {string} root @param {...string} names */
export function safePath(root,...names){
 let path=root
 for(const name of names){
   if(!/^[a-zA-Z0-9._-]+$/.test(name)||name==='.'||name==='..')throw Error('Invalid path')
   path=join(path,name)
   const stat=lstatSync(path,{throwIfNoEntry:false})
   if(stat&&(stat.isSymbolicLink()||realpathSync.native(path)!==path||stat.isFile()&&stat.nlink>1))
     throw Error('Linked file refused')
 }
 return path
}
