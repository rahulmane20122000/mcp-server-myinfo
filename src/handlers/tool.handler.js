export function createToolHandlers(server, tools) {
  server.setRequestHandler(
    ListToolsRequestSchema,
    async () => {
      return {
        tools: tools.map((tool) => ({
          name: tool.name,
          description: tool.description,
          inputSchema: tool.inputSchema,
        })),
      };
    }
  );

  server.setRequestHandler(
    CallToolRequestSchema,
    async (request) => {
      const toolName = request.params.name;

      const toolArgs = request.params.arguments;

      const tool = tools.find(
        (currentTool) =>
          currentTool.name === toolName
      );

      if (!tool) {
        throw new Error(
          `Tool "${toolName}" not found`
        );
      }

      return await tool.execute(toolArgs);
    }
  );
}