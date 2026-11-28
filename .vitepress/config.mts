import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '陈德 · 个人简历',
  description: '陈德，武汉工商学院计算机专业专任教师。教学经历、研究与技术方向、代表项目和竞赛指导。',
  srcExclude: ['README.md'],
  themeConfig: {
    externalLinkIcon: true,
    nav: [
      { text: '教学与课程建设', link: '/#教学与课程建设' },
      { text: '研究与技术方向', link: '/#研究与技术方向' },
      { text: '代表项目', link: '/#代表项目' },
      { text: '竞赛指导', link: '/#竞赛指导' },
    ],
    outline: {
      label: '本页目录',
    },
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    returnToTopLabel: '返回顶部',
  },
})
