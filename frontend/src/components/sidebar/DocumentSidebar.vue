<script setup>
import { ref } from 'vue'
import { DocumentAdd, EditPen, Delete, CopyDocument } from '@element-plus/icons-vue'

const props = defineProps({
  documents: { type: Array, default: () => [] },
  activeDocumentId: { type: String, default: '' }
})

const emit = defineEmits(['create', 'open', 'rename', 'delete', 'duplicate'])
const newName = ref('')

function submitCreate() {
  emit('create', newName.value || '新的简历文档')
  newName.value = ''
}
</script>

<template>
  <aside class="sidebar-panel">
    <div class="panel-header">
      <div>
        <div class="panel-title">简历文档</div>
        <div class="panel-caption">多版本管理</div>
      </div>
      <el-button type="primary" :icon="DocumentAdd" circle @click="submitCreate" />
    </div>

    <el-input v-model="newName" placeholder="输入文档名后回车创建" @keyup.enter="submitCreate" />

    <div class="document-list">
      <button
        v-for="doc in documents"
        :key="doc.id"
        class="document-item"
        :class="{ active: doc.id === activeDocumentId }"
        @click="emit('open', doc.id)"
      >
        <div class="document-main">
          <strong>{{ doc.name }}</strong>
          <span>{{ new Date(doc.updatedAt).toLocaleString() }}</span>
        </div>
        <div class="document-actions" @click.stop>
          <el-button text size="small" :icon="EditPen" @click="emit('rename', doc)" />
          <el-button text size="small" :icon="CopyDocument" @click="emit('duplicate', doc)" />
          <el-button text size="small" :icon="Delete" @click="emit('delete', doc.id)" />
        </div>
      </button>
    </div>
  </aside>
</template>
