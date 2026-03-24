<script setup>
import { computed, nextTick, ref } from 'vue'
import { ElMessageBox } from 'element-plus'
import { useAppStore } from '../stores/app'
import { getDisplayResume } from '../utils/resumeDisplay'
import DocumentListPane from '../components/documents/DocumentListPane.vue'
import DocumentPreviewPane from '../components/documents/DocumentPreviewPane.vue'

const store = useAppStore()
const previewRef = ref(null)

const previewResume = computed(() => getDisplayResume(store.editorDraft, store.moduleConfig))

async function promptRename(doc) {
  const { value } = await ElMessageBox.prompt('输入新的文档名称', '重命名文档', { inputValue: doc.name })
  await store.renameDocument(doc.id, value)
}

async function promptDuplicate(doc) {
  const { value } = await ElMessageBox.prompt('输入副本名称', '复制文档', { inputValue: `${doc.name}_副本` })
  await store.duplicateDocument(doc.id, value)
}

async function exportSelected() {
  await nextTick()
  const html = previewRef.value?.getHtml?.() || ''
  await store.exportCurrentDocument(html)
}
</script>

<template>
  <div class="app-page page-documents">
    <DocumentListPane
      :documents="store.filteredDocuments"
      :active-document-id="store.activeDocumentId"
      :search-query="store.documentSearchQuery"
      @search="store.setDocumentSearchQuery"
      @create="store.createDocument"
      @open="store.openDocument"
      @rename="promptRename"
      @delete="store.deleteDocument"
      @duplicate="promptDuplicate"
      @export="exportSelected"
      @edit="store.goToEditorPage"
    />

    <DocumentPreviewPane
      ref="previewRef"
      :document-name="store.activeDocument?.name"
      :resume="previewResume"
      :selected-template="store.selectedTemplate"
      :style-options="store.resumeStyleOptions"
    />
  </div>
</template>
