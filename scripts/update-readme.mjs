import { readFile, writeFile } from 'node:fs/promises'
import { transform } from 'automd'

const readmePath = new URL('../README.md', import.meta.url)
const samplePath = new URL('../config.sample.json', import.meta.url)

const descriptions = {
  BASE_DIR: 'デプロイ先のベースディレクトリ',
  TWITTER_ID: 'TwitterのID',
  OG_IMAGE_PATH: 'OGP画像のパス',
  ORIGIN: 'デプロイ先のオリジン'
}

function inlineCode (value) {
  const text = (typeof value === 'string' && value !== '' ? value : JSON.stringify(value))
    .replaceAll('|', '\\|')
    .replace(/\r\n?|\n/g, '\\n')
  const backticks = text.match(/`+/g) ?? []
  const fence = '`'.repeat(Math.max(0, ...backticks.map(run => run.length)) + 1)
  const padding = backticks.length > 0 || text.startsWith(' ') || text.endsWith(' ') ? ' ' : ''
  return `${fence}${padding}${text}${padding}${fence}`
}

const configTable = {
  name: 'config-table',
  async generate () {
    const sample = JSON.parse(await readFile(samplePath, 'utf8'))
    const rows = Object.entries(sample).map(([key, value]) => {
      if (!Object.hasOwn(descriptions, key)) {
        throw new Error(`Missing README description for ${key}`)
      }
      return `|${inlineCode(key)}|${descriptions[key]}|${inlineCode(value)}|`
    })
    return { contents: ['|キー|説明|例|', '|---|---|---|', ...rows].join('\n') }
  }
}

const readme = await readFile(readmePath, 'utf8')
const result = await transform(readme, { generators: { [configTable.name]: configTable } })

if (result.updates.length !== 1 || result.hasIssues) {
  const issues = result.updates.flatMap(({ result }) => result.issues ?? [])
  throw new Error(issues.join('\n') || 'Expected one AutoMD block in README.md')
}

if (result.hasChanged) {
  await writeFile(readmePath, result.contents, 'utf8')
}
