import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Open Sans", ...defaultTheme.fontFamily.sans]
      },
      colors: {
        ink: "#333333", // headings & body text
        body: "#4a4a4a", // long-form paragraphs
        muted: "#777777", // meta text
        line: "#e5e5e5", // hairline borders
        accent: {
          DEFAULT: "#F15A23", // brand orange
          dark: "#D9481A"
        }
      },
      maxWidth: {
        page: "760px"
      }
    }
  },
  plugins: []
};
