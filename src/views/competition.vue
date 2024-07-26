<template>
  <div class="main">
    <div class="logbox"></div>
    <div class="teambox1">组号</div>
    <div class="titlebox">
      <div class="headbox"></div>
    </div>
    <div class="teambox2">小组名称</div>
    <div class="listbox">
      <div class="list1"></div>
      <div class="list2"></div>
    </div>
    <!--  -->
    <div class="contentbox">
      <div class="operatebox">
        <div>
          <el-select v-model="groupValue" placeholder="请选择">
            <el-option
              v-for="item in groupList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
          <el-select v-model="groupValue" placeholder="请选择">
            <el-option
              v-for="item in groupList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </div>
        <div>
          <el-button type="primary">导出信息</el-button>
          <el-button type="primary">导入信息</el-button>
          <el-button type="primary">进入比赛</el-button>
        </div>
      </div>
      <!-- 表格 -->
      <div class="tablebox">
        <el-table
          class="table-style"
          ref="multipleTable"
          :data="tableData"
          row-key="id"
          tooltip-effect="dark"
          :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
          default-expand-all
          style="width: 100%"
          height="95%"
          @selection-change="handleSelectionChange"
          @scroll="handleScroll"
          :header-cell-style="headerCellStyle"
          :cell-class-name="cellcb"
          :cell-style="cellStyle"
          :span-method="spanMethod"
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
            width="120"
            prop="name"
          ></el-table-column>
          <el-table-column label="项目" width="120" prop="xm"></el-table-column>
          <el-table-column label="组别" prop="zb"> </el-table-column>
          <el-table-column prop="xs1" label="成员信息"></el-table-column>
          <el-table-column prop="cj1"></el-table-column>
          <el-table-column prop="xs2"></el-table-column>
          <el-table-column prop="cj2"></el-table-column>
          <el-table-column prop="xs3"></el-table-column>
          <el-table-column prop="cj3"></el-table-column>
          <el-table-column prop="xs4"></el-table-column>
          <el-table-column prop="cj4"></el-table-column>
          <el-table-column prop="xs5"></el-table-column>
          <el-table-column prop="cj5"></el-table-column>
          <el-table-column prop="xs6"></el-table-column>
          <el-table-column prop="cj6"></el-table-column>
          <el-table-column prop="xs7"> </el-table-column>
          <el-table-column prop="cj7"> </el-table-column>
          <el-table-column prop="xs8"> </el-table-column>
          <el-table-column prop="cj8"> </el-table-column>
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
          checked: true,
          date: "1",
          name: "2001",
          xm: "跳绳",
          zb: "儿童组女1",
          names: "张三",
          // xs1: "张三三",
          // cj1: "122",
          // xs2: "张三三",
          // cj2: "122",
          xs1: "选手1",
          cj1: "成绩1",
          xs2: "选手2",
          cj2: "成绩2",
          xs3: "选手3",
          cj3: "成绩3",
          xs4: "选手4",
          cj4: "成绩4",
          xs5: "选手5",
          cj5: "成绩5",
          xs6: "选手6",
          cj6: "成绩6",
          xs7: "选手7",
          cj7: "成绩7",
          xs8: "选手8",
          cj8: "成绩8",
          children: [
            {
              id: 300,
              xs1: "张三三",
              cj1: "122",
              xs2: "张三三",
              cj2: "122",
              xs3: "张三三",
              cj3: "122",
              xs4: "张三三",
              cj4: "122",
              xs5: "张三三",
              cj5: "122",
              xs6: "张三三",
              cj6: "122",
              xs7: "张三三",
              cj7: "122",
              xs8: "张三三",
              cj8: "122",
            },
            {
              id: 310,
              xs1: "选手9",
              cj1: "成绩9",
              xs2: "选手10",
              cj2: "成绩10",
              xs3: "选手11",
              cj3: "成绩11",
              xs4: "选手12",
              cj4: "成绩12",
              xs5: "选手13",
              cj5: "成绩13",
              xs6: "选手14",
              cj6: "成绩14",
              xs7: "选手15",
              cj7: "成绩15",
              xs8: "选手16",
              cj8: "成绩16",
            },
            {
              id: 311,
              xs1: "张三三",
              cj1: "122",
              xs2: "张三三",
              cj2: "122",
              xs3: "张三三",
              cj3: "122",
              xs4: "张三三",
              cj4: "122",
              xs5: "张三三",
              cj5: "122",
              xs6: "张三三",
              cj6: "122",
              xs7: "张三三",
              cj7: "122",
              xs8: "张三三",
              cj8: "122",
            },
            // {
            //   id: 312,
            //   xs2: "选手2",
            //   cj2: "成绩2",
            // },
            // {
            //   id: 313,
            //   xs3: "选手3",
            //   cj3: "成绩3",
            // },
            // {
            //   id: 314,
            //   xs4: "选手4",
            //   cj4: "成绩4",
            // },
            // {
            //   id: 315,
            //   xs5: "选手5",
            //   cj5: "成绩5",
            // },
            // {
            //   id: 316,
            //   xs6: "选手6",
            //   cj6: "成绩6",
            // },
            // {
            //   id: 317,
            //   xs7: "选手7",
            //   cj7: "成绩7",
            // },
            // {
            //   id: 318,
            //   xs8: "选手8",
            //   cj8: "成绩8",
            // },
            // {
            //   id: 310,
            //   xs1: "选手1",
            //   cj1: "成绩1",
            //   xs2: "选手2",
            //   cj2: "成绩2",
            //   xs3: "选手3",
            //   cj3: "成绩3",
            //   xs4: "选手4",
            //   cj4: "成绩4",
            //   xs5: "选手5",
            //   cj5: "成绩5",
            //   xs6: "选手6",
            //   cj6: "成绩6",
            //   xs7: "选手7",
            //   cj7: "成绩7",
            //   xs8: "选手8",
            //   cj8: "成绩8",
            // },
          ],
        },
        {
          id: 2,
          checked: true,
          date: "1",
          name: "2001",
          xm: "跳绳",
          zb: "儿童组女1",
          names: "张三",
          xs1: "张三三",
          cj1: "122",
          xs2: "张三三",
          cj2: "122",
          xs1: "选手1",
          cj1: "成绩1",
          xs2: "选手2",
          cj2: "成绩2",
          xs3: "选手3",
          cj3: "成绩3",
          xs4: "选手4",
          cj4: "成绩4",
          xs5: "选手5",
          cj5: "成绩5",
          xs6: "选手6",
          cj6: "成绩6",
          xs7: "选手7",
          cj7: "成绩7",
          xs8: "选手8",
          cj8: "成绩8",
          children: [
            {
              id: 319,
              xs1: "张三三",
              cj1: "122",
              xs2: "张三三",
              cj2: "122",
              xs3: "张三三",
              cj3: "122",
              xs4: "张三三",
              cj4: "122",
              xs5: "张三三",
              cj5: "122",
              xs6: "张三三",
              cj6: "122",
              xs7: "张三三",
              cj7: "122",
              xs8: "张三三",
              cj8: "122",
            },
            {
              id: 320,
              xs1: "选手9",
              cj1: "成绩9",
              xs2: "选手10",
              cj2: "成绩10",
              xs3: "选手11",
              cj3: "成绩11",
              xs4: "选手12",
              cj4: "成绩12",
              xs5: "选手13",
              cj5: "成绩13",
              xs6: "选手14",
              cj6: "成绩14",
              xs7: "选手15",
              cj7: "成绩15",
              xs8: "选手16",
              cj8: "成绩16",
            },
            {
              id: 321,
              xs1: "张三三",
              cj1: "122",
              xs2: "张三三",
              cj2: "122",
              xs3: "张三三",
              cj3: "122",
              xs4: "张三三",
              cj4: "122",
              xs5: "张三三",
              cj5: "122",
              xs6: "张三三",
              cj6: "122",
              xs7: "张三三",
              cj7: "122",
              xs8: "张三三",
              cj8: "122",
            },
            // {
            //   id: 312,
            //   xs2: "选手2",
            //   cj2: "成绩2",
            // },
            // {
            //   id: 313,
            //   xs3: "选手3",
            //   cj3: "成绩3",
            // },
            // {
            //   id: 314,
            //   xs4: "选手4",
            //   cj4: "成绩4",
            // },
            // {
            //   id: 315,
            //   xs5: "选手5",
            //   cj5: "成绩5",
            // },
            // {
            //   id: 316,
            //   xs6: "选手6",
            //   cj6: "成绩6",
            // },
            // {
            //   id: 317,
            //   xs7: "选手7",
            //   cj7: "成绩7",
            // },
            // {
            //   id: 318,
            //   xs8: "选手8",
            //   cj8: "成绩8",
            // },
            // {
            //   id: 310,
            //   xs1: "选手1",
            //   cj1: "成绩1",
            //   xs2: "选手2",
            //   cj2: "成绩2",
            //   xs3: "选手3",
            //   cj3: "成绩3",
            //   xs4: "选手4",
            //   cj4: "成绩4",
            //   xs5: "选手5",
            //   cj5: "成绩5",
            //   xs6: "选手6",
            //   cj6: "成绩6",
            //   xs7: "选手7",
            //   cj7: "成绩7",
            //   xs8: "选手8",
            //   cj8: "成绩8",
            // },
          ],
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
    console.log(123);
    this.getList();
  },
  methods: {
    headerCellStyle({ row, column, rowIndex, columnIndex }) {
      // console.log(row);
      // console.log(row);
      // // 由于是多级表头 -- 合并目标表头在第三层 -- 寻找第三级表头
      if (row[0].level == 1) {
        //第 4  5 列合并
        row[4].colSpan = 16;
        row[19].colSpan = 0;
        // 根据列数进行样式赋予
        if (columnIndex === 19) {
          return { display: "none" };
        }
      }
      return {
        color: "#333333",
        fontWeight: "bold",
        textAlign: "center",
      };
    },
    spanMethod({ row, column, rowIndex, columnIndex }) {
      // console.log(columnIndex);
    },
    cellcb(row) {
      if (!row.row.cj8.includes("成绩8")) {
        return "myCell";
      }
    },
    // 修改列样式
    cellStyle({ row, column, rowIndex, columnIndex }) {
      if (columnIndex === 2) {
        return { color: "red" };
      } else {
        // return { "text-align": "center" };
      }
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
</style>
<style scoped>
::v-deep .myCell .el-checkbox__input {
  display: none;
}
::v-deep .checkCell .el-checkbox__input {
  display: inline-block;
}
::v-deep .el-table th {
  background-color: transparent;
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
}
/* 修改悬停颜色 （子代选择器）*/
.table-style >>> .el-table__body tr:hover > td {
  background-color: transparent !important;
}
.table-style .el-table .el-table__row {
  border-color: transparent !important;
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
  width: 630px;
  height: 70px;
  background: url("../assets/PC-headIcon.png");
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
  background: url("../assets/PC-icon3.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.list1:hover {
  width: 60px;
  height: 45px;
  background: url("../assets/PC-icon4.png");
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
  width: 100%;
  display: flex;
  justify-content: space-between;
}
.tablebox {
  width: 90%;
  height: 80%;
  margin: 0 auto;
  overflow: hidden;
}
::v-deep .el-table__row.warning-row1 {
  background-color: #257c03 !important;
  border: #002c69 0px solid;
}

::v-deep .el-table__row.warning-row2 {
  background: #002c69 !important;
  border: #002c69 0px solid;
}
</style>