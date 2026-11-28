<script setup lang="ts">
import portrait from '../../assets/大学计算机讲师肖像.png'
</script>

<template>
  <div class="resume-intro">
    <header class="resume-hero" aria-labelledby="resume-name">
      <div class="resume-hero-copy">
        <p class="resume-kicker">教学与工程实践</p>
        <h1 id="resume-name">陈德</h1>
        <p class="resume-role">武汉工商学院<span class="resume-role-divider" aria-hidden="true"> · </span><span class="resume-role-title">计算机专业专任教师</span></p>
        <p class="resume-summary">
        武汉理工大学计算机科学与技术专业硕士，承担本科课程教学、项目实训、毕业设计与学科竞赛指导。主要从事 AI 辅助软件工程教学与教育智能体应用开发。独立建设《软件开发综合项目实训》课程，研发 CourseMind 课灵，将学生的 AI 协作记录与课程任务、项目提交和教师反馈关联，用于课程过程性评价。
        </p>
        <div class="resume-actions">
          <a class="resume-action-primary" href="#教学与课程建设">查看教学经历 <span aria-hidden="true">↓</span></a>
          <a class="resume-action-secondary" href="#代表项目">代表项目 <span aria-hidden="true">↘</span></a>
        </div>
      </div>
      <div class="resume-portrait">
        <img :src="portrait" width="1086" height="1448" alt="陈德肖像" fetchpriority="high">
      </div>
    </header>

    <dl class="resume-highlights" aria-label="简历速览">
      <div>
        <dt>教学课程</dt>
        <dd>3 <span>门</span></dd>
      </div>
      <div>
        <dt>软件开发综合项目实训</dt>
        <dd>64 <span>学时</span></dd>
      </div>
      <div>
        <dt>中国软件杯校赛获奖</dt>
        <dd>2 <span>项</span></dd>
      </div>
    </dl>
  </div>
</template>
