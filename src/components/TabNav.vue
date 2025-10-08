<template>
  <div class="container_tab">
    <ul class="tab_nav_box">
      <li v-for="(item, index) in $store.getters.tabs" :key="item.title" :class="{ active: $route.path === item.path }">
        <router-link :to="item.path">{{ item.title }}</router-link>
        <!-- 选择要不要删除第一个v-if="index !== 0" -->
        <el-icon >
          <CloseBold @click="onCloseTabIndex(index)" />
        </el-icon>
      </li>
    </ul>
  </div>
</template>
  
<script setup>
import { onMounted } from 'vue'
import { useStore } from "vuex";
import {useRouter,useRoute} from 'vue-router'

import { getSessionStorage } from "../utils/commom";
const store = useStore();
const router=useRouter();
const route = useRoute();

const onCloseTabIndex = (index) => {
  store.commit("deleteTabByIndex", index);
  let tabs = store.getters.tabs;
  if (tabs.length > 0) {
    let lastPath = tabs[tabs.length - 1].path;
    router.push(lastPath);
  } else {
    router.push("/visualization/visualization");
  }
};

onMounted(() => {
  // ✅ 从 sessionStorage 中读取用户信息
  const userInfo = getSessionStorage('user');

  if (!userInfo) return; // 没有登录信息时不处理

  const role = userInfo.role;

  // ✅ 如果是角色0，且当前不在可视化大屏页面，就自动跳转
  if (role === 0 && route.path !== "/visualization/visualization") {
    const defaultTab = {
      title: "数据可视化大屏",
      path: "/visualization/visualization",
    };

    // 向 vuex 添加 tab
    store.commit("addTab", defaultTab);

    // 跳转路由
    router.push(defaultTab.path);
  }
});


</script>
  


<style scoped>
.container_tab {
  padding-left: 20px;
  border-bottom: 1px solid #d8dce5;
}

.tab_nav_box {
  display: flex;
  align-items: center;
  padding: 2px 0px;
}

.tab_nav_box li {
  height: 28px;
  line-height: 28px;
  padding: 1px;
  display: flex;
  align-items: center;
  margin-right: 8px;
  border: 1px solid #cccccc;
  border-radius: 5%;
  opacity: 0.9;
}

.tab_nav_box li:hover {
  opacity: 1;
}

.tab_nav_box li a {
  padding-left: 10px;
  padding-right: 10px;
  display: inline-block;
  color: #000000;
}

.tab_nav_box li:nth-child(n + 2) a {
  padding-right: 15px;
}

.tab_nav_box li i:hover {
  color: #9a8282;
}

.tab_nav_box li.active {
  font-size: 15px;
  background-color: #0b67b8;
  color: white;
}

.tab_nav_box li.active a {
  color: #ffffff;
}
</style>