<script setup>
import { computed, nextTick, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useAppStore } from '../stores/app'
import { getDisplayResume } from '../utils/resumeDisplay'
import EditorToolbar from '../components/editor/EditorToolbar.vue'
import ResumeEditor from '../components/editor/ResumeEditor.vue'
import EditorPreviewStylePanel from '../components/editor/EditorPreviewStylePanel.vue'

const store = useAppStore()
const previewRef = ref(null)
const displayResume = computed(() => getDisplayResume(store.editorDraft, store.moduleConfig))

async function promptBranchCreate() {
  const { value } = await ElMessageBox.prompt('输入分支名称', '新建分支', { inputValue: '面向新 JD 的版本' })
  await store.createBranch(value)
}

async function deleteBranch(id) {
  ElMessageBox.confirm('确认删除分支？', '删除分支', { type: 'warning' })
  .then(async ()=> {
    await store.deleteBranch(id);
    ElMessage({
      type: 'success',
      message: '删除成功'
    })
  }).catch(()=>{
    // bypass
  })
}

async function exportCurrent() {
  await nextTick()
  const html = previewRef.value?.getHtml?.() || ''
  await store.exportCurrentDocument(html)
}
</script>

<template>
  <div class="app-page page-editor">
    <EditorToolbar
      :document-name="store.activeDocument?.name"
      :active-branch="store.activeBranch"
      :branches="store.branches"
      :saving="store.ui.saving"
      :exporting="store.ui.exporting"
      :ai-settings="store.aiSettings"
      :loading="store.ui.generating"
      @back="store.goToDocumentsPage"
      @revert="store.revertToLastSnapshot"
      @create-branch="promptBranchCreate"
      @switch-branch="store.switchToBranch"
      @save="store.saveCurrentSnapshot('manual')"
      @export="exportCurrent"
      @generate="store.generateResume"
      @update-ai-settings="store.updateAiSettings"
      @delete-branch="deleteBranch"
    />

    <div class="editor-layout">
      <ResumeEditor
        v-model="store.editorDraft"
        :active-module-tab="store.editorActiveModuleTab"
        :visible-modules="store.visibleModules"
        :module-config="store.moduleConfig"
        @change-tab="store.setEditorModuleTab"
        @rename-module="store.renameModule"
        @toggle-module="store.toggleModuleVisibility"
        @move-module="store.moveModule"
      />

      <EditorPreviewStylePanel
        ref="previewRef"
        :resume="displayResume"
        :selected-template="store.selectedTemplate"
        :style-options="store.resumeStyleOptions"
        :templates="store.templates"
        :right-tab="store.editorRightTab"
        @change-right-tab="store.setEditorRightTab"
        @change-template="store.selectedTemplate = $event"
        @update-style="store.updateResumeStyleOptions"
      />
    </div>
  </div>
</template>
