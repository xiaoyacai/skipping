<template>
  <div class="main">
    <div class="mainbox">
      <div class="logbox"></div>
    <div class="titlebox">
      <div class="headbox"></div>
    </div>
    <div class="listbox">
      <div class="list1"></div>
      <!-- <div class="list2"></div> -->
    </div>
    <!-- 上传音乐 -->
    <div class="uploadbox">
      <el-upload
        class="custom-upload"
        action="#"
        :on-preview="handlePreview"
        :on-remove="handleRemove"
        :before-remove="beforeRemove"
        multiple
        :limit="3"
        :on-exceed="handleExceed"
        :file-list="fileList"
      >
        <!-- <el-button size="small" type="primary">点击上传</el-button> -->
        <div class="operatebox">点击上传</div>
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
        <el-table-column type="index" label="序号" width="100" align="center">
        </el-table-column>
        <el-table-column prop="name" label="名称" align="center">
        </el-table-column>
        <el-table-column prop="time" label="时长" align="center">
        </el-table-column>
        <el-table-column prop="address" label="操作" align="center">
          <template v-slot="{ row }">
            <div class="box1"  @click="select(row)">选择</div>
            <!-- <el-button type="primary" @click="select(row)">主要按钮</el-button> -->
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      // fileList: [],
      fileList: [{name: 'food.jpeg', url: 'https://fuss10.elemecdn.com/3/63/4e7f3a15429bfda99bce42a18cdd1jpeg.jpeg?imageMogr2/thumbnail/360x360/format/webp/quality/100'}, {name: 'food2.jpeg', url: 'https://fuss10.elemecdn.com/3/63/4e7f3a15429bfda99bce42a18cdd1jpeg.jpeg?imageMogr2/thumbnail/360x360/format/webp/quality/100'}],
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
  background-color: transparent!important;
}
</style>

<style lang="scss" scoped>
.main {
  width: 100%;
  height: 100%;
  // background-color: aqua;
  font-size: 20px;
  overflow-y: hidden;
  background: url('../assets/PC-beijing.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.mainbox{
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
  background: url('../assets/installTitle.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.logbox{
  width: 220px;
  height: 60px;
  display: flex;
  float: right;
  position: absolute;
  top: 20px;
  left: 20px;
  background: url('../assets/PC-logo.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.headbox{
  width:550px;
  height: 70px;
  background: url('../assets/musicicon1.png');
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
.list1{
  width:60px;
  height: 45px;
  background: url('../assets/PC-icon1.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.list1:hover{
  width:60px;
  height: 45px;
  background: url('../assets/PC-icon2.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.list2{
  width:60px;
  height: 45px;
  background: url('../assets/PC-icon6.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.list2:hover{
  width:60px;
  height: 45px;
  background: url('../assets/PC-icon5.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.operatebox{
  width:120px;
  height:45px;
  line-height: 40px;
  text-align: center;
  font-size: 18px;
  background: url('../assets/overallIcon2.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.el-upload__tip{
  font-size: 22px;
  color:rgb(250,208,11);
  margin:10px 0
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
.box1{
  width:120px;
  height:45px;
  line-height: 40px;
  text-align: center;
  font-size: 18px;
  background: url('../assets/installicon1.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin: 0 auto;
}
.box2{
  width:120px;
  height:45px;
  line-height: 40px;
  text-align: center;
  font-size: 18px;
  background: url('../assets/overallIcon1.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin: 0 auto;
}
</style>