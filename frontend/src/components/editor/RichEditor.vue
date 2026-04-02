<script setup>
import { ref, watch, reactive } from 'vue';
import { QuillEditor } from '@vueup/vue-quill';
import '@vueup/vue-quill/dist/vue-quill.snow.css';

const props = defineProps({
    content: {
        type: String,
        required: true
    }
})

const emit = defineEmits(['update:content']);

const localContent = ref(props.content);

// 监听 prop 变化，同步到本地
watch(() => props.content, (newVal) => {
    localContent.value = newVal;
});

const editorOption = reactive({
    modules: {
        toolbar: [
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }]
        ]
    }
});
</script>

<template>
    <div class="editor-container">
        <QuillEditor
            v-model:content="localContent"
            :options="editorOption"
            contentType="html"
            @update:content="emit('update:content', $event)"
        />
    </div>
    
</template>

<style scoped lang="scss">
.editor-container{
    width: 100%;
    min-height: 200px;
    background-color: var(--el-bg-color);
    color: var(--el-color-black);
}
:deep(.ql-editor) {
    min-height: 160px;
    max-height: none;
}

:deep(.ql-container) {
    min-height: 160px;
    max-height: none;
}

:deep(.ql-formats) {
    height: 21px;
    line-height: 21px;
}

:deep(.el-collapse-item__wrap) {
    overflow: visible;
}

:deep(.el-collapse-item__content) {
    padding-bottom: 20px;
}
</style>