# CiteTools MCP server

CiteTools is a free citation generator and reference checker. Its MCP server lets an AI assistant format a citation, check references against published records, or find a DOI.

- Address: `https://citetools.io/mcp`
- Transport: Streamable HTTP. No sign-in and no API key.
- Official MCP Registry: `io.citetools/citetools`
- Install page: https://citetools.io/tools/mcp

This repository holds the listing files, the install steps and `citetools-mcp`, a small package that runs the server over stdio for assistants that start a local command. The package forwards each message to the address above. The server's own source is not public.

## Tools

| Tool | What it does |
|---|---|
| `format_citation` | Format one source (a DOI, ISBN, PubMed ID, web address or pasted reference) in a citation style. The answer says whether a published record confirmed it. |
| `check_references` | Check up to 15 references against Crossref, PubMed, DataCite, DBLP, and OpenAlex. The answer labels each reference verified, not found, mismatch, or unparseable. It lists what differs from the matched record and marks a retracted work. |
| `find_doi` | Find the registered DOI of one pasted reference. The answer gives a DOI only when its record is the pasted work. |

Styles: APA, MLA, Chicago, Harvard, IEEE, Vancouver, AMA, ACS, CSE, ASA, APSA and OSCOLA.

## Add it to your assistant

### Claude

CiteTools is listed in Claude's connector directory. Find it there, or add it by its address:

1. Open Customize, then Connectors.
2. Select "+ Add", then "Add custom connector".
3. Enter CiteTools as the name and `https://citetools.io/mcp` as the remote MCP server URL, then select "Continue".
4. Under Authentication, choose "No sign in", then select "Add".
5. In a chat, select the "+" button at the lower left, then "Connectors", and switch CiteTools on.

A Free plan holds one custom connector. On Team and Enterprise plans, an owner adds it.

### ChatGPT

1. Go to ChatGPT Plugins at https://chatgpt.com/plugins.
2. Select the plus button, then "Add custom MCP server".
3. Enter CiteTools as the name. Under Connection, enter `https://citetools.io/mcp` as the Server URL.
4. Choose "No authentication".
5. Review the warning, select "I understand and want to continue", then select "Create as a plugin".
6. Install the plugin. Type @ in the prompt box and select CiteTools.

Availability depends on your ChatGPT plan and workspace.

### Claude Code

```sh
claude mcp add --transport http citetools https://citetools.io/mcp
claude mcp list
```

Inside a session, `/mcp` shows server status.

### Cursor

Create `.cursor/mcp.json` in your project, or `~/.cursor/mcp.json` to use the server in every project:

```json
{"mcpServers":{"citetools":{"url":"https://citetools.io/mcp"}}}
```

### A local stdio command

For an assistant that starts MCP servers as a local command, use the npm package. It needs Node.js 18 or later.

```json
{"mcpServers":{"citetools":{"command":"npx","args":["-y","citetools-mcp"]}}}
```

The package keeps no data and sends each message to `https://citetools.io/mcp`.

### Another assistant

Find where your assistant adds a remote MCP server, which some assistants call a custom connector. Enter `https://citetools.io/mcp`. The server needs no sign-in and no API key.

## What to ask

- Format 10.1038/nature12373 in APA style.
- Check the reference list I paste below and tell me which references no registry holds.
- Check my reference list and tell me whether any reference is a retracted work.
- Find the DOI of each reference I paste below, then format each one in Vancouver style.

## Limits

- One call checks 15 references at most. Send a longer list in several calls.
- The server allows 30 requests a minute, and a daily limit applies as on the site. The server says so when you reach one.
- Limits count for each connecting address, so an assistant that connects from its own servers shares them among its users.
- A reference that no registry holds is labeled Not found. That is not proof it is invented, because registries miss many real works.

## Privacy

A request to this endpoint is handled like a request from the site, so the [privacy policy](https://citetools.io/privacy) applies. CiteTools keeps no account and no list of what an assistant sends.

## Who makes it

CiteTools is made by the team behind GetCopy, a commercial academic writing app. Manuk Minasyan runs CiteTools and publishes it. Questions: https://citetools.io/contact
