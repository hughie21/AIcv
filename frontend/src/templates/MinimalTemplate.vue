<script setup>
const props = defineProps({
  resume: { type: Object, required: true }
})
</script>

<template>
  <div class="resume-template minimal-template">
    <header class="resume-header">
      <h1>{{ resume.basicInfo.name || '你的名字' }}</h1>
      <p>{{ resume.basicInfo.title }}</p>
      <div class="contact-line">
        <span>{{ resume.basicInfo.email }}</span>
        <span>{{ resume.basicInfo.phone }}</span>
        <span>{{ resume.basicInfo.location }}</span>
      </div>
    </header>

    <section>
      <h2>个人总结</h2>
      <p>{{ resume.summary }}</p>
    </section>

    <section>
      <h2>工作经历</h2>
      <article v-for="item in resume.experiences" :key="item.id" class="resume-entry">
        <div class="resume-entry-header">
          <strong>{{ item.role }} / {{ item.company }}</strong>
          <span>{{ item.startDate }} - {{ item.endDate }}</span>
        </div>
        <ul>
          <li v-for="point in item.achievements" :key="point">{{ point }}</li>
        </ul>
      </article>
    </section>

    <section>
      <h2>项目经历</h2>
      <article v-for="item in resume.projects" :key="item.id" class="resume-entry">
        <div class="resume-entry-header">
          <strong>{{ item.name }}</strong>
          <span>{{ item.role }}</span>
        </div>
        <p>{{ item.description }}</p>
        <ul>
          <li v-for="point in item.highlights" :key="point">{{ point }}</li>
        </ul>
      </article>
    </section>
  </div>
</template>
