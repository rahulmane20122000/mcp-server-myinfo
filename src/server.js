import { Server } from "@modelcontextprotocol/sdk/server/index.js";

export function createServer() {
  return new Server(
    {
      name: "basic-mcp-server",
      version: "1.0.0",
    },

    {
      capabilities: {
        tools: {},
      },
    }
  );
}