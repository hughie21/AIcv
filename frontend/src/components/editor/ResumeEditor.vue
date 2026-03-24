<script setup>
import { computed } from 'vue'
import { ElMessageBox } from 'element-plus'
import ModuleManagerDropdown from './ModuleManagerDropdown.vue'
import GenerateResumeDrawer from './GenerateResumeDrawer.vue'
import BasicInfoForm from './modules/BasicInfoForm.vue'
import SummaryForm from './modules/SummaryForm.vue'
import EducationForm from './modules/EducationForm.vue'
import WorkExperienceForm from './modules/WorkExperienceForm.vue'
import ProjectExperienceForm from './modules/ProjectExperienceForm.vue'
import ResearchExperienceForm from './modules/ResearchExperienceForm.vue'
import AwardsForm from './modules/AwardsForm.vue'
import PortfolioForm from './modules/PortfolioForm.vue'
import OtherExperienceForm from './modules/OtherExperienceForm.vue'

const props = defineProps({
  modelValue: { type: Object, required: true },
  activeModuleTab: { type: String, default: 'basicInfo' },
  visibleModules: { type: Array, default: () => [] },
  moduleConfig: { type: Array, default: () => [] },
})

const emit = defineEmits([
  'update:modelValue',
  'change-tab',
  'rename-module',
  'toggle-module',
  'move-module',
])

const componentMap = {
  basicInfo: BasicInfoForm,
  summary: SummaryForm,
  education: EducationForm,
  experiences: WorkExperienceForm,
  projects: ProjectExperienceForm,
  researches: ResearchExperienceForm,
  awards: AwardsForm,
  portfolios: PortfolioForm,
  otherExperiences: OtherExperienceForm
}

const activeModule = computed(() => props.visibleModules.find((item) => item.id === props.activeModuleTab) || props.visibleModules[0])
const activeComponent = computed(() => componentMap[activeModule.value?.id] || SummaryForm)
const activeModel = computed(() => props.modelValue?.[activeModule.value?.id])

function updateSection(key, value) {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}

async function requestRename(id) {
  const current = props.moduleConfig.find((item) => item.id === id)
  const { value } = await ElMessageBox.prompt('输入新的模块名称', '编辑模块名称', { inputValue: current?.label || '' })
  emit('rename-module', id, value)
}

function moveModule(id, direction) {
  emit('move-module', id, direction)
}
</script>

<template>
  <section class="resume-editor card-surface">
    <div class="resume-editor__header">
      <el-tabs
        :model-value="activeModuleTab"
        class="resume-editor__module-tabs"
        stretch
        @update:model-value="emit('change-tab', $event)"
      >
        <el-tab-pane
          v-for="module in visibleModules"
          :key="module.id"
          :name="module.id"
          :label="module.label"
        />
      </el-tabs>
      <ModuleManagerDropdown
        :module-config="moduleConfig"
        @rename-module="requestRename"
        @toggle-module="emit('toggle-module', $event)"
        @move-module="moveModule"
      />
    </div>

    <div class="resume-editor__body">
      <component
        :is="activeComponent"
        v-if="activeModule"
        :model-value="activeModel"
        @update:model-value="updateSection(activeModule.id, $event)"
      />
      <el-empty v-else description="请先启用一个模块" />
    </div>
  </section>
</template>
