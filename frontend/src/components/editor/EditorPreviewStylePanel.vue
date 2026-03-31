<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import ResumePreview from '../preview/ResumePreview.vue'

const props = defineProps({
  resume: { type: Object, required: true },
  selectedTemplate: { type: String, default: 'minimal' },
  styleOptions: { type: Object, required: true },
  templates: { type: Array, default: () => [] },
  rightTab: { type: String, default: 'preview' }
})

const emit = defineEmits(['change-right-tab', 'change-template', 'update-style'])
const host = ref(null)
const page = ref(null)
const showOverflowDivider = ref(false)
const showOverContentTip = ref(false)
const contentHeight = ref(0)
let resizeObserver = null


const styleConfig = {
  moduleGap: { min: 8, max: 32, step: 2 },
  lineHeight: { min: 1.1, max: 2, step: 0.1 },
  fontSize: { min: 12, max: 16, step: 1 },
  pageMargin: { min: 12, max: 40, step: 2 },
  a4TotalHeight: 1160, // A4纸总高度(px)
  heightTolerance: 5   // 像素容错值，避免微小误差误判
}

const calculating = ref(false)

const panelStyle = computed(() => ({
  '--resume-theme-color': props.styleOptions.themeColor,
  '--resume-font-size': `${props.styleOptions.fontSize}px`,
  '--resume-line-height': props.styleOptions.lineHeight,
  '--resume-section-gap': `${props.styleOptions.moduleGap}px`,
  '--resume-page-padding': `${props.styleOptions.pageMargin}px`
}))

function updateStyle(patch) {
  emit('update-style', patch)
}

function getHtml() {
  return host.value?.innerHTML || ''
}

function getResumeElement() {
  return host.value?.querySelector('.resume-template') || null
}

async function waitForRender() {
  await updateOverflowState()
}

// 计算内容高度
async function getContentHeight() {
  await nextTick()
  const contentEl = page.value?.querySelector('.resume-template')
  if (!contentEl) {
    contentHeight.value = 0
    return 0
  }
  
  // 获取计算后的样式
  const computedStyle = window.getComputedStyle(contentEl)
  const paddingTop = parseFloat(computedStyle.paddingTop)
  const paddingBottom = parseFloat(computedStyle.paddingBottom)
  
  // 实际内容高度 = 总高度 - 上下 padding
  const height = contentEl.scrollHeight - paddingTop - paddingBottom
  contentHeight.value = height // 存储高度值
  return height
}

function getAvailableHeight() {
  return styleConfig.a4TotalHeight - props.styleOptions.pageMargin
}

async function adjustToOnePage() {
  if (calculating.value) return;
  calculating.value = true;
  showOverContentTip.value = false;

  const currentHeight = await getContentHeight()
  const availableHeight = getAvailableHeight()

  // 内容本身就小于一页，直接退出
  if (currentHeight <= availableHeight + styleConfig.heightTolerance) {
    calculating.value = false
    return
  }

  // 缓存原始样式
  const style = { ...props.styleOptions }
  if (!style.originalStyle) {
    updateStyle({
      originalStyle: {
        moduleGap: style.moduleGap,
        lineHeight: style.lineHeight,
        fontSize: style.fontSize,
        pageMargin: style.pageMargin
      }
    })
  }

  let tempParams = {
    moduleGap: style.moduleGap,
    lineHeight: style.lineHeight,
    fontSize: style.fontSize,
    pageMargin: style.pageMargin
  }

  let canAdjust = true
  let fitSuccess = false

  while (Math.round(await getContentHeight()) > Math.round(getAvailableHeight()) && canAdjust) {
    // 按优先级调整参数
    if (tempParams.moduleGap > styleConfig.moduleGap.min) {
      tempParams.moduleGap -= styleConfig.moduleGap.step
    } else if (tempParams.lineHeight > styleConfig.lineHeight.min) {
      tempParams.lineHeight = parseFloat((tempParams.lineHeight - styleConfig.lineHeight.step).toFixed(1))
    } else if (tempParams.pageMargin > styleConfig.pageMargin.min) {
      tempParams.pageMargin -= styleConfig.pageMargin.step
    } else if (tempParams.fontSize > styleConfig.fontSize.min) {
      tempParams.fontSize -= styleConfig.fontSize.step
    } else {
      canAdjust = false
      break
    }

    // 应用参数
    updateStyle(tempParams)
    await nextTick()
  }

  fitSuccess = Math.round(await getContentHeight()) <= Math.round(getAvailableHeight())
  showOverContentTip.value = !fitSuccess
  calculating.value = false
}

async function updateOverflowState() {
  await nextTick()
  const currentHeight = await getContentHeight()
  const availableHeight = getAvailableHeight()
  // 仅当内容高度超过可用高度+容错值时，标记为溢出
  showOverflowDivider.value = currentHeight > (availableHeight + styleConfig.heightTolerance)

  if (props.styleOptions.onePageMode) {
    await adjustToOnePage()
  } else {
    showOverContentTip.value = false
  }
}

onMounted(() => {
  updateOverflowState()
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => updateOverflowState())
    if (page.value) resizeObserver.observe(page.value)
  }
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
})

watch(
  () => [props.resume, props.selectedTemplate, props.styleOptions, props.rightTab],
  () => updateOverflowState(),
  { deep: true }
)

watch(
  () => props.styleOptions.onePageMode,
  (newVal) => newVal && adjustToOnePage()
)

defineExpose({ getHtml, getResumeElement, waitForRender })
</script>

<template>
  <section class="editor-preview-panel card-surface">
    <div class="editor-preview-panel__header">
      <div class="editor-preview-panel__tabs">
        <el-button :type="rightTab === 'preview' ? 'primary' : 'default'" plain @click="emit('change-right-tab', 'preview')">预览</el-button>
        <el-button :type="rightTab === 'style' ? 'primary' : 'default'" plain @click="emit('change-right-tab', 'style')">样式</el-button>
      </div>
      <div class="editor-preview-panel__quick-actions">
        <el-switch
          :model-value="styleOptions.onePageMode"
          inline-prompt
          active-text="智能一页"
          inactive-text="常规"
          @change="updateStyle({ onePageMode: $event })"
        />
        <el-tooltip v-if="showOverContentTip" content="内容过多，无法适配一页！建议删减内容或调整模块" effect="warning">
          <span class="over-content-tip">⚠</span>
        </el-tooltip>
      </div>
    </div>

    <div class="style-toolbar">
      <div class="style-toolbar__group">
        <span class="style-toolbar__label">信息样式</span>
        <el-segmented
          :model-value="styleOptions.infoStyle"
          :options="[
            { label: '文字', value: 'text' },
            { label: '图标', value: 'icon' },
            { label: '简约', value: 'plain' }
          ]"
          @change="updateStyle({ infoStyle: $event })"
        />
      </div>
      <div class="style-toolbar__group">
        <span class="style-toolbar__label">更换模板</span>
        <el-select :model-value="selectedTemplate" style="width: 150px" @change="emit('change-template', $event)">
          <el-option v-for="item in templates" :key="item.id" :label="item.name" :value="item.id" />
        </el-select>
      </div>
      <div class="style-toolbar__group style-toolbar__group--small">
        <span class="style-toolbar__label">字体大小</span>
        <el-select :model-value="styleOptions.fontSize" style="width: 110px" @change="updateStyle({ fontSize: $event })">
          <el-option v-for="size in [12, 13, 14, 15, 16]" :key="size" :label="`${size}px`" :value="size" />
        </el-select>
      </div>
    </div>

    <div v-if="rightTab === 'style'" class="style-controls-grid">
      <div class="style-control-block">
        <div class="style-control-block__title">间距调整</div>
        <el-form-item label="模块上下间距">
          <el-slider :model-value="styleOptions.moduleGap" :min="8" :max="32" @update:model-value="updateStyle({ moduleGap: $event })" />
        </el-form-item>
        <el-form-item label="行间距">
          <el-slider :model-value="styleOptions.lineHeight" :min="1.1" :max="2" :step="0.1" @update:model-value="updateStyle({ lineHeight: $event })" />
        </el-form-item>
        <el-form-item label="页边距">
          <el-slider :model-value="styleOptions.pageMargin" :min="12" :max="40" @update:model-value="updateStyle({ pageMargin: $event })" />
        </el-form-item>
      </div>

      <div class="style-control-block">
        <div class="style-control-block__title">模板样式</div>
        <el-form-item label="主题颜色">
          <el-color-picker :model-value="styleOptions.themeColor" @change="updateStyle({ themeColor: $event })" />
        </el-form-item>
        <el-form-item label="标题样式">
          <el-select :model-value="styleOptions.headingStyle" @change="updateStyle({ headingStyle: $event })">
            <el-option label="色条" value="bar" />
            <el-option label="下划线" value="underline" />
            <el-option label="纯文字" value="plain" />
          </el-select>
        </el-form-item>
        <el-form-item label="日期格式">
          <el-select :model-value="styleOptions.dateFormat" @change="updateStyle({ dateFormat: $event })">
            <el-option label="2025.03" value="ym" />
            <el-option label="2025/03" value="slash" />
            <el-option label="2025年03月" value="cn" />
          </el-select>
        </el-form-item>
        <el-form-item label="日期位置">
          <el-segmented
            :model-value="styleOptions.dateAlign"
            :options="[
              { label: '居左', value: 'left' },
              { label: '居右', value: 'right' }
            ]"
            @change="updateStyle({ dateAlign: $event })"
          />
        </el-form-item>
      </div>
    </div>

    <div class="preview-host" :style="panelStyle">
      <div class="a4-preview-frame">
        <div ref="host" class="a4-preview-page" :class="{ 'is-compact': styleOptions.onePageMode }">
          <div ref="page" class="a4-preview-page__content">
            <ResumePreview :resume="resume" :is-overflow="showOverflowDivider" :content-height="contentHeight" :selected-template="selectedTemplate" :style-options="styleOptions" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.over-content-tip {
  color: #f59e0b;
  margin-left: 8px;
  font-size: 14px;
  cursor: help;
}

.overflow-tip {
  position: sticky;
  bottom: 0;
  background: #fee2e2;
  color: #dc2626;
  text-align: center;
  padding: 4px 0;
  font-size: 12px;
  border-top: 1px solid #fecaca;
  margin-top: 8px;
  z-index: 10;
}
</style>
