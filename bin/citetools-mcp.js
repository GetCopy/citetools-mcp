#!/usr/bin/env node
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'

const endpoint = new URL(process.env.CITETOOLS_MCP_URL ?? 'https://citetools.io/mcp')
const local = new StdioServerTransport()
const remote = new StreamableHTTPClientTransport(endpoint)

function fail(error) {
  process.stderr.write(`citetools-mcp: ${error?.message ?? error}\n`)
}

local.onmessage = (message) => remote.send(message).catch(fail)
remote.onmessage = (message) => local.send(message).catch(fail)
local.onerror = fail
remote.onerror = fail
local.onclose = () => remote.close().finally(() => process.exit(0))
remote.onclose = () => local.close().finally(() => process.exit(0))

await remote.start()
await local.start()
