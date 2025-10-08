import {get,post,postJson} from '../http/request'
//流通节点API接口调用

//登录接口
export function userLogin(params){
    return  get("/user/userLogin",params)
}


export function getUserInfo(){
    return  get("/user/getUserInfo")
}

//删除节点
export function deleteUser(userIds){
    return  postJson("/user/deleteUser",userIds)
}