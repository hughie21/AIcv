<script setup>
import Editor from '../RichEditor.vue'
const props = defineProps({ modelValue: { type: Array, default: () => [] } })
const emit = defineEmits(['update:modelValue'])

function clone() { return JSON.parse(JSON.stringify(props.modelValue || [])) }
function createItem() { return { id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, name: '', link: '', detail: '' } }
function addItem() { emit('update:modelValue', [...clone(), createItem()]) }
function removeItem(index) { const next = clone(); next.splice(index, 1); emit('update:modelValue', next) }
function updateItem(index, key, value) { const next = clone(); next[index][key] = value; emit('update:modelValue', next) }
</script>

<template>
  <div class="accordion-stack">
    <el-collapse>
      <el-collapse-item v-for="(item, index) in modelValue" :key="item.id" :title="item.name || `作品 ${index + 1}`" :name="item.id">
        <div class="grid two-cols">
          <el-form-item label="作品名称"><el-input :model-value="item.name" @update:model-value="updateItem(index, 'name', $event)" /></el-form-item>
          <el-form-item label="作品链接"><el-input :model-value="item.link" @update:model-value="updateItem(index, 'link', $event)" /></el-form-item>
        </div>
        <!-- <el-form-item label="作品详情"><el-input :model-value="item.detail" type="textarea" :rows="4" @update:model-value="updateItem(index, 'detail', $event)" /></el-form-item> -->
        <el-form-item label="作品详情">
          <Editor :content="item.detail" @update:content="updateItem(index, 'detail', $event)" />
        </el-form-item>
        <el-button text type="danger" @click="removeItem(index)">删除该项</el-button>
      </el-collapse-item>
    </el-collapse>
    <el-button dashed class="dashed-add-button" @click="addItem">+ 添加作品集</el-button>
  </div>
</template>
