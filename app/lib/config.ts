function requireEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
      throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
  }
  
  const Config = {
    JWT_SECRET: requireEnv("JWT_SECRET"),
    MONGO_URI: requireEnv("MONGO_URI"),
    MONGO_DB: requireEnv("MONGO_DB"),
  };
  
  export default Config;