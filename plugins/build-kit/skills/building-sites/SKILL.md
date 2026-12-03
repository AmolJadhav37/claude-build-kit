---
name: building-sites
description: Use when building websites, landing pages, animated UIs or React projects - how to pull in React Bits components and MotionSites designs.
---

# Building sites with React Bits and MotionSites

## React Bits (reactbits.dev)
- The `reactbits` MCP server (from this plugin) lists, searches and returns the code of React Bits components.
- To install components into a React project, add the official registry to the project's `components.json`:
  ```json
  "registries": { "@react-bits": "https://reactbits.dev/r/{name}.json" }
  ```
  then run `npx shadcn@latest add @react-bits/<Component>-<JS|TS>-<CSS|TW>`, e.g. `@react-bits/SplitText-TS-TW`.

## MotionSites AI
- The `motionsites` MCP server (from this plugin, https://studio.motionsites.ai/api/mcp; sign in with the MotionSites account on first use): design library, prompts, video backgrounds, Studio projects.
- Follow the connector's own instructions (find_designs -> show_designs, etc.).

## Machine preferences
- On the Windows PC, put projects and big installs on D: (C: is low on space).
