import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '个人简历',
  description: '教学经历、代表项目与教研成果',
  srcExclude: ['README.md'],
  themeConfig: {
    outline: {
      label: '本页目录',
    },
    returnToTopLabel: '返回顶部',
  },
})
