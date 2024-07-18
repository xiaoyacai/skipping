<template>
  <div class="main">
    <div class="titlebox">
      <div>1</div>
      <div>比赛场次</div>
      <div></div>
    </div>
    <!--  -->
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
        border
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
      >
        <el-table-column type="selection" width="55">
          <!-- <template v-slot="{ row }">
            <span v-if="row.children" class="checkCell">1</span>
            <span v-else class="myCell">2</span> 
          </template>  -->
        </el-table-column>
        <el-table-column label="场次" width="120" prop="name"></el-table-column>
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
  background-color: aqua;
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
</style>