import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",

  devtools: {
    enabled: true,
  },

  modules: ["@pinia/nuxt", "@nuxtjs/i18n", "@nuxt/image"],

  css: ["~/assets/css/main.css"],

  vite: {
    plugins: [tailwindcss()],
  },

  i18n: {
    vueI18n: "./i18n.config.ts",
    defaultLocale: "uk",
    strategy: "prefix_except_default",
    langDir: "locales",
    locales: [
      {
        code: "uk",
        name: "Українська",
        file: "uk.json",
      },
      {
        code: "en",
        name: "English",
        file: "en.json",
      },
    ],
  },

  typescript: {
    strict: true,
  },
});
