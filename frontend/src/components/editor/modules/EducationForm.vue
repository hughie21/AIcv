<script setup>
import Editor from '../RichEditor.vue'
const props = defineProps({ modelValue: { type: Array, default: () => [] } })
const emit = defineEmits(['update:modelValue'])

function clone() {
  return JSON.parse(JSON.stringify(props.modelValue || []))
}

function createItem() {
  return { id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, school: '', degree: '', startDate: '', endDate: '', major: '', campusExperience: '' }
}

function addItem() {
  emit('update:modelValue', [...clone(), createItem()])
}

function removeItem(index) {
  const next = clone()
  next.splice(index, 1)
  emit('update:modelValue', next)
}

function updateItem(index, key, value) {
  const next = clone()
  next[index][key] = value
  emit('update:modelValue', next)
}
</script>

<template>
  <div class="accordion-stack">
    <el-collapse>
      <el-collapse-item v-for="(item, index) in modelValue" :key="item.id" :title="item.school || `教育经历 ${index + 1}`" :name="item.id">
        <div class="grid two-cols">
          <el-form-item label="学校名称"><el-input :model-value="item.school" @update:model-value="updateItem(index, 'school', $event)" /></el-form-item>
          <el-form-item label="学历">
            <el-select :model-value="item.degree" @change="updateItem(index, 'degree', $event)">
              <el-option label="专科" value="专科" />
              <el-option label="本科" value="本科" />
              <el-option label="硕士" value="硕士" />
              <el-option label="博士" value="博士" />
            </el-select>
          </el-form-item>
           <el-form-item label="开始时间">
              <el-date-picker
                :model-value="item.startDate"
                type="month"
                placeholder="开始时间"
                value-format="YYYY-MM"
                @update:model-value="updateItem(index, 'startDate', $event)"
              />
            </el-form-item>
           <el-form-item label="结束时间">
              <el-date-picker
                :model-value="item.endDate"
                type="month"
                placeholder="结束时间"
                value-format="YYYY-MM"
                @update:model-value="updateItem(index, 'endDate', $event)"
              />
            </el-form-item>
          <el-form-item label="专业"><el-input :model-value="item.major" @update:model-value="updateItem(index, 'major', $event)" /></el-form-item>
        </div>
        <el-form-item label="在校经历">
          <Editor :content="item.campusExperience" @update:content="updateItem(index, 'campusExperience', $event)" />
        </el-form-item>
        <el-button text type="danger" @click="removeItem(index)">删除该项</el-button>
      </el-collapse-item>
    </el-collapse>
    <el-button dashed class="dashed-add-button" @click="addItem">+ 添加教育经历</el-button>
  </div>
</template>
