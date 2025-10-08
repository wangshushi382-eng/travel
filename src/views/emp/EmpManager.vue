<template>
    <div class="container">
        <!-- 查询表单 -->
        <div class="form-header">
            <el-form :inline="true" class="demo-form-inline">
                <el-form-item label="姓名">
                    <el-input v-model="formData.ename" placeholder="员工姓名" clearable />
                </el-form-item>
                <el-form-item label="部门">
                    <el-select v-model="formData.deptNo" placeholder="选择部门名称" clearable>
                        <el-option label="ACCOUNTING" value="10" />
                        <el-option label="RESEARCH" value="20" />
                        <el-option label="SALES" value="30" />
                        <el-option label="OPERATIONS" value="40" />
                        <el-option label="开发部" value="41" />

                    </el-select>
                </el-form-item>
                <el-form-item label="入职日期">
                    <el-date-picker v-model="hiredate" unlink-panels type="daterange" range-separator="-"
                        start-placeholder="Start date" end-placeholder="End date" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="queryEmpList">查询</el-button>
                    <el-button type="danger" @click="del">删除选中</el-button>
                </el-form-item>
            </el-form>
        </div>
        <!-- 表格数据 -->
        <div class="main-table">
            <el-table :data="tableData" stripe size="small" border style="width: 100%"
                @selection-change="handleSelectionChange">
                <el-table-column type="selection" width="50" />
                <el-table-column align="center" prop="ename" label="员工姓名" width="120" />
                <el-table-column align="center" prop="mgr" label="经理编号" width="100" />
                <el-table-column align="center" prop="hiredate" label="入职日期" width="150" />
                <el-table-column align="center" prop="job" label="工作" width="150" />
                <el-table-column align="center" prop="comm" label="奖金" width="100" />
                <el-table-column align="center" prop="deptNo" label="部门编号" width="100" />
                <el-table-column align="center" prop="dname" label="部门名称" width="150" />
                <el-table-column align="center" prop="loc" label="工作地点" width="150" />
                <el-table-column align="center" fixed="right" label="Operations" width="180">
                    <template #default="scope">
                        <el-button link type="success" size="small">详情</el-button>
                        <el-button link type="primary" size="small" @click="edit(scope.row)">编辑</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </div>
        <!-- 分页插件 -->
        <el-pagination style="margin-top: 12px;" 
         small background layout="prev, pager, next,total"
         :current-page="page.pageNumber" 
         :page-count="page.pageCount"
         @current-change="handleCurrentChange" 
         :total="page.total" 
         class="mt-4" />
    </div>
</template>

<script setup>
import { ref, reactive,onMounted } from 'vue'
import { getFormaterDate } from "../../utils/commom"
import axios from 'axios'
let hiredate = ref("")
//挂载完成执行的钩子
onMounted(()=>{
    query()
})
//表单参数
let formData = reactive({
    ename: "",
    hiredateStart: "",
    hiredateEnd: "",
    deptNo: ""

})
//表格数据
let tableData = []
// 点击查询
let queryEmpList=()=>{
    //重置页码
    page.pageNumber=1
    formData.pageNumber=1
    query()
}
//请求查询雇员信息的API接口
const query = () => {
    if (hiredate._rawValue != null && hiredate._rawValue != "" && hiredate._rawValue != undefined) {
        //给日期参数赋值
        formData.hiredateStart = getFormaterDate(hiredate._rawValue[0])
        formData.hiredateEnd = getFormaterDate(hiredate._rawValue[1])
    }
    formData.pageNumber=page.pageNumber
    formData.pageSize=page.pageSize
    axios.get("http://localhost:8080/emp/listEmpAndDeptPage",{
        params:formData
    }).then(res=>{
     
        tableData=res.data.result.records
        page.total=res.data.result.total
        page.pageCount=res.data.result.pages
        console.log(res)
        console.log( page.total)
    })

}
let delEmpnos = ref([])
//点击多选框
let handleSelectionChange = (val) => {
    delEmpnos.value = []
    for (let index in val) {
        delEmpnos.value.push(val[index].empno)
    }
}
//分页数据封装
let page=reactive({
    pageNumber:1,//当前页码 默认第一页
    pageSize:3,//每页显示3条
    total:0,//总记录数
    pageCount:0 //总页数
})
//点击页码
let handleCurrentChange=(val)=>{
    page.pageNumber=val
    query() //查询数据
}

//点击编辑
let edit = (emp) => {
    console.log(emp)
}
//点击删除选中
let del = () => {
    console.log(delEmpnos.value)
}
</script>

<style scoped>
.container {
    width: 100%;
    height: 100%;
}

.container .form-header {
    height: 50px;
}

.demo-form-inline .el-input {
    --el-input-width: 150px;
}

.demo-form-inline .el-select {
    --el-select-width: 150px;
}
</style>