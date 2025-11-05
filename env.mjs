import { z } from 'zod';

const envSchema = z.object({
  NEXT_PUBLIC_SKOOL_JOIN_URL: z.string().url().optional(),
  NEXT_PUBLIC_POSTHOG_KEY: z.string().min(1).optional(),
  SITE_URL: z.string().url().optional(),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

const env = envSchema.safeParse({
  NEXT_PUBLIC_SKOOL_JOIN_URL: process.env.NEXT_PUBLIC_SKOOL_JOIN_URL,
  NEXT_PUBLIC_POSTHOG_KEY: process.env.NEXT_PUBLIC_POSTHOG_KEY,
  SITE_URL: process.env.SITE_URL,
  NODE_ENV: process.env.NODE_ENV,
});

if (!env.success) {
  console.error('❌ Invalid environment variables:', env.error.flatten().fieldErrors);
  console.warn('⚠️  Continuing with default values. Please set environment variables for production.');
}

export default env.success ? env.data : {
  NEXT_PUBLIC_SKOOL_JOIN_URL: process.env.NEXT_PUBLIC_SKOOL_JOIN_URL || 'https://www.skool.com',
  NEXT_PUBLIC_POSTHOG_KEY: process.env.NEXT_PUBLIC_POSTHOG_KEY || 'phc_placeholder',
  SITE_URL: process.env.SITE_URL || 'http://localhost:3000',
  NODE_ENV: process.env.NODE_ENV || 'development',
};
