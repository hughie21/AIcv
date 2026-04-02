<script setup>
import Editor from '../RichEditor.vue'
const props = defineProps({ modelValue: { type: String, default: '' } })
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="module-form-grid">
    <el-form label-position="top">
      <el-form-item label="个人总结">
        <!-- <el-input :model-value="modelValue" type="textarea" :rows="14" placeholder="输入个人总结" @update:model-value="emit('update:modelValue', $event)" /> -->
        <Editor :content="modelValue" @update:content="emit('update:modelValue', $event)" />
      </el-form-item>
    </el-form>
  </div>
</template>
