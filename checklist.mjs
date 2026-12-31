// Node.js 22+. Only the fixed public catalog URL leaves your computer.
import assert from 'node:assert/strict'

const origin = 'https://mcp.pclab-24.com'
const [lang = 'en', symptom = 'loop'] = process.argv.slice(2)
const codes = new Map([['rules', 1], ['conflict', 7], ['unchanged', 11], ['loop', 24]])

function select(data, code, language) {
  assert.ok(Array.isArray(data?.guides), 'Expected a guides array')
  const rows = data.guides.filter(row => row?.code === code)
  assert.equal(rows.length, 1, 'Expected exactly one guide')
  const item = rows[0][language]
  assert.ok(typeof item?.title === 'string' && item.title.trim())
  assert.ok(typeof item.checks === 'string' && item.checks.trim())
  assert.ok(typeof item.url === 'string' && item.url.startsWith(origin + '/'))
  assert.match(item.url.slice(origin.length), /^\/library\/d[0-9]+$/)
  return {code, language, title: item.title, checks: item.checks, source: item.url}
}

async function main() {
  if (lang === '--test') {
    const en = {title: 'Test', checks: 'Check', url: origin + '/library/d99'}
    const row = {code: 11, en}
    const read = (...guides) => select({guides}, 11, 'en')
    assert.equal(read(row).source, en.url)
    assert.throws(() => read())
    assert.throws(() => read(row, row))
    assert.throws(() => read({code: 11}))
    assert.throws(() => read({...row, en: {...en, url: 'https://example.org/library/d99'}}))
    assert.throws(() => read({...row, en: {...en, checks: ''}}))
    console.log('6 offline checks passed')
    return
  }
  if (!['en', 'ru'].includes(lang) || !codes.has(symptom)) {
    throw Error('Use en|ru and rules|conflict|unchanged|loop')
  }
  const response = await fetch(origin + '/api/v1/library?view=agents', {
    redirect: 'error', signal: AbortSignal.timeout(12000)
  })
  if (!response.ok) throw Error('Catalog HTTP ' + response.status + '. No automatic retry.')
  const data = await response.json()
  console.log(JSON.stringify(select(data, codes.get(symptom), lang), null, 2))
}

main().catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
