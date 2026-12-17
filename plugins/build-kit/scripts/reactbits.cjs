#!/usr/bin/env node
// Starts the React Bits MCP server on Windows, macOS and Linux.
// Claude Code runs this with `node`, which is a real executable on every OS,
// so no `cmd /c` wrapper is needed. On Windows, npx is a .cmd file, so it is
// started through the shell there.
const { spawn } = require("child_process");

const child = spawn("npx", ["-y", "reactbits-dev-mcp-server"], {
  stdio: "inherit",
  shell: process.platform === "win32",
});

for (const sig of ["SIGINT", "SIGTERM", "SIGHUP"]) {
  process.on(sig, () => child.kill(sig));
}

child.on("error", (err) => {
  console.error(`reactbits: could not start npx: ${err.message}`);
  process.exit(1);
});

child.on("exit", (code, signal) => {
  process.exit(signal ? 1 : code ?? 0);
});
