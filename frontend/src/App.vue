<script setup>
import { onMounted } from 'vue'
import { useAppStore } from './stores/app'
import DocumentsPage from './pages/DocumentsPage.vue'
import ResumeEditorPage from './pages/ResumeEditorPage.vue'

const store = useAppStore()

onMounted(() => {
  store.initialize()
})
</script>

<template>
  <div class="app-root" v-loading="store.ui.loading">
    <DocumentsPage v-if="store.currentPage === 'documents'" />
    <ResumeEditorPage v-else />
  </div>
</template>
