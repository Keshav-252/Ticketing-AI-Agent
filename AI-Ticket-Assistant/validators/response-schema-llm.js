const schema = {
  type: "object",
  properties: {
    summary: {
      type: "string",
    },
    priority: {
      type: "string",
      enum: ["low", "medium", "high"]
    },
    helpfulNotes: {
      type: "string"
    },
    relatedSkills: {
      type: "array",
      items: { type: "string" }
    }
  },
  required: ["summary", "priority", "helpfulNotes", "relatedSkills"]
};

export default schema;