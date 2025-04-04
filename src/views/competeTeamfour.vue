<template>
  <div class="main">
    <div class="logbox"></div>

    <div class="titlebox">
      <div class="headbox"></div>
    </div>

    <div class="listbox">
      <!-- <div class="list1" @click="goReturn"></div> -->
      <!-- <div class="list2"></div> -->
    </div>
    <!--  -->
    <div class="contentbox">
      <div class="operatebox">
        <div>
          <el-select
            v-model="groupValue"
            placeholder="请选择"
            style="margin-right: 18px"
            @change="changeGroup"
          >
            <el-option
              v-for="item in groupList"
              :key="item.value"
              :label="item.value"
              :value="item.value"
            >
            </el-option>
          </el-select>
          <el-select
            v-model="numberValue"
            placeholder="请选择"
            @change="changeNumber"
          >
            <el-option
              v-for="item in numberList"
              :key="item.value"
              :label="item.value"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </div>
        <div style="display: flex">
          <div class="buttonbox">{{ $store.state.language == 1?'Export':'导出信息' }}</div>
          <div class="uploadbox">
            <el-upload
              class="custom-upload"
              action="#"
              :on-change="change"
              :auto-upload="false"
              ><div class="buttonbox">{{ $store.state.language == 1?'Import':'导入信息' }}</div>
            </el-upload>
          </div>
          <div class="buttonbox" @click="goTo">{{ $store.state.language == 1?'Enter':'进入比赛' }}</div>
        </div>
      </div>
      <!-- 表格 -->
      <div class="tablebox" v-if="$store.state.language != 1">
        <el-table
          class="table-style"
          ref="multipleTable"
          :data="tableData"
          row-key="id"
          tooltip-effect="dark"
          default-expand-all
          style="width: 100%"
          height="95%"
          @selection-change="handleSelectionChange"
          @scroll="handleScroll"
          :header-cell-style="headerCellStyle"
          :cell-style="cellStyle"
          :row-class-name="tableRowClassName"
        >
          <el-table-column type="selection" width="55">
            <!-- <template v-slot="{ row }">
              <span v-if="row.children" class="checkCell">1</span>
              <span v-else class="myCell">2</span> 
            </template>  -->
          </el-table-column>
          <el-table-column
            label="场次"
            prop="number"
            align="center"
          ></el-table-column>
          <el-table-column
            label="项目"
            prop="project"
            align="center"
          ></el-table-column>
          <el-table-column label="组别" prop="group" align="center">
          </el-table-column>
          <el-table-column
            label="选手1"
            prop="player1"
            align="center"
          ></el-table-column>
          <!-- <el-table-column label="队名1" prop="name1" align="center"></el-table-column> -->
          <el-table-column
            label="成绩"
            prop="score1"
            align="center"
          ></el-table-column>
          <el-table-column
            label="选手2"
            prop="player2"
            align="center"
          ></el-table-column>
          <!-- <el-table-column label="队名2" prop="name2" align="center"></el-table-column> -->
          <el-table-column
            label="成绩"
            prop="score2"
            align="center"
          ></el-table-column>
          <el-table-column
            label="选手3"
            prop="player3"
            align="center"
          ></el-table-column>
          <!-- <el-table-column label="队名3" prop="name3" align="center"></el-table-column> -->
          <el-table-column
            label="成绩"
            prop="score3"
            align="center"
          ></el-table-column>
          <el-table-column
            label="选手4"
            prop="player4"
            align="center"
          ></el-table-column>
          <!-- <el-table-column label="队名4" prop="name4" align="center"></el-table-column> -->
          <el-table-column
            label="成绩"
            prop="score4"
            align="center"
          ></el-table-column>
        </el-table>
      </div>
      <div class="tablebox" v-if="$store.state.language == 1">
        <el-table
          class="table-style"
          ref="multipleTable"
          :data="tableData"
          row-key="id"
          tooltip-effect="dark"
          default-expand-all
          style="width: 100%"
          height="95%"
          @selection-change="handleSelectionChange"
          @scroll="handleScroll"
          :header-cell-style="headerCellStyle"
          :cell-style="cellStyle"
          :row-class-name="tableRowClassName"
        >
          <el-table-column type="selection" width="55">
            <!-- <template v-slot="{ row }">
              <span v-if="row.children" class="checkCell">1</span>
              <span v-else class="myCell">2</span> 
            </template>  -->
          </el-table-column>
          <el-table-column
            label="Session"
            prop="number"
            align="center"
          ></el-table-column>
          <el-table-column
            label="Project"
            prop="project"
            align="center"
          ></el-table-column>
          <el-table-column label="group" prop="group" align="center">
          </el-table-column>
          <el-table-column
            label="player1"
            prop="player1"
            align="center"
          ></el-table-column>
          <!-- <el-table-column label="队名1" prop="name1" align="center"></el-table-column> -->
          <el-table-column
            label="score1"
            prop="score1"
            align="center"
          ></el-table-column>
          <el-table-column
            label="player2"
            prop="player2"
            align="center"
          ></el-table-column>
          <!-- <el-table-column label="队名2" prop="name2" align="center"></el-table-column> -->
          <el-table-column
            label="score2"
            prop="score2"
            align="center"
          ></el-table-column>
          <el-table-column
            label="player3"
            prop="player3"
            align="center"
          ></el-table-column>
          <!-- <el-table-column label="队名3" prop="name3" align="center"></el-table-column> -->
          <el-table-column
            label="score3"
            prop="score3"
            align="center"
          ></el-table-column>
          <el-table-column
            label="player4"
            prop="player4"
            align="center"
          ></el-table-column>
          <!-- <el-table-column label="队名4" prop="name4" align="center"></el-table-column> -->
          <el-table-column
            label="score4"
            prop="score4"
            align="center"
          ></el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>
  
  <script>
import { getGrouplist, leadingIn } from "../api/index";
export default {
  data() {
    return {
      // 组
      groupList: [],
      groupValue: "",
      // 队
      numberList: [],
      numberValue: "",
      multipleSelection: [],
      tableData: [],
      loadingMore: false, // 是否正在加载更多数据
      pageIndex: 1, // 当前页码
      pageSize: 10, // 每页数据量
      total: 100, // 总数据量，根据实际情况获取
      tableData: [],
      AllList: [],
      ids: [],
    };
  },
  mounted() {
    // 表格添加滚动事件
    this.$refs.multipleTable.bodyWrapper.addEventListener(
      "scroll",
      this.handleScroll
    );
    this.AllgetList();
    this.getList();
  },
  methods: {
     // 上传文件
     async change(file) {
      console.log(file, "------");
      let res = await leadingIn({
        file: file.raw,
      });
      if (res.result == 1) {
        // this.$message.success(res.message)
        this.$message({
          message: res.message,
          type: "success",
          customClass: "warning-message",
        });
        this.AllgetList();
        this.getList();
      } else {
        // this.$message.error(res.message);
        this.$message({
          message: res.message,
          type: "error",
          customClass: "warning-message",
        });
      }
    },
    headerCellStyle({ row, column, rowIndex, columnIndex }) {
      // console.log(row);
      // console.log(row);
      // // 由于是多级表头 -- 合并目标表头在第三层 -- 寻找第三级表头
      if (row[0].level == 1) {
        //   if (columnIndex === 6|| columnIndex === 9|| columnIndex === 12 || columnIndex === 15) {
        //     return { color: "rgb(254,231,1" };
        //   }
      }
      return {
        color: "white",
        fontWeight: "bold",
        textAlign: "center",
      };
    },
    // 修改列样式
    cellStyle({ row, column, rowIndex, columnIndex }) {
      // if (columnIndex === 6 || columnIndex === 9|| columnIndex === 12 || columnIndex === 15) {
      //   return { color: "rgb(254,231,1)" };
      // } else {
      //   // return { "text-align": "center" };
      // }
    },
    // 表格斑马色
    tableRowClassName({ row, rowIndex }) {
      if (rowIndex % 2 == 0) {
        return "warning-row1";
      } else {
        return "warning-row2";
      }
    },
    handleSelectionChange(selection) {
      if (selection.length > 1) {
        //移除上一次选中行数据
        selection.shift();
        //修改选中图标为未选中状态
        this.$refs.multipleTable.clearSelection();
        //将当前选中行改为选中状态
        this.$refs.multipleTable.toggleRowSelection(selection[0]);
        console.log(selection, "修改过的");
      }
      this.multipleSelection = selection;
      console.log(selection, "最终版---");
    },
    // 滚动事件
    handleScroll(event) {
      // console.log("滚动到底部了1");
      // 检查是否滚动到底部
      const target = event.target;
      if (
        target.scrollHeight - target.scrollTop <= target.clientHeight &&
        this.tableData.length < this.total
      ) {
        console.log("滚动到底部了2");
        if (!this.loadingMore) {
          this.loadingMore = true;
          // 模拟异步加载更多数据
          setTimeout(() => {
            this.pageIndex += 1;
            // this.getList();
            this.loadingMore = false;
          }, 500);
        }
      }
    },
    // 获取数据事件
    async AllgetList() {
      this.ids = [];
      let arr = [];
      // this.tableData = this.tableData.concat(arr);
      let res = await getGrouplist({
        group: "",
        number: "",
      });
      console.log(res, "------");
      arr = this.objectToArray(res.data);
      this.AllList = arr;
      // 处理组别下拉框
      let brr = [];
      for (let i = 0; i < arr.length; i++) {
        let obj = { value: "" };
        obj.value = arr[i].number.slice(0, 1);
        brr.push(obj);
        this.ids.push(arr[i].id);
      }
      // 去重
      this.groupList = [...new Set(brr.map((item) => item.value))].map(
        (value) => ({ value })
      );
      // console.log(this.groupList, "brr");
      // console.log(this.ids, "idsidids");
    },
    // 获取表格数据
    async getList() {
      let arr = [];
      let res = await getGrouplist({
        group: this.groupValue,
        number: this.numberValue,
      });
      arr = this.objectToArray(res.data);
      console.log(arr, "-----");
      for (let i = 0; i < arr.length; i++) {
        arr[i].player1 = arr[i].name1.join("/");
        arr[i].player2 = arr[i].name2.join("/");
        arr[i].player3 = arr[i].name3.join("/");
        arr[i].player4 = arr[i].name4.join("/");
      }
      this.tableData = arr;
    },
    // 下拉框改变
    changeGroup(val) {
      this.numberList = [];
      for (let i = 0; i < this.AllList.length; i++) {
        let obj = { value: "" };
        if (this.AllList[i].number.slice(0, 1) == val) {
          obj.value = this.AllList[i].number;
          this.numberList.push(obj);
        }
      }
      this.getList();
    },
    changeNumber() {
      this.getList();
    },
    clickpoint(row) {
      console.log(row);
    },
    // 对象转数组
    objectToArray(obj) {
      var arr = [];
      for (var key in obj) {
        arr.push(obj[key]);
      }
      return arr;
    },
    // 返回
    goReturn(){
      this.$router.back()
    },
    // 导出信息
    // 进入比赛
    goTo() {
      let finalList = [];
      if (this.multipleSelection.length > 0) {
        for (let i = 0; i < this.ids.length; i++) {
          if (this.ids[i] == this.multipleSelection[0].id) {
            finalList = this.ids.slice(i);
          }
        }
        this.$store.commit("SET_IDLIST", finalList);
      } else {
        this.$store.commit("SET_IDLIST", this.ids);
      }
      this.$router.push({ path: "/teamFour", query: { id: "123" } });
    },
  },

  beforeDestroy() {
    // 销毁滚动事件
    this.$refs.multipleTable.bodyWrapper.removeEventListener(
      "scroll",
      this.handleScroll
    );
  },
};
</script>
  
  
  <style>
.el-table .el-table__row {
  border-bottom: none !important;
}
.el-table .el-table__body tr.el-table__row {
  border-bottom: none;
}

.el-table .el-table__body td {
  border-bottom: none;
}
.el-table__row > td {
  border: none;
}

.el-table::before {
  height: 0px;
}
.table-style .el-table__header-wrapper tr {
  font-family: "Arial"; /* 修改字体 */
  color: white; /* 修改字体颜色 */
  font-size: 16px; /* 修改字体大小 */
  font-weight: bold; /* 修改字体粗细 */
}
</style>
  <style scoped>
::v-deep .el-table .el-table__header .el-checkbox {
  display: none;
}
::v-deep .myCell .el-checkbox__input {
  display: none;
}
::v-deep .checkCell .el-checkbox__input {
  display: inline-block;
}
::v-deep .el-table__header-wrapper {
  border: solid 1px #00429c;
  color: #ffffff;

  /* // box-sizing: border-box; */
}

/* // 修改表头样式-背景色 */

::v-deep .el-table__header thead tr th {
  border: #002c69 0px solid;
  background-color: rgb(33, 45, 71);
  color: #ffffff;
}
::v-deep .el-table th {
  /* background-color: transparent; */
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
  color: white;
  font-size: 14px;
}
::v-deep .el-table tr {
  background-color: transparent !important;
}
/* 修改悬停颜色 （子代选择器）*/
.table-style >>> .el-table__body tr:hover > td {
  background-color: transparent !important;
}
.table-style .el-table .el-table__row {
  border-color: transparent !important;
}

::v-deep .el-select .el-select__caret.el-icon-arrow-up:before {
  content: "\e790";
  /* content: url("../assets/el-icon-key.png"); */
  font-size: 24px;
}
::v-deep .el-input {
  width: 200px;
  margin-top: 5px;
}
::v-deep .el-input__inner {
  width: 200px;
  background-color: transparent;
  color: white;
  margin-top: 5px;
  border: none !important;
  box-shadow: none !important;
  background-color: rgba(68, 98, 158, 0.7) !important;
}
</style>
  <style lang="scss" scoped>
.main {
  width: 100%;
  height: 100%;
  overflow-y: hidden;
  background: url("../assets/PC-beijing.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  font-size: 20px;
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
.teambox1 {
  width: 220px;
  height: 60px;
  line-height: 70px;

  position: absolute;
  top: 20px;
  left: 280px;
  color: white;
  font-size: 24px;
  text-align: center;
  font-weight: bold;
}
.teambox2 {
  width: 220px;
  height: 60px;
  line-height: 70px;
  position: absolute;
  top: 20px;
  right: 280px;
  color: white;
  font-size: 24px;
  text-align: center;
  font-weight: bold;
}
.headbox {
  width: 550px;
  height: 70px;
  background: url("../assets/PC-icon25.png");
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
  width: 97%;
  height: 70px;
  display: flex;
  margin: 0 auto;
  justify-content: space-between;
  background: url("../assets/PC-icon24.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  padding: 10px 30px 0px 30px;
  box-sizing: border-box;
}
.tablebox {
  width: 94%;
  height: 80%;
  margin: 0 auto;
  overflow: hidden;
}
::v-deep .el-table__row.warning-row1 {
  background-color: rgb(78, 99, 152) !important;
  border: rgb(78, 99, 152) 0px solid;
}

::v-deep .el-table__row.warning-row2 {
  background: rgb(56, 65, 122) !important;
  border: rgb(56, 65, 122) 0px solid;
}
.buttonbox {
//width: 130px;
  height: 50px;
  line-height: 46px;
  color: white;
  font-size: 18px;
  text-align: center;
  font-weight: bold;
  background: url("../assets/installicon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin-top: 7px;
  padding: 0 25px;
  cursor: pointer;
}
.uploadbox {
  width: 130px;
  height: 50px;
  line-height: 46px;
  color: white;
  font-size: 18px;
  text-align: center;
  font-weight: bold;
}
</style>