export const AUTH_RULES = {
  password: {
    minLength: 8,
    maxLength: 20,
  },
  userName: {
    minLength: 5,
    maxLength: 15,
  },
  fullName: {
    minLength: 5,
    maxLength: 25,
  },
  passwordRegex: {
    lowercase: /[a-z]/,
    uppercase: /[A-Z]/,
    number: /[0-9]/,
    symbol: /[^a-zA-Z0-9\s]/,
    noWhitespace: /^\S+$/,
  },
} as const;
