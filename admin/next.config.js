// @ts-check

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { composePlugins, withNx } = require('@nx/next');

/**
 * Load environment variables from .env.local
 */
// require('dotenv').config(); // ✅ Explicitly load env if not already loaded

// require('dotenv').config({ path: './.env.local' });

const path = require('path');
const dotenvPath = path.resolve(__dirname, '.env.local');
require('dotenv').config({ path: dotenvPath });



/** @type {string} */
const imageDomain = process.env.NEXT_PUBLIC_IMAGE_DOMAIN || '';

if (!imageDomain) {
  throw new Error('NEXT_PUBLIC_IMAGE_DOMAIN is not defined.');
}

/** @type {import('@nx/next/plugins/with-nx').WithNxOptions} */
const nextConfig = {
  images: {
    domains: [imageDomain], // ✅ Now always a string
  },
  env: {
    NEXT_PUBLIC_DEVICE_ID_KEY_ADMIN:
      process.env.NEXT_PUBLIC_DEVICE_ID_KEY_ADMIN,
    // optional: include all keys you rely on
  },
  nx: {},
};

const plugins = [withNx];

// ✅ Compose the config correctly
const finalConfig = composePlugins(...plugins)(nextConfig);

module.exports = finalConfig;
