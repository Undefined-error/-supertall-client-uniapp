<template>
	<!-- 设备管理页面--设备列表item -->
	<view class='bbgcontainer'>
		<image :src="deviceIcon(deviceName)" class='img'></image>
		<view class="centerText">
			<view class="top">{{deviceName}}</view>
			<view class="bottom">
				<image src="@/static/Location.svg" class='locationIcon'/>
				<text class='bottomtext'>{{deviceAddress}}</text>
			</view>
		</view>
		<image src="@/static/PullDown.svg" class='icon'></image>
	</view>
</template>

<script setup>
import  { deviceIcon } from '@/utils/deviceIcon'

defineProps({
	deviceName:'String',
	deviceAddress:'String'
})

</script>

<style lang='scss' scoped>
@import './style.scss'
</style>