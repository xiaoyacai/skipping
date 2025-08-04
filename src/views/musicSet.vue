<template>
  <div class="main">
    <!-- 添加 Loading 组件 -->
    <Loading v-if="loading" :language="0" />

    <div class="mainbox">
      <div class="logbox"></div>
      <div class="titlebox">
        <div class="headbox"></div>
      </div>
      <div class="listbox">
        <div class="list1" @click="back"></div>
        <!-- <div class="list2"></div> -->
      </div>
      <div v-show="!loading">
        <!-- 上传音乐 -->
        <div class="uploadbox">
          <el-upload
            class="custom-upload"
            action="#"
            :on-change="change"
            :on-preview="handlePreview"
            :on-remove="handleRemove"
            :before-remove="beforeRemove"
            multiple
            :limit="1"
            :auto-upload="false"
            :on-exceed="handleExceed"
            :file-list="fileList"
          >
            <!-- <el-button size="small" type="primary">点击上传</el-button> -->
            <div class="operatebox">点击上传</div>
            <div slot="tip" class="el-upload__tip">只能上传mp3文件，且不超过500kb</div>
          </el-upload>
        </div>
        <div class="tablecontainer">
          <el-table :data="List" border style="width: 100%" max-height="540" class="table-style">
            <el-table-column type="index" label="序号" width="100" align="center"></el-table-column>
            <el-table-column prop="filename" label="名称" align="center"></el-table-column>
            <el-table-column prop="longTime" label="时长" align="center"></el-table-column>
            <el-table-column prop="address" label="操作" align="center">
              <template v-slot="{ row }">
                <div class="box1" v-if="row.status == 0" @click="select1(row)">选择</div>
                <div class="box2" v-if="row.status == 1">已选择</div>
                <!-- <div class="remove" @click="remove(row)"></div> -->
                <!-- <el-button type="primary" @click="select(row)">主要按钮</el-button> -->
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getUpload, getMusicList, selectMusic } from "../api/index";
// 导入 Loading 组件
import Loading from "../components/Loading";

export default {
  components: {
    // 注册 Loading 组件
    Loading,
  },
  data() {
    return {
      // 添加 loading 控制变量
      loading: false,
      fileList: [],
      List: [],
    };
  },
  mounted() {
    this.getList();
  },
  methods: {
    // 移除
    handleRemove(file, fileList) {
      console.log(file, fileList);
    },
    handlePreview(file) {
      console.log(file);
    },
    handleExceed(files, fileList) {
      this.$message.warning(`当前限制选择 1 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`);
    },
    beforeRemove(file, fileList) {
      return this.$confirm(`确定移除 ${file.name}?`);
    },
    // 获取音乐列表
    async getList() {
      // 开始加载数据时显示 loading
      this.loading = true;
      try {
        let res = await getMusicList();

        let arr = res.data.data;
        for (let i = 0; i < arr.length; i++) {
          let longTime = this.formatSecondsAsMMSS(arr[i].long);
          arr[i].longTime = longTime;
        }
        this.List = arr;
      } catch (error) {
        console.error(error);
      } finally {
        // 数据加载完成后隐藏 loading
        this.loading = false;
      }
    },
    formatSecondsAsMMSS(seconds) {
      // 计算分钟和秒
      const minutes = Math.floor(seconds / 60); // 计算分钟
      const remainingSeconds = seconds % 60; // 计算剩余秒数

      // 将分钟和秒转换为字符串，并确保它们都是两位数
      const minutesStr = minutes.toString().padStart(2, "0");
      const secondsStr = remainingSeconds.toString().padStart(2, "0");

      // 返回格式化的字符串
      return `${minutesStr}:${secondsStr}`;
    },
    // 选择
    async select1(row) {
      // 先把所有行的 status 设为 0
      this.List.forEach(item => {
        this.$set(item, "status", 0);
      });
      // 当前行设为 1
      this.$set(row, "status", 1);

      // 记录当前行，防止接口慢时用户又点了别的
      const currentId = row.id;

      let res = await selectMusic({ id: row.id });
      console.log(res, "选择背景音乐");

      if (res.result == 1) {
        this.$message({
          message: res.message,
          type: "success",
          customClass: "warning-message",
        });
        // 不刷新列表，保持当前视觉
      } else {
        // 只恢复当前行的按钮状态（如果此时还是当前行）
        const currentRow = this.List.find(item => item.id === currentId);
        if (currentRow) {
          this.$set(currentRow, "status", 0);
        }
        this.$message({
          message: res.message,
          type: "error",
          customClass: "warning-message",
        });
      }
    },

    // 上传文件时触发
    async change(file, fileList) {
      // 上传文件时也显示 loading
      this.loading = true;
      try {
        let res = await getUpload({
          file: file.raw,
        });
        console.log(res, "上传mp3");
        if (res.result == 1) {
          // this.$message.success(res.message)
          this.$message({
            message: res.message,
            type: "success",
            customClass: "warning-message",
          });
          await this.getList();
        } else {
          // this.$message.error(res.message);
          this.$message({
            message: res.message,
            type: "error",
            customClass: "warning-message",
          });
        }
      } catch (error) {
        console.error(error);
      } finally {
        this.fileList = [];
        // 上传完成后隐藏 loading
        this.loading = false;
      }
    },
    back() {
      this.$router.go(-1);
    },
  },
};
</script>

<style>
.tablecontainer .el-table .el-table__row {
  border-bottom: 1px solid white !important;
}
.tablecontainer .el-table .el-table__body tr.el-table__row {
  border-bottom: 1px solid white;
}

.tablecontainer .el-table .el-table__body td {
  border-bottom: 1px solid white;
}
.tablecontainer .el-table__row > td {
  border: 1px solid white;
}
</style>
<style lang="scss">
.custom-message .el-message__icon {
  width: 10px; /* 调整图标的宽度 */
  height: 10px; /* 调整图标的高度 */
}
.warning-message {
  font-size: 16px;
  .el-message__content {
    color: #555;
  }
  .el-message__icon {
    font-size: 24px;
  }
}
</style>
<style>
/* 自定义上传文件列表的样式 */
.custom-upload .el-upload-list__item-name {
  color: white;
  font-size: 18px;
}
</style>
<style scoped>
::v-deep .el-table th {
  background-color: transparent;
  color: white;
  font-size: 18px;
}
.el-table td,
.el-table th.is-leaf {
  text-align: center;
  font-size: 18px;
}
.el-table .cell {
  height: 70px;
  line-height: 70px;
}
.el-table th > .cell {
  text-align: center;
  font-size: 20px;
  height: 48px;
  line-height: 48px;
}
::v-deep .el-table,
.el-table__expanded-cell {
  background-color: transparent !important;
  /* color: white; */
}
::v-deep .el-table tr {
  background-color: transparent !important;
  color: white;
}
/* 修改悬停颜色 （子代选择器）*/
.table-style >>> .el-table__body tr:hover > td {
  background-color: transparent !important;
}
.box1,
.box2 {
  cursor: pointer;
}
.box1 *,
.box2 * {
  cursor: pointer;
}
</style>

<style lang="scss" scoped>
.main {
  width: 100%;
  height: 100%;
  // background-color: aqua;
  font-size: 20px;
  overflow-y: hidden;
  background: url("../assets/PC-beijing.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.mainbox {
  width: 100%;
  height: 100%;
  font-size: 20px;
  overflow-y: auto;
  color: white;
  position: relative;
}
.titlebox {
  width: 100%;
  height: 120px;
  display: flex;
  // justify-content: space-between;
  box-sizing: border-box;
  padding: 0 40px;
  background: url("../assets/installTitle.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.logbox {
  width: 220px;
  height: 60px;
  display: flex;
  float: right;
  position: absolute;
  top: 20px;
  left: 20px;
  background: url("../assets/PC-logo.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.headbox {
  width: 550px;
  height: 70px;
  background: url("../assets/musicicon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  // background-color: aqua;
  margin: 0 auto;
  margin-top: 20px;
}
.listbox {
  width: 160px;
  height: 55px;
  // background-color: aqua;
  display: flex;
  justify-content: space-between;
  float: right;
  position: absolute;
  top: 30px;
  right: 30px;
}
.list1 {
  width: 60px;
  height: 45px;
  background: url("../assets/PC-icon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.list1:hover {
  width: 60px;
  height: 45px;
  background: url("../assets/PC-icon2.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.list2 {
  width: 60px;
  height: 45px;
  background: url("../assets/PC-icon6.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.list2:hover {
  width: 60px;
  height: 45px;
  background: url("../assets/PC-icon5.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.operatebox {
  width: 120px;
  height: 45px;
  line-height: 40px;
  text-align: center;
  font-size: 18px;
  background: url("../assets/overallIcon2.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.el-upload__tip {
  font-size: 22px;
  color: rgb(250, 208, 11);
  margin: 10px 0;
}
.uploadbox {
  width: 86%;
  margin: 0 auto;
  margin-top: 30px;
}
.tablecontainer {
  width: 86%;
  margin: 0 auto;
}
.box1 {
  width: 120px;
  height: 45px;
  line-height: 40px;
  text-align: center;
  font-size: 18px;
  background: url("../assets/installicon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin: 0 auto;
}
.box2 {
  width: 120px;
  height: 45px;
  line-height: 40px;
  text-align: center;
  font-size: 18px;
  background: url("../assets/overallIcon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin: 0 auto;
}
</style>