<template>
	<view class='bgc'>
		<TopNav placeName='设备详情' @onhandleChangePage='handleToDevicePlace'/>
		<view class="main">
			<DeviceDetailItem :deviceName="deviceDetail.name?deviceDetail.name:'未知'"  :deviceLabel='deviceDetail.code?deviceDetail.code:"未知"'/>
			<!-- 安装信息卡片 -->
			<view class="setupInformationCard">
				<view class="topText">安装信息</view>
				<view class="bottomImg">
					<image class='location' src="@/static/Location.svg"/>
					<view class="centerText">{{deviceDetail.address?deviceDetail.address:'未知'}}</view>
					<image class='deviceImg' :src='deviceDetail.filePath'  @click='previewImg' ref='deviceImgRef'/> 
				</view>
			</view>
			<!-- 运行数据卡片 -->
			<view class="digitalCard">
				<view class="digitalText">
					<text>运行数据</text>
                    <view class="calendar">
                        <view class="timepicker">
                            <uni-calendar 
                            	ref="calendarRef1"
                            	:insert="false"
                            	@confirm="handleCalendarConfirm1"
                            	 />
                            <view class="btnText" @click='calendarRef1.open()'>{{btnText1}}</view>
                        </view>
                        <view class="timepicker">
                            <uni-calendar 
                            	ref="calendarRef2"
                            	:insert="false"
                            	@confirm="handleCalendarConfirm2"
                            	 />
                            <view class="btnText" @click='calendarRef2.open()'>{{btnText2}}</view>
                        </view>
                    </view>
					<view id="digitalEChart">
                          <qiun-data-charts 
                              type="line"
                              :ontouch="true"
                              :chartData='chartData'
                              :opts='opts'
                            />
                    </view>
				</view>
			</view>
			<!-- 性能参数 -->
			<view class="performanceCard">
				<view class="performanceText">性能参数<text class='smallText'>（可以左右滑动数值）</text></view>
				<view class="parameter1">
					<view class='temValue' v-for='(item,index) in deviceDetail.performanceParameter' :key='index'>
                        <view class="topText">
                            <scroll-view scroll-x=true>
                                {{item.value}}
                            </scroll-view>
                        </view>
                        <view class="bottomText">
                             <scroll-view scroll-x=true>
                                {{item.key}}
                              </scroll-view>
                        </view>
					</view>
				</view>
			</view>
			<!-- 初始值 -->
			<view class="initialValueCard">
				<view class="initialValueText">初始值<text class='smallText'>（可以左右滑动数值）</text></view>
				<view class="parameter2">
					<view class='itemValue' v-for='(item,index) in deviceDetail.initialParameter' :key='index'>
						<view class="topText">
                           <scroll-view scroll-x=true>
                               {{item.value}}
                           </scroll-view>
						</view>
						<view class="bottomText">
						      <scroll-view scroll-x=true>
						         {{item.key}}
						       </scroll-view>
						</view>
					</view>
				</view>
			</view>
			<!-- 说明书 -->
			<view class="instructionsCard" v-if='specificationFiles'>
				<view class="instructionsText">说明书</view>
				<view class="instructionsLink">
					<view class="linkItem">
						<image class='linkImg' src="@/static/Link.svg"/>
						<text class='instructionsName'>{{specificationFiles.fileName?specificationFiles.fileName:'无'}}</text>
						<text class='downLoad' @click="handleDownLoad(specificationFiles.filePath)">下载</text>
					</view>
				</view>
			</view>
			<!-- 质保文件 -->
			<view class="documentCard" v-if='deviceDetail'>
				<view class="documentText">质保文件</view>
				<view class="documentLink">
					<view class="linkItem" v-for='(item,index) in deviceDetail.files' :key='index'>
						<image class='linkImg' src="@/static/Link.svg"/>
						<text class='documentName'>{{item.fileName?item.fileName:'未知'}}</text>
						<text class='downLoad' @click='handleDownLoad(item.filePath)'>下载</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref,reactive,onMounted,watch, onUpdated } from 'vue';
import { onLoad,onReady } from '@dcloudio/uni-app'
import moment from "moment";
import {query} from '@/api/devicePlaceDetail'
import TopNav from '@/components/TopNav/TopNav.vue'
import DeviceDetailItem from '@/components/DeviceDetailItem/DeviceDetailItem.vue'
import { inclinatorData,hydrostaticData,getStressometerData,getInclinatorByDate,getHydrostaticByDate,getStressometerByDate } from '@/api/digitalEChart'
import { timeFormatter1 } from '@/utils/timeFormatter'

const  deviceImgRef=ref(null)
const  deviceId=ref(null)
const  deviceDetail=ref({})
const  specificationFiles=ref({})
const  hydrostatic=ref() //静力水准仪
const  inclinator=ref() //倾角仪
const  getStressometer=ref() //应力器
const  calendarRef1=ref(null)
const  calendarRef2=ref(null)
const  btnText1=ref('开始日期')
const  btnText2=ref('结束日期')
const  chartData=ref({})
const  beginDate=ref() 
const  endDate=ref()
const  opts=ref({
    color: ["#1890FF","#91CB74","#FAC858","#EE6666","#73C0DE","#3CA272","#FC8452","#9A60B4","#ea7ccc"],
    padding: [15,10,0,15],
    enableScroll: true,
    dataLabel: false,
    legend: {
        position:'top',
        y:'50%'
    },
    xAxis: {
      disableGrid: false,
      scrollShow: true,
      itemCount: 1
    },
    yAxis: {
      gridType: "dash",
      dashLength: 2
    },
    extra: {
      line: {
        type: "straight",
        width: 2,
        activeType: "hollow"
      }
    }
})

onMounted(async()=>{
    
  
	try{
		const res = await query(deviceId.value)
        deviceDetail.value = res.data
        
        if(res.data.specificationFiles){
            specificationFiles.value = res.data.specificationFiles
        }
      
        if(/倾角仪/.test(res.data.name)){
            try{
                const res1 = await inclinatorData(res.data.code)
                inclinator.value= res1.data
                let data={
                    categories:inclinator.value.map(v => moment(v.receiveTime).format('YYYY-MM-DD HH:mm:ss')),
                    series:[
                        {
                            name:'x通道',
                            data: inclinator.value.map((v)=>v['x'])
                        },
                        {
                            name:'y通道',
                            data: inclinator.value.map((v)=>v['y'])
                        },
                        {
                            name:'z通道',
                            data: inclinator.value.map((v)=>v['z'])
                        },
                    ]
                }
                chartData.value=JSON.parse(JSON.stringify(data))
                // console.log('倾角仪res1',res1)
            }catch(err){
                console.log('倾角仪报错',err)
            }
        }else if(/水准仪/.test(res.data.name)){
            try{
                const res2 = await hydrostaticData(res.data.code)
                hydrostatic.value= res2.data
                let length=hydrostatic.value.length
                let data={
                     categories: hydrostatic.value.map(v => moment(v.receiveTime).format('YYYY-MM-DD HH:mm:ss')),
                     series:new Array(length).fill(null).map((v,index)=>{
                         return {
                            name:`${index+1}通道（mm）`,
                            data: hydrostatic.value.map((v)=>v['aisle'+(index+1)])
                         }
                     })
                }
                chartData.value=JSON.parse(JSON.stringify(data))
                // console.log('水准仪res2',res2,hydrostatic.value)
            }catch(err){
                console.log('水准仪报错',err)
            }
        }else if(/风向仪/.test(res.data.name)){
            uni.showToast({
              title: '无法获取到该设备的运行数据！',
              icon: 'none',
            }) 
            console.log('风向仪')
        }else if(/传感器/.test(res.data.name)){
            uni.showToast({
              title: '无法获取到该设备的运行数据！',
              icon: 'none',
            }) 
            console.log('传感器')
        }else if(/应力器/.test(res.data.name)){
            try{
                const res5 = await getStressometerData(res.data.code)
                getStressometer.value = res5.data
                let data={
                    categories:getStressometer.value.map(v => moment(v.receiveTime).format('YYYY-MM-DD HH:mm:ss')),
                    series:new Array(6).fill(null).map((v,index)=>{
                        return {
                            name:`通道${index+1}`,
                            data: getStressometer.value.map((v)=>v['zxSzsss'+(index+1)])
                        }
                    })
                }
                chartData.value=JSON.parse(JSON.stringify(data))
                // console.log('应力器res5',res5)
            }catch(err){
                console.log('应力器报错',err)
            }
        }else {
            uni.showToast({
              title: '无法获取到该设备的运行数据！',
              icon: 'none',
            })    
        }        
    }catch(err){
		console.log('设备详情页报错',err)
	}
})


    
   
const previewImg=()=>{
    
	if(!deviceImgRef.value.src) return 
	
	uni.previewImage({
		urls:[deviceImgRef.value.src],
		current:0,
	})
}

const handleCalendarConfirm1=(e)=>{
    beginDate.value=e.fulldate.replace(/-/g, "/")
    if(Date.parse(beginDate.value)>Date.now()){
        uni.showToast({
            title:'开始日期不能晚于今日！请重新选择',
            icon:'none'
        })
        return 
    }
    btnText1.value=e.fulldate
}

const handleCalendarConfirm2=async (e)=>{
    endDate.value=e.fulldate.replace(/-/g, "/")

    let startTimestamp=Date.parse(beginDate.value)
    let endTimestamp=Date.parse(endDate.value)
    
    if(Date.parse(endDate.value)>Date.now()){
        uni.showToast({
            title:'结束日期不能晚于今日！请重新选择',
            icon:'none'
        })
        return
    }
    
    if(endTimestamp<startTimestamp){
        uni.showToast({
            title:'结束日期应该晚于开始时间！请重新选择',
            icon:'none'
        })
        return
    }
    
     btnText2.value=e.fulldate
    
    try{
        if(/倾角仪/.test(deviceDetail.value.name)){
            let res= await getInclinatorByDate(deviceDetail.value.code, beginDate.value, endDate.value)
            inclinator.value=res.data
            let data={
                categories:inclinator.value.map(v => moment(v.receiveTime).format('YYYY-MM-DD HH:mm:ss')),
                series:[
                    {
                        name:'x通道',
                        data: inclinator.value.map((v)=>v['x'])
                    },
                    {
                        name:'y通道',
                        data: inclinator.value.map((v)=>v['y'])
                    },
                    {
                        name:'z通道',
                        data: inclinator.value.map((v)=>v['z'])
                    },
                ]
            }
            chartData.value=JSON.parse(JSON.stringify(data))
            // console.log('res123倾角仪',res.data)
        }else if(/水准仪/.test(deviceDetail.value.name)){
            let res= await getHydrostaticByDate(deviceDetail.value.code, beginDate.value, endDate.value)
            hydrostatic.value=res.data
            let data={
                 categories: hydrostatic.value.map(v => moment(v.receiveTime).format('YYYY-MM-DD HH:mm:ss')),
                 series:new Array(7).fill(null).map((v,index)=>{
                     return {
                        name:`${index+1}通道（mm）`,
                        data: hydrostatic.value.map((v)=>v['aisle'+(index+1)])
                     }
                 })
            }
            chartData.value=JSON.parse(JSON.stringify(data))
            // console.log('res123水准仪',res.data)
        }else if(/应力器/.test(deviceDetail.value.name)){
            let res= await getStressometerByDate(deviceDetail.value.code, beginDate.value, endDate.value)
            getStressometer.value=res.data
            let data={
                categories:getStressometer.value.map(v => moment(v.receiveTime).format('YYYY-MM-DD HH:mm:ss')),
                series:new Array(6).fill(null).map((v,index)=>{
                    return {
                        name:`通道${index+1}`,
                        data: getStressometer.value.map((v)=>v['pass'+(index+1)])
                    }
                })
            }
            chartData.value=JSON.parse(JSON.stringify(data))
        }else if(/风向仪/.test(res.data.name)){
            uni.showToast({
              title: '无法获取到该设备的运行数据！',
              icon: 'none',
            }) 
        }else {
            //传感器
            uni.showToast({
              title: '无法获取到该设备的运行数据！',
              icon: 'none',
            }) 
        }
    }catch(err){
        console.log('筛选报错',err)
    }
}

const handleToDevicePlace=()=>{
	uni.navigateBack({
		delta: 1
	})
}

onLoad((options)=>{
	deviceId.value = options.id
})

//保存文件还有问题
const handleDownLoad=(path)=>{
    if(!path){
        // console.log('path123',path)
        uni.showToast({
            title:'路径为空，无法下载！',
            icon:'none'
        })
        return
    }
    
	uni.downloadFile({
		url:path,
		success:(res)=>{
			if(res.statusCode === 200){
                uni.saveFile({
                    tempFilePath: res.tempFilePath,
                    success:(saveRes)=>{
                        // console.log('保存文件成功',res)
                        uni.showToast({
                            title:'已保存至saveRes.savedFilePath',
                            icon:'success'
                        })
                    },
                    fail:(err)=>{
                        // console.log('保存文件失败',err)
                        uni.showToast({
                            title:'保存失败',
                            icon:'error'
                        })
                    }
                    
                })
			}
		},
		fail:(err)=>{
			uni.showToast({
				title:'下载失败' 
			})
		},
    })
}

</script>

<style lang="scss" scoped>
@import './style.scss'
</style>
