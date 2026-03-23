<script setup>
const props = defineProps({
  resume: { type: Object, required: true }
})
</script>

<template>
  <div class="resume-template modern-template two-column-template">
    <aside>
      <h1>{{ resume.basicInfo.name || '你的名字' }}</h1>
      <p class="role">{{ resume.basicInfo.title }}</p>
      <section>
        <h3>联系</h3>
        <p>{{ resume.basicInfo.email }}</p>
        <p>{{ resume.basicInfo.phone }}</p>
        <p>{{ resume.basicInfo.location }}</p>
      </section>
      <section>
        <h3>技能</h3>
        <div v-for="group in resume.skills" :key="group.id">
          <strong>{{ group.name }}</strong>
          <p>{{ group.items.join(' / ') }}</p>
        </div>
      </section>
    </aside>
    <main>
      <section>
        <h2>个人总结</h2>
        <p>{{ resume.summary }}</p>
      </section>
      <section>
        <h2>工作经历</h2>
        <article v-for="item in resume.experiences" :key="item.id" class="resume-entry">
          <div class="resume-entry-header">
            <strong>{{ item.role }}</strong>
            <span>{{ item.company }}</span>
          </div>
          <ul>
            <li v-for="point in item.achievements" :key="point">{{ point }}</li>
          </ul>
        </article>
      </section>
    </main>
  </div>
</template>
