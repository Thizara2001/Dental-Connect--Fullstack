import { loadEnvConfig } from "@next/env";

const projectDir = process.cwd();
loadEnvConfig(projectDir);

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function optionalEnv(name: string, defaultValue: string): string {
  return process.env[name] || defaultValue;
}

const Config = {
  NODE_ENV: optionalEnv("NODE_ENV", "development"),
  HOSTNAME: optionalEnv("HOSTNAME", "localhost"),
  PORT: parseInt(optionalEnv("PORT", "3000"), 10),
  JWT_SECRET: requireEnv("JWT_SECRET"),
  MONGO_URI: requireEnv("MONGO_URI"),
  MONGO_DB: requireEnv("MONGO_DB"),
  MEET_SECRET: requireEnv("MEET_SECRET"),
};

export default Config;
