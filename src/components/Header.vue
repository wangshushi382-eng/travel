<template>
  <el-header id="header">
    <div></div>

    <el-dropdown size="large" split-button type="default">
      <div class="avatar-wrapper">
        <el-avatar
          :src="user.avatar"
          size="large"
          class="user-avatar"
        >
          <el-icon><i class="el-icon-user-solid"></i></el-icon>
        </el-avatar>
      </div>
      {{ user?.nickname }}
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item @click="logout">退出</el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </el-header>
</template>

<script setup>
import { getSessionStorage, setSessionStorage } from '../utils/commom'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'

let user = getSessionStorage('user')
let store = useStore()
let router = useRouter()

let logout = () => {
  setSessionStorage("curruser", null)
  store.commit('addMenus', [])
  router.push('/login')
}
</script>

<style scoped>
#header {
  max-height: 50px;
  line-height: 50px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* 包裹层控制边框 */
.avatar-wrapper {
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden; /* 关键点：防止头像溢出边框 */
  margin-right: 8px;
}

/* 调整 el-avatar 尺寸以适应包裹层 */
.user-avatar {
  width: 30px;
  height: 30px;
}

#header > h2 {
  color: #0b67b8;
}
</style>
