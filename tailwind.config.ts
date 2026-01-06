import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  // 在 Tailwind CSS v4 中，主题配置在 CSS 中使用 @theme
  // 这里只需要配置 content 路径
}
export default config

