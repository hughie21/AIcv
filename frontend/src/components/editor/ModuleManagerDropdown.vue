<script setup>
import { EditPen, Hide, View, Top, Bottom } from '@element-plus/icons-vue'

const props = defineProps({
  moduleConfig: { type: Array, default: () => [] }
})

const emit = defineEmits(['rename-module', 'toggle-module', 'move-module'])
</script>

<template>
  <el-dropdown trigger="click">
    <el-button plain>管理模块</el-button>
    <template #dropdown>
      <el-dropdown-menu class="module-manager-menu">
        <div v-for="item in [...moduleConfig].sort((a, b) => a.order - b.order)" :key="item.id" class="module-manager-item">
          <span>{{ item.label }}</span>
          <div class="module-manager-item__actions">
            <el-button text size="small" :icon="EditPen" @click.stop="emit('rename-module', item.id)" />
            <el-button text size="small" :icon="item.visible ? Hide : View" @click.stop="emit('toggle-module', item.id)" />
            <el-button text size="small" :icon="Top" @click.stop="emit('move-module', item.id, 'up')" />
            <el-button text size="small" :icon="Bottom" @click.stop="emit('move-module', item.id, 'down')" />
          </div>
        </div>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>
