/** @type {import('tailwindcss').Config} */
module.exports = {
    "darkMode": [
      "class"
    ],
    "content": [
      "./src/**/*.{js,jsx,ts,tsx}",
      "./index.html"
    ],
    "theme": {
      "extend": {
        "colors": {
          "background": "#D3DBD2",
          "foreground": "#0C1A14",
          "card": "#EAEFE8",
          "ring": "#4016FF",
          "ring-foreground": "#FFFFFF"
        },
        "fontFamily": {
          "display": [
            "Boldonse",
            "Arial Black",
            "sans-serif"
          ],
          "sans": [
            "National Park",
            "Arial",
            "sans-serif"
          ]
        }
      }
    },
  plugins: [],
}
