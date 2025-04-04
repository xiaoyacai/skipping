<template>
  <div class="main">
    <div class="logbox"></div>
    <div class="teambox1">组号</div>
    <div class="titlebox">
      <div class="headbox"></div>
    </div>
    <div class="teambox2">小组名称</div>
    <div class="listbox">
      <!-- <div class="list1" @click="goReturn"></div> -->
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
          <div class="buttonbox">导出信息</div>
          <!-- <div class="buttonbox">导入信息</div> -->
          <div class="uploadbox">
            <el-upload
              class="custom-upload"
              action="#"
              :on-change="change"
              :auto-upload="false"
              ><div class="buttonbox">导入信息</div>
            </el-upload>
          </div>
          <div class="buttonbox" @click="goTo">进入比赛</div>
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
            align="center"
          ></el-table-column>
          <el-table-column
            label="项目"
            width="120"
            prop="xm"
            align="center"
          ></el-table-column>
          <el-table-column label="组别" prop="zb" align="center">
          </el-table-column>
          <el-table-column
            prop="xs1"
            label="成员信息"
            align="center"
          ></el-table-column>
          <el-table-column prop="cj1" align="center"></el-table-column>
          <el-table-column prop="xs2" align="center"></el-table-column>
          <el-table-column prop="cj2" align="center"></el-table-column>
          <el-table-column prop="xs3" align="center"></el-table-column>
          <el-table-column prop="cj3" align="center"></el-table-column>
          <el-table-column prop="xs4" align="center"></el-table-column>
          <el-table-column prop="cj4" align="center"></el-table-column>
          <el-table-column prop="xs5" align="center"></el-table-column>
          <el-table-column prop="cj5" align="center"></el-table-column>
          <el-table-column prop="xs6" align="center"></el-table-column>
          <el-table-column prop="cj6" align="center"></el-table-column>
          <el-table-column prop="xs7" align="center"> </el-table-column>
          <el-table-column prop="cj7" align="center"> </el-table-column>
          <el-table-column prop="xs8" align="center"> </el-table-column>
          <el-table-column prop="cj8" align="center"> </el-table-column>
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
            {
              id: 312,
              xs1: "选手17",
              cj1: "成绩17",
              xs2: "选手18",
              cj2: "成绩18",
              xs3: "选手19",
              cj3: "成绩19",
              xs4: "选手20",
              cj4: "成绩20",
              xs5: "选手21",
              cj5: "成绩21",
              xs6: "选手22",
              cj6: "成绩22",
              xs7: "选手23",
              cj7: "成绩23",
              xs8: "选手24",
              cj8: "成绩24",
            },
            {
              id: 313,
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
              id: 314,
              xs1: "选手25",
              cj1: "成绩25",
              xs2: "选手26",
              cj2: "成绩26",
              xs3: "选手27",
              cj3: "成绩27",
              xs4: "选手28",
              cj4: "成绩28",
              xs5: "选手29",
              cj5: "成绩29",
              xs6: "选手30",
              cj6: "成绩30",
              xs7: "选手31",
              cj7: "成绩31",
              xs8: "选手32",
              cj8: "成绩32",
            },
            {
              id: 315,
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
            {
              id: 322,
              xs1: "选手17",
              cj1: "成绩17",
              xs2: "选手18",
              cj2: "成绩18",
              xs3: "选手19",
              cj3: "成绩19",
              xs4: "选手20",
              cj4: "成绩20",
              xs5: "选手21",
              cj5: "成绩21",
              xs6: "选手22",
              cj6: "成绩22",
              xs7: "选手23",
              cj7: "成绩23",
              xs8: "选手24",
              cj8: "成绩24",
            },
            {
              id: 323,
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
              id: 324,
              xs1: "选手25",
              cj1: "成绩25",
              xs2: "选手26",
              cj2: "成绩26",
              xs3: "选手27",
              cj3: "成绩27",
              xs4: "选手28",
              cj4: "成绩28",
              xs5: "选手29",
              cj5: "成绩29",
              xs6: "选手30",
              cj6: "成绩30",
              xs7: "选手31",
              cj7: "成绩31",
              xs8: "选手32",
              cj8: "成绩32",
            },
            {
              id: 325,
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
          ],
        },
        {
          id: 3,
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
              id: 330,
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
              id: 331,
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
              id: 332,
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
              id: 333,
              xs1: "选手17",
              cj1: "成绩17",
              xs2: "选手18",
              cj2: "成绩18",
              xs3: "选手19",
              cj3: "成绩19",
              xs4: "选手20",
              cj4: "成绩20",
              xs5: "选手21",
              cj5: "成绩21",
              xs6: "选手22",
              cj6: "成绩22",
              xs7: "选手23",
              cj7: "成绩23",
              xs8: "选手24",
              cj8: "成绩24",
            },
            {
              id: 334,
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
              id: 335,
              xs1: "选手25",
              cj1: "成绩25",
              xs2: "选手26",
              cj2: "成绩26",
              xs3: "选手27",
              cj3: "成绩27",
              xs4: "选手28",
              cj4: "成绩28",
              xs5: "选手29",
              cj5: "成绩29",
              xs6: "选手30",
              cj6: "成绩30",
              xs7: "选手31",
              cj7: "成绩31",
              xs8: "选手32",
              cj8: "成绩32",
            },
            {
              id: 336,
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
          ],
        },
        {
          id: 4,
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
              id: 340,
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
              id: 341,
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
              id: 342,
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
              id: 343,
              xs1: "选手17",
              cj1: "成绩17",
              xs2: "选手18",
              cj2: "成绩18",
              xs3: "选手19",
              cj3: "成绩19",
              xs4: "选手20",
              cj4: "成绩20",
              xs5: "选手21",
              cj5: "成绩21",
              xs6: "选手22",
              cj6: "成绩22",
              xs7: "选手23",
              cj7: "成绩23",
              xs8: "选手24",
              cj8: "成绩24",
            },
            {
              id: 344,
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
              id: 345,
              xs1: "选手25",
              cj1: "成绩25",
              xs2: "选手26",
              cj2: "成绩26",
              xs3: "选手27",
              cj3: "成绩27",
              xs4: "选手28",
              cj4: "成绩28",
              xs5: "选手29",
              cj5: "成绩29",
              xs6: "选手30",
              cj6: "成绩30",
              xs7: "选手31",
              cj7: "成绩31",
              xs8: "选手32",
              cj8: "成绩32",
            },
            {
              id: 346,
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
          ],
        },
      ],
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
        // this.AllgetList();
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
        //第 4  5 列合并
        row[4].colSpan = 16;
        row[19].colSpan = 0;
        // 根据列数进行样式赋予
        if (columnIndex === 19) {
          return { display: "none" };
        }
      }
      return {
        color: "white",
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
      if (
        columnIndex === 5 ||
        columnIndex === 7 ||
        columnIndex === 9 ||
        columnIndex === 11 ||
        columnIndex === 13 ||
        columnIndex === 15 ||
        columnIndex === 17 ||
        columnIndex === 19
      ) {
        return { color: "rgb(254,231,1)" };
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
      if (selection.length > 1) {
        //移除上一次选中行数据
        selection.shift();
        //修改选中图标为未选中状态
        this.$refs.multipleTable.clearSelection();
        //将当前选中行改为选中状态
        this.$refs.multipleTable.toggleRowSelection(selection[0]);
        console.log(selection, "修改过的");
      }
      console.log(selection, "最终版---");
    },
    // 滚动事件
    handleScroll(event) {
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
      console.log(this.groupList, "brr");
      console.log(this.ids, "idsidids");
    },
    // 获取列表数据
    async getList() {
      let arr = [];
      let res = await getGrouplist({
        group: this.groupValue,
        number: this.numberValue,
      });
      arr = this.objectToArray(res.data);
      for (let i = 0; i < arr.length; i++) {
        arr[i].player1 = arr[i].name1.join("/");
        arr[i].player2 = arr[i].name2.join("/");
        arr[i].player3 = arr[i].name3.join("/");
        arr[i].player4 = arr[i].name4.join("/");
        arr[i].player5 = arr[i].name5.join("/");
        arr[i].player6 = arr[i].name6.join("/");
        arr[i].player7 = arr[i].name7.join("/");
        arr[i].player8 = arr[i].name8.join("/");
        arr[i].player9 = arr[i].name9.join("/");
        arr[i].player10 = arr[i].name10.join("/");
        arr[i].player11 = arr[i].name11.join("/");
        arr[i].player12 = arr[i].name12.join("/");
        arr[i].player13 = arr[i].name13.join("/");
        arr[i].player14 = arr[i].name14.join("/");
        arr[i].player15 = arr[i].name15.join("/");
        arr[i].player16 = arr[i].name16.join("/");
        arr[i].player17 = arr[i].name17.join("/");
        arr[i].player18 = arr[i].name18.join("/");
        arr[i].player19 = arr[i].name19.join("/");
        arr[i].player20 = arr[i].name20.join("/");
        arr[i].player21 = arr[i].name21.join("/");
        arr[i].player22 = arr[i].name22.join("/");
        arr[i].player23 = arr[i].name23.join("/");
        arr[i].player24 = arr[i].name24.join("/");
        arr[i].player25 = arr[i].name25.join("/");
        arr[i].player26 = arr[i].name26.join("/");
        arr[i].player27 = arr[i].name27.join("/");
        arr[i].player28 = arr[i].name28.join("/");
        arr[i].player29 = arr[i].name29.join("/");
        arr[i].player30 = arr[i].name30.join("/");
        arr[i].player31 = arr[i].name31.join("/");
        arr[i].player32 = arr[i].name32.join("/");
      }
      console.log(arr, "-----");
      // 数据处理
      let brr = [];
      for (let i = 0; i < arr.length; i++) {
        let obj = {
          id: "",
          checked: true,
          name: "",
          xm: "",
          zb: "",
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
          children: [],
        };
        obj.id = arr[i].id;
        obj.name = arr[i].number;
        obj.xm = arr[i].project;
        obj.zb = arr[i].group;
        obj.children[0] = {
          id: arr[i].id + 1000,
          xs1: arr[i].player1,
          cj1: "122",
          xs2: arr[i].player2,
          cj2: "122",
          xs3: arr[i].player3,
          cj3: "122",
          xs4: arr[i].player4,
          cj4: "122",
          xs5: arr[i].player5,
          cj5: "122",
          xs6: arr[i].player6,
          cj6: "122",
          xs7: arr[i].player7,
          cj7: "122",
          xs8: arr[i].player8,
          cj8: "122",
        };
        obj.children[1] = {
          id: arr[i].id + 1001,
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
        };
        obj.children[2] = {
          id: arr[i].id + 1002,
          xs1: arr[i].player9,
          cj1: "122",
          xs2: arr[i].player10,
          cj2: "122",
          xs3: arr[i].player11,
          cj3: "122",
          xs4: arr[i].player12,
          cj4: "122",
          xs5: arr[i].player13,
          cj5: "122",
          xs6: arr[i].player14,
          cj6: "122",
          xs7: arr[i].player15,
          cj7: "122",
          xs8: arr[i].player16,
          cj8: "122",
        };
        obj.children[3] = {
          id: arr[i].id + 1003,
          xs1: "选手17",
          cj1: "成绩17",
          xs2: "选手18",
          cj2: "成绩18",
          xs3: "选手19",
          cj3: "成绩19",
          xs4: "选手20",
          cj4: "成绩20",
          xs5: "选手21",
          cj5: "成绩21",
          xs6: "选手22",
          cj6: "成绩22",
          xs7: "选手23",
          cj7: "成绩23",
          xs8: "选手24",
          cj8: "成绩24",
        };
        obj.children[4] = {
          id: arr[i].id + 1004,
          xs1: arr[i].player17,
          cj1: "122",
          xs2: arr[i].player18,
          cj2: "122",
          xs3: arr[i].player19,
          cj3: "122",
          xs4: arr[i].player20,
          cj4: "122",
          xs5: arr[i].player21,
          cj5: "122",
          xs6: arr[i].player22,
          cj6: "122",
          xs7: arr[i].player23,
          cj7: "122",
          xs8: arr[i].player24,
          cj8: "122",
        };
        obj.children[5] = {
          id: arr[i].id + 1005,
          xs1: "选手25",
          cj1: "成绩25",
          xs2: "选手26",
          cj2: "成绩26",
          xs3: "选手27",
          cj3: "成绩27",
          xs4: "选手28",
          cj4: "成绩28",
          xs5: "选手29",
          cj5: "成绩29",
          xs6: "选手30",
          cj6: "成绩30",
          xs7: "选手31",
          cj7: "成绩31",
          xs8: "选手32",
          cj8: "成绩32",
        };
        obj.children[6] = {
          id: arr[i].id + 1006,
          xs1: arr[i].player25,
          cj1: "122",
          xs2: arr[i].player26,
          cj2: "122",
          xs3: arr[i].player27,
          cj3: "122",
          xs4: arr[i].player28,
          cj4: "122",
          xs5: arr[i].player29,
          cj5: "122",
          xs6: arr[i].player30,
          cj6: "122",
          xs7: arr[i].player31,
          cj7: "122",
          xs8: arr[i].player32,
          cj8: "122",
        };
        brr.push(obj);
      }
      console.log(brr, "brrbrrbrr----");
      this.tableData = brr;
    },
    // 对象转数组
    objectToArray(obj) {
      var arr = [];
      for (var key in obj) {
        arr.push(obj[key]);
      }
      return arr;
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
      this.$router.push({ path: "/teamThirtytwo", query: { id: "123" } });
    },
    // 返回
    goReturn() {
      this.$router.push("/install");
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
  height: 70px;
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
::v-deep .el-table .el-table__header .el-checkbox {
  display: none;
}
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
  height: 80vh;
  // background-color: aqua;
  //height: 80%;
  margin: 0 auto;
  overflow: auto;
  // overflow: hidden;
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
  width: 130px;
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