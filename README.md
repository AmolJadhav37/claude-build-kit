# build-kit

Personal Claude Code plugin: React Bits MCP server + site-building notes.
Needs Node.js on the machine. The `.mcp.json` uses `cmd /c npx` for Windows; on Mac/Linux change it to `"command": "npx", "args": ["-y", "reactbits-dev-mcp-server"]`. MotionSites is a claude.ai connector, so it follows the Claude account by itself.

## Set up on a new machine
1. Install Node.js and Git, then sign in to GitHub (repo is private): `gh auth login --web` and `gh auth setup-git`.
2. In Claude Code:
   ```
   /plugin marketplace add AmolJadhav37/claude-build-kit
   /plugin install build-kit@amol-kit
   ```
3. MotionSites is a claude.ai connector on the account, so it is already there after signing in to Claude.
