import request from '@/utils/request.js'

//设备管理Tab页面item
export  function queryList(){
	return request(
		{
			url:'/project/queryList',
			method:'GET',	
		}
	)
}
//获取地区下的设备清单
export  function queryProjectDetail(id){
	return request({
		method: "GET",
		url:`/project/query?id=${id}`
	})
}

//获取设备详情
export function query(deviceId){
	return request(
		{
			url:`/device/query?id=${deviceId}`,
			method:'GET'
		}
	)
}

//获取预警管理的列表
export function alertDeviceList(){
    return request(
        {
            url:'/alert/info/listAlertInfoByProjectId',
            method:"GET"
        }
    )
}

//获取预警详情信息
export function alertDeviceDetail(id){
    return request(
        {
            url:`/alert/info/queryById?id=${id}`,
            method:"GET"
        }
    )
}
