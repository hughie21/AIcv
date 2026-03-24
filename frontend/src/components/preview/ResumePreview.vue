<script setup>
import { computed } from 'vue'
import MinimalTemplate from '../../templates/MinimalTemplate.vue'
import ModernTemplate from '../../templates/ModernTemplate.vue'
import TechTemplate from '../../templates/TechTemplate.vue'

const props = defineProps({
  resume: { type: Object, required: true },
  selectedTemplate: { type: String, default: 'minimal' },
  styleOptions: { type: Object, default: () => ({}) }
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
    <component :is="currentComponent" :resume="resume" :style-options="styleOptions" />
  </div>
</template>
