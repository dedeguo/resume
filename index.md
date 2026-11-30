---
pageClass: resume-page
---

<section class="resume-section">

## 教学与课程建设

<article class="resume-card">

### 软件开发综合项目实训

<ul class="resume-meta" aria-label="课程信息">
  <li>2026—2027 学年第一学期</li>
  <li>64 学时</li>
  <li>2 个教学班</li>
  <!-- <li>计算机科学与技术专业</li> -->
</ul>

独立承担课程重构、授课与项目指导。以完整的软件项目为主线，将 AI 辅助开发融入需求分析、系统设计、编码、测试和交付。

#### 教学实施

1. 从大语言模型、Chat API、智能体和上下文工程等基础概念入手，借助 7 份自编电子课件指导学生上手 TRAE。[课件资源](http://wtbu.chende.top/project-ai/)
2. 带领学生完成校园图书管理系统，结合图书借阅、逾期费用的支付宝沙箱支付等场景，示范如何拆解任务、向 AI 提供项目上下文并明确验收条件。
3. 指导学生自主选题，完成需求分析、UI 原型和系统设计，按里程碑开发与测试。学生提交课程报告，并在答辩中演示系统、结合源码讲解核心功能的实现。

拓展实践涵盖大模型 API、Function Calling 和 MCP。通过 MySQL、高德地图、Blender 等案例和 Java 迷你编程智能体专题，帮助学生理解智能体如何调用工具。开发过程中，要求学生遵循 TRAE 项目规则、审查 AI 生成的代码，并保留接口与浏览器测试记录。

#### 教学成效

- 两个教学班的学生均参与动手实践，使用 AI 编程工具的积极性高。
- 学生均能完成一个完整的软件项目。作品整体完成度高，部分作品的界面设计尤其出色。
- 部分学生开始把 TRAE 用于课外学习，包括梳理 Linux 操作系统知识点以备考、辅助毕业设计选题，以及自学测试开发相关知识和技能。

#### 课程建设与过程评价

- 开发并发布课程 AI 技能包 `@dedeguo/software-project-training-skills`，将选题、需求分析、系统设计和课程报告要求纳入 TRAE 工作流。搭建校内大模型 API 共享平台，为课堂练习与学生项目提供模型调用。
- 研发 CourseMind 配套插件，通过 Hook 记录学生的 AI 协作过程，作为过程性考核的依据。
- 独立编写并上线电子教材，包含 6 个实践篇章和 1 个 AI 拓展专题，配套 4 类共 16 个分级项目选题、11 套工程文档与任务模板、25 级计科课堂笔记及分阶段示范代码。[在线电子教材](https://project-ai.chende.top/)
- 发布面向学生的 9 步实战指南，覆盖环境与模型配置、需求与原型设计、里程碑开发、测试留证、答辩和报告撰写。[《AI软件开发实训全流程攻略》](https://mp.weixin.qq.com/s/BRb6PdlV_s9BBAefmck2fw)

</article>

<article class="resume-card">

### Java Web 开发技术

<ul class="resume-meta" aria-label="课程信息">
  <li>2025—2026 学年第二学期</li>
  <li>48 学时（含 16 学时实验）</li>
  <li>1 个教学班</li>
  <li>计算机科学与技术专业</li>
</ul>

承担课程授课与实验指导，以用户认证、学生信息和图书管理为案例，按 Web 基础、框架开发和综合实践组织教学。课堂穿插回顾 Java 面向对象基础，帮助基础较薄弱的学生衔接 Web 开发实验。

1. 指导学生从 Gitee 获取示例工程，在 IDEA 中配置 Tomcat 并调试 Servlet。结合用户认证实验讲解 HTTP 请求与响应、Cookie/Session 和过滤器，并通过 MySQL、JDBC 与连接池练习数据持久化。
2. 以学生信息模块示范 Spring Boot 与 MyBatis 分层开发，指导学生参照实现图书模块的 RESTful API，并使用 Postman 或 IDEA HTTP Client 验证增删改查接口。
3. 以包含用户、图书和借阅模块的图书管理系统开展综合练习，示范如何使用 TRAE 辅助梳理需求、制定开发计划和设计界面，再进行页面实现与前后端联调。

实验报告要求按任务提交核心代码、SQL 脚本和测试截图。AI 辅助开发实验还要求保留与 AI 的对话记录。

#### 课程资源

在电子教材中补充「Java 基础补给站」，从程序的编译与运行讲到类与对象、构造方法、封装和继承，方便学生课后复习。[课程电子教程](https://javaweb.chende.top/) · [Java 基础补给站](https://javaweb.chende.top/appendix/b01-oop-basics/)

在 Gitee 建立课程代码仓库，集中维护课堂示例和实验模板。[课程代码仓库](https://gitee.com/organizations/javaweb-dev-tech/projects)

- **示例工程** [Servlet 基础](https://gitee.com/javaweb-dev-tech/course-demo-servlet) · [SpringBoot 入门](https://gitee.com/javaweb-dev-tech/course-demo)
- **实验模板** [实验 1 · 环境与 AI 助手](https://gitee.com/javaweb-dev-tech/lab1) · [实验 2-1 · 用户认证](https://gitee.com/javaweb-dev-tech/lab2_1) · [实验 2-2 · AI 辅助开发与学习](https://gitee.com/javaweb-dev-tech/lab2_2) · [实验 3-1 · 图书管理系统重构](https://gitee.com/javaweb-dev-tech/lab3_1) · [实验 5 · 模拟测评](https://gitee.com/javaweb-dev-tech/lab5)

</article>

<article class="resume-card">

### 移动应用开发

<ul class="resume-meta" aria-label="课程信息">
  <li>2024—2025 学年第一学期</li>
  <li>48 学时</li>
  <li>2 个教学班</li>
</ul>

讲授 Android 应用开发基础，涵盖界面布局、列表控件、页面跳转和本地数据存储。将教材中的核心示例整合为一个 Android 工程，供课堂演示和学生练习。[课程示例工程](https://gitee.com/WTBU_CS/mobile_dev_code)

</article>

</section>

<section class="resume-section">

## 研究与技术方向

<div class="resume-card">

- 在**教育智能体与个性化学习**方向，探索基于学习者画像的多智能体协作，将学科知识、教学设计和学习评价融入个性化学习资源生成，关注 RAG 的内容准确性与学习效果评估。
- 在**AI 编程与过程性评价**方向，探索如何结合对话、代码验收和阶段成果，评价学生在 AI 辅助开发中的任务拆解、代码理解和测试验证能力。
- 在**模型应用与部署**方面，有大模型 API 接入、工具调用、RAG 应用实践，以及基于 vLLM 和华为昇腾的本地推理部署与并发测试经验。

</div>

</section>

<section class="resume-section">

## 代表项目

<article class="resume-card resume-project">

### 面向高中化学的大模型驱动的轻量化2D数字人智能伴学关键技术研究

<ul class="resume-meta" aria-label="项目信息">
  <li>2025 年度湖北省教育厅科学研究计划指导性项目</li>
  <li>项目负责人</li>
  <li>项目编号 B2025244</li>
  <li>2026 年 6 月获批</li>
</ul>

主持该项目，面向高中化学课后辅导，研究可在普通教学电脑上运行的 2D 数字人伴学系统，帮助学生理解抽象概念和反应原理。

- **数字人驱动**：研究基于 LivePortrait 的单图驱动与流式推理，重点优化低算力环境下的实时渲染、口型与语音同步及交互延迟。
- **伴学对话与验证**：拟结合 Qwen3-VL 与高中化学知识库（RAG）提供化学问答和讲解，根据学生情绪调整语气与表情，并在武汉市第四中学开展试点，评估学习效果。

</article>

<article class="resume-card resume-project">

### CourseMind 课灵｜AI 编程教学工作台

面向《软件开发综合项目实训》等高校课程，研发 CourseMind 课灵，将学生的 AI 编程对话、课程任务和成果提交纳入同一工作台，为教师开展过程性考核提供依据。[Gitee 项目仓库](https://gitee.com/whutcs_chende/coursemind)

- 将服务端重构为 Spring Boot，配套 Vue 3 工作台与 PostgreSQL 数据库，支持教学班管理、学生名单导入、按班发布任务和分角色访问。
- 开发 IntelliJ IDEA 插件和兼容 TRAE、VS Code、CodeBuddy 的 VSIX 插件，通过 Hook 记录 AI 编程对话。学生可在 VSIX 插件中查看课程任务，并将对话关联到相应任务。
- 支持按任务配置提交要求并保留成果版本。教师可查看所授教学班的 AI 协作记录和提交历史，并针对具体成果版本发布反馈。

制定后续学情分析方案，计划将课程目标和知识点与任务关联，并结合对话与提交材料分析学生的学习过程。

</article>

</section>

<section class="resume-section">

## 竞赛指导

<div class="resume-card">

### 2026 年第十五届“中国软件杯”大学生软件设计大赛校赛

<p class="resume-award-role">指导教师</p>

<ul class="resume-awards">
  <li><strong>校赛二等奖</strong><span>A5「景区导览服务 AI 数字人」</span></li>
  <li><strong>校赛三等奖</strong><span>A3「基于大模型的个性化资源生成与学习多智能体系统开发」</span></li>
</ul>

</div>

</section>

<section class="resume-section">

## 联系方式

<div class="resume-card">

**邮箱** [chende@wtbu.edu.cn](mailto:chende@wtbu.edu.cn)

</div>

</section>

<!--
填写对应内容后，将栏目移到注释外即可显示。

## 教研成果
-->
