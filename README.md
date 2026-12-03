# build-kit

Personal Claude Code plugin: React Bits + MotionSites MCP servers and site-building notes.
Needs Node.js on the machine. The `.mcp.json` uses `cmd /c npx` for Windows; on Mac/Linux change it to `"command": "npx", "args": ["-y", "reactbits-dev-mcp-server"]`. MotionSites asks for a MotionSites sign-in once per machine. (Custom connectors are disabled on the claude.ai org account, which is why MotionSites lives in this plugin.)

## Set up on a new machine
1. Install Node.js and Git, then sign in to GitHub (repo is private): `gh auth login --web` and `gh auth setup-git`.
2. In Claude Code:
   ```
   /plugin marketplace add AmolJadhav37/claude-build-kit
   /plugin install build-kit@amol-kit
   ```
3. Restart Claude, then sign in to MotionSites when asked (or via /mcp).
