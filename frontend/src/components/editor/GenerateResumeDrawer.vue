<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  loading: { type: Boolean, default: false },
  settings: {
    type: Object,
    default: () => ({ jobTitle: '', jd: '', tone: '专业、简洁、结果导向', experience: '' })
  }
})

const emit = defineEmits(['submit', 'update:settings'])

const form = reactive({
  jobTitle: '',
  jd: '',
  tone: '专业、简洁、结果导向',
  experience: ''
})

watch(
  () => props.settings,
  (value) => {
    Object.assign(form, value || {})
  },
  { immediate: true, deep: true }
)

watch(
  form,
  (value) => emit('update:settings', { ...value }),
  { deep: true }
)

function submit() {
  emit('submit', { ...form })
}
</script>

<template>
  <div class="subpanel ai-settings-panel">
    <div class="subpanel-header">
      <h3>AI 生成输入</h3>
      <el-button type="primary" :loading="loading" @click="submit">生成首版内容</el-button>
    </div>
    <el-form label-position="top">
      <el-form-item label="目标岗位">
        <el-input v-model="form.jobTitle" placeholder="例如：高级前端工程师" />
      </el-form-item>
      <el-form-item label="职位描述 JD">
        <el-input v-model="form.jd" type="textarea" :rows="6" placeholder="粘贴职位描述" />
      </el-form-item>
      <el-form-item label="输出风格">
        <el-input v-model="form.tone" placeholder="专业、简洁、结果导向" />
      </el-form-item>
      <el-form-item label="补充经历">
        <el-input v-model="form.experience" type="textarea" :rows="5" placeholder="补充未写进简历的项目、指标或业务背景" />
      </el-form-item>
    </el-form>
  </div>
</template>
