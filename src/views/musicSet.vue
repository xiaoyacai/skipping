<template>
  <div class="main">
    <div class="titlebox">
      <div>1</div>
      <div>背景音乐设置</div>
      <div></div>
    </div>
    <!-- 上传音乐 -->
    <div class="uploadbox">
      <el-upload
        class="upload-demo"
        action="#"
        :on-preview="handlePreview"
        :on-remove="handleRemove"
        :before-remove="beforeRemove"
        multiple
        :limit="3"
        :on-exceed="handleExceed"
        :file-list="fileList"
      >
        <el-button size="small" type="primary">点击上传</el-button>
        <div slot="tip" class="el-upload__tip">
          只能上传jpg/png文件，且不超过500kb
        </div>
      </el-upload>
    </div>
    <div class="tablebox">
      <el-table
        :data="List"
        border
        style="width: 100%"
        max-height="540"
        class="table-style"
      >
        <el-table-column type="index" label="序号" width="50" align="center">
        </el-table-column>
        <el-table-column prop="name" label="名称" align="center">
        </el-table-column>
        <el-table-column prop="time" label="时长" align="center">
        </el-table-column>
        <el-table-column prop="address" label="操作" align="center">
          <template v-slot="{ row }">
            <el-button type="primary" @click="select(row)">主要按钮</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      fileList: [],
      List: [
        {
          name: "Morning Energy",
          time: "03:17",
        },
        {
          name: "Morning Energy",
          time: "03:17",
        },
        {
          name: "Morning Energy",
          time: "03:17",
        },
        {
          name: "Morning Energy",
          time: "03:17",
        },
        {
          name: "Morning Energy",
          time: "03:17",
        },
      ],
    };
  },
  methods: {
    select(row) {},
    handleRemove(file, fileList) {
      console.log(file, fileList);
    },
    handlePreview(file) {
      console.log(file);
    },
    handleExceed(files, fileList) {
      this.$message.warning(
        `当前限制选择 3 个文件，本次选择了 ${files.length} 个文件，共选择了 ${
          files.length + fileList.length
        } 个文件`
      );
    },
    beforeRemove(file, fileList) {
      return this.$confirm(`确定移除 ${file.name}?`);
    },
  },
};
</script>
<style scoped>
::v-deep .el-table th {
  background-color: transparent;
  /* color: white; */
}
.el-table td,
.el-table th.is-leaf {
  text-align: center;
  font-size: 20px;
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
  /* color: white; */
}
/* 修改悬停颜色 （子代选择器）*/
.table-style >>> .el-table__body tr:hover > td {
  /* background-color: #a82d2d!important; */
}
</style>

<style lang="scss" scoped>
.main {
  width: 100%;
  height: 100%;
  // background-color: aqua;
  font-size: 20px;
}
.titlebox {
  width: 100%;
  height: 80px;
  line-height: 80px;
  border: 1px solid #999;
  font-size: 20px;
  display: flex;
  justify-content: space-between;
  box-sizing: border-box;
  padding: 0 40px;
}
.uploadbox {
  width: 86%;
  margin: 0 auto;
  margin-top: 30px;
}
.tablebox {
  width: 86%;
  margin: 0 auto;
}
</style>