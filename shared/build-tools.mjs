import {createHash} from 'node:crypto'
import {existsSync, readdirSync, readFileSync, unlinkSync, writeFileSync} from 'node:fs'
import {resolve, basename} from 'node:path'
import {fileURLToPath} from 'node:url'
import {toolkitVersion,generators,catalogues} from './core/versions.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const tools = {
  'asset-workbench': ['src/app.js', 'workbench.js', ['grove', 'asset-maker']],
  grove: ['src/app.js', 'grove.js', ['grove']],
  gable: ['src/app.js', 'gable.js', ['gable']],
  'asset-maker': ['src/app.js', 'assets.js', ['asset-maker']],
  'map-maker': ['src/main.js', 'map.js', ['grove', 'asset-maker']],
  'world-maker': ['src/app.js', 'world.js', ['grove', 'asset-maker']]
}
const stamp = resolve(root, 'shared/.extensions-built')
const manifestFile = resolve(root, 'shared/build-manifest.json')

export function moduleFiles(tool) {
  const folder = resolve(root, tool, 'extensions')
  if (!existsSync(folder)) return []
  return readdirSync(folder, {withFileTypes: true})
    .filter(entry => entry.isFile() && /\.(?:mjs|js)$/.test(entry.name))
    .map(entry => './' + tool + '/extensions/' + entry.name)
    .sort()
}

function sortedRecord(record) {
  return Object.fromEntries(Object.entries(record).sort(([a], [b]) => a.localeCompare(b)))
}

// Pinned versions and content hashes written to shared/build-manifest.json.
export function buildManifest() {
  const extensions = []
  for (const tool of Object.keys(tools).sort()) {
    for (const file of moduleFiles(tool)) {
      const bytes = readFileSync(resolve(root, file))
      extensions.push({tool, file, sha256: createHash('sha256').update(bytes).digest('hex'), bytes: bytes.length})
    }
  }
  const pinnedGenerators = sortedRecord(Object.fromEntries(Object.entries(generators).map(([id, spec]) => [id, {
    id: spec.id, category: spec.category, version: spec.version, supported: [...spec.supported]
  }])))
  const pinnedCatalogues = sortedRecord(Object.fromEntries(Object.entries(catalogues).map(([name, spec]) => [name, {
    version: spec.version, key: spec.key, generator: spec.generator
  }])))
  return {schema: 1, toolkitVersion, generators: pinnedGenerators, catalogues: pinnedCatalogues, extensions}
}

function writeManifest() {
  const text = JSON.stringify(buildManifest(), null, 2) + '\n'
  if (!existsSync(manifestFile) || readFileSync(manifestFile, 'utf8') !== text) writeFileSync(manifestFile, text)
}

export async function buildTools(targets = Object.keys(tools), {launch = false} = {}) {
  const modules = Object.fromEntries(Object.keys(tools).map(tool => [tool, moduleFiles(tool)]))
  if (launch && !Object.values(modules).some(files => files.length) && !existsSync(stamp)) return
  const {build} = await import('../gable/node_modules/esbuild/lib/main.js')
  // Compile every requested bundle before updating the browser files.
  const results = []
  for (const tool of targets) {
    const [entry, output, sources] = tools[tool]
    const extensions = sources.flatMap(source => modules[source])
    const imports = [
      ...(sources.includes('asset-maker') ? ['./asset-maker/src/assets.js'] : []),
      ...extensions, './' + tool + '/' + entry]
    const outfile = resolve(root, tool, output)
    const result = await build({
      absWorkingDir: root,
      stdin: {contents: imports.map(file => 'import ' + JSON.stringify(file)).join('\n'),
        resolveDir: root, sourcefile: tool + '/entry-with-extensions.js'},
      outfile, bundle: true, minify: true, legalComments: 'external', write: false,
      loader: {'.glb': 'binary'},
      nodePaths: ['gable', 'map-maker'].map(dir => resolve(root, dir, 'node_modules'))
    })
    const js = result.outputFiles.find(file => file.path === outfile)
    const revision = createHash('sha256').update(js.contents).digest('hex').slice(0, 12)
    const html = resolve(root, tool, 'index.html')
    const original = readFileSync(html, 'utf8')
    const updated = original.replace(/src="([^"]+)"/g, (match, src) =>
      src.split('?')[0] === basename(outfile) ? 'src="' + output + '?v=' + revision + '"' : match)
    results.push({files: result.outputFiles, html, updated})
  }
  for (const {files, html, updated} of results) {
    for (const file of files) {
      if (!existsSync(file.path) || !readFileSync(file.path).equals(Buffer.from(file.contents)))
        writeFileSync(file.path, file.contents)
    }
    if (readFileSync(html, 'utf8') !== updated) writeFileSync(html, updated)
  }
  if (Object.values(modules).some(files => files.length)) writeFileSync(stamp, '')
  else if (existsSync(stamp) && targets.length === Object.keys(tools).length)
    unlinkSync(stamp)
  writeManifest()
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  await buildTools(undefined, {launch: process.argv.includes('--launch')})
