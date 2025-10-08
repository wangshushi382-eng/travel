<template>
    <el-aside id="asideNav" width="200px">
        <div class="logo-name">
        <p>景点管理系统</p>
        <img src="../assets/logo.png" class="logo-png"/>
      </div>

        <el-menu active-text-color="#ffd04b" background-color="#f5f5f5" :default-active="$route.path" :router="true"
            unique-opened text-color="#000">
            <template v-for="menu in $store.getters.menus">
                <el-sub-menu :index="menu.menusIndex">
                    <template #title>
                        <!-- <el-icon>
                            <component :is="menu.icon" />
                        </el-icon> -->
                        <span>{{ menu.title }}</span>
                    </template>
                    <template v-for="menu in menu.children">
                        <el-menu-item :index="menu.path">
                            <!-- <el-icon>
                  <component :is="menu.icon" />
                </el-icon> -->
                            {{ menu.title }}
                        </el-menu-item>
                    </template>
                </el-sub-menu>
            </template>
        </el-menu>
    </el-aside>
</template>
    
<script>
export default {
    name: "Aside",
    methods: {},
    watch: {
        // 监听浏览器直接输入路由，将此路由添加到tabs
        "$route.path": {
            handler: function (newVal, oldVal) {
                if (true) {
                    return;
                }
            },
            immediate: true
        }
    }
};
</script>
    
<style scoped>
#asideNav {
    display: flex;
    flex-direction: column;
    
}

#asideNav .logo-name {
    width: 100%;
    height: 180px;
    background-color: #f5f5f5;
    display: flex;
    flex-direction: column;
    align-items: center; /* 水平居中 */
    justify-content: center; /* 垂直居中 */
    gap: 5px; /* 文字和图片之间的间距 */
}

#asideNav .logo-name .logo-png {
    width: 120px;
    height: 120px;
    object-fit: contain;
}

#asideNav .logo-name p {
    font-weight: 800;
    height: 50px;
    line-height: 50px;
    text-align: center;
    font-size: 20px;
    margin: 0px;
    color: #000;
}

#asideNav .el-menu {
    /* font-weight: 550; */
    flex: 1;
    border-right: none;
}
</style>