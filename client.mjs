import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {StreamableHTTPClientTransport} from '@modelcontextprotocol/sdk/client/streamableHttp.js'
const [action, language, ...words] = process.argv.slice(2)
const value = words.join(' ').trim()
if (!['en','ru'].includes(language) || !(
  (action === 'guide' && /^(?:[1-9]|[12][0-9]|3[0-4])$/.test(value)) ||
  (action === 'diagnose' && value.length && value.length <= 400)
)) {
  console.error('Usage: node client.mjs guide en 24 | node client.mjs diagnose ru "агент зациклился"')
  process.exit(2)
}
const client = new Client({name:'pclab-workshop-client',version:'1.0.0'})
try {
  await client.connect(new StreamableHTTPClientTransport(new URL('https://mcp.pclab-24.com/mcp')))
  const args = action === 'guide' ? {code:Number(value),language} : {problem:value,language}
  const result = await client.callTool({name:action,arguments:args})
  if (result.isError || !result.structuredContent) throw new Error('Request failed')
  console.log(JSON.stringify(result.structuredContent,null,2))
} catch {
  console.error('Could not retrieve the guide. Check connectivity, then retry later.')
  process.exitCode=1
} finally { await client.close() }
