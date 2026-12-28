/**
 * dsh-obscura: browser-priority guidance for the Obscura MCP server.
 *
 * The MCP server itself is inserted by cordis.patch.yml.
 * @module dsh-obscura
 */

export const name = 'obscura-browser-priority'

/** Prompt registry that receives the guidance (service name: systemPrompt). */
export const inject = ['systemPrompt']

const SECTION_NAME = 'browser:obscura-priority'
// AFTER the computer-use section (3000) and the MCP server sections (3100),
// BEFORE TOOLS_SDK (5000), so it follows the browser/MCP tool descriptions.
const SECTION_ORDER = 3150

const GUIDANCE = [
  '## Browser priority: Obscura',
  '',
  'Obscura is the default browser for this profile. For browser work — page interaction, JS-rendered content, forms, scripts, tabs, cookies, screenshots, PDFs, in-page search/extraction — use the `mcp__obscura__*` MCP tools.',
  '',
  'This priority is about browsers only: `web_search` and `web_fetch` remain normal choices for web search and simple HTTP retrieval.',
  '',
  'While Obscura can do the task, do not use another browser: not the Playwright `browser_*` tools from dsh-browser (names without the `mcp__obscura__` prefix), not `browser-skill`/`bsk`, and not a browser launched through the shell. Switch only if the `mcp__obscura__*` tools are unavailable (Obscura failed to start — tell the user), Obscura fails or lacks a needed capability, or the user explicitly asks for another browser. Do not repeat a failing attempt; if Obscura clearly cannot cope, say in one sentence why you switched.',
  '',
  'Flow: `mcp__obscura__browser_navigate` to a URL, then `mcp__obscura__browser_snapshot` for element refs (or `mcp__obscura__browser_markdown` for token-dense text). Refs expire after the next snapshot, navigation, or tab switch — snapshot again. One browser session is shared by the profile: use the `mcp__obscura__browser_tab_*` tools for extra pages. Close only the tabs you opened with `mcp__obscura__browser_tab_close`; call `mcp__obscura__browser_close` only when the whole browser is idle, because it closes every tab.',
].join('\n')

/**
 * Register the browser-priority section in the profile-wide system prompt.
 * systemPrompt.section() registers through the prompt registry's own layer effect,
 * so disposing the plugin (or its context) removes the section again.
 * @param ctx - context carrying the systemPrompt service.
 */
export function apply(ctx) {
  ctx.systemPrompt.section({
    name: SECTION_NAME,
    order: SECTION_ORDER,
    text: GUIDANCE,
    interpolate: false,
  })
}
