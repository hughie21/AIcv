<script setup>
import Editor from '../RichEditor.vue'

const props = defineProps({ modelValue: { type: Array, default: () => [] } })
const emit = defineEmits(['update:modelValue'])

function clone() { return JSON.parse(JSON.stringify(props.modelValue || [])) }
function createItem() { return { id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, company: '', role: '', location: '', startDate: '', endDate: '', achievements: '' } }
function addItem() { emit('update:modelValue', [...clone(), createItem()]) }
function removeItem(index) { const next = clone(); next.splice(index, 1); emit('update:modelValue', next) }
function updateItem(index, key, value) { 
  // const next = clone(); next[index][key] = value; emit('update:modelValue', next)
  const next = clone();
  next[index][key] = value;
  emit('update:modelValue', next)
}
</script>

<template>
  <div class="accordion-stack">
    <el-collapse>
      <el-collapse-item v-for="(item, index) in modelValue" :key="item.id" :title="item.company || `工作经历 ${index + 1}`" :name="item.id">
        <div class="grid two-cols">
          <el-form-item label="公司"><el-input :model-value="item.company" @update:model-value="updateItem(index, 'company', $event)" /></el-form-item>
          <el-form-item label="职位类型"><el-input :model-value="item.role" @update:model-value="updateItem(index, 'role', $event)" /></el-form-item>
          <el-form-item label="所在城市"><el-input :model-value="item.location" @update:model-value="updateItem(index, 'location', $event)" /></el-form-item>
          <el-form-item label="开始时间"><el-date-picker :model-value="item.startDate" type="month" value-format="YYYY-MM" placeholder="开始时间" @update:model-value="updateItem(index, 'startDate', $event)" /></el-form-item>
          <el-form-item label="结束时间"><el-date-picker :model-value="item.endDate" type="month" value-format="YYYY-MM" placeholder="结束时间" @update:model-value="updateItem(index, 'endDate', $event)" /></el-form-item>
        </div>
        <!-- <el-form-item label="工作内容"><el-input :model-value="(item.achievements || []).join('\n')" type="textarea" :rows="5" @update:model-value="updateItem(index, 'achievements', $event.split('\n').filter(Boolean))" /></el-form-item> -->
        <el-form-item label="工作内容">
          <Editor :content="item.achievements" @update:content="updateItem(index, 'achievements', $event)" />
        </el-form-item>
        <el-button text type="danger" @click="removeItem(index)">删除该项</el-button>
      </el-collapse-item>
    </el-collapse>
    <el-button dashed class="dashed-add-button" @click="addItem">+ 添加工作经历</el-button>
  </div>
</template>
