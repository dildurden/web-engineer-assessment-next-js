type SecureWordData = {
  username: string;
  secureWord: string;
  issuedAt: number;
};

export const secureWordStore = new Map<string, SecureWordData>();

type LoginSession = {
  token: string;
};

export const sessionStore = new Map<string, LoginSession>();
