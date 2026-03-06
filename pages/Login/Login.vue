<template>
  <view class="logincontainer">
    <view class="loginBg" />
    <view class="opacity" />
    <view class="modal">
      <view class="modalContainer">
        <uni-forms ref="formRef" :modelValue="formData" :rules="rules" label-position="top">
          <uni-forms-item label="用户名" name="username">
            <uni-easyinput type="text" v-model="formData.username" placeholder="请输入姓名" />
          </uni-forms-item>
          <uni-forms-item label="用户密码" name="password">
            <uni-easyinput type="password" v-model="formData.password" placeholder="请输入密码" />
          </uni-forms-item>
        </uni-forms>
        <button class="button" @tap="submitForm">立即登录</button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import login from '@/api/login.js'
import { onReady } from '@dcloudio/uni-app'

const formRef = ref(null)

// 账号:admin
// 密码:admin123

const formData = ref({
  username: '',
  password: ''
})

const rules = {
  username: {
    rules: [
      {
        required: true,
        errorMessage: '用户名不能为空!'
      }
    ]
  },
  password: {
    rules: [
      {
        required: true,
        errorMessage: '密码不能为空!'
      }
    ]
  }
}

// onReady(){
// 	formRef.value.setRules(rules)
// }

//登录提交代做
const submitForm = async () => {
  if (!formData.value.username) {
    uni.showToast({
      title: '用户名不能为空！',
      icon: 'none'
    })
    return
  } else if (!formData.value.password) {
    uni.showToast({
      title: '用户密码不能为空！',
      icon: 'none'
    })
    return
  }

  try {
    const res = await login(formData.value.username, formData.value.password)
    // console.log('登录',res)
    if (res.code === 200) {
      uni.setStorageSync('token', res.token)

      uni.showToast({
        title: '登录成功啦~',
        duration: 1000
      })

      uni.redirectTo({
        url: '/pages/totalTab/totalTab'
      })
    }
  } catch (error) {
    uni.showToast({
      title: '登录出错啦~',
      icon: 'none'
    })
  }
}
</script>

<style lang="scss" scoped>
@import './style.scss';
</style>
