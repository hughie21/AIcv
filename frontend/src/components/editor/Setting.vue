<script setup>
import { reactive, watch } from 'vue'
const props = defineProps({
  settings: {
    type: Object,
    default: () => ({baseUrl: '', apiKey: ''}),
  },
})

const emit = defineEmits(['submit', 'update:settings'])

const form = reactive({
  baseUrl: '',
  apiKey: '',
  modelName: '',
})

function submit() {
  emit('submit', { ...form })
}

watch(
    () => props.settings,
    (val) => {
        Object.assign(form, val || {})
    },
    {immediate: true, deep: true}
)

watch(
    () => form,
    (val) => {
        emit('update:settings', { ...val })
    },
    {immediate: true, deep: true}
)
</script>

<template>
    <div class="subpanel ai-settings-panel">
        <div class="subpanel-header">
            <h3>设置</h3>
            <el-button type="primary" :loading="loading" @click="submit">保存</el-button>
        </div>
        <el-form label-position="top">
            <el-form-item label="Api地址">
                <el-input v-model="form.baseUrl"/>
            </el-form-item>
            <el-form-item label="Api key">
                <el-input v-model="form.apiKey"/>
            </el-form-item>
            <el-form-item label="模型名称">
                <el-input v-model="form.modelName"/>
            </el-form-item>
        </el-form>
    </div>
</template>