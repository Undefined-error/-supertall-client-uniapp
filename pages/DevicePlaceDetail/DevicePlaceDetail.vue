<template>
	<view class="container">
        <!-- <up-sticky> -->
            <TopNav :placeName='devicePlaceItem.name' @onhandleChangePage='handleToTab'/>
        <!-- </up-sticky> -->
		<view class="main">
			<DeviceListItem class='item' v-for='item in deviceArray' :deviceName='item.name' :deviceAddress='item.address' :key='item.id' @click='handleDeviceDetailPage(item.id)'/>
		</view>
		<!-- 弹出框 -->
		<!-- <up-popup :show="show"  mode="bottom" @close="close" @open="open">
			<view class="popupbox">
				<view class="popuptitle">全部筛选</view>
				<ButtonGroup conditionTitle='设备类型'  :buttonLists='deviceType'/>
				<ButtonGroup conditionTitle='筛选条件一' :buttonLists='conditionOne'/>
				<ButtonGroup conditionTitle='筛选条件二' :buttonLists='conditionTwo'/>
				<view class="btn">
					<up-button>重置</up-button>
					<up-button>确定</up-button>
				</view>
			</view>
		</up-popup> -->
    </view>
</template>

<script setup>
import { ref,reactive ,onMounted } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { queryProjectDetail } from '@/api/devicePlaceDetail'
import TopNav from '@/components/TopNav/TopNav.vue'
import DeviceListItem from '@/components/DeviceListItem/DeviceListItem.vue'
import ButtonGroup from '@/components/ButtonGroup/ButtonGroup.vue'

const  show = ref(false)
const  itemId=ref(null)
const  devicePlaceItem=ref({})
const  deviceArray=ref([])
// let copyKeeper=ref([]) //抄送人

// const deviceType=[{name:'倾角仪',id:'89'},{name:'静力水准仪',id:'45'}]
// const conditionOne=[{name:'东区',id:'123'},{name:'西区',id:'456'},{name:'北区',id:'566'}]
// const conditionTwo=[{name:'四二区',id:'13'},{name:'东巴区',id:'46'},{name:'河西区',id:'56'}]

function open() {  
  show.value = true;  
}  
  
function close() {  
  show.value = false;  
} 

const handleToTab=()=>{
	uni.navigateBack({
		delta:1
	});
    // uni.navigateTo({
    //     url:'/pages/totalTab/totalTab'
    // })
}

onLoad((options)=>{
	itemId.value =options.id
})

onMounted(async()=>{
  try{
	const res = await queryProjectDetail(itemId.value)
	devicePlaceItem.value=res.data
	deviceArray.value=res.data.devices
    
	// res.data.dept.forEach((item)=>{
 //        item.depUsers.forEach((item)=>{
 //            if(!copyKeeper.value.includes(item.nickName)){
 //                copyKeeper.value.push(item.nickName)
 //            }
 //        })
 //    })
    
  }catch(err){
	  console.log('设备详情页面错误',err)
  }
})

// const handlePopup=(isPopup)=>{
// 	show.value=isPopup
// }

const handleDeviceDetailPage=(ids)=>{
	uni.navigateTo({
		url: `/pages/deviceDetail/deviceDetail?id=${ids}`
	});
}
</script>

<style lang='scss' scoped>
@import './style.scss'
</style>