import { computed, reactive, ref, nextTick } from 'vue'
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import { appApi } from '../api/wails'
import { templateOptions } from '../constants/templates'
import { createDefaultModuleConfig } from '../constants/modules'
import html2canvas from 'html2canvas'
import JsPDF from 'jspdf'
import { EventsOn } from '../../wailsjs/runtime/runtime'

function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

function createEmptyContent() {
  return {
    basicInfo: {
      name: '',
      phone: '',
      email: '',
      age: '',
      currentStatus: '',
      gender: '',
      photo: '',
      city: '',
      desiredCity: '',
      desiredPosition: '',
      desiredSalary: '',
      website: '',
      linkedin: '',
      github: ''
    },
    summary: '',
    experiences: [],
    projects: [],
    education: [],
    researches: [],
    awards: [],
    portfolios: [],
    otherExperiences: []
  }
}

function syncExtendedCollections(content) {
  const next = clone(content || createEmptyContent())
  next.basicInfo = {
    name: '',
    phone: '',
    email: '',
    age: '',
    currentStatus: '',
    gender: '',
    photo: '',
    city: '',
    desiredCity: '',
    desiredPosition: '',
    desiredSalary: '',
    website: '',
    linkedin: '',
    github: '',
    ...(next.basicInfo || {}),
    city: next.basicInfo?.city ?? next.basicInfo?.location ?? '',
    desiredPosition: next.basicInfo?.desiredPosition ?? next.basicInfo?.title ?? ''
  }
  return next
}

function createDefaultStyleOptions() {
  return {
    onePageMode: false,
    moduleGap: 18,
    lineHeight: 1.6,
    pageMargin: 24,
    infoStyle: 'text',
    themeColor: '#2563eb',
    headingStyle: 'bar',
    dateFormat: 'ym',
    dateAlign: 'right',
    fontSize: 14,
    originalStyle: null
  }
}

function normalizeStyleOptions(value) {
  return {
    ...createDefaultStyleOptions(),
    ...(value || {}),
    originalStyle: null
  }
}

function normalizeModuleConfig(value) {
  if (Array.isArray(value) && value.length) {
    return value.map((item) => ({ ...item }))
  }
  return createDefaultModuleConfig()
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
  const editorDraft = ref(syncExtendedCollections(createEmptyContent()))
  const lastSavedDraft = ref(JSON.stringify(editorDraft.value))
  const currentPage = ref('documents')
  const documentSearchQuery = ref('')
  const editorActiveModuleTab = ref('basicInfo')
  const editorRightTab = ref('preview')
  const moduleConfig = ref(createDefaultModuleConfig())
  const aiSettings = reactive({ jobTitle: '', jd: '', tone: '专业、简洁、结果导向', experience: '' })
  const appSettings = reactive({ baseUrl: '', apiKey: '', modelName: ''})
  const resumeStyleOptions = reactive(createDefaultStyleOptions())

  const activeDocument = computed(() => documents.value.find((item) => item.id === activeDocumentId.value) || null)
  const activeBranch = computed(() => branches.value.find((item) => item.id === activeBranchId.value) || null)
  const branchSnapshots = computed(() => snapshots.value.filter((item) => item.branchId === activeBranchId.value).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
  const filteredDocuments = computed(() => {
    const keyword = documentSearchQuery.value.trim().toLowerCase()
    if (!keyword) return documents.value
    return documents.value.filter((item) => item.name?.toLowerCase().includes(keyword))
  })
  const visibleModules = computed(() => [...moduleConfig.value].filter((item) => item.visible !== false).sort((a, b) => a.order - b.order))

  function resetModuleConfig() {
    moduleConfig.value = createDefaultModuleConfig()
  }

  function syncDraftBaseline(content) {
    const normalized = syncExtendedCollections(content || createEmptyContent())
    editorDraft.value = normalized
    lastSavedDraft.value = JSON.stringify(normalized)
  }

  function isDraftDirty() {
    return JSON.stringify(syncExtendedCollections(editorDraft.value)) !== lastSavedDraft.value
  }

  async function confirmDiscardOrSaveDraft() {
    if (!activeDocumentId.value || !activeBranchId.value || !isDraftDirty()) return true
    try {
      await ElMessageBox.confirm('当前有未保存的修改，是否先保存？', '未保存的修改', {
        distinguishCancelAndClose: true,
        confirmButtonText: '保存后继续',
        cancelButtonText: '忽略',
        closeOnClickModal: false,
        closeOnPressEscape: false,  
        type: 'warning'
      })
      await saveCurrentSnapshot('manual')
      return true
    } catch (error) {
      if (error === 'cancel') return true
      return false
    }
  }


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
    selectedTemplate.value = payload.templateId || selectedTemplate.value || 'minimal'
    Object.assign(resumeStyleOptions, normalizeStyleOptions(payload.styleOptions))
    moduleConfig.value = normalizeModuleConfig(payload.moduleConfig)
    syncDraftBaseline(payload.content || createEmptyContent())
    if (payload.currentBranch?.id) currentPage.value = currentPage.value
  }

  async function initialize() {
    ui.loading = true
    try {
      const state = await appApi.getAppState()
      const setting = await appApi.getSetting()
      documents.value = state.documents || []
      templates.value = state.templates?.length ? state.templates : templateOptions
      if (state.activeDocument) {
        applyPayload(state.activeDocument)
      } else if (!documents.value.length) {
        const payload = await appApi.createDocument('前端简历_2026')
        applyPayload(payload)
      }
      Object.assign(appSettings, setting)
    } finally {
      ui.loading = false
    }
  }

  async function createDocument(name) {
    const payload = await appApi.createDocument(name)
    applyPayload(payload)
    currentPage.value = 'documents'
    ElMessage.success('已创建文档')
  }

  async function openDocument(documentId) {
    if (!documentId || documentId === activeDocumentId.value) return
    const canProceed = await confirmDiscardOrSaveDraft()
    if (!canProceed) return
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
      }else {
        await createDocument('新的简历文档')
      }
    }
    ElMessage.success('文档已删除')
  }

  async function duplicateDocument(documentId, newName) {
    const payload = await appApi.duplicateDocument(documentId, newName)
    applyPayload(payload)
    currentPage.value = 'documents'
    ElMessage.success('文档已复制')
  }

  async function createBranch(name) {
    if (!activeDocumentId.value) return
    const canProceed = await confirmDiscardOrSaveDraft()
    if (!canProceed) return
    const branch = await appApi.createBranch(activeDocumentId.value, activeBranch.value?.headSnapshotId || '', name)
    branches.value.push(branch)
    activeBranchId.value = branch.id
    ElMessage.success('分支已创建')
  }

  async function deleteBranch(branchId) {
    if (!activeDocumentId.value) return
    await appApi.deleteBranch(activeDocumentId.value, branchId)
    branches.value = branches.value.filter((item) => item.id !== branchId)
    if (activeBranchId.value === branchId) {
      activeBranchId.value = branches.value[0]?.id || ''
    }
  }

  async function switchToBranch(branchId) {
    if (!activeDocumentId.value || !branchId || branchId === activeBranchId.value) return
    const canProceed = await confirmDiscardOrSaveDraft()
    if (!canProceed) return
    const payload = await appApi.switchBranch(activeDocumentId.value, branchId)
    applyPayload(payload)
  }

  async function saveCurrentSnapshot(source = 'manual') {
    if (!activeDocumentId.value || !activeBranchId.value) return
    ui.saving = true
    try {
      const content = syncExtendedCollections(editorDraft.value)
      const snapshot = await appApi.saveSnapshot({
        documentId: activeDocumentId.value,
        branchId: activeBranchId.value,
        source,
        templateId: selectedTemplate.value,
        styleOptions: clone(normalizeStyleOptions(resumeStyleOptions)),
        moduleConfig: clone(normalizeModuleConfig(moduleConfig.value)),
        content: clone(content)
      })
      snapshots.value.unshift(snapshot)
      const branch = branches.value.find((item) => item.id === activeBranchId.value)
      if (branch) branch.headSnapshotId = snapshot.id
      syncDraftBaseline(content)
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

  async function revertToLastSnapshot() {
    const target = branchSnapshots.value[0]
    if (!target) return
    await restoreSnapshot(target.id)
  }

  async function generateResume(form = aiSettings) {
    if (!activeDocumentId.value || !activeBranchId.value) return
    ui.generating = true
    try {
      if (appSettings.baseUrl === "" || appSettings.apiKey === null) {
        ElMessage.error('请先设置接口和API Key')
        return
      }
      Object.assign(aiSettings, form)
      const result = await appApi.generateResume({
        documentId: activeDocumentId.value,
        branchId: activeBranchId.value,
        ...form,
        resume: clone(editorDraft.value)
      }, appSettings)
      const preserveIds = (newItems, oldItems) => {
        if (!newItems || !oldItems) return newItems
        return newItems.map((newItem, index) => ({
          ...newItem,
          id: oldItems[index]?.id || newItem.id
        }))
      }
      const contentWithPreservedIds = {
        ...result,
        basicInfo: {
          ...result.basicInfo,
        },
        experiences: preserveIds(result.experiences, editorDraft.value.experiences),
        projects: preserveIds(result.projects, editorDraft.value.projects),
        education: preserveIds(result.education, editorDraft.value.education),
        researches: preserveIds(result.researches, editorDraft.value.researches),
        awards: preserveIds(result.awards, editorDraft.value.awards),
        portfolios: preserveIds(result.portfolios, editorDraft.value.portfolios),
        otherExperiences: preserveIds(result.otherExperiences, editorDraft.value.otherExperiences),
      }
      contentWithPreservedIds.basicInfo.photo = editorDraft.value.basicInfo.photo
      // syncDraftBaseline(contentWithPreservedIds)
      editorDraft.value = syncExtendedCollections(contentWithPreservedIds)
      console.log('生成完成', contentWithPreservedIds)
      ElMessage.success('生成完成')
    } catch(error){
      console.error(error)
      ElMessage.error('生成失败: ' + error?.message)
    } finally {
      ui.generating = false
    }
  }

  async function exportCurrentDocument(target, outputPath) {
    const resumeTarget = typeof target === 'function' ? await target() : target
    const pdf = await exportResume(resumeTarget)
    if (pdf) {
      pdf.save(outputPath)
    } else {
      ElMessage.error('导出失败')
    }
  }

  async function saveSetting(form = appSettings) {
    try {
      Object.assign(appSettings, form)
      const result = await appApi.saveSetting(form)
      ElMessage.success('设置已保存')
    } catch (error) {
      console.error(error)
      ElMessage.error('保存失败')
    }
  }

  async function exportResume(target) {
    if (!activeDocumentId.value || !activeBranchId.value) return null
    ui.exporting = true
    try {
      const resumeElement = target?.classList?.contains('resume-template')
        ? target
        : target?.querySelector?.('.resume-template')

      if (!resumeElement) {
        throw new Error('未找到可导出的简历内容')
      }

      const exportHost = document.createElement('div')
      exportHost.style.position = 'fixed'
      exportHost.style.left = '-10000px'
      exportHost.style.top = '0'
      exportHost.style.width = '794px'
      exportHost.style.padding = '0'
      exportHost.style.margin = '0'
      exportHost.style.background = '#ffffff'
      exportHost.style.overflow = 'hidden'

      const clonedResume = resumeElement.cloneNode(true)
      const computedStyle = window.getComputedStyle(resumeElement)
      clonedResume.style.width = '794px'
      clonedResume.style.minHeight = '1123px'
      clonedResume.style.margin = '0'
      clonedResume.style.borderRadius = '0'
      clonedResume.style.setProperty('--resume-theme-color', computedStyle.getPropertyValue('--resume-theme-color'))
      clonedResume.style.setProperty('--resume-font-size', computedStyle.getPropertyValue('--resume-font-size'))
      clonedResume.style.setProperty('--resume-line-height', computedStyle.getPropertyValue('--resume-line-height'))
      clonedResume.style.setProperty('--resume-section-gap', computedStyle.getPropertyValue('--resume-section-gap'))
      clonedResume.style.setProperty('--resume-page-padding', computedStyle.getPropertyValue('--resume-page-padding'))

      exportHost.appendChild(clonedResume)
      document.body.appendChild(exportHost)

      if (document.fonts?.ready) {
        await document.fonts.ready
      }
      await nextTick()

      const canvas = await html2canvas(clonedResume, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
        allowTaint: true,
        timeout: 5000,
        removeContainer: true,
        windowWidth: 794,
        width: 794,
        height: clonedResume.scrollHeight
      })

      document.body.removeChild(exportHost)

      const imgData = canvas.toDataURL('image/jpeg', 0.92)
      const imgWidth = 210
      const imgHeight = (canvas.height * imgWidth) / canvas.width

      const pdf = new JsPDF('p', 'mm', 'a4', true)
      let heightLeft = imgHeight
      let position = 0
      const pageHeight = 297
      const tolerance = 5

      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST')
      heightLeft -= pageHeight

      while (heightLeft > tolerance) {
        position = heightLeft - imgHeight
        pdf.addPage()
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST')
        heightLeft -= pageHeight
      }
      return pdf
    } catch(error) {
      console.error(error)
      ElMessage.error('导出失败: ' + error.message)
      return null
    } finally {
      const orphanExportHost = document.body.querySelector('div[style*="left: -10000px"]')
      if (orphanExportHost) {
        orphanExportHost.remove()
      }
      ui.exporting = false
    }
  }

  async function goToEditorPage(documentId) {
    if (documentId && documentId !== activeDocumentId.value) {
      await openDocument(documentId)
    }
    currentPage.value = 'editor'
  }

  async function goToDocumentsPage() {
    const canProceed = await confirmDiscardOrSaveDraft()
    if (!canProceed) return
    currentPage.value = 'documents'
  }

  function setDocumentSearchQuery(value) {
    documentSearchQuery.value = value
  }

  function setEditorModuleTab(value) {
    editorActiveModuleTab.value = value
  }

  function setEditorRightTab(value) {
    editorRightTab.value = value
  }

  function updateResumeStyleOptions(patch) {
    if (patch.onePageMode === false && resumeStyleOptions.originalStyle) {
      const original = resumeStyleOptions.originalStyle;
      Object.assign(resumeStyleOptions, {
        moduleGap: original.moduleGap,
        lineHeight: original.lineHeight,
        fontSize: original.fontSize,
        pageMargin: original.pageMargin,
        originalStyle: null
      });
    }
    // 应用新的样式补丁
    Object.assign(resumeStyleOptions, patch || {});
  }

  function resetOnePageStyle(styleOptions) {
    if (styleOptions.originalStyle) {
      // 恢复原始参数
      styleOptions.moduleGap = styleOptions.originalStyle.moduleGap;
      styleOptions.lineHeight = styleOptions.originalStyle.lineHeight;
      styleOptions.fontSize = styleOptions.originalStyle.fontSize;
      styleOptions.pageMargin = styleOptions.originalStyle.pageMargin;
      styleOptions.originalStyle = null;
    }
  }

  function updateAiSettings(patch) {
    Object.assign(aiSettings, patch || {})
  }

  function updateAppSettings(patch) {
    Object.assign(ui, patch || {})
  }

  function renameModule(id, label) {
    const module = moduleConfig.value.find((item) => item.id === id)
    if (module && label?.trim()) module.label = label.trim()
  }

  function toggleModuleVisibility(id) {
    const module = moduleConfig.value.find((item) => item.id === id)
    if (!module || module.removable === false) return
    module.visible = !module.visible
    if (!visibleModules.value.some((item) => item.id === editorActiveModuleTab.value)) {
      editorActiveModuleTab.value = visibleModules.value[0]?.id || 'basicInfo'
    }
  }

  function moveModule(id, direction) {
    const sorted = [...moduleConfig.value].sort((a, b) => a.order - b.order)
    const index = sorted.findIndex((item) => item.id === id)
    if (index === -1) return
    const targetIndex = direction === 'up' ? index - 1 : index + 1
    if (targetIndex < 0 || targetIndex >= sorted.length) return
    const currentOrder = sorted[index].order
    sorted[index].order = sorted[targetIndex].order
    sorted[targetIndex].order = currentOrder
    moduleConfig.value = sorted.sort((a, b) => a.order - b.order)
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
    currentPage,
    documentSearchQuery,
    editorActiveModuleTab,
    editorRightTab,
    moduleConfig,
    resumeStyleOptions,
    aiSettings,
    appSettings,
    activeDocument,
    isDraftDirty,
    activeBranch,
    branchSnapshots,
    filteredDocuments,
    visibleModules,
    initialize,
    createDocument,
    openDocument,
    renameDocument,
    deleteDocument,
    duplicateDocument,
    createBranch,
    deleteBranch,
    switchToBranch,
    saveCurrentSnapshot,
    restoreSnapshot,
    revertToLastSnapshot,
    generateResume,
    exportResume,
    exportCurrentDocument,
    goToDocumentsPage,
    goToEditorPage,
    setDocumentSearchQuery,
    setEditorModuleTab,
    setEditorRightTab,
    updateResumeStyleOptions,
    updateAiSettings,
    updateAppSettings,
    resetModuleConfig,
    renameModule,
    toggleModuleVisibility,
    moveModule,
    saveSetting
  }
})
