<script setup>
import { computed, nextTick, onMounted, ref } from 'vue'
import { ElMessageBox } from 'element-plus'
import DocumentSidebar from '../components/sidebar/DocumentSidebar.vue'
import ResumeEditor from '../components/editor/ResumeEditor.vue'
import ModuleListEditor from '../components/editor/ModuleListEditor.vue'
import BranchPanel from '../components/editor/BranchPanel.vue'
import HistoryPanel from '../components/editor/HistoryPanel.vue'
import GenerateResumeDrawer from '../components/editor/GenerateResumeDrawer.vue'
import ResumePreview from '../components/preview/ResumePreview.vue'
import TemplateSelector from '../components/preview/TemplateSelector.vue'
import ExportPanel from '../components/export/ExportPanel.vue'
import EmptyState from '../components/common/EmptyState.vue'
import { useAppStore } from '../stores/app'

const store = useAppStore()
const previewRef = ref(null)
const activeTab = ref('editor')

onMounted(() => {
  store.initialize()
})

const documentTitle = computed(() => store.activeDocument?.name || 'AI Resume Builder')

async function promptRename(doc) {
  const { value } = await ElMessageBox.prompt('输入新的文档名称', '重命名文档', { inputValue: doc.name })
  await store.renameDocument(doc.id, value)
}

async function promptDuplicate(doc) {
  const { value } = await ElMessageBox.prompt('输入副本名称', '复制文档', { inputValue: `${doc.name}_副本` })
  await store.duplicateDocument(doc.id, value)
}

async function promptBranchCreate() {
  const { value } = await ElMessageBox.prompt('输入分支名称', '新建分支', { inputValue: '面向新 JD 的版本' })
  await store.createBranch(value)
}

async function exportCurrent() {
  await nextTick()
  const html = previewRef.value?.innerHTML || ''
  await store.exportResume(html)
}
</script>

<template>
  <div class="app-shell" v-loading="store.ui.loading">
    <DocumentSidebar
      :documents="store.documents"
      :active-document-id="store.activeDocumentId"
      @create="store.createDocument"
      @open="store.openDocument"
      @rename="promptRename"
      @delete="store.deleteDocument"
      @duplicate="promptDuplicate"
    />

    <main class="workspace-panel">
      <header class="workspace-header">
        <div>
          <h1>{{ documentTitle }}</h1>
          <p>当前分支：{{ store.activeBranch?.name || 'main' }}</p>
        </div>
        <div class="workspace-actions">
          <el-button @click="store.saveCurrentSnapshot()" :loading="store.ui.saving">保存版本</el-button>
          <el-button type="primary" @click="activeTab = 'generate'">AI 生成</el-button>
        </div>
      </header>

      <el-tabs v-model="activeTab" class="workspace-tabs">
        <el-tab-pane label="内容编辑" name="editor">
          <div v-if="store.activeDocument" class="workspace-grid">
            <ResumeEditor v-model="store.editorDraft" />
            <ModuleListEditor :model-value="store.editorDraft" />
          </div>
          <EmptyState v-else title="暂无文档" description="请先创建一份简历文档。" />
        </el-tab-pane>
        <el-tab-pane label="分支管理" name="branches">
          <BranchPanel :branches="store.branches" :active-branch-id="store.activeBranchId" @create="promptBranchCreate" @switch="store.switchToBranch" />
        </el-tab-pane>
        <el-tab-pane label="版本历史" name="history">
          <HistoryPanel :snapshots="store.branchSnapshots" @restore="store.restoreSnapshot" />
        </el-tab-pane>
        <el-tab-pane label="JD 输入" name="generate">
          <GenerateResumeDrawer :loading="store.ui.generating" @submit="store.generateResume" />
        </el-tab-pane>
      </el-tabs>
    </main>

    <aside class="preview-panel">
      <TemplateSelector :templates="store.templates" :selected-template="store.selectedTemplate" @change="store.selectedTemplate = $event" />
      <ExportPanel :export-options="store.exportOptions" :loading="store.ui.exporting" @export="exportCurrent" />
      <div ref="previewRef" class="preview-container">
        <ResumePreview :resume="store.editorDraft" :selected-template="store.selectedTemplate" />
      </div>
    </aside>
  </div>
</template>
