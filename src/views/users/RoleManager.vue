<template>
  <div class="container">
   <!-- 查询表单 -->
<div class="form-header" style="padding: 10px 0;">
  <div class="form-bar">
    <el-form :inline="true" class="form-left">
      <el-form-item style="width: 200px; margin-right: 5px;">
        <el-input v-model="formData.username" placeholder="用户名" clearable />
      </el-form-item>

      <el-form-item style="width: 200px; margin-right: 5px;">
        <el-input v-model="formData.nickname" placeholder="昵称" clearable />
      </el-form-item>

      <el-form-item style="width: 200px; margin-right: 5px;">
        <el-select v-model="formData.status" placeholder="选择状态" clearable style="width: 200px;">
          <el-option label="启用" value="1" />
          <el-option label="禁用" value="0" />
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="queryUserList">查询</el-button>
      </el-form-item>
    </el-form>

    <!-- ✅ 右侧添加按钮 -->
    <div class="form-right">
      <el-button type="success" @click="showAddDialog">
        <el-icon><Plus /></el-icon> 添加用户
      </el-button>
    </div>
  </div>
</div>

    <!-- 表格数据 -->
    <div class="main-table">
      <el-table
        :data="tableData"
        stripe
        size="small"
        border
        style="width: 100%"
      >
        <el-table-column align="center" label="头像" width="100">
  <template #default="scope">
    <el-avatar
      :src="scope.row.avatar"
      :size="50"
      :style="{ border: '2px solid #dcdfe6' }"
    >
      <User />
    </el-avatar>
  </template>
</el-table-column>

        <el-table-column align="center" prop="username" label="用户名" width="120" />
        <el-table-column align="center" prop="nickname" label="昵称" width="120" />
        <el-table-column align="center" prop="email" label="邮箱" width="200" />
        <el-table-column align="center" prop="phone" label="手机号" width="150" />
        <el-table-column align="center" prop="role" label="角色" width="120">
          <template #default="scope">
            {{ getRoleLabel(scope.row.role) }}
          </template>
        </el-table-column>
        <el-table-column align="center" prop="balance" label="余额" width="100" />
        <el-table-column align="center" prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag
              :type="scope.row.status ? 'success' : 'danger'"
              style="width: 60px; text-align: center;"
            >
              {{ scope.row.status ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column align="center" prop="createTime" label="创建时间" width="150" />
        <el-table-column align="center" prop="updateTime" label="更新时间" width="150" />

        <!-- ✅ 操作列 -->
        <el-table-column align="center" fixed="right" label="操作" width="220">
          <template #default="scope">
            <el-button link type="success" size="small" @click="showDetails(scope.row)">详情</el-button>
            <el-button link type="primary" size="small" @click="editUser(scope.row)">编辑</el-button>
            <el-button link type="danger" size="small" @click="deleteSingleUser(scope.row.id)">删除</el-button>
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
        v-model:current-page="formData.pageNo"
        v-model:page-size="formData.pageSize"
        @current-change="query"
        @size-change="query"
      />
    </div>

    <!-- 详情弹窗 -->
    <el-dialog title="用户详情" v-model="dialogVisible" width="500px">
      <el-descriptions :column="1" border>
        <el-descriptions-item label="用户名">{{ currentUser.username }}</el-descriptions-item>
        <el-descriptions-item label="昵称">{{ currentUser.nickname }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ currentUser.email }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ currentUser.phone }}</el-descriptions-item>
        <el-descriptions-item label="角色">{{ getRoleLabel(currentUser.role) }}</el-descriptions-item>
        <el-descriptions-item label="余额">{{ currentUser.balance }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag type="success" v-if="currentUser.status">启用</el-tag>
          <el-tag type="danger" v-else>禁用</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentUser.createTime }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ currentUser.updateTime }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="dialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- ✅ 编辑用户弹窗 -->
    <el-dialog title="编辑用户" v-model="editDialogVisible" width="500px">
      <el-form :model="editForm" label-width="80px">
        <el-form-item label="用户名">
          <el-input v-model="editForm.username" disabled />
        </el-form-item>

        <el-form-item label="昵称">
          <el-input v-model="editForm.nickname" />
        </el-form-item>

        <el-form-item label="邮箱">
          <el-input v-model="editForm.email" />
        </el-form-item>

        <el-form-item label="手机号">
          <el-input v-model="editForm.phone" />
        </el-form-item>

        <el-form-item label="余额">
            <el-input v-model="editForm.balance" />
        </el-form-item>

        <el-form-item label="头像">
  <el-upload
    action=""
    class="avatar-uploader"
    v-model:file-list="fileList"
    :auto-upload="false"
    :on-change="afterUpload"
    :show-file-list="false"
  >
    <el-avatar
      v-if="editForm.avatar"
      :src="editForm.avatar"
      :size="178"
      :style="{ border: '2px solid #dcdfe6' }"
    />
    <el-avatar
      v-else
      :size="178"
      :style="{ border: '2px dashed #dcdfe6', color: '#8c939d' }"
    >
      <Plus />
    </el-avatar>
  </el-upload>
</el-form-item>

        <el-form-item label="状态">
          <el-switch
            v-model="editForm.status"
            active-text="启用"
            inactive-text="禁用"
            :active-value="1"
            :inactive-value="0"
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="updateUser">保存</el-button>
      </template>
    </el-dialog>

    <!-- ✅ 添加用户弹窗 -->
<el-dialog title="添加用户" v-model="addDialogVisible" width="500px">
  <el-form :model="addForm" label-width="80px">
    <el-form-item label="用户名">
      <el-input v-model="addForm.username" placeholder="请输入用户名" />
    </el-form-item>

    <el-form-item label="密码">
      <el-input v-model="addForm.password" type="password" placeholder="请输入密码" />
    </el-form-item>

    <el-form-item label="昵称">
      <el-input v-model="addForm.nickname" placeholder="请输入昵称" />
    </el-form-item>

    <el-form-item label="邮箱">
      <el-input v-model="addForm.email" placeholder="请输入邮箱" />
    </el-form-item>

    <el-form-item label="手机号">
      <el-input v-model="addForm.phone" placeholder="请输入手机号" />
    </el-form-item>

    <el-form-item label="余额">
      <el-input v-model="addForm.balance" placeholder="请输入余额" />
    </el-form-item>

     <el-form-item label="头像">
  <el-upload
    action=""
    class="avatar-uploader"
    v-model:file-list="fileList"
    :auto-upload="false"
    :on-change="afterUpload"
    :show-file-list="false"
  >
    <el-avatar
      v-if="addForm.avatar"
      :src="addForm.avatar"
      :size="178"
      :style="{ border: '2px solid #dcdfe6' }"
    />
    <el-avatar
      v-else
      :size="178"
      :style="{ border: '2px dashed #dcdfe6', color: '#8c939d' }"
    >
      <Plus />
    </el-avatar>
  </el-upload>
</el-form-item>


  </el-form>

  <template #footer>
    <el-button @click="addDialogVisible = false">取消</el-button>
    <el-button type="primary" @click="addUser">确定</el-button>
  </template>
</el-dialog>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import axios from "axios";
import { avatarEmits, ElMessage, ElMessageBox } from "element-plus";
import { deleteUser } from "../../api/userapi";
import { upload } from "../../api/commomapi";
import { Plus, User } from "@element-plus/icons-vue";

// 角色映射
const roleOptions = [
  { label: "普通用户", value: 0 },
  { label: "系统管理员", value: 1 },
  { label: "景点管理员", value: 2 },
];
const getRoleLabel = (role) => {
  const item = roleOptions.find((r) => r.value === role);
  return item ? item.label : "";
};

// 查询条件
const formData = reactive({
  username: "",
  nickname: "",
  role: "2",
  status: "",
  pageNo: 1,
  pageSize: 10,
});

// 编辑弹窗表单
const editForm = reactive({
  id: "",
  username: "",
  nickname: "",
  email: "",
  phone: "",
  balance: "",
  avatar: "",
  status: 1,
});

// 添加用户弹窗
const addDialogVisible = ref(false);
// 添加用户表单
const addForm = reactive({
  username: "",
  password: "",
  nickname: "",
  avatar:"",
  email: "",
  phone: "",
  role: 0,
  balance: "",
  status: 1,
});
// 打开添加弹窗
const showAddDialog = () => {
  Object.assign(addForm);
  addDialogVisible.value = true;
};
// 提交添加
const addUser = () => {
  axios
    .post("http://localhost:8088/user/addUser", addForm)
    .then((res) => {
      if (res.data.code === 200) {
        ElMessage.success("添加成功");
        addDialogVisible.value = false;
        query(); // 重新加载列表
      } else {
        ElMessage.error(res.data.msg || "添加失败");
      }
    })
    .catch(() => {
      ElMessage.error("请求失败");
    });
};


let fileList = ref([]);
let tableData = ref([]);
let total = ref(0);
let currentUser = reactive({});
const dialogVisible = ref(false);
const editDialogVisible = ref(false);

onMounted(() => {
  query();
});

const queryUserList = () => {
  formData.pageNo = 1;
  query();
};

const query = () => {
  axios
    .post("http://localhost:8088/user/list", formData)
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
      tableData.value = [];
      total.value = 0;
    });
};

// 删除
const deleteSingleUser = (id) => {
  ElMessageBox.confirm("确定要删除该用户吗？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      deleteUser([id])
        .then((res) => {
          if (res.code === 200) {
            ElMessage.success(res.msg || "删除成功");
            query();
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

// 查看详情
const showDetails = (user) => {
  Object.assign(currentUser, user);
  dialogVisible.value = true;
};

// 编辑
const editUser = (user) => {
  Object.assign(editForm, user);
  editDialogVisible.value = true;
};

// 上传头像
const afterUpload = (data) => {
  const form = new FormData();
  form.append("file", data.raw);
  upload(form)
    .then((res) => {
      if (res.code === 200) {
        editForm.avatar = res.msg; // ✅ 使用返回的URL
        addForm.avatar = res.msg;
        ElMessage.success("上传成功");
      } else {
        ElMessage.error(res.msg || "上传失败");
      }
    })
    .catch(() => {
      ElMessage.error("上传失败，请重试");
    });
};

// 更新用户
const updateUser = () => {
  axios
    .post("http://localhost:8088/user/update", editForm)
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
      ElMessage.error("请求失败");
    });
};
</script>

<style scoped>
.form-bar {
  display: flex;
}

.form-right {
  margin-left: auto;
}


.el-table {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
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

.el-descriptions {
  background: #fafafa;
}


.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}

.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>
