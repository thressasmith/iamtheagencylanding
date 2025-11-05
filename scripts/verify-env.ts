#!/usr/bin/env tsx

const requiredEnvVars = [
  'NEXT_PUBLIC_SKOOL_JOIN_URL',
  'NEXT_PUBLIC_POSTHOG_KEY',
  'SITE_URL',
];

const missing: string[] = [];

for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    missing.push(envVar);
  }
}

if (missing.length > 0) {
  console.error('\n⚠️  Missing required environment variables:');
  missing.forEach((envVar) => {
    console.error(`   - ${envVar}`);
  });
  console.error('\nPlease copy .env.local.example to .env.local and fill in the values.\n');
  process.exit(1);
}

console.log('✅ All required environment variables are set.\n');
