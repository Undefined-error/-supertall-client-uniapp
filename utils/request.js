export default (opts = {}, data = {}) => {
      if (!opts.url) {
        console.error('!url')
        return
      }

	const baseURL = import.meta.env.VITE_APP_BASE_API;
	const url = baseURL + opts.url;
	const token = uni.getStorageSync("token")
	const method = opts.method || 'GET'
	const contentType = 'application/json; charset=UTF-8'
	const header = {
		'Authorization':token,
		'X-Requested-With': 'XMLHttpRequest',
		'Accept': 'application/json',
		'Content-Type': contentType,
	}
	
	if (method === 'GET') {
		Reflect.deleteProperty(header, 'Accept')
	}
	if (!token) {
		Reflect.deleteProperty(header, 'token')
	}
    
	const httpDefaultOpts = {
		url,
		data,
		method,
		header,
		dataType: 'json'
	}

  const promise = new Promise((resolve, reject) => {
    uni.request(httpDefaultOpts).then(res => {
        // console.log('res请求',res)
        let data = res.data
        switch (data.code) {
          case 200:
            resolve(data)
            break
          case 401:
            uni.removeStorageSync('token')
			uni.$u.toast('您还未登录')
            uni.redirectTo({
                    url: '/pages/login/login'
                });
			resolve(data)
            break
          case 500:
            uni.showToast({
                title:'服务器内部错误，无法完成请求',
                icon:'error'
            })
          default:
            reject(data.msg)
            uni.showToast({
              title: msg,
              icon: 'none'
            })
            break
        }
      })
      .catch(err => {
           uni.showToast({
        	  title: "服务错误",
        	  icon: 'none'
          })
           reject(data.msg)
      })
  })
  return promise
}

