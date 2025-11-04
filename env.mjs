import { z } from 'zod';

const envSchema = z.object({
  NEXT_PUBLIC_SKOOL_JOIN_URL: z.string().url(),
  NEXT_PUBLIC_POSTHOG_KEY: z.string().min(1),
  SITE_URL: z.string().url(),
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
  throw new Error('Invalid environment variables');
}

export default env.data;
