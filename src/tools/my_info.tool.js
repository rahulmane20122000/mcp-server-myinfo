export const myInfoTool = {
  name: "get_my_info",
  description: "Get my personal information",
  inputSchema: {
    type: "object",
    properties: {}, // No input arguments needed
  },

  async execute() {
    const userInfo = {
      name: "Rahul Mane",
      role: "Software Developer",
      location: "India",
      interests: ["Coding", "Technology", "AI"],
    };

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(userInfo, null, 2),
        },
      ],
    };
  },
};
