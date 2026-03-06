<template>
	<!-- 设备管理页面--地方名的item -->
	<view class="item">
	   <view class="img">
		   {{firstCharacter(placeName)}}
	   </view>
		<view class="center">
			{{placeName}}
		</view>
		<image src="@/static/PullDown.svg"></image>
			
	</view>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
	placeName:{
		type:String,
		required:true
	}
})

const firstCharacter=(placeName)=>{
        if(typeof placeName === 'string'){
                return placeName.split('')[0];
        } else {
                return null;
        }
}

</script>

<style lang='scss' scoped>      
@import './style.scss';
</style>