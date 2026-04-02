<script setup>
import Editor from '../RichEditor.vue'
const props = defineProps({ modelValue: { type: Array, default: () => [] } })
const emit = defineEmits(['update:modelValue'])

function clone() { return JSON.parse(JSON.stringify(props.modelValue || [])) }
function createItem() { return { id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, name: '', role: '', department: '', city: '', time: '', detail: '' } }
function addItem() { emit('update:modelValue', [...clone(), createItem()]) }
function removeItem(index) { const next = clone(); next.splice(index, 1); emit('update:modelValue', next) }
function updateItem(index, key, value) { const next = clone(); next[index][key] = value; emit('update:modelValue', next) }
</script>

<template>
  <div class="accordion-stack">
    <el-collapse>
      <el-collapse-item v-for="(item, index) in modelValue" :key="item.id" :title="item.name || `其他经历 ${index + 1}`" :name="item.id">
        <div class="grid two-cols">
          <el-form-item label="经历名称"><el-input :model-value="item.name" @update:model-value="updateItem(index, 'name', $event)" /></el-form-item>
          <el-form-item label="所属角色"><el-input :model-value="item.role" @update:model-value="updateItem(index, 'role', $event)" /></el-form-item>
          <el-form-item label="所属部门"><el-input :model-value="item.department" @update:model-value="updateItem(index, 'department', $event)" /></el-form-item>
          <el-form-item label="所在城市"><el-input :model-value="item.city" @update:model-value="updateItem(index, 'city', $event)" /></el-form-item>
          <el-form-item label="经历时间"><el-input :model-value="item.time" @update:model-value="updateItem(index, 'time', $event)" /></el-form-item>
        </div>
        <!-- <el-form-item label="经历详情"><el-input :model-value="item.detail" type="textarea" :rows="4" @update:model-value="updateItem(index, 'detail', $event)" /></el-form-item> -->
         <el-form-item label="经历详情">
            <Editor :content="item.detail" @update:content="updateItem(index, 'detail', $event)" />
         </el-form-item>
        <el-button text type="danger" @click="removeItem(index)">删除该项</el-button>
      </el-collapse-item>
    </el-collapse>
    <el-button dashed class="dashed-add-button" @click="addItem">+ 添加其他经历</el-button>
  </div>
</template>
