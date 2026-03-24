<script setup>
const props = defineProps({
  modelValue: { type: Object, required: true }
})

const emit = defineEmits(['update:modelValue'])

function update(key, value) {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}
</script>

<template>
  <div class="module-form-grid">
    <el-form label-position="top">
      <div class="grid two-cols">
        <el-form-item label="姓名"><el-input :model-value="modelValue.name" @update:model-value="update('name', $event)" /></el-form-item>
        <el-form-item label="电话"><el-input :model-value="modelValue.phone" @update:model-value="update('phone', $event)" /></el-form-item>
        <el-form-item label="邮箱"><el-input :model-value="modelValue.email" @update:model-value="update('email', $event)" /></el-form-item>
        <el-form-item label="年龄"><el-input :model-value="modelValue.age" @update:model-value="update('age', $event)" /></el-form-item>
        <el-form-item label="当前状态"><el-input :model-value="modelValue.currentStatus" @update:model-value="update('currentStatus', $event)" /></el-form-item>
        <el-form-item label="性别">
          <el-select :model-value="modelValue.gender" @change="update('gender', $event)">
            <el-option label="男" value="男" />
            <el-option label="女" value="女" />
            <el-option label="其他" value="其他" />
          </el-select>
        </el-form-item>
        <el-form-item label="照片"><el-input :model-value="modelValue.photo" placeholder="图片路径或链接" @update:model-value="update('photo', $event)" /></el-form-item>
        <el-form-item label="所在城市"><el-input :model-value="modelValue.city" @update:model-value="update('city', $event)" /></el-form-item>
        <el-form-item label="期望城市"><el-input :model-value="modelValue.desiredCity" @update:model-value="update('desiredCity', $event)" /></el-form-item>
        <el-form-item label="期望职位"><el-input :model-value="modelValue.desiredPosition" @update:model-value="update('desiredPosition', $event)" /></el-form-item>
        <el-form-item label="期望薪资"><el-input :model-value="modelValue.desiredSalary" @update:model-value="update('desiredSalary', $event)" /></el-form-item>
        <el-form-item label="个人站点"><el-input :model-value="modelValue.website" @update:model-value="update('website', $event)" /></el-form-item>
      </div>
    </el-form>
  </div>
</template>
