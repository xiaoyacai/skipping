<template>
  <div>
    <TeamHeader :goTeam="goTeam" :title="$store.state.language !== 1 ? '比赛场次' : 'Competition Rounds'" />
    <Loading v-if="loading" />
    <template v-else>
      <div class="contentbox">
        <div class="operatebox">
          <div>
            <el-select popper-class="competeEight-page-dropdown" v-model="groupValue"
              :placeholder="$store.state.language !== 1 ? '请选择' : 'Please select'" style="margin-right: 18px"
              @change="changeGroup" filterable :no-data-text="language == 1 ? 'No Data' : '暂无数据'">
              <el-option v-for="item in groupList" :key="item.value" :label="item.value"
                :value="item.value"></el-option>
            </el-select>
            <el-select :no-data-text="language == 1 ? 'No Data' : '暂无数据'" popper-class="competeEight-page-dropdown"
              v-model="numberValue" :placeholder="$store.state.language !== 1 ? '请选择' : 'Please select'"
              @change="changeNumber" filterable>
              <el-option v-for="item in newNumberList" :key="item.value" :label="item.value"
                :value="item.value"></el-option>
            </el-select>
          </div>
          <div style="display: flex">
            <div class="buttonbox" @click="getExportResults">
              <span v-if="language == 1" class="export">Export Ranking</span>
              <span v-else>导出名次表</span>
            </div>
            <div class="buttonbox" @click="getImportMark">
              <span v-if="language == 1" class="export">Export Information</span>
              <span v-else>导出信息</span>
            </div>
            <div class="uploadbox">
              <el-upload class="custom-upload" action="#" :on-change="change" :auto-upload="false">
                <div class="buttonbox">
                  <span v-if="language == 1" class="export">Import Information</span>
                  <span v-else>导入信息</span>
                </div>
              </el-upload>
            </div>
            <div class="buttonbox" @click="goTo">
              <span v-if="language == 1" class="export">Enter Competition</span>
              <span v-else>进入比赛</span>
            </div>
          </div>
        </div>
        <!-- 表格 -->
        <div class="tablebox" @scroll="handleScroll">
          <el-table class="table-style" ref="multipleTable" :data="tableData" row-key="id" tooltip-effect="dark"
            default-expand-all style="width: 100%" height="100%" @selection-change="handleSelectionChange"
            :header-cell-style="headerCellStyle" :span-method="spanMethod" :cell-style="cellStyle"
            :row-class-name="tableRowClassName" @row-click="handleRowClick" :selectable="selectableMethod"
            :empty-text="language == 1 ? 'No Data' : '暂无数据'" @cell-mouse-enter="handleCellMouseEnter"
            @cell-mouse-leave="handleCellMouseLeave">
            <el-table-column type="selection" width="55"></el-table-column>
            <el-table-column label="场次" prop="number" align="center">
              <template slot="header">
                <span v-if="language == 1">Round</span>
                <span v-else>场次</span>
              </template>
            </el-table-column>
            <el-table-column label="项目/级别" prop="project" align="center">
              <template slot="header">
                <span v-if="language == 1">Event/Level</span>
                <span v-else>项目/级别</span>
              </template>
            </el-table-column>
            <!-- 选手信息列 -->
            <template v-for="i in 4">
              <el-table-column :key="'player' + i" label="姓名" :prop="'player' + i" align="center">
                <template slot="header">
                  <span v-if="language == 1">Name</span>
                  <span v-else>姓名</span>
                </template>
              </el-table-column>
              <el-table-column :key="'unit' + i" label="单位" :prop="'unit' + i" align="center">
                <template slot="header">
                  <span v-if="language == 1">Unit</span>
                  <span v-else>单位</span>
                </template>
              </el-table-column>
              <el-table-column :key="'score' + i" label="成绩" :prop="'score' + i" align="center">
                <template slot="header">
                  <span v-if="language == 1">Score</span>
                  <span v-else>成绩</span>
                </template>
              </el-table-column>
            </template>
          </el-table>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import { leadingIn, setassignId, getImportMark, getExportResults, getCompetition } from "../api/index";
import Loading from "./Loading.vue";
import websocket from "../utils/websocket";
import TeamHeader from "./TeamHeader.vue";
import { mapState, mapMutations } from "vuex";

export default {
  name: "CompeteTeamEight",
  components: {
    Loading,
    TeamHeader,
  },

  props: {
    getGrouplist: {
      type: Function,
      required: true,
    },
  },
  computed: {
    ...mapState(["competeTeamSelectedNumber", "language", "competeTeamGroupValue", "competeTeamNumberValue"]),
    newNumberList() {
      if (!this.groupValue) return [];
      return this.numberList.filter(item => item.value.charAt(0) === this.groupValue);
    },
  },
  data() {
    return {
      hoverGroupKey: null, // 当前悬停的分组 key
      goTeam: false,
      groupList: [{ value: "A" }, { value: "B" }, { value: "C" }, { value: "D" }, { value: "E" }],
      groupValue: "", // 这个将在 mounted 中从 Vuex 初始化
      tableData: [],
      numberList: [],
      numberValue: "", // 这个将在 mounted 中从 Vuex 初始化
      multipleSelection: [],
      selectOptional: "",
      loadingMore: false,
      pageIndex: 1,
      pageSize: 10,
      total: 100,
      AllList: [],
      ids: [],
      selectList: [],
      loading: true,
    };
  },
  async mounted() {
    // 从 Vuex 初始化下拉框值
    this.groupValue = this.competeTeamGroupValue || "";
    this.numberValue = this.competeTeamNumberValue || "";

    // 确保 multipleTable 引用存在再添加事件监听器
    if (this.$refs.multipleTable && this.$refs.multipleTable.$el) {
      this.$refs.multipleTable.bodyWrapper?.addEventListener("scroll", this.handleScroll);
    }

    if (this.groupValue) {
      await this.AllgetList(this.groupValue);
    } else {
      await this.AllgetList();
    }
    this.loading = false;

    // 读取本地保存的选中number
    const selectedNumber = this.competeTeamSelectedNumber;
    if (selectedNumber && this.tableData.length > 0) {
      const row = this.tableData.find(row => row.number === selectedNumber);
      if (row) {
        this.$nextTick(() => {
          // 确保 multipleTable 引用存在
          if (this.$refs.multipleTable) {
            this.$refs.multipleTable.toggleRowSelection(row, true);
          }
        });
      }
    }
  },
  methods: {
    ...mapMutations(["SET_COMPETE_TEAM_SELECTED_NUMBER", "SET_COMPETE_TEAM_GROUP_VALUE", "SET_COMPETE_TEAM_NUMBER_VALUE"]),
    spanMethod({ row, column }) {
      if (column.type === "selection" || column.property === "number" || column.property === "project") {
        return { rowspan: row.rowspan, colspan: 1 };
      }
      return { rowspan: 1, colspan: 1 };
    },
    async AllgetList(val) {
      // 如果val为空，则给默认值"A"

      if (val === undefined || val === null) {
        val = "A";
        // 同时更新groupValue下拉框的值
        this.groupValue = val;
        this.SET_COMPETE_TEAM_GROUP_VALUE(val);
      }
      let res = await this.getGrouplist({ position: val });
      const arr = this.objectToArray(res);
      let finalTableData = [];
      this.numberList = arr.map(groupItem => {
        return { value: groupItem.number };
      });
      arr.forEach(groupItem => {
        const players = groupItem.competitors;
        for (let i = 0; i < players.length; i += 4) {
          const rowPlayers = players.slice(i, i + 4);
          // 判断是否为该分组的第一行
          let showNumber = true;
          let showProject = true;
          if (finalTableData.length > 0) {
            const prevRow = finalTableData[finalTableData.length - 1];
            if (prevRow.number === groupItem.number && prevRow.project === groupItem.project?.trim()) {
              showNumber = false;
              showProject = false;
            }
          }
          const row = {
            id: `${groupItem.competition_id}-${groupItem.number}-${i}`, // 添加 number 确保唯一性
            number: showNumber ? groupItem.number : "",
            project: showProject ? groupItem.project?.trim() : "",
            // 选手信息
            player1: rowPlayers[0]?.name || "",
            unit1: rowPlayers[0]?.group || "",
            score1: rowPlayers[0]?.score ?? "",
            player2: rowPlayers[1]?.name || "",
            unit2: rowPlayers[1]?.group || "",
            score2: rowPlayers[1]?.score ?? "",
            player3: rowPlayers[2]?.name || "",
            unit3: rowPlayers[2]?.group || "",
            score3: rowPlayers[2]?.score ?? "",
            player4: rowPlayers[3]?.name || "",
            unit4: rowPlayers[3]?.group || "",
            score4: rowPlayers[3]?.score ?? "",
            // 标记属于哪个分组
            groupKey: groupItem.number + "|" + groupItem.project,
          };
          finalTableData.push(row);
        }
      });
      // 处理合并行的 rowspan
      let groupStart = 0;
      while (groupStart < finalTableData.length) {
        const groupKey = finalTableData[groupStart].groupKey;
        let groupEnd = groupStart + 1;
        while (groupEnd < finalTableData.length && finalTableData[groupEnd].groupKey === groupKey) {
          groupEnd++;
        }
        const groupRows = finalTableData.slice(groupStart, groupEnd);
        let rowspan = groupRows.length;
        for (let i = 0; i < groupRows.length; i++) {
          if (i === 0) {
            groupRows[i].rowspan = rowspan;
          } else {
            groupRows[i].rowspan = 0;
          }
        }
        for (let i = 0; i < groupRows.length; i++) {
          finalTableData[groupStart + i] = groupRows[i];
        }
        groupStart = groupEnd;
      }
      this.tableData = finalTableData;
    },
    //导出名次表
    async getExportResults() {
      try {
        const res = await getExportResults();

        ////console.log("res:", res);
        ////console.log("res type:", Object.prototype.toString.call(res));

        if (!(res instanceof Blob)) {
          throw new Error("返回的不是 Blob 类型");
        }

        const url = window.URL.createObjectURL(res);
        const link = document.createElement("a");
        link.href = url;
        link.download = "名次表.xlsx";
        link.click();

        window.URL.revokeObjectURL(url);
      } catch (error) {
        console.error("导出失败", error);
      }
    },
    //导出信息
    async getImportMark() {
      try {
        const res = await getImportMark();

        ////console.log("res:", res);
        ////console.log("res type:", Object.prototype.toString.call(res));

        if (!(res instanceof Blob)) {
          throw new Error("返回的不是 Blob 类型");
        }

        const url = window.URL.createObjectURL(res);
        const link = document.createElement("a");
        link.href = url;
        link.download = "导出信息.xlsx";
        link.click();

        window.URL.revokeObjectURL(url);
      } catch (error) {
        console.error("导出失败", error);
      }
    },
    //导入信息
    async change(file) {
      try {
        // 显示loading状态
        this.loading = true;

        let res = await leadingIn({
          file: file.raw,
        });
      } catch (error) {
        console.error("导入失败", error);
        this.$message({
          message: "导入失败，请重试",
          type: "error",
          customClass: "warning-message",
        });
      } finally {
        // 无论导入成功还是失败，都刷新表格
        await this.AllgetList();
        // 隐藏loading状态
        this.loading = false;
      }
    },
    cellStyle({ row, column, rowIndex, columnIndex }) {
    },
    headerCellStyle({ row, column, rowIndex, columnIndex }) {
      return {
        color: "white",
        fontWeight: "bold",
        textAlign: "center",
      };
    },
    handleCellMouseEnter(row, column, cell, event) {
      // 记录当前悬停的分组 key
      this.hoverGroupKey = row.groupKey;
    },
    handleCellMouseLeave() {
      // 鼠标移出时清空
      this.hoverGroupKey = null;
    },
    tableRowClassName({ row }) {
      const isSelectedBlock = this.selectList.some(
        selected => selected.groupKey === row.groupKey
      );
      const isHoverBlock = row.groupKey === this.hoverGroupKey;

      let classList = [];
      if (isSelectedBlock) classList.push('selected-row');
      if (isHoverBlock) classList.push('hover-row');

      return classList.join(' ');
    },

    handleSelectionChange(selection) {
      this.selectList = [];
      if (selection.length > 1) {
        selection.shift();
        // 确保 multipleTable 引用存在
        if (this.$refs.multipleTable) {
          this.$refs.multipleTable.clearSelection();
          this.$refs.multipleTable.toggleRowSelection(selection[0]);
        }
      }
      const selectedNumbers = selection.map(row => row.number);
      if (selectedNumbers.length === 1) {
        this.numberValue = selectedNumbers[0];
        this.groupValue = selectedNumbers[0].charAt(0);

        // 保存选中number到本地
        this.SET_COMPETE_TEAM_SELECTED_NUMBER(selectedNumbers[0]);
        // 同时更新 Vuex 中的下拉框值
        this.SET_COMPETE_TEAM_GROUP_VALUE(this.groupValue);
        this.SET_COMPETE_TEAM_NUMBER_VALUE(this.numberValue);
      } else {
        this.numberValue = "";
        // 清除本地保存
        this.SET_COMPETE_TEAM_SELECTED_NUMBER("");
        // 同时更新 Vuex 中的下拉框值
        this.SET_COMPETE_TEAM_GROUP_VALUE("");
        this.SET_COMPETE_TEAM_NUMBER_VALUE("");
      }
      this.selectList = selection;
    },
    handleScroll(event) {
      // 确保 multipleTable 引用存在
      if (!this.$refs.multipleTable) return;

      const target = event.target;
      if (target.scrollHeight - target.scrollTop <= target.clientHeight && this.tableData.length < this.total) {
        if (!this.loadingMore) {
          this.loadingMore = true;
          setTimeout(() => {
            this.pageIndex += 1;
            this.loadingMore = false;
          }, 500);
        }
      }
    },
    clickpoint(row) {
      ////console.log(row);
    },
    objectToArray(obj) {
      var arr = [];
      for (var key in obj) {
        arr.push(obj[key]);
      }
      return arr;
    },
    updateTableSelection() {
      if (this.numberValue && this.$refs.multipleTable) {
        const selectedRow = this.tableData.find(row => row.number === this.numberValue);
        if (selectedRow) {
          this.$nextTick(() => {
            // 确保 multipleTable 引用存在
            if (this.$refs.multipleTable) {
              this.$refs.multipleTable.toggleRowSelection(selectedRow, true);
            }
          });
        }
      }
    },

    //选择分组
    async changeGroup(val) {
      try {
        // 设置当前分组值
        this.groupValue = val;
        // 保存到 Vuex
        this.SET_COMPETE_TEAM_GROUP_VALUE(val);

        // 获取指定分组的数据并更新表格
        await this.AllgetList(val);

        // 根据选择的分组更新numberValue
        const filteredNumbers = this.numberList.filter(item => item.value.charAt(0) === val);
        if (filteredNumbers.length > 0) {
          this.numberValue = filteredNumbers[0].value;
          // 保存到 Vuex
          this.SET_COMPETE_TEAM_NUMBER_VALUE(this.numberValue);
          this.changeNumber(this.numberValue);
        } else {
          this.numberValue = "";
          this.SET_COMPETE_TEAM_NUMBER_VALUE("");
          if (this.$refs.multipleTable) {
            this.$refs.multipleTable.clearSelection();
          }
        }

        // 使用安全调用方式
        this.updateTableSelection && this.updateTableSelection();
      } catch (error) {
        console.error("获取分组数据失败:", error);
      }
    },

    // 选择场次
    changeNumber(num) {
      this.numberValue = num;
      this.selectList = [];
      // 保存到 Vuex
      this.SET_COMPETE_TEAM_NUMBER_VALUE(num);

      // 确保 multipleTable 引用存在
      if (this.$refs.multipleTable) {
        this.$refs.multipleTable.clearSelection();
        const row = this.tableData.find(row => row.number === num);
        if (row) {
          this.$refs.multipleTable.toggleRowSelection(row, true);
        }
      }
      const selectedGroup = num.slice(0, 1);
      this.groupValue = selectedGroup;
      // 保存 groupValue 到 Vuex
      this.SET_COMPETE_TEAM_GROUP_VALUE(selectedGroup);

      // 使用安全调用方式
      this.updateTableSelection && this.updateTableSelection();
    },
    goReturn() {
      this.$router.push("/install");
    },
    async goTo() {
      //console.log("[CompeteTeam] goTo method called, selectList:", this.selectList);

      if (this.selectList.length === 0) {
        const errorMsg = this.$store.state.language == 1 ? "Please select a group to enter the competition" : "请选择一个小组进入比赛";
        this.$message.error(errorMsg);
        //console.log("[CompeteTeam] No group selected, showing error message");
        return;
      }

      this.loading = true;
      //console.log("[CompeteTeam] Loading set to true");

      try {
        // 先确定目标路由
        //console.log("[CompeteTeam] Calling getCompetition API");
        let res = await getCompetition();
        //console.log("[CompeteTeam] getCompetition response:", res);

        if (!res || !res.competition_set) {
          throw new Error("Invalid competition data");
        }

        const competitionType = res.competition_set.type;
        const peopleNum = res.competition_set.people_num;
        //console.log("[CompeteTeam] Competition type:", competitionType, "People num:", peopleNum);

        // 检查 competitionType 和 peopleNum 是否有效
        if (competitionType === null || competitionType === undefined) {
          const errorMsg = this.$store.state.language == 1 ? "Please select competition type" : "请选择比赛类型";
          this.$message.error(errorMsg);
          this.loading = false;
          return;
        }

        if (peopleNum === null || peopleNum === undefined) {
          const errorMsg = this.$store.state.language == 1 ? "Please select number of participants" : "请选择比赛人数";
          this.$message.error(errorMsg);
          this.loading = false;
          return;
        }

        let targetRoute = "";
        switch (competitionType) {
          case 1: // 多人对战
            switch (peopleNum) {
              case 2:
                targetRoute = "/teamTwo";
                break;
              case 4:
                targetRoute = "/teamFour";
                break;
              case 8:
                targetRoute = "/teamEight";
                break;
              case 16:
                targetRoute = "/teamSixteen";
                break;
              case 32:
                targetRoute = "/teamThirtytwo";
                break;
              case 60:
                targetRoute = "/teamSixty";
                break;
              default:
                break;
            }
            break;
          case 2: // 团体赛
            switch (peopleNum) {
              case 2:
                targetRoute = "/groupTwo";
                break;
              case 4:
                targetRoute = "/groupFour";
                break;
              default:
                break;
            }
            break;
          default:
            break;
        }
        //console.log("[CompeteTeam] Target route determined:", targetRoute);

        // 检查目标路由是否有效
        if (!targetRoute) {
          const errorMsg = this.$store.state.language == 1 ? "Unable to determine target route" : "无法确定目标路由";
          this.$message.error(errorMsg);
          this.loading = false;
          //console.log("[CompeteTeam] Unable to determine target route, showing error message");
          return;
        }

        // 检查目标路由是否与当前路由相同
        if (this.$route.path === targetRoute) {
          this.loading = false;
          //console.log("[CompeteTeam] Already on target route, no navigation needed");
          return;
        }

        // 先调用 setassignId
        //console.log("[CompeteTeam] Calling setassignId with number:", this.selectList[0].number);
        await setassignId({
          number: this.selectList[0].number,
        });

        // 然后再初始化 WebSocket
        //console.log("[CompeteTeam] Initializing WebSocket");
        await websocket.initWebSocket();

        const waitForOpen = () => {
          return new Promise((resolve, reject) => {
            const maxTries = 50; // 最多等待5秒
            let tries = 0;
            const check = () => {
              const status = websocket.getStatus();
              //console.log("[CompeteTeam] WebSocket status:", status);
              if (status === 1) {
                resolve();
              } else {
                tries++;
                if (tries > maxTries) {
                  reject(new Error("WebSocket连接超时"));
                } else {
                  setTimeout(check, 100);
                }
              }
            };
            check();
          });
        };

        await waitForOpen();
        const msg = JSON.stringify({ type: "init" });
        //console.log("[CompeteTeam] Sending init message via WebSocket");
        websocket.sendWebsocket(msg);

        // 使用 router.push 并处理可能的重复导航错误
        //console.log("[CompeteTeam] Navigating to target route:", targetRoute);
        this.$router.push(targetRoute).catch(err => {
          if (err.name !== "NavigationDuplicated") {
            console.error("[CompeteTeam] Navigation error:", err);
            throw err;
          } else {
            //console.log("[CompeteTeam] Navigation duplicated, ignoring");
          }
        });
      } catch (e) {
        console.error("[CompeteTeam] Failed to enter competition:", e);
        this.loading = false;
        if (e.message === "error") {
          this.$message.error(res.message);
        } else {
          const errorMsg = this.$store.state.language == 1 ? "Failed to enter competition: " : "进入比赛失败: ";
          this.$message.error(errorMsg + (e.message || "Unknown error"));
        }
      }
    },
    handleRowClick(row) {
      // 确保 multipleTable 引用存在
      if (!this.$refs.multipleTable) return;

      // 找到该组的首行（rowspan > 0）
      const mainRow = this.tableData.find(r => r.groupKey === row.groupKey && r.rowspan > 0);
      if (!mainRow) return;
      // 判断首行是否已选中
      const isSelected = this.selectList.some(r => r.groupKey === mainRow.groupKey && r.rowspan > 0);
      if (isSelected) {
        this.$refs.multipleTable.toggleRowSelection(mainRow, false);
      } else {
        this.$refs.multipleTable.clearSelection();
        this.$refs.multipleTable.toggleRowSelection(mainRow, true);
      }
    },
    selectableMethod(row, rowIndex) {
      // 只允许合并块的第一行可选，其余合并行不可选
      if (rowIndex === 0) return true;
      const prevRow = this.tableData[rowIndex - 1];
      if (prevRow && prevRow.number === row.number && prevRow.project === row.project) {
        return false;
      }
      return true;
    },
  },
  beforeDestroy() {
    // 确保 multipleTable 引用存在再移除事件监听器
    if (this.$refs.multipleTable && this.$refs.multipleTable.bodyWrapper) {
      this.$refs.multipleTable.bodyWrapper.removeEventListener("scroll", this.handleScroll);
    }
  },
};
</script>
<style lang="scss">
.competeEight-page-dropdown {
  background-color: #394d80 !important;
  border: none !important;
}

.custom-message .el-message__icon {
  width: 10px;
  /* 调整图标的宽度 */
  height: 10px;
  /* 调整图标的高度 */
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
::v-deep .el-table__header {
  background-color: #394d7f;
}

::v-deep .el-table__body td {
  vertical-align: middle !important;
}

.el-popper[x-placement^="bottom"] .popper__arrow::after {
  border-bottom-color: #394d7f !important;
}

.el-popper[x-placement^="bottom"] .popper__arrow {
  border-bottom-color: #394d7f !important;
}

.el-table__row>td {
  border: none;
}

.el-table::before {
  height: 0px;
}

.table-style .el-table__header-wrapper tr {
  font-family: "Arial";
  /* 修改字体 */
  color: white;
  /* 修改字体颜色 */
  font-size: 16px;
  /* 修改字体大小 */
  font-weight: bold;
  /* 修改字体粗细 */
}
</style>
<style scoped>
.export {
  font-size: 14px;
}

.el-select-dropdown__item.selected {
  background-color: #233561 !important;
}

.el-select-dropdown__item {
  color: #fff !important;
}

.el-select-dropdown__item.hover,
.el-select-dropdown__item:hover {
  background-color: #233561 !important;
}

::v-deep .el-table .el-table__header .el-checkbox {
  display: none;
}

::v-deep .myCell .el-checkbox__input {
  display: none;
}

::v-deep .checkCell .el-checkbox__input {
  display: inline-block;
}

::v-deep .el-table__body {
  background-color: #42578d;
}

::v-deep .el-table__header-wrapper {
  color: #ffffff;
}

::v-deep .el-table__header thead tr th {
  border: #002c69 0px solid;
  background-color: rgb(33, 45, 71);
  color: #ffffff;
}

::v-deep .el-table th {
  height: 60px;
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

.el-table th>.cell {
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

::v-deep .el-table__body tr {
  border-bottom: 1px solid #ebeef54a !important;
}

::v-deep .el-table tr {
  background-color: transparent !important;
}



::v-deep .el-select .el-select__caret.el-icon-arrow-up:before {
  content: "\e790";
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
.titlebox {
  width: 100%;
  height: 120px;
  display: flex;
  box-sizing: border-box;
  padding: 0 40px;
  background: url("../assets/installTitle.png");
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
  margin: 0 auto;
  margin-top: 20px;
}

.listbox {
  width: 160px;
  height: 55px;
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
  height: calc(100vh - 200px);
  margin: 0 auto;
  overflow-y: auto;
  max-width: 100%;
  box-sizing: border-box;
  scrollbar-width: thin;
  scrollbar-color: #4e6398 #212d47;
}

.tablebox::-webkit-scrollbar-thumb {
  background: #4e6398;
  border-radius: 8px;
  /* 这里设置圆角，数值越大越圆 */
}

.buttonbox {
  min-width: 130px;
  height: 50px;
  line-height: 46px;
  color: white;
  font-size: 18px;
  text-align: center;
  padding: 0 10px;
  font-weight: bold;
  background: url("../assets/installicon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin-top: 7px;
  cursor: pointer;
  box-sizing: border-box;
}

.uploadbox {
  min-width: 130px;
  height: 50px;
  line-height: 46px;
  color: white;
  font-size: 18px;
  text-align: center;
  font-weight: bold;
  box-sizing: border-box;
}

::v-deep.el-table td.el-table__cell {
  border-bottom: 1px solid #ebeef527 !important;
}

/* 新增选中行高亮样式 */
::v-deep .el-table .selected-row {
  background-color: #233561 !important;
  /* 高亮背景色 */
}


::v-deep.el-table .hover-row>td {
  background-color: #5a6da0 !important;
  /* 纯色底，不透明 */
}

/* 当同时是选中行 + hover 时，保持选中行样式，不让 hover 覆盖 */
::v-deep.el-table .selected-row.hover-row>td {
  background-color: rgba(64, 160, 255, 0) !important;
}
</style>