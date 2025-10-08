//获取当前日期（XXXX-XX-XX）
export function getCurDate() {
    let now = new Date();
    let year = now.getFullYear();
    let month = now.getMonth() + 1;
    let day = now.getDate();
    month = month < 10 ? "0" + month : month;
    day = day < 10 ? "0" + day : day;
    return year + "-" + month + "-" + day;
}

//获取当前时间（XX:XX:XX）
export function getCurTime() {
    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    return hours + ":" + minutes + ":" + seconds;
}

export function getFormaterDate(value) {
    let year = value.getFullYear();
    let month = value.getMonth() + 1;
    let day = value.getDate();
    month = month < 10 ? "0" + month : month;
    day = day < 10 ? "0" + day : day;
    return year + "-" + month + "-" + day;
}


//向sessionStorage中存储一个JSON对象
export function setSessionStorage(keyStr, value) {
    sessionStorage.setItem(keyStr, JSON.stringify(value));
}

//从sessionStorage中获取一个JSON对象（取不到时返回null）
export function getSessionStorage(keyStr) {
    var str = sessionStorage.getItem(keyStr);
    if (str == '' || str == null || str == 'null' || str == undefined) {
        return null;
    } else {
        return JSON.parse(str);
    }
}

//从sessionStorage中移除一个JSON对象
export function removeSessionStorage(keyStr) {
    sessionStorage.removeItem(keyStr);
}

//向localStorage中存储一个JSON对象
export function setLocalStorage(keyStr, value) {
    localStorage.setItem(keyStr, JSON.stringify(value));
}

//从localStorage中获取一个JSON对象（取不到时返回null）
export function getLocalStorage(keyStr) {
    var str = localStorage.getItem(keyStr);
    if (str == '' || str == null || str == 'null' || str == undefined) {
        return null;
    } else {
        return JSON.parse(str);
    }
}

//从localStorage中移除一个JSON对象
export function removeLocalStorage(keyStr) {
    localStorage.removeItem(keyStr);
}


//根据用户登录的role角色返回菜单列表
export function getMenusByRole(role){
    //0-系统管理员  1-普通用户
    if(role==0){
        return [
            // 配置一级菜单和二级菜单
            {
                menusIndex:"1",
                title:'员工信息管理',
                children:[
                    {
                        title:'员工基础信息管理',
                        //命名规则：目录名称/组件名称(首字母小写)
                        path:'/emp/empManager',
                    },
                    {
                        title:'员工岗位调动管理',
                        path:'/emp/jobManager'
                    }
                ]
            },
            {
                menusIndex:"2",
                title:'景点管理',
                children:[
                    {
                        title:'景点基础信息管理',
                        //命名规则：目录名称/组件名称(首字母小写)
                        path:'/scenic/ScenicManager',
                    },
                    {
                        title:'部门高级管理',
                        //命名规则：目录名称/组件名称(首字母小写)
                        path:'/dept/deptSystem',
                    }
                ]
            },
            {
                menusIndex:"3",
                title:'分类管理',
                children:[
                    {
                        title:'分类信息管理',
                        //命名规则：目录名称/组件名称(首字母小写)
                        path:'/sort/sortManager',
                    }
                ]
            },
            {
                menusIndex:"4",
                title:'用户信息管理',
                children:[
                    {
                        title:'用户基础信息管理',
                        //命名规则：目录名称/组件名称(首字母小写)
                        path:'/users/userManager',
                    },
                    {
                        title:'景点用户管理',
                        //命名规则：目录名称/组件名称(首字母小写)
                        path:'/users/roleManager',
                    }
                ]
            },
            {
                menusIndex:"5",
                title:'数据可视化大屏',
                children:[
                    {
                        title:'数据可视化大屏',
                        //命名规则：目录名称/组件名称(首字母小写)
                        path:'/visualization/visualization',
                    },
                ]
            }
        ]
    }else if(role==1){
        return [
            // 配置一级菜单和二级菜单
            {
                menusIndex:"1",
                title:'员工信息管理',
                children:[
                    {
                        title:'员工基础信息管理',
                        //命名规则：目录名称/组件名称(首字母小写)
                        path:'/emp/empManager',
                    },
                    {
                        title:'员工岗位调动管理',
                        path:'/emp/jobManager'
                    }
                ]
            },
            {
                menusIndex:"2",
                title:'部门信息管理',
                children:[
                    {
                        title:'部门基础信息管理',
                        //命名规则：目录名称/组件名称(首字母小写)
                        path:'/dept/deptManager',
                    }
                ]
            },
            {
                menusIndex:"3",
                title:'薪资等级信息管理',
                children:[
                    {
                        title:'薪资等级基础信息管理',
                        //命名规则：目录名称/组件名称(首字母小写)
                        path:'/salgarde/salgradeManager',
                    }
                ]
            },

        ]
    }
}