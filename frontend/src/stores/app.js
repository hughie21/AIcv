import { computed, reactive, ref } from 'vue'
import { defineStore } from 'pinia'
import { ElMessage } from 'element-plus'
import { appApi } from '../api/wails'
import { templateOptions } from '../constants/templates'

function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

function createEmptyContent() {
  return {
    basicInfo: {
      name: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      website: '',
      linkedin: '',
      github: ''
    },
    summary: '',
    experiences: [],
    projects: [],
    education: [],
    skills: [],
    customSections: []
  }
}

export const useAppStore = defineStore('app', () => {
  const documents = ref([])
  const branches = ref([])
  const snapshots = ref([])
  const templates = ref(templateOptions)
  const activeDocumentId = ref('')
  const activeBranchId = ref('')
  const selectedTemplate = ref('minimal')
  const exportOptions = reactive({ pageSize: 'A4', margin: '16mm', scale: 1 })
  const ui = reactive({ loading: false, saving: false, generating: false, exporting: false })
  const editorDraft = ref(createEmptyContent())

  const activeDocument = computed(() => documents.value.find((item) => item.id === activeDocumentId.value) || null)
  const activeBranch = computed(() => branches.value.find((item) => item.id === activeBranchId.value) || null)
  const branchSnapshots = computed(() => snapshots.value.filter((item) => item.branchId === activeBranchId.value).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))

  function applyPayload(payload) {
    if (!payload) return
    const existingIndex = documents.value.findIndex((item) => item.id === payload.document.id)
    if (existingIndex === -1) {
      documents.value.unshift(payload.document)
    } else {
      documents.value[existingIndex] = payload.document
    }
    activeDocumentId.value = payload.document.id
    branches.value = payload.branches || []
    snapshots.value = payload.snapshots || []
    activeBranchId.value = payload.currentBranch?.id || payload.branches?.[0]?.id || ''
    editorDraft.value = clone(payload.content || createEmptyContent())
  }

  async function initialize() {
    ui.loading = true
    try {
      const state = await appApi.getAppState()
      documents.value = state.documents || []
      templates.value = state.templates?.length ? state.templates : templateOptions
      if (state.activeDocument) {
        applyPayload(state.activeDocument)
      } else if (!documents.value.length) {
        const payload = await appApi.createDocument('前端简历_2026')
        applyPayload(payload)
      }
    } finally {
      ui.loading = false
    }
  }

  async function createDocument(name) {
    const payload = await appApi.createDocument(name)
    applyPayload(payload)
    ElMessage.success('已创建文档')
  }

  async function openDocument(documentId) {
    const payload = await appApi.getDocument(documentId)
    applyPayload(payload)
  }

  async function renameDocument(documentId, name) {
    if (!documentId) return
    await appApi.renameDocument(documentId, name)
    const doc = documents.value.find((item) => item.id === documentId)
    if (doc) doc.name = name
    ElMessage.success('文档已重命名')
  }

  async function deleteDocument(documentId) {
    await appApi.deleteDocument(documentId)
    documents.value = documents.value.filter((item) => item.id !== documentId)
    if (activeDocumentId.value === documentId) {
      if (documents.value[0]) {
        await openDocument(documents.value[0].id)
      } else {
        await createDocument('新的简历文档')
      }
    }
    ElMessage.success('文档已删除')
  }

  async function duplicateDocument(documentId, newName) {
    const payload = await appApi.duplicateDocument(documentId, newName)
    applyPayload(payload)
    ElMessage.success('文档已复制')
  }

  async function createBranch(name) {
    if (!activeDocumentId.value) return
    const branch = await appApi.createBranch(activeDocumentId.value, activeBranch.value?.headSnapshotId || '', name)
    branches.value.push(branch)
    activeBranchId.value = branch.id
    ElMessage.success('分支已创建')
  }

  async function switchToBranch(branchId) {
    if (!activeDocumentId.value) return
    const payload = await appApi.switchBranch(activeDocumentId.value, branchId)
    applyPayload(payload)
  }

  async function saveCurrentSnapshot(source = 'manual') {
    if (!activeDocumentId.value || !activeBranchId.value) return
    ui.saving = true
    try {
      const snapshot = await appApi.saveSnapshot({
        documentId: activeDocumentId.value,
        branchId: activeBranchId.value,
        source,
        templateId: selectedTemplate.value,
        content: clone(editorDraft.value)
      })
      snapshots.value.unshift(snapshot)
      const branch = branches.value.find((item) => item.id === activeBranchId.value)
      if (branch) branch.headSnapshotId = snapshot.id
      ElMessage.success('已保存快照')
    } finally {
      ui.saving = false
    }
  }

  async function restoreSnapshot(snapshotId) {
    if (!activeDocumentId.value || !activeBranchId.value) return
    const payload = await appApi.restoreSnapshot(activeDocumentId.value, activeBranchId.value, snapshotId)
    applyPayload(payload)
    ElMessage.success('已回退到所选版本')
  }

  async function generateResume(form) {
    if (!activeDocumentId.value || !activeBranchId.value) return
    ui.generating = true
    try {
      const result = await appApi.generateResume({
        documentId: activeDocumentId.value,
        branchId: activeBranchId.value,
        templateId: selectedTemplate.value,
        ...form,
        candidate: clone(editorDraft.value.basicInfo)
      })
      editorDraft.value = clone(result.content)
      snapshots.value.unshift(result.snapshot)
      ElMessage.success('AI 已生成首版内容')
    } finally {
      ui.generating = false
    }
  }

  async function exportResume(html) {
    if (!activeDocumentId.value || !activeBranchId.value) return null
    ui.exporting = true
    try {
      const result = await appApi.exportPdf({
        documentId: activeDocumentId.value,
        branchId: activeBranchId.value,
        templateId: selectedTemplate.value,
        pageSize: exportOptions.pageSize,
        margin: exportOptions.margin,
        html
      })
      ElMessage.success(result.message)
      return result
    } finally {
      ui.exporting = false
    }
  }

  return {
    documents,
    branches,
    snapshots,
    templates,
    activeDocumentId,
    activeBranchId,
    selectedTemplate,
    exportOptions,
    ui,
    editorDraft,
    activeDocument,
    activeBranch,
    branchSnapshots,
    initialize,
    createDocument,
    openDocument,
    renameDocument,
    deleteDocument,
    duplicateDocument,
    createBranch,
    switchToBranch,
    saveCurrentSnapshot,
    restoreSnapshot,
    generateResume,
    exportResume
  }
})
