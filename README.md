# Basic MCP Server

This is a foundational Model Context Protocol (MCP) server built with Node.js using the `@modelcontextprotocol/sdk`. 

## Features

- Configured to run an MCP server using Stdio transport (`StdioServerTransport`).
- A modular architecture for tool handlers and tool definitions.
- Includes a sample tool `get_my_info` which returns basic personal information about the developer.

## Project Structure

- `src/index.js` - The entry point that bootstraps the server and configures the Stdio transport.
- `src/server.js` - Instantiates and exports the MCP Server object.
- `src/handlers/tool.handler.js` - Handles tool listing (`ListToolsRequestSchema`) and tool execution (`CallToolRequestSchema`).
- `src/tools/my_info.tool.js` - Contains the definition and execution logic for the `get_my_info` tool.

## Prerequisites

- Node.js installed

## Installation

Install the dependencies using your preferred package manager (e.g., npm):

```bash
npm install
```

## Running the Server

You can start the server locally with:

```bash
npm start
```

This will start the MCP server over standard input/output (stdio), which is typically how an MCP client connects to it.

## Claude Desktop Configuration

To use this MCP server with Claude Desktop, you need to add the following configuration to your Claude Desktop configuration file (usually `claude_desktop_config.json`) inside the `mcpServers` object:

```json
        "basic-mcp-server": {
            "command": "node",
            "args": ["D:/mcp-server/src/index.js"]
        }
```
