<script setup>
import { computed } from 'vue'
import { formatDateRange, formatDateText, getContactItems, getOtherItems } from '../utils/resumeDisplay'

const props = defineProps({
  resume: { type: Object, required: true },
  styleOptions: { type: Object, default: () => ({}) }
})

const contactItems = computed(() => getContactItems(props.resume.basicInfo, props.styleOptions.infoStyle));
const otherItems = computed(() => getOtherItems(props.resume.basicInfo, props.styleOptions.infoStyle));
const sections = computed(() => {
  const moduleLabels = {}
  props.resume.orderedModules?.forEach(module => {
    moduleLabels[module.id] = module.label
  })
  const map = {
    basicInfo: null,
    summary: { id: 'summary', title: moduleLabels['summary'] || '个人总结', items: props.resume.summary ? [props.resume.summary] : [] },
    education: { id: 'education', title: moduleLabels['education'] || '教育经历', items: props.resume.education || [] },
    experiences: { id: 'experiences', title: moduleLabels['experiences'] || '工作经历', items: props.resume.experiences || [] },
    projects: { id: 'projects', title: moduleLabels['projects'] || '项目经历', items: props.resume.projects || [] },
    researches: { id: 'researches', title: moduleLabels['researches'] || '研究经历', items: props.resume.researches || [] },
    awards: { id: 'awards', title: moduleLabels['awards'] || '荣誉奖项', items: props.resume.awards || [] },
    portfolios: { id: 'portfolios', title: moduleLabels['portfolios'] || '作品集', items: props.resume.portfolios || [] },
    otherExperiences: { id: 'otherExperiences', title: moduleLabels['otherExperiences'] || '其他经历', items: props.resume.otherExperiences || [] }
  }
  return (props.resume.orderedModules || []).map((item) => map[item.id]).filter((item) => item?.items?.length)
})
</script>

<template>
  <div class="resume-template minimal-template" :class="[`heading-${styleOptions.headingStyle || 'bar'}`, `date-${styleOptions.dateAlign || 'right'}`]">
    <header class="resume-header" style="position: relative;" v-if="resume.basicInfo.name || contactItems.length || resume.basicInfo.desiredPosition">
      <img v-if="resume.basicInfo.photo" class="resume-avatar" :src="resume.basicInfo.photo" />
      <h1 v-if="resume.basicInfo.name" style="text-align: center;">{{ resume.basicInfo.name }}</h1>
      <p v-if="resume.basicInfo.desiredPosition" class="role" style="text-align: center;">{{ resume.basicInfo.desiredPosition }}</p>
      <div v-if="contactItems.length" class="contact-line contact-line--wrap" style="display: flex;justify-content: center;">
        <span v-for="item in contactItems" :key="item.key" class="contact-item">
          <svg v-if="styleOptions.infoStyle === 'icon' && item.icon" class="contact-icon" :viewBox="item.viewBox || '0 0 24 24'">
            <path :d="item.icon" />
          </svg>
          <span v-if="styleOptions.infoStyle === 'text' && item.label" class="contact-label">
            {{ item.label }}：
          </span>
          <span class="contact-value">{{ item.value }}</span>
        </span>
      </div>
      <div v-if="otherItems.length" class="contact-line contact-line--wrap" style="display: flex;justify-content: center;">
        <span v-for="item in otherItems" :key="item.key" class="contact-item">
          <svg v-if="styleOptions.infoStyle === 'icon' && item.icon" class="contact-icon" :viewBox="item.viewBox || '0 0 24 24'">
            <path :d="item.icon" />
          </svg>
          <span v-if="styleOptions.infoStyle === 'text' && item.label" class="contact-label">
            {{ item.label }}：
          </span>
          <span class="contact-value">{{ item.value }}</span>
        </span>
      </div>
    </header>

    <section v-for="section in sections" :key="section.id" class="resume-section">
      <h2>{{ section.title }}</h2>

      <!-- <p v-if="section.id === 'summary'">{{ section.items[0] }}</p> -->
      <div class="rich-content" v-if="section.id === 'summary'" v-html="section.items[0]"></div>

      <article v-else-if="section.id === 'education'" v-for="item in section.items" :key="item.id" class="resume-entry">
        <div class="resume-entry-header">
          <strong>{{ [item.school, item.major, item.degree].filter(Boolean).join(' - ') }}</strong>
          <span>{{ formatDateRange(item.startDate, item.endDate, styleOptions.dateFormat) }}</span>
        </div>
         <div class="rich-content" v-if="item.campusExperience" v-html="item.campusExperience"></div>
      </article>

      <article v-else-if="section.id === 'experiences'" v-for="item in section.items" :key="item.id + '_experiences'" class="resume-entry">
        <div class="resume-entry-header">
          <strong>{{ [ item.company,item.role].filter(Boolean).join(' - ') }}</strong>
          <span>{{ formatDateRange(item.startDate, item.endDate, styleOptions.dateFormat) }}</span>
        </div>
        <p v-if="item.location" class="muted-text">{{ item.location }}</p>
        <div class="rich-content" v-if="item.achievements" v-html="item.achievements"></div>
      </article>

      <article v-else-if="section.id === 'projects'" v-for="item in section.items" :key="item.id + '_projects'" class="resume-entry">
        <div class="resume-entry-header">
          <strong>{{ [item.name, item.role].filter(Boolean).join(' - ') }}</strong>
          <span>{{ formatDateRange(item.startDate, item.endDate, styleOptions.dateFormat)}}</span>
        </div>
        <div class="rich-content" v-if="item.description" v-html="item.description"></div>
        <p v-if="item.link" class="muted-text">{{ item.link }}</p>
        <div class="rich-content" v-if="item.highlights" v-html="item.highlights"></div>
      </article>

      <article v-else-if="section.id === 'researches'" v-for="item in section.items" :key="item.id + '_researches'" class="resume-entry">
        <div class="resume-entry-header">
          <strong>{{ [item.name, item.role].filter(Boolean).join(' - ') }}</strong>
          <span>{{ formatDateRange(item.startDate, item.endDate, styleOptions.dateFormat) }}</span>
        </div>
        <p v-if="[item.department, item.city].filter(Boolean).length" class="muted-text">{{ [item.department, item.city].filter(Boolean).join(' · ') }}</p>
        <!-- <p v-if="item.detail">{{ item.detail }}</p> -->
         <div class="rich-content" v-if="item.detail" v-html="item.detail"></div>
      </article>

      <article v-else-if="section.id === 'awards'" v-for="item in section.items" :key="item.id + '_awards'" class="resume-entry resume-entry--tight">
        <div class="resume-entry-header">
          <strong>{{ item.name }}</strong>
          <span>{{ formatDateText(item.date, styleOptions.dateFormat) }}</span>
        </div>
      </article>

      <article v-else-if="section.id === 'portfolios'" v-for="item in section.items" :key="item.id + '_portfolios'" class="resume-entry">
        <div class="resume-entry-header">
          <strong>{{ item.name }}</strong>
          <span v-if="item.link">{{ item.link }}</span>
        </div>
        <!-- <p v-if="item.detail">{{ item.detail }}</p> -->
         <div class="rich-content" v-if="item.detail" v-html="item.detail"></div>
      </article>

      <article v-else-if="section.id === 'otherExperiences'" v-for="item in section.items" :key="item.id + '_otherExperiences'" class="resume-entry">
        <div class="resume-entry-header">
          <strong>{{ [item.name, item.role].filter(Boolean).join(' - ') }}</strong>
          <span>{{ item.time }}</span>
        </div>
        <p v-if="[item.department, item.city].filter(Boolean).length" class="muted-text">{{ [item.department, item.city].filter(Boolean).join(' · ') }}</p>
        <!-- <p v-if="item.detail">{{ item.detail }}</p> -->
         <div class="rich-content" v-if="item.detail" v-html="item.detail"></div>
      </article>
    </section>
  </div>
</template>