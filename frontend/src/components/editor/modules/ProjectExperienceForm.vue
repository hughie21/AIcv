<script setup>
import Editor from '../RichEditor.vue'
const props = defineProps({ modelValue: { type: Array, default: () => [] } })
const emit = defineEmits(['update:modelValue'])

function clone() { return JSON.parse(JSON.stringify(props.modelValue || [])) }
function createItem() { return { id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, name: '', role: '', startDate: '',endDate: '', description: '', highlights: '', techStack: [], link: '' } }
function addItem() { emit('update:modelValue', [...clone(), createItem()]) }
function removeItem(index) { const next = clone(); next.splice(index, 1); emit('update:modelValue', next) }
function updateItem(index, key, value) { const next = clone(); next[index][key] = value; emit('update:modelValue', next) }
</script>

<template>
  <div class="accordion-stack">
    <el-collapse>
      <el-collapse-item v-for="(item, index) in modelValue" :key="item.id" :title="item.name || `项目经历 ${index + 1}`" :name="item.id">
        <div class="grid two-cols">
          <el-form-item label="项目名称"><el-input :model-value="item.name" @update:model-value="updateItem(index, 'name', $event)" /></el-form-item>
          <el-form-item label="项目角色"><el-input :model-value="item.role" @update:model-value="updateItem(index, 'role', $event)" /></el-form-item>
           <el-form-item label="开始时间">
            <el-date-picker
              v-model="item.startDate"
              type="month"
              placeholder="开始时间"
              format="YYYY-MM"
              value-format="YYYY-MM"
              @update:model-value="updateItem(index, 'startDate', $event)"
            />
            </el-form-item>
           <el-form-item label="结束时间">
            <el-date-picker
              v-model="item.endDate"
              type="month"
              placeholder="结束时间"
              format="YYYY-MM"
              value-format="YYYY-MM"
              @update:model-value="updateItem(index, 'endDate', $event)"
            />
           </el-form-item>
          <el-form-item label="作品链接"><el-input :model-value="item.link" @update:model-value="updateItem(index, 'link', $event)" /></el-form-item>
        </div>
        <!-- <el-form-item label="项目描述"><el-input :model-value="item.description" type="textarea" :rows="4" @update:model-value="updateItem(index, 'description', $event)" /></el-form-item>
        <el-form-item label="项目亮点"><el-input :model-value="(item.highlights || []).join('\n')" type="textarea" :rows="4" @update:model-value="updateItem(index, 'highlights', $event.split('\n').filter(Boolean))" /></el-form-item> -->
        <el-form-item label="项目描述">
          <Editor :content="item.description" @update:content="updateItem(index, 'description', $event)" />
        </el-form-item>
        <el-form-item label="项目亮点">
          <Editor :content="item.highlights" @update:content="updateItem(index, 'highlights', $event)" />
        </el-form-item>
        <el-button text type="danger" @click="removeItem(index)">删除该项</el-button>
      </el-collapse-item>
    </el-collapse>
    <el-button dashed class="dashed-add-button" @click="addItem">+ 添加项目经历</el-button>
  </div>
</template>
