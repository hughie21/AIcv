<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: { type: Object, required: true }
})

const emit = defineEmits(['update:modelValue'])

const content = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

function deepClone(value) {
  return JSON.parse(JSON.stringify(value))
}

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function update(path, value) {
  const next = deepClone(content.value)
  let cursor = next
  for (let i = 0; i < path.length - 1; i += 1) {
    cursor = cursor[path[i]]
  }
  cursor[path[path.length - 1]] = value
  content.value = next
}

function addExperience() {
  const next = deepClone(content.value)
  next.experiences.push({ id: createId(), company: '', role: '', location: '', startDate: '', endDate: '', achievements: [''] })
  content.value = next
}

function addProject() {
  const next = deepClone(content.value)
  next.projects.push({ id: createId(), name: '', role: '', description: '', highlights: [''], techStack: [], link: '' })
  content.value = next
}
</script>

<template>
  <div class="editor-panel">
    <el-form label-position="top">
      <el-collapse :model-value="['basic', 'summary', 'experience', 'project', 'education', 'skill']">
        <el-collapse-item title="基本信息" name="basic">
          <div class="grid two-cols">
            <el-form-item label="姓名"><el-input :model-value="content.basicInfo.name" @update:model-value="update(['basicInfo', 'name'], $event)" /></el-form-item>
            <el-form-item label="目标岗位"><el-input :model-value="content.basicInfo.title" @update:model-value="update(['basicInfo', 'title'], $event)" /></el-form-item>
            <el-form-item label="邮箱"><el-input :model-value="content.basicInfo.email" @update:model-value="update(['basicInfo', 'email'], $event)" /></el-form-item>
            <el-form-item label="电话"><el-input :model-value="content.basicInfo.phone" @update:model-value="update(['basicInfo', 'phone'], $event)" /></el-form-item>
            <el-form-item label="城市"><el-input :model-value="content.basicInfo.location" @update:model-value="update(['basicInfo', 'location'], $event)" /></el-form-item>
            <el-form-item label="个人站点"><el-input :model-value="content.basicInfo.website" @update:model-value="update(['basicInfo', 'website'], $event)" /></el-form-item>
          </div>
        </el-collapse-item>

        <el-collapse-item title="个人总结" name="summary">
          <el-input :model-value="content.summary" type="textarea" :rows="5" @update:model-value="update(['summary'], $event)" />
        </el-collapse-item>

        <el-collapse-item title="工作经历" name="experience">
          <div class="section-stack">
            <div v-for="(item, index) in content.experiences" :key="item.id" class="card-block">
              <div class="grid two-cols">
                <el-form-item :label="`公司 ${index + 1}`"><el-input :model-value="item.company" @update:model-value="update(['experiences', index, 'company'], $event)" /></el-form-item>
                <el-form-item label="岗位"><el-input :model-value="item.role" @update:model-value="update(['experiences', index, 'role'], $event)" /></el-form-item>
                <el-form-item label="开始时间"><el-input :model-value="item.startDate" @update:model-value="update(['experiences', index, 'startDate'], $event)" /></el-form-item>
                <el-form-item label="结束时间"><el-input :model-value="item.endDate" @update:model-value="update(['experiences', index, 'endDate'], $event)" /></el-form-item>
              </div>
              <el-form-item label="成果亮点（每行一条）">
                <el-input :model-value="item.achievements.join('\n')" type="textarea" :rows="4" @update:model-value="update(['experiences', index, 'achievements'], $event.split('\n').filter(Boolean))" />
              </el-form-item>
            </div>
            <el-button plain @click="addExperience">新增工作经历</el-button>
          </div>
        </el-collapse-item>

        <el-collapse-item title="项目经历" name="project">
          <div class="section-stack">
            <div v-for="(item, index) in content.projects" :key="item.id" class="card-block">
              <div class="grid two-cols">
                <el-form-item :label="`项目 ${index + 1}`"><el-input :model-value="item.name" @update:model-value="update(['projects', index, 'name'], $event)" /></el-form-item>
                <el-form-item label="角色"><el-input :model-value="item.role" @update:model-value="update(['projects', index, 'role'], $event)" /></el-form-item>
              </div>
              <el-form-item label="项目描述"><el-input :model-value="item.description" type="textarea" :rows="3" @update:model-value="update(['projects', index, 'description'], $event)" /></el-form-item>
              <el-form-item label="项目亮点（每行一条）"><el-input :model-value="item.highlights.join('\n')" type="textarea" :rows="3" @update:model-value="update(['projects', index, 'highlights'], $event.split('\n').filter(Boolean))" /></el-form-item>
            </div>
            <el-button plain @click="addProject">新增项目</el-button>
          </div>
        </el-collapse-item>
      </el-collapse>
    </el-form>
  </div>
</template>
