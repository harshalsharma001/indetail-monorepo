// @ts-check

// const path = require('path');
const { composePlugins, withNx } = require('@nx/next');

// require('dotenv').config({ path: path.resolve(__dirname, '.env.local') });

// const path = require('path');
// const dotenvPath = path.resolve(__dirname, '.env.local');
// require('dotenv').config({ path: dotenvPath });

const imageDomain = process.env.NEXT_PUBLIC_IMAGE_DOMAIN || '';

if (!imageDomain) {
  throw new Error(' NEXT_PUBLIC_IMAGE_DOMAIN is not defined.');
}

/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http', // Or 'https' if necessary
        hostname: `${process.env.NEXT_PUBLIC_IMAGE_DOMAIN}`, // Ensure this matches the exact domain in the image source
      },
    ],
  },
  // env: {
  //   NEXT_PUBLIC_DEVICE_ID_KEY: process.env.NEXT_PUBLIC_DEVICE_ID_KEY,
  // },
  // nx: {},
};

const plugins = [withNx];

module.exports = composePlugins(...plugins)(nextConfig);
