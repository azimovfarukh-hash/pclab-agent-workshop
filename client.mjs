import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {StreamableHTTPClientTransport} from '@modelcontextprotocol/sdk/client/streamableHttp.js'
const [action, language, ...words] = process.argv.slice(2)
const value = words.join(' ').trim()
const browse = action === 'list' && language === undefined
const read = action === 'read' && /^d(?:0|[1-9][0-9]?|1[0-2][0-9]|13[0-7])$/.test(language) && !words.length
if (!browse && !read && (!['en','ru'].includes(language) || !(
  (action === 'guide' && /^(?:[1-9]|[12][0-9]|3[0-4])$/.test(value)) ||
  (action === 'diagnose' && value.length && value.length <= 400)
))) {
  console.error('Usage: node client.mjs list | node client.mjs read d124 | node client.mjs guide en 24 | node client.mjs diagnose ru "агент зациклился"')
  process.exit(2)
}
const client = new Client({name:'pclab-workshop-client',version:'1.0.0'})
try {
  await client.connect(new StreamableHTTPClientTransport(new URL('https://mcp.pclab-24.com/mcp')))
  if (browse) {
    console.log(JSON.stringify((await client.listResources()).resources,null,2))
  } else if (read) {
    const result = await client.readResource({uri:'https://mcp.pclab-24.com/library/'+language})
    console.log(result.contents[0].text)
  } else {
    const args = action === 'guide' ? {code:Number(value),language} : {problem:value,language}
    const result = await client.callTool({name:action,arguments:args})
    if (result.isError || !result.structuredContent) throw new Error('Request failed')
    console.log(JSON.stringify(result.structuredContent,null,2))
  }
} catch {
  console.error('Could not retrieve the guide. Check connectivity, then retry later.')
  process.exitCode=1
} finally { await client.close() }
