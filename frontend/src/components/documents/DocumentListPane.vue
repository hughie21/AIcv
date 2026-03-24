<script setup>
import { DocumentAdd, EditPen, Delete, CopyDocument, Download, ArrowRight } from '@element-plus/icons-vue'
import EmptyState from '../common/EmptyState.vue'

const props = defineProps({
  documents: { type: Array, default: () => [] },
  activeDocumentId: { type: String, default: '' },
  searchQuery: { type: String, default: '' }
})

const emit = defineEmits(['search', 'create', 'open', 'rename', 'delete', 'duplicate', 'export', 'edit'])

function createDocument() {
  emit('create', '新的简历文档')
}
</script>

<template>
  <section class="documents-pane card-surface">
    <div class="documents-pane__header">
      <div>
        <h1 class="section-title">简历文档管理</h1>
        <p class="section-caption">管理文档名称、导出和跳转编辑。</p>
      </div>
      <el-button type="primary" :icon="DocumentAdd" @click="createDocument">新建</el-button>
    </div>

    <el-input
      :model-value="searchQuery"
      placeholder="搜索文档名称"
      clearable
      @update:model-value="emit('search', $event)"
    />

    <div v-if="documents.length" class="documents-list">
      <button
        v-for="doc in documents"
        :key="doc.id"
        type="button"
        class="document-card"
        :class="{ active: doc.id === activeDocumentId }"
        @click="emit('open', doc.id)"
        @dblclick="emit('edit', doc.id)"
      >
        <div class="document-card__top">
          <div class="document-card__meta">
            <strong>{{ doc.name }}</strong>
            <span>{{ new Date(doc.updatedAt).toLocaleString() }}</span>
          </div>
          <el-button text :icon="ArrowRight" @click.stop="emit('edit', doc.id)">编辑</el-button>
        </div>

        <div class="document-card__actions" @click.stop>
          <el-button text size="small" :icon="EditPen" @click="emit('rename', doc)">改名</el-button>
          <el-button text size="small" :icon="CopyDocument" @click="emit('duplicate', doc)">复制</el-button>
          <el-button text size="small" :icon="Delete" @click="emit('delete', doc.id)">删除</el-button>
          <el-button text size="small" :icon="Download" @click="emit('open', doc.id); emit('export', doc.id)">导出</el-button>
        </div>
      </button>
    </div>

    <EmptyState v-else title="暂无匹配文档" description="新建一个文档，或修改搜索条件。" />
  </section>
</template>
