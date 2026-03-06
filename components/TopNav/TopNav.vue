<template>
  <!-- 顶部导航栏 -->
  <view class="navContainer">
    <image src="@/static/Back.svg" @click="handleToLastPage"></image>
    <view class="text">{{ placeName }}</view>
    <text v-if="selectText" @click="selectBtn">{{ selectText }}</text>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const emits = defineEmits(['onhandleChangePage', 'onhandleSelect'])

defineProps({
  placeName: 'String',
  selectText: 'String'
})

const handleToLastPage = () => {
  emits('onhandleChangePage')
}

const isPopup = ref(false)

const selectBtn = () => {
  isPopup.value = true
  emits('onhandleSelect', isPopup.value)
}
</script>

<style lang="scss" scoped>
@import './style.scss';
</style>
