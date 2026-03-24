<script setup>
import { ref } from 'vue'
import ResumePreview from '../preview/ResumePreview.vue'

const props = defineProps({
  documentName: { type: String, default: '' },
  resume: { type: Object, required: true },
  selectedTemplate: { type: String, default: 'minimal' },
  styleOptions: { type: Object, required: true }
})

const host = ref(null)

function getHtml() {
  return host.value?.innerHTML || ''
}

defineExpose({ getHtml })
</script>

<template>
  <section class="document-preview-pane card-surface">
    <div class="documents-pane__header">
      <div>
        <h2 class="section-title">只读预览</h2>
        <p class="section-caption">{{ documentName || '请选择左侧文档进行预览' }}</p>
      </div>
    </div>

    <div class="preview-host" ref="host">
      <ResumePreview :resume="resume" :selected-template="selectedTemplate" :style-options="styleOptions" />
    </div>
  </section>
</template>
