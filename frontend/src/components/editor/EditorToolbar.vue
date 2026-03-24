<script setup>
import { computed, ref } from 'vue'
import { ArrowLeft, RefreshLeft, Share, Setting, Download, Close, Delete } from '@element-plus/icons-vue'
import GenerateResumeDrawer from './GenerateResumeDrawer.vue'
import { ElMessageBox } from 'element-plus'

const props = defineProps({
  documentName: { type: String, default: '' },
  activeBranch: { type: Object, default: null },
  branches: { type: Array, default: () => [] },
  saving: { type: Boolean, default: false },
  exporting: { type: Boolean, default: false },
  aiSettings: { type: Object, required: true },
  loading: { type: Boolean, default: false }
})

const emit = defineEmits(['back', 'revert', 'create-branch', 'switch-branch', 'save', 'export','generate','update-ai-settings', 'delete-branch'])
const branchLabel = computed(() => props.activeBranch?.name || 'main')
const aIgenderate = ref(false);
</script>

<template>
  <header class="editor-toolbar card-surface">
    <div class="editor-toolbar__group">
      <el-button :icon="ArrowLeft" @click="emit('back')">返回</el-button>
      <el-button :icon="RefreshLeft" @click="emit('revert')">回退</el-button>
      <el-dropdown trigger="click">
        <el-button :icon="Share">分支管理 · {{ branchLabel }}</el-button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item disabled>当前分支：{{ branchLabel }}</el-dropdown-item>
            <el-dropdown-item divided @click="emit('create-branch')">新建分支</el-dropdown-item>
            <el-dropdown-item
              v-for="branch in branches"
              :key="branch.id"
              @click="emit('switch-branch', branch.id)"
            >
              <div class="branch-item">
                <span @click.stop="emit('switch-branch', branch.id)">切换到 {{ branch.name }}</span>
                <el-icon 
                  v-if="branch.id !== activeBranch?.id" 
                  class="delete-branch-icon" 
                  @click.stop="emit('delete-branch', branch.id)"
                >
                  <Delete />
                </el-icon>
              </div>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>

    <div class="editor-toolbar__title">
      <strong>{{ documentName || '简历编辑' }}</strong>
    </div>

    <div class="editor-toolbar__group">
      <el-button :icon="Setting" @click="aIgenderate = true">AI生成</el-button>
      <el-button type="primary" plain :loading="saving" @click="emit('save')">保存</el-button>
      <el-button type="primary" :icon="Download" :loading="exporting" @click="emit('export')">导出</el-button>
    </div>
  </header>

  <el-dialog
    v-model="aIgenderate"
    title="AI生成简历"
    width="30%"
  >
    <GenerateResumeDrawer
      :loading="loading"
      :settings="aiSettings"
      @submit="emit('generate', $event)"
      @update:settings="emit('update-ai-settings', $event)"
    />
  </el-dialog>
</template>

<style scoped>
.branch-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.delete-branch-icon {
  margin-left: 10px;
  cursor: pointer;
  color: #f56c6c;
}

.delete-branch-icon:hover {
  color: #f78989;
}
</style>
