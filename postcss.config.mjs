/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    "@tailwindcss/postcss": {},  // <--- INI YANG DIA MINTA
    autoprefixer: {},
  },
};

export default config;