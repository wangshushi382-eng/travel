//通用接口API
import {get,post,postJson,postUpload} from '../http/request'

//文件上传接口
export function upload(params){
    return postUpload('/commom/upload',params)
}
