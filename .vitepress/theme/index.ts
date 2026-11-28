import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import ResumeIntro from './ResumeIntro.vue'
import './resume.css'

export default {
  extends: DefaultTheme,
  Layout() {
    const { frontmatter } = useData()

    return h(DefaultTheme.Layout, null, {
      'nav-bar-title-before': () => frontmatter.value.pageClass === 'resume-page'
        ? h('span', { class: 'resume-brand-mark', 'aria-hidden': 'true' }, '陈')
        : null,
      'doc-top': () => frontmatter.value.pageClass === 'resume-page' ? h(ResumeIntro) : null,
    })
  },
}
