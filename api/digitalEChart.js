import request from '@/utils/request.js'

/**
 * 获取倾角仪的运行数据
 */
export const inclinatorData=(code)=>{
    return request(
        {
            url:`/device/inclinator/?code=${code}`,
            method:'GET'
        }
    )
}

/**
 * 获取静态水准仪的运行数据
 */
export const hydrostaticData=(code)=>{
    return request(
        {
            url:`/device/hydrostatic/?code=${code}`,
            method:'GET'
        }
    )
}

/**
 * 应力计的运行数据
 */
export const getStressometerData=(code)=>{
    return request(
        {
            url:`/device/getStressometer/?code=${code}`,
            method:'GET'
        }
    )
}

/**
 * 给应力计的运行数据做筛选
 * 
 */
export const getStressometerByDate = (code, beginDate,endDate) => {
    return request({
        url: `/device/getStressometerByDate?code=${code}&beginDate=${beginDate}&endDate=${endDate}`,
        method: "GET"
    })
}

/**
 * 给水准仪的运行数据做筛选
 * 
 */
export const getHydrostaticByDate = (code,beginDate,endDate) => {

    return request({
        url: `/device/getHydrostaticByDate?code=${code}&beginDate=${beginDate}&endDate=${endDate}`,
        method: "GET"
    })
}

/**
 * 给倾角仪的运行数据做筛选
 * 
 */
export const getInclinatorByDate = (code,beginDate,endDate) => {
    return request({
        url: `/device/getInclinatorByDate?code=${code}&beginDate=${beginDate}&endDate=${endDate}`,
        method: "GET"
    })
}