<template>
  <div class="main">
    <div class="logbox"></div>

    <div class="titlebox">
      <div class="headbox"></div>
    </div>

    <div class="listbox">
      <!-- <div class="list1" @click="goToback"></div> -->
      <!-- <div class="list2"></div> -->
    </div>
    <!--  -->
    <div class="contentbox">
      <div class="operatebox">
        <div>
          <el-select
            v-model="groupValue"
            placeholder=""
            style="margin-right: 18px"
          >
            <el-option
              v-for="item in groupList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
          <el-select v-model="groupValue" placeholder="">
            <el-option
              v-for="item in groupList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </div>
        <div style="display: flex">
          <div class="buttonbox">{{ $store.state.language == 1?'Export Competition':'导出信息' }}</div>
          <div class="uploadbox">
            <!-- {{ $store.state.language == 1?'Import information':'导入信息' }} -->
            <el-upload
              class="custom-upload"
              action="#"
              :on-change="change"
              :auto-upload="false"
              ><div class="buttonbox">{{ $store.state.language == 1?'Import information':'导入信息' }} </div>
            </el-upload>
          </div>
          <div class="buttonbox" @click="goTo">{{ $store.state.language == 1?'enter a contest':'进入比赛' }}</div>
          <!-- <el-button type="primary">导出信息</el-button>
            <el-button type="primary">导入信息</el-button>
            <el-button type="primary">进入比赛</el-button> -->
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
          max-height="95%"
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
            prop="play"
            align="center"
          ></el-table-column>
          <el-table-column
            label="项目"
            prop="project"
            align="center"
          ></el-table-column>
          <el-table-column label="组别" prop="turn" align="center">
          </el-table-column>
          <el-table-column label="轮次" prop="turn" align="center">
          </el-table-column>
          <!-- <el-table-column label="名次" prop="group" align="center"> </el-table-column>
            <el-table-column label="姓名" prop="player1" align="center"></el-table-column>
            <el-table-column label="单位" prop="name1" align="center"></el-table-column> -->
          <el-table-column
            label="青方"
            prop="player2"
            align="center"
          ></el-table-column>
          <el-table-column
            label="青队"
            prop="name2"
            align="center"
          ></el-table-column>
          <el-table-column
            label="红方"
            prop="player2"
            align="center"
          ></el-table-column>
          <el-table-column
            label="红队"
            prop="name2"
            align="center"
          ></el-table-column>
          <el-table-column
            label="胜方"
            prop="name2"
            align="center"
          ></el-table-column>
          <el-table-column
            label="胜队"
            prop="score2"
            align="center"
          ></el-table-column>
          <el-table-column
            label="比分"
            prop="player3"
            align="center"
          ></el-table-column>
          <el-table-column
            label="方式"
            prop="name3"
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
          max-height="95%"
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
            prop="play"
            align="center"
          ></el-table-column>
          <el-table-column
            label="project"
            prop="project"
            align="center"
          ></el-table-column>
          <el-table-column label="group" prop="turn" align="center">
          </el-table-column>
          <el-table-column label="Round by round" prop="turn" align="center">
          </el-table-column>
          <!-- <el-table-column label="名次" prop="group" align="center"> </el-table-column>
            <el-table-column label="姓名" prop="player1" align="center"></el-table-column>
            <el-table-column label="单位" prop="name1" align="center"></el-table-column> -->
          <el-table-column
            label="qing"
            prop="player2"
            align="center"
          ></el-table-column>
          <el-table-column
            label="qing Tearm"
            prop="name2"
            align="center"
          ></el-table-column>
          <el-table-column
            label="hong"
            prop="player2"
            align="center"
          ></el-table-column>
          <el-table-column
            label="hong Tearm"
            prop="name2"
            align="center"
          ></el-table-column>
          <el-table-column
            label="Winner"
            prop="name2"
            align="center"
          ></el-table-column>
          <el-table-column
            label="Winner Tearm"
            prop="score2"
            align="center"
          ></el-table-column>
          <el-table-column
            label="score"
            prop="player3"
            align="center"
          ></el-table-column>
          <el-table-column
            label="mode"
            prop="name3"
            align="center"
          ></el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>
  
  <script>
export default {
  data() {
    return {
      // 组
      groupList: [],
      groupValue: "",
      // 队
      teamList: [],
      teamValue: "",
      multipleSelection: [],
      tableData: [],
      loadingMore: false, // 是否正在加载更多数据
      pageIndex: 1, // 当前页码
      pageSize: 10, // 每页数据量
      total: 100, // 总数据量，根据实际情况获取
      tableData: [
        {
          id: 1,
          play: "A001",
          project: "4x30秒单摇跳绳接力",
          group: "男子青年组01组",
          turn: "1/4",
          player1: "白煜哲/张塞/宏明/李明",
          name1: "道魂",
          score1: "",
          player2: "白煜哲/张塞/宏明/李明",
          name2: "道魂",
          score2: "",
          player3: "白煜哲/张塞/宏明/李明",
          name3: "道魂",
          score3: "",
          player4: "白煜哲/张塞/宏明/李明",
          name4: "道魂",
          score4: "",
        },
      ],
    };
  },
  mounted() {
    // 表格添加滚动事件
    this.$refs.multipleTable.bodyWrapper.addEventListener(
      "scroll",
      this.handleScroll
    );
    // console.log(123);
    this.getList();
  },
  methods: {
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
        this.getList();
      } else {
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
    handleSelectionChange(val) {
      console.log(val);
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
            this.getList();
            this.loadingMore = false;
          }, 500);
        }
      }
    },
    // 获取数据事件
    getList() {
      console.log(789);
      let arr = [
        // {
        //   date: "2016-05-03",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-02",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-04",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-01",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-08",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-06",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-07",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-03",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-02",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-04",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-01",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-08",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-06",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-07",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-03",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-02",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-04",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-01",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-08",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-06",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
        // {
        //   date: "2016-05-07",
        //   name: "王小虎",
        //   address: "上海市普陀区金沙江路 1518 弄",
        // },
      ];
      this.tableData = this.tableData.concat(arr);
    },
    clickpoint(row) {
      console.log(row);
    },
    goToback() {
      this.$router.push("/install");
    },
    // 进入比赛
    goTo() {
      this.$router.push({ path: "/teamTwo", query: { id: "123" } });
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
  // width: 130px;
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
</style>