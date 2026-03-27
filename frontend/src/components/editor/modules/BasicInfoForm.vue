<script setup>
import { ref } from 'vue'
import { Plus, Delete, ZoomIn, Check, Close } from '@element-plus/icons-vue'
import 'vue-cropper/dist/index.css'
import { VueCropper } from 'vue-cropper'

const props = defineProps({
  modelValue: { type: Object, required: true }
})

const emit = defineEmits(['update:modelValue'])

function update(key, value) {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}

const dialogImageUrl = ref('');
const dialogVisible = ref(false);
const dialogImageCropperVisible = ref(false);
const cropperRef = ref(null);
const uploadedImage = ref('');

const handlePictureCardPreview = (file) => {
  dialogImageUrl.value = file;
  dialogVisible.value = true;
}

const handleRemove = () => {
  update('photo', '')
  dialogVisible.value = false
  dialogImageUrl.value = ''
}

const uploadCover = () => {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      uploadedImage.value = e.target.result;
      dialogImageCropperVisible.value = true;
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

const confirmCrop = () => {
  if (cropperRef.value) {
    cropperRef.value.getCropBlob((blob) => {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = () => {
        update('photo', reader.result);
        dialogImageCropperVisible.value = false;
      };
    });
  }
}

const cancelCrop = () => {
  dialogImageCropperVisible.value = false;
  uploadedImage.value = '';
}
</script>

<template>
  <div class="module-form-grid">
    <el-form label-position="top">
      <div class="grid two-cols">
        <el-form-item label="照片">
          <div v-if="modelValue.photo" class="image-preview_form">
            <img :src="modelValue.photo" alt="预览图片" />
            <span class="list__item-actions">
              <span @click="handlePictureCardPreview(modelValue.photo)">
                <el-icon><zoom-in /></el-icon>
              </span>
              <span @click="handleRemove()">
                <el-icon><Delete /></el-icon>
              </span>
            </span>
          </div>
          <a 
            v-else 
            class="form-cover-upload" 
            @click="uploadCover"
          >
            <el-icon><Plus /></el-icon>
          </a>
          <el-dialog v-model="dialogVisible">
            <img w-full :src="dialogImageUrl" class="preview-image-dialog" alt="Preview Image" />
          </el-dialog>
         </el-form-item>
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
        <el-form-item label="所在城市"><el-input :model-value="modelValue.city" @update:model-value="update('city', $event)" /></el-form-item>
        <el-form-item label="期望城市"><el-input :model-value="modelValue.desiredCity" @update:model-value="update('desiredCity', $event)" /></el-form-item>
        <el-form-item label="期望职位"><el-input :model-value="modelValue.desiredPosition" @update:model-value="update('desiredPosition', $event)" /></el-form-item>
        <el-form-item label="期望薪资"><el-input :model-value="modelValue.desiredSalary" @update:model-value="update('desiredSalary', $event)" /></el-form-item>
        <el-form-item label="个人站点"><el-input :model-value="modelValue.website" @update:model-value="update('website', $event)" /></el-form-item>
      </div>
    </el-form>
    <el-dialog 
      v-model="dialogImageCropperVisible" 
      title="裁剪图片" 
      width="300px"
      :close-on-click-modal="false"
    >
      <div class="cropper-container">
        <vue-cropper
          ref="cropperRef"
          :img="uploadedImage"
          :fixed="true"
          :fixed-number="[5, 7]"
          :auto-crop="true"
          :center-box="true"
          :can-move="true"
          :can-move-box="true"
          :can-scale="true"
          :fixed-box="true"
        />
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="cancelCrop" :icon="Close">取消</el-button>
          <el-button type="primary" @click="confirmCrop" :icon="Check">确认裁剪</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.image-preview_form {
    height: 94px;
    width: 84px;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
}
.image-preview_form img {
    height: 100%;
    width: 100%;
    object-fit: contain;
}
.form-cover-upload {
    display: inline-flex;
    flex-wrap: wrap;
    background-color: transparent;
    height: 94px;
    width: 84px;
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    justify-content: center;
    align-items: center;
    transition: var(--el-transition-duration-fast)
}
.form-cover-upload:hover {
    border-color: var(--el-color-primary);
}

.form-cover-upload .el-icon {
    font-size: 28px;
    color: var(--el-text-color-secondary);
}

.list__item-actions {
    position: absolute;
    width: 84px;
    height: 100%;
    top: 0;
    left: 0;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    color: #fff;
    font-size: 20px;
    cursor: pointer;
    opacity: 0;
    background-color: var(--el-overlay-color-lighter);
    transition: opacity var(--el-transition-duration);
}

.list__item-actions:hover {
    opacity: 1;
}

.list__item-actions span:last-child {
    margin-left: 40px;
}

.preview-image-dialog{
  height: 100%;
  width: 100%;
  object-fit: contain;
}

.cropper-container {
  height: 150px;
  width: 100%;
  background-color: #f0f0f0;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
