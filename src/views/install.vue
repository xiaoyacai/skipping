<template>
  <div class="main">
    <div class="mainbox">
      <div class="logbox"></div>
    <div class="titlebox">
      <div class="headbox"></div>
    </div>
    <div class="listbox">
      <div class="list1"></div>
      <div class="list2"></div>
    </div>
    <div class="installbox">
      <div class="install">
        <div class="setbox">
          <div class="tipsbox">比赛名称</div>
          <el-input
            v-model="CompetitionName"
            placeholder="请输入内容"
          ></el-input>
        </div>
        <div class="setbox">
          <div class="tipsbox">比赛模式</div>
          <el-select
            class="custom-select"
            v-model="modeVal"
            placeholder="请选择"
            @change="modeFun"
          >
            <el-option
              v-for="item in modeOprions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
            <template slot="suffix">
              <i class="el-icon custom-icon"></i>
            </template>
          </el-select>
        </div>
        <div class="setbox" v-if="modeVal == 2 || modeVal == ''">
          <div class="tipsbox">数量</div>
          <el-input v-model="num" placeholder="请输入内容"></el-input>
        </div>
        <div
          class="timebox setbox"
          v-if="modeVal == 1 || modeVal == 2 || modeVal == ''"
        >
          <div class="tipsbox">时间设置</div>
          <el-input v-model="minutes"></el-input> 分
          <el-input v-model="seconds"></el-input> 秒
        </div>
        <div class="timebox setbox" v-if="modeVal == 1"></div>
      </div>
      <div class="install">
        <div class="setbox">
          <div class="tipsbox">自动排名</div>
          <el-select v-model="rankingVal" placeholder="请选择">
            <el-option
              v-for="item in rankingOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </div>
        <div class="setbox">
          <div class="tipsbox">语言</div>
          <el-select v-model="languageVal" placeholder="请选择">
            <el-option
              v-for="item in languageOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </div>
        <div class="setbox">
          <div class="tipsbox">比赛类型</div>
          <el-select v-model="typeVal" @change="typeFun" placeholder="请选择">
            <el-option
              v-for="item in typeOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </div>
        <div class="setbox">
          <div class="tipsbox">对战人数</div>
          <el-select v-model="numberVal" @change="battleFun" placeholder="请选择">
            <el-option
              v-for="item in numberOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </div>
      </div>
    </div>
    <!-- 选手设备管理 -->
    <div class="managebox">
      <div class="managetitle">
        选手设备管理 
        <!-- <el-button type="primary">全部断开</el-button> -->
        <div class="operatebox">全部断开</div>
      </div>
      <!--2人PK -->
      <div class="twobox" v-if="typeVal == 2&&numberVal == 1">
        <div class="two">
          <div style="margin:10px 0 0 0px">位置1</div>
          <div v-for="(item, index) in twoposition1" :key="index">
            <el-select
              v-model="item.position"
              placeholder="请选择"
              filterable
              clearable
              @change="handleTwoChange1($event, index)"
            >
              <el-option
                v-for="item in macList"
                :key="item.id"
                :label="item.mac"
                :value="item.id"
              >
              </el-option>
            </el-select>
          </div>
        </div>
        <div class="two">
          <div style="margin:10px 0 0 0px">位置2</div>
          <div v-for="(item, index) in twoposition2" :key="index">
            <el-select
              v-model="item.position"
              placeholder="请选择"
              filterable
              clearable
              @change="handleTwoChange2($event, index)"
            >
              <el-option
                v-for="item in macList"
                :key="item.id"
                :label="item.mac"
                :value="item.id"
              >
              </el-option>
            </el-select>
          </div>
        </div>
        <div class="two1"></div>
        <div class="two1"></div>
      </div>
      <!-- 4人PK -->
      <div class="fourbox" v-if="typeVal == 2&&numberVal == 2">
        <div class="four">
          <div style="margin:10px 0 0 0px">位置1</div>
          <div v-for="(item, index) in fourposition1" :key="index">
            <el-select
              v-model="item.position"
              placeholder="请选择"
              filterable
              clearable
              @change="handleFourChange1($event, index)"
            >
              <el-option
                v-for="item in macList"
                :key="item.id"
                :label="item.mac"
                :value="item.id"
              >
              </el-option>
            </el-select>
          </div>
        </div>
        <div class="four">
          <div style="margin:10px 0 0 0px">位置2</div>
          <div v-for="(item, index) in fourposition2" :key="index">
            <el-select
              v-model="item.position"
              placeholder="请选择"
              filterable
              clearable
              @change="handleFourChange2($event, index)"
            >
              <el-option
                v-for="item in macList"
                :key="item.id"
                :label="item.mac"
                :value="item.id"
              >
              </el-option>
            </el-select>
          </div>
        </div>
        <div class="four">
          <div style="margin:10px 0 0 0px">位置3</div>
          <div v-for="(item, index) in fourposition3" :key="index">
            <el-select
              v-model="item.position"
              placeholder="请选择"
              filterable
              clearable
              @change="handleFourChange3($event, index)"
            >
              <el-option
                v-for="item in macList"
                :key="item.id"
                :label="item.mac"
                :value="item.id"
              >
              </el-option>
            </el-select>
          </div>
        </div>
        <div class="four">
          <div style="margin:10px 0 0 0px">位置4</div>
          <div v-for="(item, index) in fourposition4" :key="index">
            <el-select
              v-model="item.position"
              placeholder="请选择"
              filterable
              clearable
              @change="handleFourChange4($event, index)"
            >
              <el-option
                v-for="item in macList"
                :key="item.id"
                :label="item.mac"
                :value="item.id"
              >
              </el-option>
            </el-select>
          </div>
        </div>
      </div>
      <!-- 多人PK -->
      <div class="multiplebox" v-if="typeVal == 1">
        <div
          v-for="(item, index) in multipleList"
          :key="index"
          class="smallMultiple"
        >
        <div class="tiplebox">
          <div>{{ item.name }}</div>
          <el-select
            v-model="item.mac"
            placeholder="请选择"
            filterable
            clearable
            @change="handleMultipleChange($event, index)"
          >
            <el-option
              v-for="item in macList"
              :key="item.id"
              :label="item.mac"
              :value="item.id"
            >
            </el-option>
          </el-select>
        </div>
      </div>
      </div>
    </div>
  </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      modeOprions: [
        {
          value: "1",
          label: "倒计时",
        },
        {
          value: "2",
          label: "倒计数",
        },
      ],
      modeVal: "",
      CompetitionName: "",
      num: "",
      minutes: "",
      seconds: "",
      rankingOptions: [
        {
          value: "1",
          label: "是",
        },
        {
          value: "2",
          label: "否",
        },
      ],
      rankingVal: "",
      languageOptions: [
        {
          value: "1",
          label: "中文",
        },
        {
          value: "2",
          label: "English",
        },
      ],
      languageVal: "",
      typeOptions: [
        {
          value: "1",
          label: "多人对战",
        },
        {
          value: "2",
          label: "双人PK",
        },
      ],
      typeVal: "",
      // 多人pk
      numberOptions1: [
        {
          value: "2",
          label: "2",
        },
        {
          value: "4",
          label: "4",
        },
        {
          value: "8",
          label: "8",
        },
        {
          value: "16",
          label: "16",
        },
        {
          value: "32",
          label: "32",
        },
        {
          value: "60",
          label: "60",
        },
      ],
      // 双人PK
      numberOptions2: [
        {
          value: "1",
          label: "2",
        },
        {
          value: "2",
          label: "4",
        },
      ],
      numberOptions: [],

      numberVal: "",
      // 选手设备管理部分-----------
      contestantList: [
        {
          contestant: "选手1",
          num: "",
        },
        {
          contestant: "选手2",
          num: "",
        },
        {
          contestant: "选手3",
          num: "",
        },
        {
          contestant: "选手4",
          num: "",
        },
        {
          contestant: "选手5",
          num: "",
        },
        {
          contestant: "选手6",
          num: "",
        },
      ],
      // 2人团体赛
      twopositionList: [
        {
          id: "1",
          position1: "",
          position2: "",
          position3: "",
          position4: "",
          position5: "",
          position6: "",
        },
        {
          id: "2",
          position1: "",
          position2: "",
          position3: "",
          position4: "",
          position5: "",
          position6: "",
        },
      ],

      // twoposition1: {
      //   position1: "",
      //   position2: "",
      //   position3: "",
      //   position4: "",
      //   position5: "",
      //   position6: "",
      // },
      twoposition1: [
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
      ],
      twoposition2: [
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
      ],
      // 4人团体赛
      fourposition1: [
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
      ],
      fourposition2: [
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
      ],
      fourposition3: [
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
      ],
      fourposition4: [
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
        {
          position: "",
        },
      ],

      //多人pk列表------------------------------------
      multipleList: [
        // {
        //   id: "1",
        //   name: "位置1",
        //   mac: "",
        // },
        // {
        //   id: "2",
        //   name: "位置2",
        //   mac: "",
        // },
        // {
        //   id: "3",
        //   name: "位置3",
        //   mac: "",
        // },
        // {
        //   id: "4",
        //   name: "位置4",
        //   mac: "",
        // },
        // {
        //   id: "5",
        //   name: "位置5",
        //   mac: "",
        // },
        // {
        //   id: "6",
        //   name: "位置6",
        //   mac: "",
        // },
        // {
        //   id: "7",
        //   name: "位置1",
        //   mac: "",
        // },
        // {
        //   id: "8",
        //   name: "位置2",
        //   mac: "",
        // },
        // {
        //   id: "9",
        //   name: "位置3",
        //   mac: "",
        // },
        // {
        //   id: "10",
        //   name: "位置4",
        //   mac: "",
        // },
        // {
        //   id: "11",
        //   name: "位置5",
        //   mac: "",
        // },
        // {
        //   id: "12",
        //   name: "位置6",
        //   mac: "",
        // },
      ],

      // 设备列表mac
      macList: [
        {
          id: "1",
          mac: "123",
        },
        {
          id: "2",
          mac: "456",
        },
        {
          id: "3",
          mac: "789",
        },
      ],
    };
  },
  methods: {
    // 比赛模式
    modeFun(val) {},
    // 比赛类型
    typeFun(val) {
      // 
      this.numberVal = ''
      if (val == 1) {
        this.numberOptions = this.numberOptions1;
      } else if (val == 2) {
        this.numberOptions = this.numberOptions2;
      }
    },
    // 对战人数
    battleFun(val){
      this.multipleList = []
      // 多人对战
      if(this.typeVal == 1){
        for(let i =0;i<val;i++){
          let obj = {}
          obj.id = i+1
          obj.name = '位置' + obj.id
          obj.mac = ''
          this.multipleList.push(obj)
        }
        console.log(this.multipleList,'multipleListmultipleList')
      }
      // 双人PK
      if(this.type == 2){

      }
    },
    // 2人团体赛
    handleTwoChange1(event, index) {
      if (event && event != "") {
        // console.log(event, index);
        // console.log(this.twoposition1, "1212121");
        let arr = this.twoposition1.concat(this.twoposition2);
        console.log(arr, "----");
        if (index == 0) {
          // 如果是第一个可以选，其他的没选
          // 如果有其他的有选择过的
          let flag = true;
          flag = arr.every((element) => element.position == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].position == event && i != index && event != "") {
                console.log(arr[i].position, i, "******");
                // this.$message.error("请勿重复选择位置");
                this.$message({
                  message: "请勿重复选择位置",
                  type: "warning",
                  customClass: "warning-message",
                });
                this.twoposition1[index].position = "";
                return;
              }
            }
          }
        } else {
          for (let i = 0; i < arr.length; i++) {
            if (arr[i].position == event && i != index && event != "") {
              console.log(arr[i].position, i, "******");
              // this.$message.error("请勿重复选择位置");
              this.$message({
                message: "请勿重复选择位置",
                type: "warning",
                customClass: "warning-message",
              });
              this.twoposition1[index].position = "";
              return;
            }
          }
        }
      }
    },
    handleTwoChange2(event, index) {
      if (event && event != "") {
        // console.log(event, index);
        // console.log(this.twoposition2, "1212121");
        let arr = this.twoposition2.concat(this.twoposition1);
        console.log(arr, "----");
        if (index == 0) {
          // 如果是第一个可以选，其他的没选
          // 如果有其他的有选择过的
          let flag = true;
          flag = arr.every((element) => element.position == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].position == event && i != index && event != "") {
                console.log(arr[i].position, i, "******");
                this.$message.error("请勿重复选择位置");
                this.twoposition2[index].position = "";
                return;
              }
            }
          }
        } else {
          for (let i = 0; i < arr.length; i++) {
            if (arr[i].position == event && i != index && event != "") {
              console.log(arr[i].position, i, "******");
              this.$message.error("请勿重复选择位置");
              this.twoposition2[index].position = "";
              return;
            }
          }
        }
      }
    },
    // 4人团体赛
    handleFourChange1(event, index) {
      if (event && event != "") {
        let arr = this.fourposition1.concat(this.twoposition2);
        arr = arr.concat(this.fourposition3);
        arr = arr.concat(this.fourposition4);
        // console.log(arr, "----");
        if (index == 0) {
          // 如果是第一个可以选，其他的没选
          // 如果有其他的有选择过的
          let flag = true;
          flag = arr.every((element) => element.position == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].position == event && i != index && event != "") {
                console.log(arr[i].position, i, "******");
                this.$message.error("请勿重复选择位置");
                this.fourposition1[index].position = "";
                return;
              }
            }
          }
        } else {
          for (let i = 0; i < arr.length; i++) {
            if (arr[i].position == event && i != index && event != "") {
              console.log(arr[i].position, i, "******");
              this.$message.error("请勿重复选择位置");
              this.fourposition1[index].position = "";
              return;
            }
          }
        }
      }
    },
    handleFourChange2(event, index) {
      if (event && event != "") {
        let arr = this.fourposition2.concat(this.fourposition1);
        arr = arr.concat(this.fourposition3);
        arr = arr.concat(this.fourposition4);
        console.log(arr, "----");
        if (index == 0) {
          // 如果是第一个可以选，其他的没选
          // 如果有其他的有选择过的
          let flag = true;
          flag = arr.every((element) => element.position == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].position == event && i != index && event != "") {
                console.log(arr[i].position, i, "******");
                this.$message.error("请勿重复选择位置");
                this.fourposition2[index].position = "";
                return;
              }
            }
          }
        } else {
          for (let i = 0; i < arr.length; i++) {
            if (arr[i].position == event && i != index && event != "") {
              console.log(arr[i].position, i, "******");
              this.$message.error("请勿重复选择位置");
              this.fourposition2[index].position = "";
              return;
            }
          }
        }
      }
    },
    handleFourChange3(event, index) {
      if (event && event != "") {
        let arr = this.fourposition3.concat(this.fourposition1);
        arr = arr.concat(this.fourposition2);
        arr = arr.concat(this.fourposition4);
        // console.log(arr, "----");
        if (index == 0) {
          // 如果是第一个可以选，其他的没选
          // 如果有其他的有选择过的
          let flag = true;
          flag = arr.every((element) => element.position == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].position == event && i != index && event != "") {
                console.log(arr[i].position, i, "******");
                this.$message.error("请勿重复选择位置111");
                this.fourposition3[index].position = "";
                return;
              }
            }
          }
        } else {
          for (let i = 0; i < arr.length; i++) {
            if (arr[i].position == event && i != index && event != "") {
              console.log(arr[i].position, i, "******");
              this.$message.error("请勿重复选择位置111");
              this.fourposition3[index].position = "";
              return;
            }
          }
        }
      }
    },
    handleFourChange4(event, index) {
      if (event && event != "") {
        let arr = this.fourposition4.concat(this.fourposition1);
        arr = arr.concat(this.fourposition2);
        arr = arr.concat(this.fourposition3);
        // console.log(arr, "----");
        if (index == 0) {
          // 如果是第一个可以选，其他的没选
          // 如果有其他的有选择过的
          let flag = true;
          flag = arr.every((element) => element.position == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].position == event && i != index && event != "") {
                console.log(arr[i].position, i, "******");
                this.$message.error("请勿重复选择位置");
                this.fourposition4[index].position = "";
                return;
              }
            }
          }
        } else {
          for (let i = 0; i < arr.length; i++) {
            if (arr[i].position == event && i != index && event != "") {
              console.log(arr[i].position, i, "******");
              this.$message.error("请勿重复选择位置");
              this.fourposition4[index].position = "";
              return;
            }
          }
        }
      }
    },
    // 多人PK
    handleMultipleChange(event, index) {
      if (event && event != "") {
        // console.log(event, index);
        // console.log(this.twoposition1, "1212121");
        let arr = this.multipleList;
        console.log(arr, "----");
        if (index == 0) {
          // 如果是第一个可以选，其他的没选
          // 如果有其他的有选择过的
          let flag = true;
          flag = arr.every((element) => element.mac == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].mac == event && i != index && event != "") {
                console.log(arr[i].mac, i, "******");
                // this.$message.error("请勿重复选择位置");
                this.$message({
                  message: "请勿重复选择位置",
                  type: "warning",
                  customClass: "warning-message",
                });
                this.multipleList[index].mac = "";
                return;
              }
            }
          }
        } else {
          for (let i = 0; i < arr.length; i++) {
            if (arr[i].mac == event && i != index && event != "") {
              console.log(arr[i].mac, i, "******");
              // this.$message.error("请勿重复选择位置");
              this.$message({
                message: "请勿重复选择位置",
                type: "warning",
                customClass: "warning-message",
              });
              this.multipleList[index].mac = "";
              return;
            }
          }
        }
      }
    },
  },
};
</script>

<style lang="scss">
.custom-message .el-message__icon {
  width: 10px; /* 调整图标的宽度 */
  height: 10px; /* 调整图标的高度 */
}
.warning-message {
  font-size: 16px;
  // background-color: #fff;
  // border-color: #faecd8;
  .el-message__content {
    color: #555;
  }
  .el-message__icon {
    font-size: 24px;
  }
}
</style>
<style scoped>
/* ::v-deep .custom-select .el-input__suffix .el-input__suffix-inner {
  display: none; 
} */
::v-deep .el-select .el-select__caret.el-icon-arrow-up:before {
  content: "\e790";
  /* content: url("../assets/el-icon-key.png"); */
  font-size: 24px;
  /* color: rgb(175,186,214);
  position: absolute;
  width: 100%;
  height: 100%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%); */
}

::v-deep .setbox .el-input {
  width: 280px;
  margin-top: 5px;
}
::v-deep .setbox .el-input__inner {
  width: 280px;
  background-color: transparent;
  color: white;
  margin-top: 5px;
  border: none !important;
  box-shadow: none !important;
  background-color: rgba(68, 98, 158, 0.7) !important;
}
::v-deep .el-input {
  width: 250px;
  margin-top: 5px;
}
::v-deep .el-input__inner {
  width: 250px;
  background-color: transparent;
  color: white;
  margin-top: 5px;
  border: none !important;
  box-shadow: none !important;
  background-color: rgba(68, 98, 158, 0.7) !important;
}

::v-deep .timebox .el-input {
  width: 80px !important;
  margin-top: 5px;
}
::v-deep .timebox .el-input__inner {
  width: 80px;
  background-color: transparent;
  color: white;
  margin-top: 5px;
}
</style>

<style lang="scss" scoped>
.main {
  width: 100%;
  height: 100%;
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
  background: url('../assets/installHead.png');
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
.installbox {
  width:100%;
  margin-top: 30px;
  margin: 0 auto;
  box-sizing: border-box;
  // box-sizing: border-box;
  // padding: 0 40px;
  // display: flex;
  // justify-content: space-between;
}
.install {
  // width: 82%;
  width:1560px;
  box-sizing: border-box;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  
}
.setbox {
  width: 280px;
  height: 100px;
  background: url('../assets/installicon2.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
  padding: 10px 0;
  // text-align: center;
}
.tipsbox {
  // margin-left: 10px;
}
.managebox {
  // width: 82%;
  width:1560px;
  box-sizing: border-box;
  margin: 0 auto;
  margin-top: 30px;
  
}
.managetitle{
  line-height: 40px;
  display: flex;
}
.operatebox{
  width:120px;
  height:45px;
  line-height: 40px;
  text-align: center;
  font-size: 18px;
  background: url('../assets/installicon1.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin-left: 20px;
}
// 2人团体赛
.twobox {
  // width: 100%;
  width: 1540px;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
}
.two {
  width: 250px;
  background: url('../assets/installicon2.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
  
}
.two1 {
  width: 250px;
  
}
// 4人团体赛
.fourbox {
  width: 1540px;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  // background-color: aqua;
}
.four {
  width: 250px;
  background: url('../assets/installicon2.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.multiplebox {
  width: 100%;
  display: flex;
  margin-top: 10px;
  // justify-content: space-between;
  flex-wrap: wrap;
  // background: url('../assets/installicon2.png');
  // background-repeat: no-repeat;
  // background-size: 100% 100%;
}
.smallMultiple {
  width: 260px;
  margin-bottom: 15px;
  // margin-left: 2px;
  box-sizing: border-box;

}
.tiplebox{
  width: 250px;
  background: url('../assets/installicon2.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
  // background-color: blue;
 margin: 0 auto;
 padding-top: 10px;
 box-sizing: border-box;

}
</style>