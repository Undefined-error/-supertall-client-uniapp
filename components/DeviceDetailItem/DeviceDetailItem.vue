<template>
	<!-- 带标号的设备Item -->
	<view class='bbgcontainer'>
		<image :src="deviceIcon(deviceName)" class='img'></image>
		<view class="centerText">
			<view class="top">{{deviceName}}</view>
			<view class="bottom">
				<text class='bottomtext'>{{deviceLabel}}</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import  { deviceIcon } from '@/utils/deviceIcon'
    
defineProps({
	 deviceName:'String',
	 deviceLabel:[String,Number]
})

</script>

<style lang="scss" scoped>
@import './style.scss'
</style>