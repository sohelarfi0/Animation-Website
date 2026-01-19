
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  
  theme: {
    extend: {
        fontFamily:{
            zentry:['zentry','sanf-serif'],
            general:['general','sans-serif'],
            'circular-web':['circular-web','sans-serif'],
            'robart-medium':['robart-medium','sans-serif'],
            'robart-regular':['robart-regular','sans-serif'],
        }
    }
  },
  plugins: []
};
