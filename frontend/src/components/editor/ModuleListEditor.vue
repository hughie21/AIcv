<script setup>
const props = defineProps({
  modelValue: { type: Object, required: true }
})
</script>

<template>
  <div class="subpanel">
    <div class="subpanel-header">
      <h3>模块结构</h3>
      <span class="muted">第一版先提供固定模块编辑</span>
    </div>
    <el-timeline>
      <el-timeline-item timestamp="核心模块">基本信息</el-timeline-item>
      <el-timeline-item timestamp="核心模块">个人总结</el-timeline-item>
      <el-timeline-item timestamp="核心模块">工作经历</el-timeline-item>
      <el-timeline-item timestamp="核心模块">项目经历</el-timeline-item>
      <el-timeline-item timestamp="可扩展">教育背景 / 技能 / 自定义模块</el-timeline-item>
    </el-timeline>
  </div>
</template>
