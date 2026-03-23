<script setup>
const props = defineProps({
  templates: { type: Array, default: () => [] },
  selectedTemplate: { type: String, default: 'minimal' }
})

const emit = defineEmits(['change'])
</script>

<template>
  <div class="subpanel">
    <div class="subpanel-header">
      <h3>模板选择</h3>
    </div>
    <el-radio-group :model-value="selectedTemplate" class="template-radio-group" @update:model-value="emit('change', $event)">
      <el-radio-button v-for="item in templates" :key="item.id" :label="item.id">{{ item.name }}</el-radio-button>
    </el-radio-group>
    <div class="template-list">
      <div v-for="item in templates" :key="item.id" class="template-item" :class="{ active: item.id === selectedTemplate }">
        <strong>{{ item.name }}</strong>
        <p>{{ item.description }}</p>
      </div>
    </div>
  </div>
</template>
