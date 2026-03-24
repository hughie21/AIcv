<script setup>
import { computed } from 'vue'
import { formatDateRange, formatDateText, getContactItems } from '../utils/resumeDisplay'

const props = defineProps({
  resume: { type: Object, required: true },
  styleOptions: { type: Object, default: () => ({}) }
})

const contactItems = computed(() => getContactItems(props.resume.basicInfo, props.styleOptions.infoStyle))
const skills = computed(() => props.resume.skills || [])
const mainSections = computed(() => [
  { id: 'summary', title: '个人总结', items: props.resume.summary ? [props.resume.summary] : [] },
  { id: 'experiences', title: '工作经历', items: props.resume.experiences || [] },
  { id: 'projects', title: '项目经历', items: props.resume.projects || [] },
  { id: 'education', title: '教育经历', items: props.resume.education || [] },
  { id: 'researches', title: '研究经历', items: props.resume.researches || [] },
  { id: 'awards', title: '荣誉奖项', items: props.resume.awards || [] },
  { id: 'portfolios', title: '作品集', items: props.resume.portfolios || [] },
  { id: 'otherExperiences', title: '其他经历', items: props.resume.otherExperiences || [] }
].filter((item) => item.items.length))
</script>

<template>
  <div class="resume-template modern-template two-column-template" :class="[`heading-${styleOptions.headingStyle || 'bar'}`, `date-${styleOptions.dateAlign || 'right'}`]">
    <aside>
      <h1 v-if="resume.basicInfo.name">{{ resume.basicInfo.name }}</h1>
      <p v-if="resume.basicInfo.desiredPosition" class="role">{{ resume.basicInfo.desiredPosition }}</p>

      <section v-if="contactItems.length">
        <h3>联系</h3>
        <p v-for="item in contactItems" :key="item.key">{{ item.prefix ? `${item.prefix}：` : '' }}{{ item.value }}</p>
      </section>

      <section v-if="resume.basicInfo.desiredCity || resume.basicInfo.desiredSalary || resume.basicInfo.currentStatus">
        <h3>求职意向</h3>
        <p v-if="resume.basicInfo.desiredCity">期望城市：{{ resume.basicInfo.desiredCity }}</p>
        <p v-if="resume.basicInfo.desiredSalary">期望薪资：{{ resume.basicInfo.desiredSalary }}</p>
        <p v-if="resume.basicInfo.currentStatus">当前状态：{{ resume.basicInfo.currentStatus }}</p>
      </section>

      <section v-if="skills.length">
        <h3>技能</h3>
        <div v-for="group in skills" :key="group.id">
          <strong>{{ group.name }}</strong>
          <p>{{ group.items.join(' / ') }}</p>
        </div>
      </section>
    </aside>

    <main>
      <section v-for="section in mainSections" :key="section.id" class="resume-section">
        <h2>{{ section.title }}</h2>

        <p v-if="section.id === 'summary'">{{ section.items[0] }}</p>

        <article v-else-if="section.id === 'experiences'" v-for="item in section.items" :key="item.id" class="resume-entry">
          <div class="resume-entry-header">
            <strong>{{ [item.role, item.company].filter(Boolean).join(' / ') }}</strong>
            <span>{{ formatDateRange(item.startDate, item.endDate, styleOptions.dateFormat) }}</span>
          </div>
          <p v-if="item.location" class="muted-text">{{ item.location }}</p>
          <ul v-if="item.achievements?.length"><li v-for="point in item.achievements" :key="point">{{ point }}</li></ul>
        </article>

        <article v-else-if="section.id === 'projects'" v-for="item in section.items" :key="item.id" class="resume-entry">
          <div class="resume-entry-header">
            <strong>{{ [item.name, item.role].filter(Boolean).join(' / ') }}</strong>
            <span>{{ item.projectTime }}</span>
          </div>
          <p v-if="item.description">{{ item.description }}</p>
          <ul v-if="item.highlights?.length"><li v-for="point in item.highlights" :key="point">{{ point }}</li></ul>
        </article>

        <article v-else-if="section.id === 'education'" v-for="item in section.items" :key="item.id" class="resume-entry">
          <div class="resume-entry-header">
            <strong>{{ [item.school, item.major].filter(Boolean).join(' · ') }}</strong>
            <span>{{ formatDateRange(item.startDate, item.endDate, styleOptions.dateFormat) }}</span>
          </div>
          <p v-if="item.degree">{{ item.degree }}</p>
          <p v-if="item.campusExperience">{{ item.campusExperience }}</p>
        </article>

        <article v-else-if="section.id === 'researches'" v-for="item in section.items" :key="item.id" class="resume-entry">
          <div class="resume-entry-header">
            <strong>{{ [item.name, item.role].filter(Boolean).join(' / ') }}</strong>
            <span>{{ formatDateRange(item.startDate, item.endDate, styleOptions.dateFormat) }}</span>
          </div>
          <p v-if="item.detail">{{ item.detail }}</p>
        </article>

        <article v-else-if="section.id === 'awards'" v-for="item in section.items" :key="item.id" class="resume-entry resume-entry--tight">
          <div class="resume-entry-header">
            <strong>{{ item.name }}</strong>
            <span>{{ formatDateText(item.date, styleOptions.dateFormat) }}</span>
          </div>
        </article>

        <article v-else-if="section.id === 'portfolios'" v-for="item in section.items" :key="item.id" class="resume-entry">
          <div class="resume-entry-header">
            <strong>{{ item.name }}</strong>
            <span v-if="item.link">{{ item.link }}</span>
          </div>
          <p v-if="item.detail">{{ item.detail }}</p>
        </article>

        <article v-else-if="section.id === 'otherExperiences'" v-for="item in section.items" :key="item.id" class="resume-entry">
          <div class="resume-entry-header">
            <strong>{{ [item.name, item.role].filter(Boolean).join(' / ') }}</strong>
            <span>{{ item.time }}</span>
          </div>
          <p v-if="item.detail">{{ item.detail }}</p>
        </article>
      </section>
    </main>
  </div>
</template>
