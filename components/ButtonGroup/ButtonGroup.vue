<template>
	<!-- 弹框中的按钮群体组件 -->
	<view class="btntitle">{{conditionTitle}}</view>
	<view class='btnGroup'>
		<up-button v-for='(item,index) in  buttonLists' :key='item.id' :text="item.name"></up-button>	
    </view>
</template>

<script setup>

defineProps({
	conditionTitle:{
		type:String,
		required:true,
	},
     buttonLists:{
         type:Array,
         required:true
     }
})

</script>

<style lang='scss' scoped>
@import './style.scss'
</style>