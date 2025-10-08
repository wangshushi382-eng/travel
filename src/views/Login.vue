<template>
  <div class="container">
    <div class="login-container">
      <el-card class="login-card">
        <div class="logo-area">
          <div class="logo">
            <i class="el-icon-user-solid"></i>
          </div>
          <h1 class="title">员工管理系统</h1>
          <p class="subtitle">请输入您的账号和密码登录系统</p>
        </div>

        <el-form :model="loginForm" :rules="loginRules" ref="loginFormRef" class="login-form" @keyup.enter="login">
          <el-form-item prop="username">
            <el-input v-model="loginForm.username" placeholder="请输入用户名" prefix-icon="el-icon-user"
              size="large"></el-input>
          </el-form-item>

          <el-form-item style="margin-top:20px ;" prop="password">
            <el-input v-model="loginForm.password" type="password" placeholder="请输入密码" prefix-icon="el-icon-lock"
              size="large" show-password></el-input>
          </el-form-item>

          <el-form-item  style="margin-top:20px ;">
            <!-- <el-button type="primary" style="width: 100%;" size="large" :loading="loading" @click="login"> -->
              <el-button type="primary" style="width: 100%;" size="large"  @click="login">
              登录
            </el-button>
          </el-form-item>
        </el-form>

        <div class="action-area">
          <!-- <el-checkbox v-model="rememberMe" class="remember-me">记住我</el-checkbox> -->
          <el-link type="primary" underline="never">忘记密码?</el-link>
        </div>
      </el-card>

      <div class="copyright">
        © 2025 企业员工管理系统 | 版权所有
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref,reactive} from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useStore } from "vuex";
import {getMenusByRole,setSessionStorage} from '../utils/commom'
import axios from 'axios'
import {userLogin} from '../api/userapi'
let router = useRouter();
const loginFormRef = ref(null);
const loading = ref(false);
const rememberMe = ref(false);
const stroe=useStore();
const loginForm = reactive({
  username: '',
  password: ''
});
const validateUsername = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('请输入用户名'));
  } else {
    callback();
  }
};

const validatePassword = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('请输入密码'));
  } else if (value.length < 6) {
    callback(new Error('密码不能少于6位'));
  } else {
    callback();
  }
};
//检验规则
const loginRules = reactive({
  username: [{ required: true, trigger: 'blur', validator: validateUsername }],
  password: [{ required: true, trigger: 'blur', validator: validatePassword }]
});
let login=()=>{
    //编程式路由
    userLogin(loginForm).then(res=>{ 
      if(res.code==200){
        //登录成功
                //设置菜单
        let menus=getMenusByRole(res.result.role)
        stroe.commit('addMenus',menus)
        //设置sessionStorage
        setSessionStorage("user",res.result)
        router.push('/layout')
      }
      console.log(res)
    })
}

</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.container{
  width: 100%;
  height: 100%;
}
/* 
body {
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  background-color: #f5f7fa;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-image: linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%);
} */

.login-container {
  margin: 10vw auto;
  width: 100%;
  max-width: 420px;
  padding: 20px;
}

.login-card {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 30px 35px;
  transition: all 0.3s;
}

.login-card:hover {
  box-shadow: 0 4px 20px 0 rgba(0, 0, 0, 0.15);
}

.logo-area {
  text-align: center;
  margin-bottom: 25px;
}

.logo {
  width: 80px;
  height: 80px;
  background-color: #409EFF;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto 15px;
}

.logo i {
  font-size: 40px;
  color: white;
}

.title {
  font-size: 24px;
  color: #303133;
  font-weight: 500;
}

.subtitle {
  font-size: 14px;
  color: #909399;
  margin-top: 8px;
}

.login-form {
  margin-top: 20px;
}

.action-area {
  margin-top: 25px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.remember-me {
  color: #606266;
}

.copyright {
  text-align: center;
  margin-top: 30px;
  color: #909399;
  font-size: 12px;
}

@media (max-width: 480px) {
  .login-container {
    padding: 15px;
  }

  .login-card {
    padding: 25px 20px;
  }
}
</style>