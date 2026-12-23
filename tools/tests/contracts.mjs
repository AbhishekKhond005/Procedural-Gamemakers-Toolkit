import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash, randomUUID} from 'node:crypto'
import {createRequire} from 'node:module'
import {fileURLToPath, pathToFileURL} from 'node:url'
import {mkdtempSync, readFileSync, writeFileSync, copyFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {parse, serialize, validateUnit} from '../../map-maker/src/files.js'
import {derive} from '../../map-maker/src/tools/road.js'
import {
  assetKeyOf, copyEditorEntry, createEditorState, createProjectExport, deleteEditorEntry,
  documentIds, pinnedDependencies, pruneEditor, remapEditorIds, validateEditor,
  validateEditorItemReferences, validateEditorReferences, validateProjectExport
} from '../../shared/core/contracts.js'
import {
  clearDescriptions, descriptionKey, normalizeDescription, recordRevision, storedDescription,
  validateDescription
} from '../../shared/core/descriptions.js'
import {preflightDependencies, assertDependencies} from '../../shared/core/dependencies.js'
import {describeAsset, registeredGenerators, validateAsset, buildVisual} from '../../shared/core/generators.js'
import {
  migrateEditor, migratePortableMap, migrateProjectExport, migrateProjectRevision
} from '../../shared/core/migrations.js'
import {
  decodePathSegment, escapePathSegment, expandUnits, legacyAliases, legacyUnitPath,
  resolveUnitAlias, unitPath, unitPathAliases
} from '../../shared/core/units.js'
import '../../shared/generator-registry.js'
import {buildManifest} from '../../shared/build-tools.mjs'
import {startProject} from '../project-server.mjs'

const root=fileURLToPath(new URL('../../',import.meta.url))
const temp=mkdtempSync(join(tmpdir(),'city-contracts-'))
const example=name=>join(root,'map-maker/examples',name)
const gardenFile=join(temp,'Garden District.json')
copyFileSync(example('Garden District.json'),gardenFile)
console.log('Contract checks',temp)

function mapDoc(name){
  const text=readFileSync(example(name),'utf8')
  const doc=parse(text)
  return {text,doc,original:JSON.parse(text)}
}

test('all example maps round-trip v1 JSON with stable placements, seeds, footprints and IDs',()=>{
  for(const name of ['Garden District.json','District-21.json','District-21-dense.json']){
    const {text,doc,original}=mapDoc(name)
    const before=structuredClone(doc)
    const geo=derive(doc)
    const out=serialize(doc,geo)
    const again=parse(JSON.stringify(out))
    assert.equal(again.objects.length,doc.objects.length,name+' placement count')
    assert.equal(again.land.length,doc.land.length,name+' land count')
    assert.equal(again.roads.length,doc.roads.length,name+' road count')
    assert.equal(Object.keys(again.assets).length,Object.keys(doc.assets).length,name+' asset count')
    assert.equal(JSON.stringify(again),JSON.stringify(before),name+' editable document changed')
    for(const [i,placement] of again.objects.entries()){
      const prior=doc.objects[i]
      for(const key of ['instanceId','category','assetId','assetKey','position','rotation','elevation','seed','generatorVersion'])
        assert.deepEqual(placement[key],prior[key],name+' placement '+i+' '+key)
      const asset=again.assets[placement.assetKey]
      assert.deepEqual(asset.silhouette.layers,doc.assets[prior.assetKey].silhouette.layers,name+' footprint '+i)
      assert.deepEqual(asset.record,doc.assets[prior.assetKey].record,name+' record '+i)
    }
    for(const [key,asset] of Object.entries(doc.assets))
      assert.equal(assetKeyOf(asset),key,name+' asset key')
    assert.equal(out.format,'map-maker')
    assert.equal(out.version,1)
    assert.equal(out.metadata.units,'m')
    assert.equal(out.metadata.unitsPerMetre,.9)
    assert.deepEqual(out.metadata.axes,['x','z'])
    assert.equal(out.metadata.up,'+Y')
    assert.deepEqual(out.landmass,original.landmass)
    assert.deepEqual(out.objects,original.objects)
    assert.deepEqual(out.assets,original.assets)
    if(name!=='Garden District.json'){
      assert.equal(JSON.stringify(out),JSON.stringify(original),name+' portable JSON not exact')
      assert.deepEqual(out.footpaths,original.footpaths)
      assert.deepEqual(out.medians,original.medians)
      assert.deepEqual(out.pavement,original.pavement)
    }
    const second=serialize(again,derive(again))
    assert.equal(JSON.stringify(second),JSON.stringify(out),name+' second round trip')
    assert.ok(text.length>0)
  }
  const {doc}=mapDoc('Garden District.json')
  const invalid=JSON.parse(readFileSync(example('Garden District.json'),'utf8'))
  const assetKey=Object.keys(invalid.assets).find(key=>invalid.assets[key].category==='house')
  invalid.assets[assetKey].generatorVersion='gable/9.0.0'
  for(const placement of invalid.objects)
    if(placement.assetKey===assetKey)placement.generatorVersion='gable/9.0.0'
  assert.throws(()=>parse(JSON.stringify(invalid)),/Unknown required version gable\/9\.0\.0 for house/)
  for(const category of ['prop','tree']){
    const variant=JSON.parse(readFileSync(example('District-21.json'),'utf8'))
    const key=Object.keys(variant.assets).find(item=>variant.assets[item].category===category)
    variant.assets[key].generatorVersion=category==='prop'?'asset-maker/9':'9'
    for(const placement of variant.objects)if(placement.assetKey===key)
      placement.generatorVersion=variant.assets[key].generatorVersion
    assert.throws(()=>parse(JSON.stringify(variant)),new RegExp('Unknown required version .* for '+category))
  }
  assert.equal(doc.objects.length,24)
})

test('generator registry validates, describes and caches every example asset',()=>{
  clearDescriptions()
  assert.deepEqual(registeredGenerators().map(item=>item.category).sort(),['house','prop','tree','unit'])
  const kinds=new Map()
  for(const name of ['Garden District.json','District-21.json','District-21-dense.json']){
    const {doc}=mapDoc(name)
    for(const [key,asset] of Object.entries(doc.assets)){
      validateAsset(asset)
      const description=describeAsset(asset)
      assert.equal(description.assetKey,key)
      assert.equal(description.category,asset.category)
      assert.equal(description.assetId,asset.assetId)
      assert.equal(description.generatorVersion,asset.generatorVersion)
      assert.equal(description.recordRevision,recordRevision(asset.record))
      assert.equal(storedDescription(asset),description)
      assert.equal(descriptionKey(asset),key+'|'+String(asset.generatorVersion)+'|'+description.recordRevision)
      for(const field of ['tags','materials','colliders','walkSurfaces','anchors','sockets','interactions'])
        assert.ok(Array.isArray(description[field]),key+' '+field)
      assert.ok(description.bounds.min.length===3&&description.bounds.max.length===3)
      assert.ok(description.bounds.min.every(Number.isFinite)&&description.bounds.max.every(Number.isFinite))
      for(const part of [...description.anchors,...description.sockets]){
        assert.ok(part.id&&part.kind)
        assert.ok(part.position.length===3&&part.position.every(Number.isFinite))
        assert.ok(Number.isFinite(part.yaw))
      }
      for(const interaction of description.interactions){
        assert.ok(interaction.id&&interaction.kind)
        if(interaction.socket!==undefined)
          assert.ok(description.sockets.some(socket=>socket.id===interaction.socket))
      }
      kinds.set(asset.category,{asset,description})
    }
  }
  const house=kinds.get('house')
  assert.ok(house.description.tags.includes('house'))
  assert.ok(house.description.sockets.length>0)
  assert.ok(house.description.interactions.length>0)
  assert.ok(house.description.walkSurfaces.length>0)
  const prop=kinds.get('prop')
  assert.ok(prop.description.tags.includes('prop'))
  const metro=Object.values(mapDoc('District-21.json').doc.assets).find(asset=>asset.silhouette?.rail)
  const rail=describeAsset(metro)
  assert.ok(rail.anchors.some(anchor=>anchor.kind==='rail-connector'))
  assert.ok(rail.anchors.some(anchor=>anchor.kind==='rail-berth'))
  const tree=kinds.get('tree')
  assert.ok(tree.description.tags.includes('tree'))
  assert.ok(tree.description.materials.includes('bark'))
  const {asset:houseAsset,description:houseDescription}=house
  const changed=structuredClone(houseAsset)
  changed.record.seed=(changed.record.seed??0)+1
  const next=describeAsset(changed)
  assert.notEqual(next.recordRevision,houseDescription.recordRevision)
  assert.notEqual(next,houseDescription)
  assert.equal(storedDescription(changed),next)
  assert.equal(storedDescription(houseAsset),houseDescription)
  const older=structuredClone(houseAsset)
  older.generatorVersion='gable/1.0.0'
  assert.notEqual(descriptionKey(older),descriptionKey(houseAsset))
  assert.equal(describeAsset(older).generatorVersion,'gable/1.0.0')
  assert.throws(()=>validateAsset({...houseAsset,generatorVersion:'gable/9.0.0'}),/Unknown required version gable\/9\.0\.0 for house/)
  assert.throws(()=>describeAsset({...houseAsset,generatorVersion:'gable/9.0.0'}),/Unknown required version/)
})

test('descriptions reject NaN, duplicate part IDs and broken references; optional arrays default empty',()=>{
  const tree=Object.values(mapDoc('District-21.json').doc.assets).find(asset=>asset.category==='tree')
  const description=describeAsset(tree)
  const normalized=normalizeDescription({
    assetKey:description.assetKey,category:description.category,assetId:description.assetId,
    generatorVersion:description.generatorVersion,recordRevision:description.recordRevision,
    bounds:description.bounds
  })
  for(const field of ['tags','materials','colliders','walkSurfaces','anchors','sockets','interactions'])
    assert.deepEqual(normalized[field],[])
  assert.throws(()=>validateDescription({...description,bounds:{min:[NaN,0,0],max:[1,1,1]}}),/Invalid number/)
  assert.throws(()=>validateDescription({...description,anchors:[{id:'a',kind:'marker',position:[0,0,0],yaw:0}],
    sockets:[{id:'a',kind:'door',position:[0,0,0],yaw:0}]}),/Missing or duplicate description part ID/)
  assert.throws(()=>validateDescription({...description,
    interactions:[{id:'use',kind:'door',socket:'missing'}]}),/Broken description socket reference/)
  assert.throws(()=>validateDescription({...description,
    interactions:[{id:'use',kind:'marker',anchor:'missing'}]}),/Broken description anchor reference/)
  assert.throws(()=>validateDescription({...description,anchors:[{id:'a',kind:'marker',position:[0,NaN,0],yaw:0}]}),/Invalid number/)
})

test('explicit migrations work on copies and preserve legacy data',()=>{
  const {original}=mapDoc('Garden District.json')
  const existing=original.objects[0].instanceId
  const legacy={tool:'place',selected:{key:'objects',id:existing}}
  const legacyCopy=structuredClone(legacy)
  const editor=migrateEditor(legacy)
  assert.deepEqual(legacy,legacyCopy)
  assert.equal(editor.version,1)
  assert.deepEqual(editor.selection,{key:'objects',id:existing})
  assert.deepEqual(editor.items,{})
  assert.throws(()=>validateEditor({version:2,tool:'select',selection:null,items:{}}),/Unsupported editor schema version 2/)
  assert.throws(()=>validateEditor({version:0,tool:'select',selection:null,items:{}}),/Invalid editor schema version/)

  const future=structuredClone(original)
  future.version=2
  const futureCopy=structuredClone(future)
  assert.throws(()=>migratePortableMap(future),/Unsupported map schema version 2/)
  assert.deepEqual(future,futureCopy)
  const migrated=migratePortableMap(original)
  assert.notEqual(migrated,original)
  assert.equal(migrated.version,1)
  assert.deepEqual(migrated.objects,original.objects)

  const exported=createProjectExport({
    map:original,editor:legacy,dependencies:{generators:{gable:'gable/1.1.0'},records:[]}
  })
  const exportFuture=structuredClone(exported)
  exportFuture.schema=2
  const exportFutureCopy=structuredClone(exportFuture)
  assert.throws(()=>migrateProjectExport(exportFuture),/Unsupported project export schema 2/)
  assert.deepEqual(exportFuture,exportFutureCopy)
  const migratedExport=migrateProjectExport({...structuredClone(exported),editor:legacy})
  assert.deepEqual(migratedExport.editor.selection,{key:'objects',id:existing})
  assert.deepEqual(migratedExport.map,original)
  const broken=structuredClone(exported)
  broken.editor.selection={key:'objects',id:'missing'}
  assert.throws(()=>validateProjectExport(broken),/Broken editor reference: objects\/missing/)
  assert.throws(()=>createProjectExport({map:original,editor:{version:1,tool:'select',selection:null,items:{missing:{}}}}),/Broken editor reference: missing/)

  const revision={id:'r1',parent:null,created:'2026-01-01T00:00:00.000Z',world:original,
    catalogue:{},editor:legacy}
  const revisionCopy=structuredClone(revision)
  const migratedRevision=migrateProjectRevision(revision)
  assert.deepEqual(revision,revisionCopy)
  assert.equal(migratedRevision.editor.version,1)
  assert.deepEqual(migratedRevision.editor.selection,{key:'objects',id:existing})
  assert.notEqual(migratedRevision.world,original)
})

test('editor metadata is keyed, remapped on duplicate/delete and checked for broken references',()=>{
  const state=createEditorState({
    tool:'select',selection:{key:'objects',id:'a'},
    items:{a:{label:'A',parentId:'g',group:'g'},g:{label:'Group'},b:{label:'B'}}
  })
  const copied=copyEditorEntry(state,'a','c')
  assert.deepEqual(copied.items.c,state.items.a)
  assert.deepEqual(copied.items.a,state.items.a)
  assert.equal(copied.items.c.label,'A')
  const remapped=remapEditorIds(state,{a:'c',g:'h'})
  assert.deepEqual(remapped.selection,{key:'objects',id:'c'})
  assert.deepEqual(Object.keys(remapped.items).sort(),['b','c','h'])
  assert.equal(remapped.items.c.parentId,'h')
  assert.equal(remapped.items.c.group,'h')
  const deleted=deleteEditorEntry(state,'a')
  assert.equal(deleted.items.a,undefined)
  assert.equal(deleted.items.b.label,'B')
  assert.equal(deleted.selection,null)
  const doc={land:[{id:'g'}],roads:[],objects:[{instanceId:'a'},{instanceId:'b'}],assets:{}}
  const pruned=pruneEditor(state,{...doc,land:[]})
  assert.deepEqual(Object.keys(pruned.items).sort(),['a','b'])
  assert.equal(pruned.items.a.parentId,undefined)
  assert.equal(pruned.items.a.group,undefined)
  assert.deepEqual(validateEditorReferences(state,doc).items,state.items)
  assert.throws(()=>validateEditorReferences({...state,selection:{key:'objects',id:'missing'}},doc),/Broken editor reference: objects\/missing/)
  assert.throws(()=>validateEditorReferences({...state,items:{missing:{}}},doc),/Broken editor reference: missing/)
  assert.throws(()=>validateEditorItemReferences({...state,items:{a:{parentId:'missing'}}},['a']),/Broken editor reference: missing/)
  assert.deepEqual([...documentIds(doc).objects],['a','b'])
  assert.deepEqual([...documentIds(doc).land],['g'])
})

test('expanded unit paths escape segments and resolve legacy aliases',()=>{
  assert.equal(escapePathSegment('a/b%c~d'),'a%2Fb%25c%7Ed')
  for(const segment of ['plain-id','a/b','a%b','a~b','100%/50~'])
    assert.equal(decodePathSegment(escapePathSegment(segment)),segment)
  assert.equal(unitPath('p~1/x','a/b'),'p%7E1%2Fx/a%2Fb')
  assert.deepEqual(legacyAliases('p%7E1%2Fx/a%2Fb'),['p~1/x/a/b'])
  assert.deepEqual(legacyAliases('plain/child'),[])
  const doc={
    land:[],roads:[],objects:[
      {instanceId:'p~1/x',category:'unit',assetKey:'unit:u@1',position:[10,0],rotation:90,seed:0,generatorVersion:'workbench/1'},
      {instanceId:'keep',category:'prop',assetKey:'prop:k@1',position:[0,0],rotation:0,seed:0,generatorVersion:'asset-maker/1'}
    ],
    assets:{'unit:u@1':{category:'unit',assetId:'u',seed:0,generatorVersion:'workbench/1',record:{doc:{
      land:[{id:'l/1',points:[[0,0],[1,0],[1,1],[0,1]]}],
      roads:[{id:'r~1',type:'local',width:7,points:[[0,0],[1,0]]}],
      objects:[{instanceId:'a/b',category:'prop',assetId:'k',assetKey:'prop:k@1',position:[1,2],rotation:15,seed:0,generatorVersion:'asset-maker/1'}],
      assets:{'prop:k@1':{category:'prop',assetId:'k',seed:0,generatorVersion:'asset-maker/1',record:{},silhouette:{width:1,depth:1,layers:{}}}}
    }},silhouette:{width:4,depth:4,layers:{plot:[[[[0,0],[1,0],[1,1],[0,1]]]]}}}}
  }
  const expanded=expandUnits(doc)
  const child=expanded.objects.find(object=>object.instanceId!=='keep')
  assert.equal(child.instanceId,'p%7E1%2Fx/a%2Fb')
  assert.equal(child.assetKey,'unit:u@1/prop:k@1')
  assert.equal(expanded.land[0].id,'p%7E1%2Fx/l%2F1')
  assert.equal(expanded.roads[0].id,'p%7E1%2Fx/r%7E1')
  assert.ok(Math.abs(child.position[0]-12)<1e-9&&Math.abs(child.position[1]+1)<1e-9)
  assert.equal(child.rotation,105)
  const aliases=unitPathAliases(doc)
  assert.equal(aliases[legacyUnitPath('p~1/x','a/b')],'p%7E1%2Fx/a%2Fb')
  assert.equal(resolveUnitAlias('p~1/x/a/b',aliases),'p%7E1%2Fx/a%2Fb')
  assert.equal(resolveUnitAlias(child.instanceId,aliases),child.instanceId)
  const plain={land:[],roads:[],objects:[],assets:{}}
  assert.equal(expandUnits(plain),plain)
})

test('build manifest pins generator, catalogue and extension versions',()=>{
  const manifest=buildManifest()
  assert.equal(manifest.schema,1)
  assert.equal(manifest.toolkitVersion,'city-toolkit/1')
  assert.equal(manifest.generators.gable.version,'gable/1.1.0')
  assert.deepEqual(manifest.generators.gable.supported,['gable/1.0.0','gable/1.1.0'])
  assert.equal(manifest.generators.grove.version,1)
  assert.equal(manifest.generators['asset-maker'].version,'asset-maker/1')
  assert.equal(manifest.generators.workbench.version,'workbench/1')
  assert.equal(manifest.catalogues.gable.version,1)
  assert.equal(manifest.catalogues.props.key,'asset-maker.catalogue.1')
  const extension=manifest.extensions.find(item=>item.file==='./asset-maker/extensions/building-utilities.js')
  assert.ok(extension)
  const bytes=readFileSync(join(root,'asset-maker/extensions/building-utilities.js'))
  assert.equal(extension.sha256,createHash('sha256').update(bytes).digest('hex'))
  assert.equal(extension.bytes,bytes.length)
  assert.deepEqual(JSON.parse(readFileSync(join(root,'shared/build-manifest.json'),'utf8')),manifest)
})

test('dependency preflight reports missing generators, extensions and catalogue versions',()=>{
  const manifest=buildManifest()
  const {doc}=mapDoc('Garden District.json')
  const map=serialize(doc,derive(doc))
  const good=createProjectExport({
    map,editor:{tool:'select'},
    dependencies:{generators:{gable:manifest.generators.gable.version},records:[],manifest}
  })
  assert.equal(preflightDependencies(good,{manifest}).ok,true)
  assert.equal(assertDependencies(good,{manifest}).ok,true)

  const badVersion=structuredClone(good)
  badVersion.dependencies.generators.gable='gable/9.0.0'
  const versionResult=preflightDependencies(badVersion,{manifest})
  assert.equal(versionResult.ok,false)
  assert.match(versionResult.missing[0].message,/Unavailable dependency: gable generator gable\/9\.0\.0/)
  assert.throws(()=>assertDependencies(badVersion,{manifest}),/Unavailable dependency: gable generator/)

  const badExtension=structuredClone(good)
  badExtension.dependencies.manifest.extensions[0].sha256='0'.repeat(64)
  assert.match(preflightDependencies(badExtension,{manifest}).missing[0].message,/Unavailable dependency: extension .* pinned to/)
  assert.match(preflightDependencies(good,{manifest:{...manifest,extensions:[]}}).missing[0].message,
    /Unavailable dependency: extension .* is not installed/)

  const badCatalogue=structuredClone(good)
  badCatalogue.dependencies.manifest.catalogues.gable={...badCatalogue.dependencies.manifest.catalogues.gable,version:2}
  assert.match(preflightDependencies(badCatalogue,{manifest}).missing[0].message,
    /Unavailable dependency: catalogue gable version 2 but installed 1/)

  const unknownMap=structuredClone(map)
  const key=Object.keys(unknownMap.assets).find(item=>unknownMap.assets[item].category==='house')
  unknownMap.assets[key].generatorVersion='gable/9.0.0'
  for(const placement of unknownMap.objects)
    if(placement.assetKey===key)placement.generatorVersion='gable/9.0.0'
  const mapResult=preflightDependencies(unknownMap,{manifest})
  assert.equal(mapResult.ok,false)
  assert.match(mapResult.missing[0].message,/Unavailable dependency: gable generator gable\/9\.0\.0 required by/)
})

async function api(origin){
  const res=await fetch(origin+'/api/head')
  const head=await res.json(),token=res.headers.get('x-project-token')
  const put=(value,base=head.head)=>fetch(origin+'/api/head',{method:'PUT',headers:{
    'Content-Type':'application/json','If-Match':base,'X-Project-Token':token
  },body:JSON.stringify(value)})
  return {head,put,get:path=>fetch(origin+'/api/'+path)}
}

function prefabFixture(){
  const polygon=[[[[0,0],[0,4],[4,4],[0,0]]]]
  return {category:'unit',assetId:randomUUID(),generatorVersion:'workbench/1',
    record:{name:'Fixture',doc:{land:[{id:'land',points:polygon[0][0].slice(0,3)}],roads:[],objects:[],assets:{}}},
    silhouette:{width:4,depth:4,layers:{plot:polygon}}}
}

test('project revisions keep editor data separate, export pinned records and reject bad updates',async t=>{
  const {origin,close}=await startProject(join(temp,'project'))
  t.after(close)
  const client=await api(origin)
  assert.equal((await client.get('export')).status,400)
  const world=JSON.parse(readFileSync(gardenFile,'utf8'))
  const firstId=world.objects[0].instanceId
  const prefab=prefabFixture()
  const editor={version:1,tool:'select',selection:{key:'objects',id:firstId},
    items:{[firstId]:{label:'First',group:firstId},[world.landmass[0].id]:{note:'land'}}}
  const saved=await client.put({world,editor,changes:[{collection:'prefabs',id:prefab.assetId,value:prefab}]})
  assert.equal(saved.status,200)
  const savedHead=await saved.json()
  const revision=await (await client.get('revisions/'+savedHead.head)).json()
  assert.deepEqual(revision.editor,editor)
  assert.deepEqual(revision.world,world)
  assert.deepEqual(revision.values.prefabs[prefab.assetId],prefab)

  const attempts=[
    [{world,editor:{...editor,selection:{key:'objects',id:'missing'}}},/Broken editor reference: objects\/missing/],
    [{world,editor:{...editor,items:{[firstId]:{parentId:'missing'}}}},/Broken editor reference: missing/],
    [{world:{...world,version:2}},/Expected a Map Maker v1 file in meters/],
    [{world:{...world,objects:[{...world.objects[0],assetKey:'missing-asset'},...world.objects.slice(1)]}},
      /Invalid placement or missing asset/],
    [{world:{...world,assets:{...world.assets,[Object.keys(world.assets)[0]]:{
      ...world.assets[Object.keys(world.assets)[0]],generatorVersion:'gable/9.0.0'
    }}}},/Unavailable dependency: gable generator gable\/9\.0\.0/]
  ]
  for(const [payload,pattern] of attempts){
    const res=await client.put(payload,savedHead.head)
    assert.equal(res.status,400)
    const body=await res.json()
    assert.match(body.error,pattern)
    const current=await (await client.get('head')).json()
    assert.equal(current.head,savedHead.head)
    const unchanged=await (await client.get('revisions/'+savedHead.head)).json()
    assert.deepEqual(unchanged.editor,revision.editor)
    assert.deepEqual(unchanged.world,revision.world)
  }

  const exported=await client.get('export')
  assert.equal(exported.status,200)
  const bundle=await exported.json()
  validateProjectExport(bundle)
  assert.equal(bundle.schema,1)
  assert.equal(bundle.map.objects.length,world.objects.length)
  assert.deepEqual(bundle.editor,editor)
  assert.equal(bundle.dependencies.generators.gable,'gable/1.1.0')
  const record=bundle.dependencies.records.find(item=>item.collection==='prefabs'&&item.id===prefab.assetId)
  assert.ok(record)
  assert.equal(record.revision,revision.catalogue.prefabs[prefab.assetId])
  assert.equal(record.generatorVersion,'workbench/1')
  assert.deepEqual(record.record,prefab)
  assert.equal(preflightDependencies(bundle,{manifest:buildManifest()}).ok,true)
})

test('project load migrates legacy editor data on copies and reports unavailable dependencies',async t=>{
  const folder=join(temp,'legacy-project')
  const first=await startProject(folder)
  const client=await api(first.origin)
  const world=JSON.parse(readFileSync(gardenFile,'utf8'))
  const saved=await (await client.put({world,editor:{version:1,tool:'select',selection:null,items:{}}})).json()
  first.close()
  const headFile=join(folder,'project.json')
  const manifest=JSON.parse(readFileSync(headFile,'utf8'))
  const revisionFile=join(folder,'revisions',saved.head+'.json')
  const revision=JSON.parse(readFileSync(revisionFile,'utf8'))
  const legacyId=randomUUID()
  const legacy={...revision,id:legacyId,parent:saved.head,
    editor:{tool:'select',selected:{key:'objects',id:world.objects[0].instanceId}}}
  writeFileSync(join(folder,'revisions',legacyId+'.json'),JSON.stringify(legacy))
  writeFileSync(headFile,JSON.stringify({...manifest,head:legacyId}))
  const migrated=await startProject(folder)
  t.after(()=>migrated.close())
  const loaded=await (await fetch(migrated.origin+'/api/revisions/'+legacyId)).json()
  assert.equal(loaded.editor.version,1)
  assert.deepEqual(loaded.editor.selection,{key:'objects',id:world.objects[0].instanceId})
  assert.deepEqual(loaded.editor.items,{})
  const onDisk=JSON.parse(readFileSync(join(folder,'revisions',legacyId+'.json'),'utf8'))
  assert.equal(onDisk.editor.version,undefined)
  assert.ok(onDisk.editor.selected)

  migrated.close()
  const badWorld=structuredClone(world)
  const oldKey=Object.keys(badWorld.assets).find(key=>badWorld.assets[key].category==='house')
  const badAsset={...badWorld.assets[oldKey],generatorVersion:'gable/9.0.0'}
  const newKey=assetKeyOf(badAsset)
  delete badWorld.assets[oldKey]
  badWorld.assets[newKey]=badAsset
  for(const object of badWorld.objects)if(object.assetKey===oldKey){
    object.assetKey=newKey
    object.generatorVersion='gable/9.0.0'
  }
  const badId=randomUUID()
  writeFileSync(join(folder,'revisions',badId+'.json'),JSON.stringify({
    ...revision,id:badId,parent:legacyId,world:badWorld
  }))
  const before=JSON.parse(readFileSync(headFile,'utf8'))
  writeFileSync(headFile,JSON.stringify({...before,head:badId}))
  const headBefore=readFileSync(headFile,'utf8')
  const broken=await startProject(folder)
  t.after(()=>broken.close())
  const response=await fetch(broken.origin+'/api/revisions/'+badId)
  assert.equal(response.status,400)
  const body=await response.json()
  assert.match(body.error,/Unavailable dependency: gable generator gable\/9\.0\.0/)
  const {connect}=await import('../../shared/project-client.js')
  await assert.rejects(()=>connect(broken.origin+'/',()=>{}),/Unavailable dependency: gable generator gable\/9\.0\.0/)
  assert.equal(readFileSync(headFile,'utf8'),headBefore)
})

const {chromium}=createRequire(new URL('../../map-maker/package.json',import.meta.url))('playwright-core')
const chrome=()=>chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
const fileUrl=path=>pathToFileURL(join(root,path)).href

test('a Workbench unit round-trips through a map and the generator contract',async t=>{
  const browser=await chrome()
  t.after(()=>browser.close())
  const page=await browser.newPage({viewport:{width:1360,height:850}})
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  page.setDefaultTimeout(6000)
  await page.goto(fileUrl('asset-workbench/index.html'),{timeout:12000})
  for(const [x,y] of [[425,240],[1000,240],[1100,700],[365,700]])await page.mouse.click(x,y)
  await page.click('#finish')
  const [download]=await Promise.all([page.waitForEvent('download'),page.click('#export')])
  const unit=JSON.parse(readFileSync(await download.path(),'utf8'))
  validateUnit(unit)
  assert.equal(unit.category,'unit')
  assert.equal(unit.generatorVersion,'workbench/1')
  assert.ok(unit.silhouette.layers.plot.length>0)
  assert.ok(unit.record.doc.land.length>0)

  const key=assetKeyOf(unit)
  const placement={instanceId:'unit-placement',category:'unit',assetId:unit.assetId,assetKey:key,
    position:[0,0],rotation:30,seed:0,generatorVersion:'workbench/1'}
  const doc={land:[{id:'land-1',points:[[-100,-100],[100,-100],[100,100],[-100,100]]}],
    roads:[],objects:[placement],assets:{[key]:unit},wholePlots:false}
  const out=serialize(doc,derive(doc))
  const again=parse(JSON.stringify(out))
  assert.equal(again.objects.length,1)
  assert.deepEqual(again.objects[0],placement)
  assert.deepEqual(again.assets[key],unit)
  assert.deepEqual(again.assets[key].silhouette.layers,unit.silhouette.layers)
  assert.equal(JSON.stringify(again),JSON.stringify(doc))
  const second=serialize(again,derive(again))
  assert.deepEqual(second,out)

  validateAsset(unit)
  const description=describeAsset(unit)
  assert.deepEqual(description.tags,['unit'])
  assert.equal(description.assetKey,key)
  assert.equal(storedDescription(unit),description)
  assert.ok(description.colliders.length>0)
  assert.ok(description.walkSurfaces.length>0)
  for(const field of ['anchors','sockets','interactions','materials'])assert.ok(Array.isArray(description[field]))
  assert.ok(description.materials.includes('ground'))
  const visual=buildVisual(unit)
  assert.ok(visual&&typeof visual==='object'&&Array.isArray(visual.children))
  assert.deepEqual(errors,[])
})

test('Map Maker rejects broken and future files without changing the open map and preserves IDs on move/duplicate',async t=>{
  const browser=await chrome()
  t.after(()=>browser.close())
  const context=await browser.newContext({viewport:{width:1360,height:850}})
  const page=await context.newPage()
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  page.setDefaultTimeout(6000)
  await page.goto(fileUrl('map-maker/index.html'),{timeout:12000})
  await page.setInputFiles('#file',gardenFile)
  await page.locator('#stats').filter({hasText:'24 placed'}).waitFor()
  await page.locator('#toast').filter({hasText:'Map loaded'}).waitFor()
  const original=JSON.parse(readFileSync(gardenFile,'utf8'))
  const future=structuredClone(original);future.version=2
  const futureFile=join(temp,'future-map.json');writeFileSync(futureFile,JSON.stringify(future))
  const broken=structuredClone(original);broken.objects[0].assetKey='missing-asset'
  const brokenFile=join(temp,'broken-map.json');writeFileSync(brokenFile,JSON.stringify(broken))
  for(const [file,pattern] of [[futureFile,/Expected a Map Maker v1 file in meters/],[brokenFile,/Invalid placement or missing asset/]]){
    await page.setInputFiles('#file',file)
    await page.locator('#toast').filter({hasText:pattern}).waitFor()
    assert.match(await page.innerText('#stats'),/24 placed/)
  }
  assert.deepEqual(errors,[])

  const edit=await context.newPage()
  const editErrors=[]
  edit.on('pageerror',error=>editErrors.push(error.message))
  edit.setDefaultTimeout(6000)
  await edit.goto(fileUrl('map-maker/index.html'),{timeout:12000})
  const click=(x,y)=>edit.mouse.click(x,y)
  const save=async()=>{
    const [download]=await Promise.all([edit.waitForEvent('download'),edit.click('#save')])
    return JSON.parse(readFileSync(await download.path(),'utf8'))
  }
  const drag=async(from,to)=>{
    await edit.mouse.move(...from);await edit.mouse.down();await edit.mouse.move(...to,{steps:5});await edit.mouse.up()
  }
  for(const point of [[305,130],[1160,130],[1160,720],[305,720],[305,130]])await click(...point)
  await edit.click('#place')
  await edit.selectOption('#group','house/suburban')
  await edit.locator('[data-asset="suburban-1.2"]').waitFor()
  const box=await edit.locator('[data-asset="suburban-1.2"]').boundingBox()
  await drag([box.x+32,box.y+36],[525,260])
  const placedMap=await save()
  assert.equal(placedMap.objects.length,1)
  const originalId=placedMap.objects[0].instanceId
  const originalPosition=placedMap.objects[0].position
  await edit.keyboard.down('Alt')
  await drag([525,260],[575,310])
  await edit.keyboard.up('Alt')
  const moved=await save()
  assert.equal(moved.objects.length,1)
  assert.equal(moved.objects[0].instanceId,originalId)
  assert.notDeepEqual(moved.objects[0].position,originalPosition)
  await edit.keyboard.press('Control+d')
  await click(760,400)
  const duplicated=await save()
  assert.equal(duplicated.objects.length,2)
  const ids=duplicated.objects.map(object=>object.instanceId)
  assert.ok(ids.includes(originalId))
  assert.equal(new Set(ids).size,2)
  assert.deepEqual(editErrors,[])
})
