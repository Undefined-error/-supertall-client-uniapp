<template>
  <view class="allTabBG">
    <!-- 顶部分段器 -->
    <view class="bgd">
      <view
        class="nativeClass"
        :class="{ activeClass: item.activeIndex === isActive }"
        v-for="item in btnName"
        :key="item.activeIndex"
        @click="handleClick(item.activeIndex)"
        >{{ item.name }}</view
      >
    </view>

    <scroll-view scroll-y="true">
      <view class="list" @touchstart="handleStart" @touchend="handleEnd">
        <!-- 设备管理tab -->
        <view class="item" v-for="item in deviceLists" :key="item.id" v-show="isActive === 0" @click="handleToDevicePlace(item.id)">
          <view class="img" :style="{ backgroundColor: colorArray[Math.floor(Math.random() * 4)] }">
            {{ item.name ? firstCharacter(item.name) : '-' }}
          </view>
          <view class="center">
            {{ item.name ? item.name : '-' }}
          </view>
          <image src="@/static/PullDown.svg"></image>
        </view>

        <!-- 预警设备tab -->
        <view
          class="container"
          v-for="item in alertDeviceLists"
          :key="item.id"
          v-show="isActive === 1"
          @click="handleToAlertDetail(item.id)"
        >
          <image :src="deviceIcon(item.deviceName)" class="img"></image>
          <view class="centerText">
            <view class="top">
              <view class="topText">{{ item.deviceName }}</view>
              <view class="alertIcon" :style="{ backgroundColor: colorSelect(item.alertLevel) }">{{
                colorNameSelect(item.alertLevel)
              }}</view>
            </view>
            <view class="bottom">
              <image src="@/static/watch.svg" class="locationIcon" />
              <view class="bottomtext">{{ item.createTime }}</view>
            </view>
          </view>
          <image src="@/static/PullDown.svg" class="icon"></image>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup name="TotalTab">
import { ref, onMounted, computed } from 'vue'
import { queryList, alertDeviceList } from '@/api/devicePlaceDetail'
import { firstCharacter } from '@/utils/firstCharacter'
import { colorSelect } from '@/utils/colorSelect'
import { colorNameSelect } from '@/utils/colorNameSelect'
import { onHide } from '@dcloudio/uni-app'
import { deviceIcon } from '@/utils/deviceIcon'

const colorArray = ['#BAD9FA', '#BAEDFA', '#BABEFA', '#E7CFEC']
const deviceLists = ref([])
const alertDeviceLists = ref([])
const isActive = ref()
let startClientX = ref(0)

const btnName = [
  { name: '设备管理', activeIndex: 0 },
  { name: '预警管理', activeIndex: 1 }
]

const handleClick = index => {
  isActive.value = index
}

const handleStart = e => {
  // console.log('start', e)
  startClientX.value = e.changedTouches[0].clientX
}

const handleEnd = e => {
  let subX = e.changedTouches[0].clientX - startClientX.value

  if (subX > 70) {
    isActive.value = 1
  } else if (subX < -70) {
    isActive.value = 0
  }
}

onMounted(async () => {
  isActive.value = 0
  // console.log('环境变量',import.meta.env)
  try {
    const res1 = await queryList()
    const res2 = await alertDeviceList()
    if (res1.data.records) {
      deviceLists.value = res1.data.records
    }

    alertDeviceLists.value = res2.rows
    // console.log('alertDeviceLists.value', res2.rows)
  } catch (err) {
    console.log('设备管理页面报错了', err)
  }
})

const handleToAlertDetail = ids => {
  uni.navigateTo({
    url: `/pages/alertDeviceDetail/alertDeviceDetail?id=${ids}`
  })
}

const handleToDevicePlace = ids => {
  // console.log('ids',ids)
  uni.navigateTo({
    url: `/pages/devicePlaceDetail/devicePlaceDetail?id=${ids}`
  })
}
</script>

<style lang="scss" scoped>
@import './style.scss';
</style>
