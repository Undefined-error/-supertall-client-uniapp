import request from '@/utils/request'

//消警记录的图片上传
// export const alertRecordsImg=(media)=>{
//     return request(
//         {
//             method:"POST",
//             url:'/media/'
//         },
//         {
//             media
//         }
//     )
    
// }

//消警记录的上传
export const alertRecordsCommit=(mark, alertInfoId,copyFor,media)=>{
    return request(
        {
            url:'/invalidationOfWarningRecord/',
            method:"POST"
        },
        {
            mark,
            alertInfoId,
            copyFor,
            media
        }
    )
}

//预警详情页根据设备id查询其项目
export const alertRecordsCopyfor=(deviceId)=>{
    return request(
        {
            method:"GET",
            url:`/project/queryByDeviceId?deviceId=${deviceId}`,
        }
    )
}