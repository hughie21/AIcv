<script setup>
import { computed } from 'vue'
import { formatDateRange, getContactItems } from '../utils/resumeDisplay'

const props = defineProps({
  resume: { type: Object, required: true },
  styleOptions: { type: Object, default: () => ({}) }
})

const contactItems = computed(() => getContactItems(props.resume.basicInfo, props.styleOptions.infoStyle))
const badgeItems = computed(() => [
  props.resume.basicInfo.desiredPosition,
  props.resume.basicInfo.desiredCity,
  props.resume.basicInfo.currentStatus
].filter(Boolean))
</script>

<template>
  <div class="resume-template tech-template" :class="[`heading-${styleOptions.headingStyle || 'bar'}`, `date-${styleOptions.dateAlign || 'right'}`]">
    <header class="resume-header tech-header" v-if="resume.basicInfo.name || badgeItems.length || contactItems.length">
      <div>
        <h1 v-if="resume.basicInfo.name">{{ resume.basicInfo.name }}</h1>
        <p v-if="resume.basicInfo.desiredPosition" class="role">{{ resume.basicInfo.desiredPosition }}</p>
        <div v-if="contactItems.length" class="contact-line contact-line--wrap">
          <span v-for="item in contactItems" :key="item.key">{{ item.prefix ? `${item.prefix}：` : '' }}{{ item.value }}</span>
        </div>
      </div>
      <div v-if="badgeItems.length" class="tech-badges">
        <el-tag v-for="item in badgeItems" :key="item" type="primary" effect="plain">{{ item }}</el-tag>
      </div>
    </header>

    <section v-if="resume.summary" class="resume-section">
      <h2>个人总结</h2>
      <p>{{ resume.summary }}</p>
    </section>

    <section v-if="resume.projects?.length" class="resume-section">
      <h2>项目经历</h2>
      <article v-for="item in resume.projects" :key="item.id" class="resume-entry">
        <div class="resume-entry-header">
          <strong>{{ [item.name, item.role].filter(Boolean).join(' / ') }}</strong>
          <span>{{ item.projectTime }}</span>
        </div>
        <p v-if="item.description">{{ item.description }}</p>
        <p v-if="item.techStack?.length" class="muted-text">{{ item.techStack.join(' · ') }}</p>
        <ul v-if="item.highlights?.length">
          <li v-for="point in item.highlights" :key="point">{{ point }}</li>
        </ul>
      </article>
    </section>

    <section v-if="resume.experiences?.length" class="resume-section">
      <h2>工作经历</h2>
      <article v-for="item in resume.experiences" :key="item.id" class="resume-entry">
        <div class="resume-entry-header">
          <strong>{{ [item.company, item.role].filter(Boolean).join(' / ') }}</strong>
          <span>{{ formatDateRange(item.startDate, item.endDate, styleOptions.dateFormat) }}</span>
        </div>
        <p v-if="item.location" class="muted-text">{{ item.location }}</p>
        <ul v-if="item.achievements?.length">
          <li v-for="point in item.achievements" :key="point">{{ point }}</li>
        </ul>
      </article>
    </section>

    <section v-if="resume.education?.length" class="resume-section">
      <h2>教育经历</h2>
      <article v-for="item in resume.education" :key="item.id" class="resume-entry resume-entry--tight">
        <div class="resume-entry-header">
          <strong>{{ [item.school, item.major].filter(Boolean).join(' · ') }}</strong>
          <span>{{ formatDateRange(item.startDate, item.endDate, styleOptions.dateFormat) }}</span>
        </div>
      </article>
    </section>

    <section v-if="resume.researches?.length" class="resume-section">
      <h2>研究经历</h2>
      <article v-for="item in resume.researches" :key="item.id" class="resume-entry">
        <div class="resume-entry-header">
          <strong>{{ [item.name, item.role].filter(Boolean).join(' / ') }}</strong>
          <span>{{ formatDateRange(item.startDate, item.endDate, styleOptions.dateFormat) }}</span>
        </div>
        <p v-if="item.detail">{{ item.detail }}</p>
      </article>
    </section>
  </div>
</template>
