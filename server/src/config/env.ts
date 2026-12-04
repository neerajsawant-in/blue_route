const num = (v: string | undefined, fallback: number): number => (v && !Number.isNaN(Number(v)) ? Number(v) : fallback);

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProd: process.env.NODE_ENV === 'production',
  // API_PORT wins so a dev tool that sets PORT for the web server cannot clash; hosts usually set PORT.
  port: num(process.env.API_PORT ?? process.env.PORT, 4000),
  mongoUri: process.env.MONGODB_URI?.trim() || '',
  corsOrigins: (process.env.CORS_ORIGIN ?? 'http://localhost:5173').split(',').map((s) => s.trim()).filter(Boolean),
} as const;
