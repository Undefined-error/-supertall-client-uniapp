import request from '@/utils/request.js'

// 登录接口
export default function login(username,password){
	return request(
	  {
		url:'/login',
		method:'post',
		headers:{
			isToken: false,
			repeatSubmit: false
		}
	  },
		{
			username,
			password,
		}
    )
}
