// const { createGlobPatternsForDependencies } = require('@nx/next/tailwind');

// The above utility import will not work if you are using Next.js' --turbo.
// Instead you will have to manually add the dependent paths to be included.
// For example
// ../libs/buttons/**/*.{ts,tsx,js,jsx,html}',                 <--- Adding a shared lib
// !../libs/buttons/**/*.{stories,spec}.{ts,tsx,js,jsx,html}', <--- Skip adding spec/stories files from shared lib

// If you are **not** using `--turbo` you can uncomment both lines 1 & 19.
// A discussion of the issue can be found: https://github.com/nrwl/nx/issues/26510

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './{src,pages,components,app}/**/*.{ts,tsx,js,jsx,html}',
    '!./{src,pages,components,app}/**/*.{stories,spec}.{ts,tsx,js,jsx,html}',
    '../shared/**/*.{ts,tsx,js,jsx,html}',
    //     ...createGlobPatternsForDependencies(__dirname)
  ],

  theme: {
    extend: {
      colors: {
        blackShade: '000000',
        black: '#231f20',
        white: '#fff',
        blueShade: '#217093',
        orange: '#F39200',
        blue: '#2489B3',
        darkBlue: '#0B5875',
        bluePrimary: '#2489b3',
        yellow: '#F6F2BB',
        nuteralGrey: '#f7f7f7',
        ghostWhite: '#F0F0F0',
        softGray: '#e7e7e7',
        lightGreen: '#e6efb5',
        versionGray: '#f3f3f3',
        mediumGray: '#a3a3a3',
        softRed: '#fa626b',
        navLinkColor: '#0A0A0A',
        navyBlue: '#0b5878',
        lightWhite: '#F9F9F9',
        lightGreyText: '#64748b',
        hoverBg: '#f5f5f5',
      },
    },
  },
  plugins: [],
};
