import {get,post,postJson} from '../http/request'
//流通节点API接口调用



//删除节点
export function deleteSort(sortIds){
    return  postJson("/scenicSort/deleteSort",sortIds)
}