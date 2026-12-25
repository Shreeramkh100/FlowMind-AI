export const PROJECT_RULES = {
  project: {
    name: {
      minLength: 5,
      maxLength: 30,
    },
    description: {
      minLength: 5,
      maxLength: 500,
    },
  },
  note: {
    content: {
      minLength: 5,
      maxLength: 500,
    },
  },
  task: {
    name: {
      minLength: 5,
      maxLength: 30,
    },
    description: {
      minLength: 5,
      maxLength: 500,
    },
  },

  subtask: {
    name: {
      minLength: 5,
      maxLength: 30,
    },
    description: {
      minLength: 5,
      maxLength: 500,
    },
  },
} as const;
