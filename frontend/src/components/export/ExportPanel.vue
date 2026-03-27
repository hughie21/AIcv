<script setup>
const props = defineProps({
  exportOptions: { type: Object, required: true },
  loading: { type: Boolean, default: false }
})

const emit = defineEmits(['export', 'update:exportOptions'])

function updateExportOptions(key, value) {
  emit('update:exportOptions', { ...props.exportOptions, [key]: value })
}

console.log(props.exportOptions)
</script>

<template>
  <div class="subpanel">
    <div class="subpanel-header">
      <h3>导出设置</h3>
      <el-button type="primary" :loading="loading" @click="emit('export')">导出</el-button>
    </div>
    <div class="grid two-cols compact-grid">
      <el-form-item label="纸张">
        <el-select :model-value="exportOptions.pageSize" @update:model-value="updateExportOptions('pageSize', $event)">
          <el-option label="A4" value="A4" />
          <el-option label="Letter" value="Letter" />
        </el-select>
      </el-form-item>
      <el-form-item label="边距">
        <el-select :model-value="exportOptions.margin" @update:model-value="updateExportOptions('margin', $event)">
          <el-option label="12mm" value="12mm" />
          <el-option label="16mm" value="16mm" />
          <el-option label="20mm" value="20mm" />
        </el-select>
      </el-form-item>
    </div>
  </div>
</template>
