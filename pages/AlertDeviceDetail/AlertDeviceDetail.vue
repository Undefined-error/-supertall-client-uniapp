<template>
	<view class='alertDeviceBox'>
		<TopNav placeName='预警详情' @onhandleChangePage='handleBack'/>
		<view class="main">
			<DeviceDetailItem :deviceName='alertDeviceDetailObj.deviceName' :deviceLabel='alertDeviceDetailObj.code'/>
			<view class="realTimeData">
				<text class="text">实时数据</text>
				<text class='nub'>{{alertDeviceDetailObj.alertValue?alertDeviceDetailObj.alertValue:'-'}}</text>
			</view>
			<view class="alertTime">
				<text class="text">预警时间</text>
				<text class='time'>{{alertDeviceDetailObj.receiveTime}}</text>
			</view>
			<view class="alertType">
				<text class="text">预警类型</text>
				<text class='alertIcon' :style='{backgroundColor:colorSelect(alertDeviceDetailObj.alertLevel)}'>
                    {{colorNameSelect(alertDeviceDetailObj.alertLevel)}}
                </text>
			</view>
            
			<view class="alertMessage" v-if='commitSuccessAfter'>
				<text class="text">消警信息</text>
				<view class="linkImg">
				    <view class="left">
				    	<view class="topText">
                            {{Supervisor?Supervisor:'未知'}}
				    	</view>
						<view class="bottomText">
							设备负责人
						</view>
				    </view>
					<view class="right">
						<view class="topText">
                            {{copyForName}}
						</view>
						<view class="bottomText">
							抄送
						</view>
					</view>
				</view>
			</view>
            
             <view class="record">
				<text class="text">消警记录</text>
				<!-- 上传前 -->
				<view v-if='!commitSuccessAfter'>
					<up-textarea v-model="textareaValue" placeholder="请输入100字以内的记录内容" :count=true maxlength='100' />
                    <uni-file-picker 
                    	fileMediatype="image" 
                    	:limit="8"
                    	@select="select"  
                        @delete="deleteImg"
                    />
					<view class="copy">
						<text>抄送</text>
                        <up-picker :show="show" :columns="columns" title='请选择抄送人' @cancel="cancel" @confirm="confirm"  @change="handlePickerChange"/>
						<view class='right' @click='handleShow'>
							<view class='select'>{{selectValue?selectValue:'请选择'}}</view>
							<image src="@/static/PullDown.svg"/>
						</view>
					</view>
					<up-button 
                        style="background-color: #037CFC; color:#FFFFFF"
                        text="提交消警记录"
                        @click='handleClick'/>
				 </view>
                 <!-- 上传后 -->
                 <view v-if='commitSuccessAfter'>
                    <view class="uploadAfter">
                        <view class="info">
                            <image src="@/static/info.svg" class='avatar'/>
                            <text class='infoName'>{{Supervisor}}</text>
                            <text class='infoTime'>{{timeFormatter(commitTime)}}</text>
                        </view>
                        <view class="link">
                            <view class="textarea">
                                {{textareaValue}}
                            </view>
                            <view class="imgShow">
                                <image  v-for='item in selectImg' :src='item.url' :key='item.uuid' class='imgItem'/>
                            </view>
                        </view>
                    </view>
                 </view>
			</view>
	    </view>
	</view>
</template>

<script setup>
import DeviceDetailItem from '@/components/DeviceDetailItem/DeviceDetailItem.vue'
import TopNav from '@/components/TopNav/TopNav.vue'
import { onLoad } from '@dcloudio/uni-app'
import { ref ,onMounted }from 'vue'
import { alertDeviceDetail } from '@/api/devicePlaceDetail'
import { alertRecordsCopyfor ,alertRecordsCommit} from '@/api/alertDetail'
import {colorSelect} from '@/utils/colorSelect'
import {colorNameSelect} from '@/utils/colorNameSelect'
import { timeFormatter } from '@/utils/timeFormatter'


// const fileList=ref([])
const textareaValue=ref('')
const show=ref(false)
const alertDeviceDetailId=ref()
const alertDeviceDetailObj=ref({}) 
const selectValue=ref()
const selectImg=ref([])
const returnFile=ref([])
const copyKeeper=ref([]) //抄送人id和nickName组合
const columns = ref([[]]);
const  fileUpdateId=ref()
const  copyFor=ref() //抄送人id
const  copyForName=ref() //抄送人名字
const  commitTime=ref()
const  commitSuccessAfter=ref(false)
const  Supervisor=ref('')

const handleShow=()=>{
    if(!columns.value[0][0]){
        uni.showToast({
            title:'抄送人选项为空！',
            icon:'none'
        })
        return
    }
    show.value=true
}

const cancel=()=>{
	show.value=false;
    selectValue.value=null
}

const confirm=(e)=>{
    show.value=false
    copyForName.value=e.value[0]
    
    if(!selectValue.value){
        selectValue.value=columns.value[0][0]
    }

    if(copyKeeper.value){
        for(let i=0;i<copyKeeper.value.length;i++){
            if(e.value[0]===copyKeeper.value[i].nickName){
                copyFor.value=copyKeeper.value[i].userId
            }
        }
    }
}

const handlePickerChange=(e)=>{
    selectValue.value=e.value[0]
}

const select=(e)=>{
   // console.log('e.tempFiles',e)
   selectImg.value=e.tempFiles
   if(selectImg.value){
       for(let i=0; i<selectImg.value.length;i++){
           uni.uploadFile({
               url:'http://192.168.6.237:8080/dev-api/media/',
               file: e.tempFiles[i].file,
               fileType:'image',
               name: "file",
           }).then((e)=>{
               let file=JSON.parse(e.data)
               returnFile.value.push(file.data)
           })
       }
    }
}

const deleteImg=(e)=>{
    returnFile.value.splice(e.index,1)
    selectImg.value.splice(e.index,1)
}

const handleClick=()=>{
    if(!textareaValue.value){
        uni.showToast({
            title:'请填写消警信息！',
            icon:'none'
        })
        return
    }else if(!selectImg.value.length){ 
        uni.showToast({
            title:'请上传图片！',
            icon:'none'
        })
        return
    }else if(!copyFor.value){
        uni.showToast({
            title:'请选择抄送人！',
            icon:'none'
        })
        return
    }
    
    alertRecordsCommit(textareaValue.value, 
        fileUpdateId.value,
        copyFor.value,
        returnFile.value).then((res)=>{
            
            commitSuccessAfter.value=true
           
            if(res.code===200){
                commitTime.value = Date.now()
                uni.showToast({
                    title:'提交成功啦~',
                    icon:'success'
                })
            }
            
        }).catch((err)=>{
            uni.showToast({
                title:'err',
                icon:'error'
            })
        })
     }


onLoad((options)=>{
    alertDeviceDetailId.value=options.id
})

onMounted(async()=>{
    try{
        const res1 = await  alertDeviceDetail(alertDeviceDetailId.value)
        // console.log('res1',res1)
        if(res1.data.deviceId){
            const res2 = await alertRecordsCopyfor(res1.data.deviceId)
            fileUpdateId.value=res1.data.id
            alertDeviceDetailObj.value=res1.data
            if(!res2.data[0]){
                Supervisor.value=null
                copyKeeper.value=null
            }else{
                Supervisor.value=res2.data[0].keeperUser.nickName
                res2.data[0].dept.forEach((item)=>{
                    item.depUsers.forEach((item)=>{
                            copyKeeper.value.push({
                                nickName:item.nickName,
                                userId:item.userId
                            })
                        })
                })
                for(let i=0;i<copyKeeper.value.length;i++){
                    columns.value[0].push(copyKeeper.value[i].nickName)
                }
            }
        } 
    }catch(err){
        console.log('预警详情页面报错了',err)
    }
})

const handleBack=()=>{
    uni.navigateBack({
		delta: 1
	})
}
</script>

<style lang='scss' scoped>
@import './style.scss'
</style>
