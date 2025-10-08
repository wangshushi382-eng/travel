<template>
  <div class="container">
    <!-- 查询表单 -->
    <div class="form-header" style="padding: 10px 0;">
      <div class="form-bar">
        <el-form :inline="true" class="form-left">
          <el-form-item style="width: 200px; margin-right: 5px;">
            <el-input v-model="queryForm.name" placeholder="景点名称" clearable />
          </el-form-item>
          <el-form-item style="width: 200px; margin-right: 5px;">
            <el-input v-model="queryForm.categoryId" placeholder="分类名称" clearable />
          </el-form-item>
          <el-form-item style="width: 200px; margin-right: 5px;">
            <el-select v-model="queryForm.status" placeholder="选择状态" clearable>
              <el-option label="上架" value="1" />
              <el-option label="下架" value="0" />
            </el-select>
          </el-form-item>

          <!-- 模糊查询：景点管理员 -->
          <el-form-item style="width: 200px; margin-right: 5px;">
            <el-input v-model="queryForm.supplierName" placeholder="景点管理员" clearable />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="queryScenicList">查询</el-button>
          </el-form-item>
        </el-form>
        <div class="form-right">
          <el-button type="success" @click="openAddDialog">
            <el-icon style="vertical-align: middle; margin-right: 4px;">
              <Plus />
            </el-icon>
            添加景点
          </el-button>
        </div>
      </div>
    </div>

    <!-- 表格数据 -->
    <div class="main-table">
      <el-table :data="tableData" stripe size="small" border style="width: 100%" @sort-change="handleSortChange">
        <el-table-column align="center" label="封面" width="120">
          <template #default="scope">
            <el-image
              :src="scope.row.coverImage"
              fit="cover"
              style="width: 80px; height: 60px; border-radius: 6px;"
            />
          </template>
        </el-table-column>

        <el-table-column align="center" prop="name" label="景点名称" width="160" />
        <el-table-column align="center" prop="categoryName" label="分类" width="120" />
        <el-table-column align="center" prop="supplierName" label="景点管理员" width="140" />
        <el-table-column align="center" prop="location" label="所在地" width="160" />
        <el-table-column align="center" prop="favoriteCount" label="收藏数" width="100" sortable="custom"/>
        <el-table-column align="center" prop="viewCount" label="浏览量" width="100" sortable="custom"/>

        <el-table-column align="center" prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag
              :type="scope.row.status ? 'success' : 'danger'"
              style="width: 60px; text-align: center;"
            >
              {{ scope.row.status ? "上架" : "下架" }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column align="center" prop="createTime" label="创建时间" width="180" />

        <el-table-column align="center" fixed="right" label="操作" width="240">
  <template #default="scope">
    <el-button link type="primary" size="small" @click="editScenic(scope.row)">
      编辑
    </el-button>
    <el-button link type="success" size="small" @click="showDetails(scope.row)">
      详情
    </el-button>
    <el-button link type="danger" size="small" @click="deleteScenic(scope.row)">
      删除
    </el-button>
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
        v-model:current-page="queryForm.pageNo"
        v-model:page-size="queryForm.pageSize"
        @current-change="query"
        @size-change="query"
      />
    </div>

    <!-- 详情弹窗 -->
    <el-dialog title="景点详情" v-model="dialogVisible" width="600px">
      <el-descriptions :column="1" border>
        <el-descriptions-item label="景点名称">{{ currentScenic.name }}</el-descriptions-item>
        <el-descriptions-item label="分类">{{ currentScenic.categoryName }}</el-descriptions-item>
        <el-descriptions-item label="管理员">{{ currentScenic.supplierName }}</el-descriptions-item>
        <el-descriptions-item label="所在地">{{ currentScenic.location }}</el-descriptions-item>
        <el-descriptions-item label="收藏数">{{ currentScenic.favoriteCount }}</el-descriptions-item>
        <el-descriptions-item label="浏览量">{{ currentScenic.viewCount }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag type="success" v-if="currentScenic.status">上架</el-tag>
          <el-tag type="danger" v-else>下架</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentScenic.createTime }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="dialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- 编辑弹窗 -->
    <el-dialog title="编辑景点" v-model="editDialogVisible" width="600px">
      <el-form :model="editForm" label-width="100px">
        <el-form-item label="封面图片">
  <el-upload
    class="avatar-uploader"
    action=""
    :auto-upload="false"
    :file-list="coverFileList"
    :on-change="handleCoverUpload"
    :show-file-list="false"
  >
    <el-image
      v-if="editForm.coverImage"
      :src="editForm.coverImage"
      style="width: 178px; height: 178px; border: 2px solid #dcdfe6; border-radius: 6px;"
    />
    <div
      v-else
      style="width: 178px; height: 178px; border: 2px dashed #dcdfe6; display:flex; justify-content:center; align-items:center; border-radius: 6px; color: #8c939d;"
    >
      上传封面
    </div>
  </el-upload>
</el-form-item>

        <el-form-item label="景点名称">
          <el-input v-model="editForm.name" />
        </el-form-item>
        <el-form-item label="分类名称">
          <el-input v-model="editForm.categoryName" placeholder="输入分类名称（例如：自然景观）" />
        </el-form-item>
        <el-form-item label="管理员昵称">
          <el-input v-model="editForm.supplierNickname" placeholder="输入管理员昵称（例如：王小明）" />
        </el-form-item>
        <el-form-item label="所在地">
          <el-input v-model="editForm.location" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="editForm.status" placeholder="选择状态">
            <el-option label="上架" :value="1" />
            <el-option label="下架" :value="0" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitEdit">保存</el-button>
      </template>
    </el-dialog>

    <!-- 添加弹窗 -->
    <el-dialog title="添加景点" v-model="addDialogVisible" width="600px">
      <el-form :model="addForm" label-width="100px">
        <el-form-item label="封面图片">
  <el-upload
    class="avatar-uploader"
    action=""                  
    :auto-upload="false"
    :file-list="coverFileList"
    :on-change="handleCoverUpload"
    :show-file-list="false"
  >
    <el-image
      v-if="addForm.coverImage"
      :src="addForm.coverImage"
      style="width: 178px; height: 178px; border: 2px solid #dcdfe6; border-radius: 6px;"
    />
    <div
      v-else
      style="width: 178px; height: 178px; border: 2px dashed #dcdfe6; display:flex; justify-content:center; align-items:center; border-radius: 6px; color: #8c939d;"
    >
      上传封面
    </div>
  </el-upload>
</el-form-item>
        <el-form-item label="景点名称">
          <el-input v-model="addForm.name" placeholder="请输入景点名称" />
        </el-form-item>
        <el-form-item label="分类名称">
          <el-input v-model="addForm.categoryName" placeholder="输入分类名称（例如：自然景观）" />
        </el-form-item>
        <el-form-item label="管理员昵称">
          <el-input v-model="addForm.supplierNickname" placeholder="输入管理员昵称（例如：王小明）" />
        </el-form-item>
        <el-form-item label="所在地">
          <el-input v-model="addForm.location" placeholder="输入景点地址（例如：广西河池）" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="addForm.status" placeholder="选择状态">
            <el-option label="上架" :value="1" />
            <el-option label="下架" :value="0" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="addDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitAdd">添加</el-button>
      </template>
    </el-dialog>
  </div>
</template>


<script setup>
import { ref, reactive, onMounted } from "vue";
import axios from "axios";
import { ElMessage,ElMessageBox } from "element-plus";
import { upload } from "../../api/commomapi";
import { Plus } from "@element-plus/icons-vue";

// 查询条件
const queryForm = reactive({
  name: "",
  categoryId: "",
  status: "",
  supplierName: "",
  pageNo: 1,
  pageSize: 10,
  orderField: "",
  orderType: "",
});

let tableData = ref([]);
let total = ref(0);
let currentScenic = reactive({});
let dialogVisible = ref(false);

let coverFileList = ref([]);


// 编辑弹窗
let editDialogVisible = ref(false);
let editForm = reactive({
  id: "",
  name: "",
  categoryName: "",
  coverImage: "",
  supplierNickname: "",
  location: "",
  status: 1,
});

// 添加弹窗
let addDialogVisible = ref(false);
let addForm = reactive({
  name: "",
  categoryName: "",
  coverImage: "",
  supplierNickname: "",
  location: "",
  status: 1,
});

onMounted(() => {
  query();
});

// 查询按钮
const queryScenicList = () => {
  queryForm.pageNo = 1;
  query();
};

// 查询分页接口
const query = () => {
  axios
    .post("http://localhost:8088/scenic/list", queryForm)
    .then((res) => {
      if (res.data.code === 200 && res.data.result) {
        tableData.value = res.data.result.records || [];
        total.value = res.data.result.total || 0;
      } else {
        tableData.value = [];
        total.value = 0;
      }
    })
    .catch(() => {
      ElMessage.error("查询失败，请重试");
      tableData.value = [];
    });
};

// 打开添加弹窗
const openAddDialog = () => {
  Object.assign(addForm, {
    name: "",
    categoryName: "",
    coverImage: "",
    supplierNickname: "",
    location: "",
    status: 1,
  });
  addDialogVisible.value = true;
};

// 提交添加
const submitAdd = () => {
  axios
    .post("http://localhost:8088/scenic/add", addForm)
    .then((res) => {
      if (res.data.code === 200) {
        ElMessage.success("添加成功");
        addDialogVisible.value = false;
        query();
      } else {
        ElMessage.error(res.data.msg || "添加失败");
      }
    })
    .catch(() => {
      ElMessage.error("请求失败，请重试");
    });
};

// 删除景点
const deleteScenic = (row) => {
  ElMessageBox.confirm(
    `确定要删除景点【${row.name}】吗？`,
    "提示",
    {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    }
  )
    .then(() => {
      axios
        .post("http://localhost:8088/scenic/delete", null, {
          params: { id: row.id }, // 传递 id
        })
        .then((res) => {
          if (res.data.code === 200) {
            ElMessage.success("删除成功");
            query(); // 刷新列表
          } else {
            ElMessage.error(res.data.msg || "删除失败");
          }
        })
        .catch(() => {
          ElMessage.error("请求失败，请重试");
        });
    })
    .catch(() => {
      // 取消删除
    });
};

// 编辑弹窗
const editScenic = (row) => {
  editForm.id = row.id;
  editForm.name = row.name;
  editForm.categoryName = row.categoryName;
  editForm.coverImage = row.coverImage;
  editForm.supplierNickname = row.supplierName;
  editForm.location = row.location;
  editForm.status = row.status;
  editDialogVisible.value = true;
};

// 提交更新
const submitEdit = () => {
  axios
    .put("http://localhost:8088/scenic/update", editForm)
    .then((res) => {
      if (res.data.code === 200) {
        ElMessage.success("更新成功");
        editDialogVisible.value = false;
        query();
      } else {
        ElMessage.error(res.data.msg || "更新失败");
      }
    })
    .catch(() => {
      ElMessage.error("请求失败，请重试");
    });
};

// 查看详情
const showDetails = (scenic) => {
  Object.assign(currentScenic, scenic);
  dialogVisible.value = true;
};

// 排序
const handleSortChange = ({ prop, order }) => {
  queryForm.orderField = order ? prop : "";
  queryForm.orderType = order === "ascending" ? "asc" : "desc";
  query();
};

// 上传处理函数
const handleCoverUpload = (file) => {
  const form = new FormData();
  form.append("file", file.raw);
  upload(form)
    .then((res) => {
      if (res.code === 200) {
        // 同步到添加或编辑表单
        if (addDialogVisible.value) {
          addForm.coverImage = res.msg;
        }
        if (editDialogVisible.value) {
          editForm.coverImage = res.msg;
        }
        ElMessage.success("上传成功");
      } else {
        ElMessage.error(res.msg || "上传失败");
      }
    })
    .catch(() => {
      ElMessage.error("上传失败，请重试");
    });
};

</script>


<style scoped>
.form-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.form-right {
  display: flex;
  align-items: center;
}

.main-table {
  margin-top: 10px;
}

.el-table {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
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
</style>
