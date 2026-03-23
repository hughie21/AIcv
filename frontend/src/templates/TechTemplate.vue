<script setup>
const props = defineProps({
  resume: { type: Object, required: true }
})
</script>

<template>
  <div class="resume-template tech-template">
    <header class="resume-header tech-header">
      <div>
        <h1>{{ resume.basicInfo.name || '你的名字' }}</h1>
        <p>{{ resume.basicInfo.title }}</p>
      </div>
      <div class="tech-badges">
        <el-tag v-for="group in resume.skills" :key="group.id" type="primary" effect="plain">{{ group.name }}</el-tag>
      </div>
    </header>

    <section>
      <h2>项目经历</h2>
      <article v-for="item in resume.projects" :key="item.id" class="resume-entry">
        <div class="resume-entry-header">
          <strong>{{ item.name }}</strong>
          <span>{{ item.techStack?.join(' · ') }}</span>
        </div>
        <p>{{ item.description }}</p>
        <ul>
          <li v-for="point in item.highlights" :key="point">{{ point }}</li>
        </ul>
      </article>
    </section>

    <section>
      <h2>工作经历</h2>
      <article v-for="item in resume.experiences" :key="item.id" class="resume-entry">
        <div class="resume-entry-header">
          <strong>{{ item.company }}</strong>
          <span>{{ item.role }}</span>
        </div>
        <ul>
          <li v-for="point in item.achievements" :key="point">{{ point }}</li>
        </ul>
      </article>
    </section>
  </div>
</template>
