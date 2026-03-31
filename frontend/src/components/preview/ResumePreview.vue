<script setup>
import { computed } from 'vue'
import MinimalTemplate from '../../templates/MinimalTemplate.vue'
import ModernTemplate from '../../templates/ModernTemplate.vue'
import TechTemplate from '../../templates/TechTemplate.vue'

const props = defineProps({
  resume: { type: Object, required: true },
  selectedTemplate: { type: String, default: 'minimal' },
  styleOptions: { type: Object, default: () => ({}) },
  isOverflow: { type: Boolean, default: false },
  contentHeight: { type: Number, default: 0 }
})

const componentMap = {
  minimal: MinimalTemplate,
  modern: ModernTemplate,
  tech: TechTemplate  
}

const currentComponent = computed(() => componentMap[props.selectedTemplate] || MinimalTemplate)
</script>

<template>
  <div class="preview-shell">
    <div class="preview-channel a4-height">
      <component :is="currentComponent" :resume="resume" :style-options="styleOptions" />
    </div>
    
    <div v-if="isOverflow" style="background-color: gray;">
      这里是分页区，可以通过换行或调整行解决内容被切割问题
    </div>
    <div v-if="isOverflow" class="preview-break">
      <component :is="currentComponent" :resume="resume" :style-options="styleOptions" style="transform: translateY(-1160px);" />
    </div>
  </div>
</template>

<style scoped>
.a4-height {
  height: 1160px;
}

.preview-channel{
  display: flex;
  flex-direction: column;
  flex:1 1 0%;
  position: relative;
  overflow: hidden;
}
.preview-break{
  display: flex;
  flex-direction: column;
  flex:1 1 0%;
  position: relative;
  overflow: hidden;
}
</style>