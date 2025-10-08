<template>
  <div class="container">
    <!-- 查询表单 -->
    <div class="form-header" style="padding: 10px 0;">
      <div class="form-bar">
        <el-form :inline="true" class="form-left">
          <el-form-item style="width: 200px; margin-right: 5px;">
            <el-input v-model="queryForm.name" placeholder="分类名" clearable />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="handleQuery">查询</el-button>
          </el-form-item>
        </el-form>

        <!-- 右侧添加按钮 -->
        <div class="form-right">
          <el-button type="success" @click="showAddDialog">
            <el-icon><Plus /></el-icon> 添加分类
          </el-button>
        </div>
      </div>
    </div>

    <!-- 表格 -->
    <div class="main-table">
      <el-table
        :data="tableData"
        border
        stripe
        size="small"
        style="width: 100%"
      >
        <el-table-column
          type="index"
          label="序号"
          width="80"
          align="center"
          :index="indexMethod"
          class-name="serial-number-col"
        />
        <el-table-column prop="name"  label="分类名称" align="center" />
        <el-table-column label="操作" align="center" width="200">
          <template #default="scope">
            <el-button link type="danger" size="small" @click="deleteSingleSort(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 分页 -->
    <div style="margin-top: 10px; text-align: right;">
      <el-pagination
        background
        layout="prev, pager, next, sizes, total"
        :total="total"
        v-model:current-page="queryForm.pageNum"
        v-model:page-size="queryForm.pageSize"
        @current-change="handleQuery"
        @size-change="handleQuery"
      />
    </div>

    <!-- 添加弹窗 -->
    <el-dialog title="添加分类" v-model="addDialogVisible" width="400px">
      <el-form :model="addForm" label-width="80px">
        <el-form-item label="分类名">
          <el-input v-model="addForm.name" placeholder="请输入分类名" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="addDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="addSort">确定</el-button>
      </template>
    </el-dialog>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import axios from "axios";
import { Plus } from "@element-plus/icons-vue";
import { deleteSort } from "../../api/sortapi";

// 查询条件
const queryForm = reactive({
  name: "",
  pageNum: 1,
  pageSize: 10,
});

const tableData = ref([]);
const total = ref(0);

const addDialogVisible = ref(false);
const editDialogVisible = ref(false);

// 添加表单
const addForm = reactive({
  name: "",
});



// 查询函数
const handleQuery = () => {
  axios
    .get("http://localhost:8088/scenicSort/list", { params: queryForm })
    .then((res) => {
      if (res.data.code === 200) {
        const page = res.data.result;
        tableData.value = page.records || [];
        total.value = page.total || 0;
      } else {
        ElMessage.error(res.data.msg || "查询失败");
      }
    })
    .catch(() => {
      ElMessage.error("请求失败");
    });
};

// 打开添加弹窗
const showAddDialog = () => {
  addForm.name = "";
  addDialogVisible.value = true;
};

// 添加分类
const addSort = () => {
  if (!addForm.name.trim()) {
    ElMessage.warning("分类名不能为空");
    return;
  }
  axios
    .post("http://localhost:8088/scenicSort/addSort", addForm)
    .then((res) => {
      if (res.data.code === 200) {
        ElMessage.success("添加成功");
        addDialogVisible.value = false;
        handleQuery();
      } else {
        ElMessage.error(res.data.msg || "添加失败");
      }
    })
    .catch(() => {
      ElMessage.error("请求失败");
    });
};


// 删除分类
const deleteSingleSort = (id) => {
  ElMessageBox.confirm("确定删除该分类吗？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      deleteSort([id])
  .then((res) => {
    if (res.code === 200) {
      ElMessage.success(res.msg || "删除成功");
      handleQuery();
    } else {
      ElMessage.error(res.msg || "删除失败");
    }
  })
  .catch(() => {
    ElMessage.error("请求失败");
  });
    })
    .catch(() => {
      ElMessage.info("已取消删除");
    });
};

// 自定义序号方法
const indexMethod = (index) => {
  return (queryForm.pageNum - 1) * queryForm.pageSize + index + 1;
};

// 初始化加载
onMounted(() => {
  handleQuery();
});
</script>

<style scoped>
.form-bar {
  display: flex;
}
.form-right {
  margin-left: auto;
}
.main-table {
  margin-top: 10px;
}
.el-dialog {
  border-radius: 10px;
}
.el-dialog__header {
  background-color: #f7f9fb;
  border-bottom: 1px solid #ebeef5;
}
.el-dialog__footer {
  border-top: 1px solid #ebeef5;
}
/* 新增序号列样式 */
.serial-number-col .cell {
  font-size: 18px;
  font-weight: bold;
}
</style>
