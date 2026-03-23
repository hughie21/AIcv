<script setup>
const props = defineProps({
  snapshots: { type: Array, default: () => [] }
})

const emit = defineEmits(['restore'])
</script>

<template>
  <div class="subpanel">
    <div class="subpanel-header">
      <h3>版本历史</h3>
      <span class="muted">每次保存与 AI 生成都会产生快照</span>
    </div>
    <div v-if="snapshots.length" class="history-list">
      <div v-for="item in snapshots" :key="item.id" class="history-item">
        <div>
          <strong>{{ item.source === 'ai' ? 'AI 生成' : '手动保存' }}</strong>
          <p>{{ new Date(item.createdAt).toLocaleString() }}</p>
        </div>
        <el-button size="small" @click="emit('restore', item.id)">回退</el-button>
      </div>
    </div>
    <div v-else class="muted">暂无历史快照</div>
  </div>
</template>
