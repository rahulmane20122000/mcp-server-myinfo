import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import {
    ListToolsRequestSchema,
    CallToolRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

global.ListToolsRequestSchema = ListToolsRequestSchema;

global.CallToolRequestSchema = CallToolRequestSchema;

import { createServer } from "./server.js";

import { createToolHandlers } from "./handlers/tool.handler.js";

import { myInfoTool } from "./tools/my_info.tool.js";

async function bootstrap() {
    try {
        const server = createServer();

        const tools = [myInfoTool];

        createToolHandlers(server, tools);

        const transport = new StdioServerTransport();

        await server.connect(transport);

        console.error("✅ Basic MCP Server Started");
    } catch (error) {
        console.error("❌ Failed to start MCP Server");

        console.error(error);

        process.exit(1);
    }
}

bootstrap();
