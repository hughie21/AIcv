<script setup>
const props = defineProps({
  branches: { type: Array, default: () => [] },
  activeBranchId: { type: String, default: '' }
})

const emit = defineEmits(['create', 'switch'])
</script>

<template>
  <div class="subpanel">
    <div class="subpanel-header">
      <h3>分支管理</h3>
      <el-button size="small" type="primary" plain @click="emit('create')">新建分支</el-button>
    </div>
    <el-table :data="branches" height="220">
      <el-table-column label="分支名" min-width="140">
        <template #default="scope">
          <div class="branch-cell">
            <strong>{{ scope.row.name }}</strong>
            <el-tag v-if="scope.row.id === activeBranchId" size="small">当前</el-tag>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="updatedAt" label="更新时间" min-width="180">
        <template #default="scope">{{ new Date(scope.row.updatedAt).toLocaleString() }}</template>
      </el-table-column>
      <el-table-column width="90">
        <template #default="scope">
          <el-button size="small" @click="emit('switch', scope.row.id)">切换</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
