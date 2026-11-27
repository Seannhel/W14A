const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,

  // Support both Netlify and GitHub Pages
  publicPath: process.env.NODE_ENV === 'production'
    && process.env.NETLIFY !== 'true'
    ? '/W14A/'
    : '/'
}) 