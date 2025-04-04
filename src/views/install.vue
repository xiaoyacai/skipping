<template>
  <div class="main">
    <div class="mainbox">
      <div class="logbox"></div>
      <div class="titlebox">
        <div class="headbox"></div>
      </div>
      <div class="listbox">
        <!-- <div class="list1"></div> -->
        <!-- <div class="list2" @click="ensure"></div> -->
        <div class="buttonbox" @click="ensure">进入比赛</div>
      </div>
      <div class="installbox">
        <div class="install">
          <div class="setbox">
            <div class="tipsbox" v-if="$store.state.language == 1">
              Competition Name
            </div>
            <div class="tipsbox" v-else>比赛名称</div>
            <el-input v-model="CompetitionName"></el-input>
          </div>
          <div class="setbox">
            <div class="tipsbox" v-if="$store.state.language != 1">比赛模式</div>
            <div class="tipsbox" v-if="$store.state.language == 1">game mode</div>
            <el-select
              class="custom-select"
              v-model="modeVal"
              @change="modeFun"
              v-if="$store.state.language != 1"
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
            <el-select
              class="custom-select"
              v-model="modeVal"
              @change="modeFun"
              v-if="$store.state.language == 1"
            >
              <el-option
                v-for="item in modeOprions1"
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
            <div v-if="$store.state.language != 1" class="tipsbox">数量</div>
            <div v-if="$store.state.language == 1" class="tipsbox">number</div>
            <el-input v-model="num"></el-input>
          </div>
          <div
            class="timebox setbox"
            v-if="modeVal == 1 || modeVal == 2 || modeVal == ''"
          >
          <div class="tipsbox" v-if="$store.state.language != 1">时间测试</div>
          <div class="tipsbox" v-if="$store.state.language == 1">time test</div>
            <el-input v-model="minutes"></el-input> <span>{{ $store.state.language == 1?'minute':'分'}}</span>
            <el-input v-model="seconds"></el-input> <span>{{ $store.state.language == 1?'second':'秒'}}</span>
          </div>
          <div class="timebox setbox" v-if="modeVal == 1"></div>
        </div>
        <div class="install">
          <div class="setbox">
            <div class="tipsbox" v-if="$store.state.language != 1">自动排名</div>
            <div class="tipsbox" v-if="$store.state.language == 1">Automatic ranking</div>
            <el-select v-model="rankingVal" v-if="$store.state.language != 1">
              <el-option
                v-for="item in rankingOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
            <el-select v-model="rankingVal" v-if="$store.state.language == 1">
              <el-option
                v-for="item in rankingOptions1"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </div>
          <div class="setbox">
            <div class="tipsbox" v-if="$store.state.language != 1">语言</div>
            <div class="tipsbox" v-if="$store.state.language == 1">language</div>
            <el-select v-model="languageVal" @change="changeLanguage">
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
            <div class="tipsbox" v-if="$store.state.language != 1" >比赛类型</div>
            <div class="tipsbox" v-if="$store.state.language == 1" >types of competition</div>
            <el-select v-model="typeVal" v-if="$store.state.language != 1" @change="typeFun">
              <el-option
                v-for="item in typeOptions1"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
            <el-select v-model="typeVal" v-if="$store.state.language == 1" @change="typeFun">
              <el-option
                v-for="item in typeOptions2"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </div>
          <div class="setbox">
            <div class="tipsbox" v-if="$store.state.language != 1" >对战人数</div>
            <div class="tipsbox" v-if="$store.state.language == 1" >Number of fighters</div>
            <el-select
              v-model="numberVal"
              @change="battleFun"
              placeholder="请选择"
            >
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
          <span v-if="$store.state.language != 1"> 选手设备管理 </span>
          <span v-if="$store.state.language == 1"> Player equipment management </span>
          <!-- <el-button type="primary">全部断开</el-button> -->
          <div class="operatebox" @click="disconnect">
            <span v-if="$store.state.language == 1"> Disconnect All</span>
            <span v-else> 全部断开</span>
          </div>
        </div>
        <!--2人PK -->
        <div class="twobox" v-if="typeVal == 2 && numberVal == 2">
          <div class="two">
            <div
              style="margin: 10px 0 0 0px"
              v-if="$store.state.language == 1"
            >
              location1
            </div>
            <div v-else style="margin: 10px 0 0 0px">位置1</div>
            <div v-for="(item, index) in twoposition1" :key="index">
              <el-select
                v-model="item.mac"
                placeholder=""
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
            <div
              style="margin: 10px 0 0 0px"
              v-if="$store.state.language == 1"
            >
              location2
            </div>
            <div v-else style="margin: 10px 0 0 0px">位置2</div>
            <div v-for="(item, index) in twoposition2" :key="index">
              <el-select
                v-model="item.mac"
                placeholder=""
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
        <div class="fourbox" v-if="typeVal == 2 && numberVal == 4">
          <div class="four">
            <div
              style="margin: 10px 0 0 0px"
              v-if="$store.state.language == 1"
            >
              location1
            </div>
            <div v-else style="margin: 10px 0 0 0px">位置1</div>
            <div v-for="(item, index) in fourposition1" :key="index">
              <el-select
                v-model="item.mac"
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
            <div
              style="margin: 10px 0 0 0px"
              v-if="$store.state.language == 1"
            >
              location2
            </div>
            <div v-else style="margin: 10px 0 0 0px">位置2</div>
            <div v-for="(item, index) in fourposition2" :key="index">
              <el-select
                v-model="item.mac"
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
            <div
              style="margin: 10px 0 0 0px"
              v-if="$store.state.language == 1"
            >
              location3
            </div>
            <div v-else style="margin: 10px 0 0 0px">位置3</div>
            <div v-for="(item, index) in fourposition3" :key="index">
              <el-select
                v-model="item.mac"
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
            <div
              style="margin: 10px 0 0 0px"
              v-if="$store.state.language == 1"
            >
              location4
            </div>
            <div v-else style="margin: 10px 0 0 0px">位置4</div>
            <div v-for="(item, index) in fourposition4" :key="index">
              <el-select
                v-model="item.mac"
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
        <!-- 多人PK 英文-->
        <div
          class="multiplebox"
          v-if="typeVal == 1 && $store.state.language == 1"
        >
          <div
            v-for="(item, index) in multipleList"
            :key="index"
            class="smallMultiple"
          >
            <div class="tiplebox">
              <!-- <div v-if="item.name">{{ item.name }}</div> -->
              <div>location{{ item.position }}</div>
              <!-- <div v-else>位置{{ item.position }}</div> -->
              <el-select
                v-model="item.mac"
                filterable
                clearable
                placeholder=""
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
        <div
          class="multiplebox"
          v-if="typeVal == 1 && $store.state.language == 0"
        >
          <div
            v-for="(item, index) in multipleList"
            :key="index"
            class="smallMultiple"
          >
            <div class="tiplebox">
              <!-- <div v-if="item.name">{{ item.name }}</div> -->
              <div>位置{{ item.position }}</div>
              <el-select
                v-model="item.mac"
                filterable
                clearable
                placeholder=""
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
import {
  getDevices,
  setCompetition,
  setDisconect,
  getCompetition,
} from "../api/index";
export default {
  data() {
    return {
      modeOprions: [
        {
          value: 1,
          label: "倒计时",
        },
        {
          value: 2,
          label: "倒计数",
        },
      ],
      modeOprions1: [
        {
          value: 1,
          label: "countdown",
        },
        {
          value: 2,
          label: "timedown",
        },
      ],
      modeVal: "",
      CompetitionName: "",
      num: "",
      minutes: "",
      seconds: "",
      rankingOptions: [
        {
          value: 1,
          label: "是",
        },
        {
          value: 0,
          label: "否",
        },
      ],
      rankingOptions1: [
        {
          value: 1,
          label: "yes",
        },
        {
          value: 0,
          label: "no",
        },
      ],
      rankingVal: "",
      languageOptions: [
        {
          value: 0,
          label: "中文",
        },
        {
          value: 1,
          label: "English",
        },
      ],
      languageVal: "",
      typeOptions1: [
        {
          value: 1,
          label: "多人对战",
        },
        {
          value: 2,
          label: "团体赛",
        },
      ],
      typeOptions2: [
        {
          value: 1,
          label: "Multiplayer battle",
        },
        {
          value: 2,
          label: "Team event",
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
          value: "2",
          label: "2",
        },
        {
          value: "4",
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
          mac: "",
          position: "1",
        },
        {
          mac: "",
          position: "1",
        },
        {
          mac: "",
          position: "1",
        },
        {
          mac: "",
          position: "1",
        },
        {
          mac: "",
          position: "1",
        },
        {
          mac: "",
          position: "1",
        },
      ],
      twoposition2: [
        {
          mac: "",
          position: "2",
        },
        {
          mac: "",
          position: "2",
        },
        {
          mac: "",
          position: "2",
        },
        {
          mac: "",
          position: "2",
        },
        {
          mac: "",
          position: "2",
        },
        {
          mac: "",
          position: "2",
        },
      ],
      // 4人团体赛
      fourposition1: [
        {
          mac: "",
          position: "1",
        },
        {
          mac: "",
          position: "1",
        },
        {
          mac: "",
          position: "1",
        },
        {
          mac: "",
          position: "1",
        },
        {
          mac: "",
          position: "1",
        },
        {
          mac: "",
          position: "1",
        },
      ],
      fourposition2: [
        {
          mac: "",
          position: "2",
        },
        {
          mac: "",
          position: "2",
        },
        {
          mac: "",
          position: "2",
        },
        {
          mac: "",
          position: "2",
        },
        {
          mac: "",
          position: "2",
        },
        {
          mac: "",
          position: "2",
        },
      ],
      fourposition3: [
        {
          mac: "",
          position: "3",
        },
        {
          mac: "",
          position: "3",
        },
        {
          mac: "",
          position: "3",
        },
        {
          mac: "",
          position: "3",
        },
        {
          mac: "",
          position: "3",
        },
        {
          mac: "",
          position: "3",
        },
      ],
      fourposition4: [
        {
          mac: "",
          position: "4",
        },
        {
          mac: "",
          position: "4",
        },
        {
          mac: "",
          position: "4",
        },
        {
          mac: "",
          position: "4",
        },
        {
          mac: "",
          position: "4",
        },
        {
          mac: "",
          position: "4",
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
      macList: [],
    };
  },
  mounted() {
    this.getDevices();
    this.getInfo();
  },
  methods: {
    // 获取设备下拉框
    async getDevices() {
      let res = await getDevices();
      // console.log(res,'设备---')
      let arr = [];
      for (let i = 0; i < res.data.length; i++) {
        let obj = { id: "", mac: "" };
        obj.id = res.data[i];
        obj.mac = res.data[i];
        arr.push(obj);
      }
      console.log(arr, "设备---");
      this.macList = arr;
    },
    // 获取设置信息
    async getInfo() {
      let res = await getCompetition();
      console.log(res, "-------");
      this.CompetitionName = res.data.competition_set.name;
      this.modeVal = res.data.competition_set.mode;
      this.num = res.data.competition_set.num;
      // 时间
      this.minutes = Math.floor((res.data.competition_set.seconds % 3600) / 60);
      this.seconds = res.data.competition_set.seconds % 60;
      this.rankingVal = res.data.competition_set.auto_ranking;
      this.languageVal = res.data.competition_set.language;
      this.$store.commit("SET_LANGUAGE", this.languageVal);
      this.typeVal = res.data.competition_set.type;
      this.typeFun(res.data.competition_set.type);
      // 多人对战
      if (this.typeVal == 1) {
        this.numberVal = res.data.competition_set.people_num;
        this.battleFun(res.data.competition_set.people_num);
        if (res.data.devices.length > 0) {
          this.multipleList = res.data.devices;
        }
      } else if (this.typeVal == 2) {
        // 团体赛
        this.numberVal = res.data.competition_set.people_num;
        // 2人团体赛
        if (this.numberVal == 2) {
          this.twoposition1 = res.data.devices.slice(0, 6);
          this.twoposition2 = res.data.devices.slice(6);
        } else if (this.numberVal == 4) {
          // 4人团体赛
          this.fourposition1 = res.data.devices.slice(0, 6);
          this.fourposition2 = res.data.devices.slice(6, 12);
          this.fourposition3 = res.data.devices.slice(12, 18);
          this.fourposition4 = res.data.devices.slice(18);
        }
      }
    },
    // 比赛模式
    modeFun(val) {},
    // 比赛类型
    typeFun(val) {
      //
      this.numberVal = "";
      if (val == 1) {
        this.numberOptions = this.numberOptions1;
      } else if (val == 2) {
        this.numberOptions = this.numberOptions2;
      }
    },
    // 对战人数
    battleFun(val) {
      this.multipleList = [];
      // 多人对战
      if (this.typeVal == 1) {
        for (let i = 0; i < val; i++) {
          let obj = {};
          obj.position = i + 1;
          obj.name = "位置" + obj.position;
          obj.mac = "";
          this.multipleList.push(obj);
        }
        console.log(this.multipleList, "multipleListmultipleList");
      }
      // 双人PK
      if (this.type == 2) {
      }
    },
    // 2人团体赛
    handleTwoChange1(event, index) {
      if (event && event != "") {
        // console.log(event, index);
        // console.log(this.twoposition1, "1212121");
        let arr = this.twoposition1.concat(this.twoposition2);
        // console.log(arr, "----");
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
                this.twoposition1[index].mac = "";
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
              this.twoposition1[index].mac = "";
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
          flag = arr.every((element) => element.mac == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].mac == event && i != index && event != "") {
                console.log(arr[i].mac, i, "******");
                this.$message({
                  message: "请勿重复选择位置",
                  type: "warning",
                  customClass: "warning-message",
                });
                this.twoposition2[index].mac = "";
                return;
              }
            }
          }
        } else {
          for (let i = 0; i < arr.length; i++) {
            if (arr[i].mac == event && i != index && event != "") {
              console.log(arr[i].mac, i, "******");
              this.$message({
                message: "请勿重复选择位置",
                type: "warning",
                customClass: "warning-message",
              });
              this.twoposition2[index].mac = "";
              return;
            }
          }
        }
      }
    },
    // 4人团体赛
    handleFourChange1(event, index) {
      if (event && event != "") {
        let arr = this.fourposition1.concat(this.fourposition2);
        arr = arr.concat(this.fourposition3);
        arr = arr.concat(this.fourposition4);
        // console.log(arr, "----");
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
                this.$message({
                  message: "请勿重复选择位置",
                  type: "warning",
                  customClass: "warning-message",
                });
                this.fourposition1[index].mac = "";
                return;
              }
            }
          }
        } else {
          for (let i = 0; i < arr.length; i++) {
            if (arr[i].mac == event && i != index && event != "") {
              console.log(arr[i].mac, i, "******");
              this.$message({
                message: "请勿重复选择位置",
                type: "warning",
                customClass: "warning-message",
              });
              this.fourposition1[index].mac = "";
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
          flag = arr.every((element) => element.mac == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].mac == event && i != index && event != "") {
                console.log(arr[i].mac, i, "******");
                this.$message({
                  message: "请勿重复选择位置",
                  type: "warning",
                  customClass: "warning-message",
                });
                this.fourposition2[index].mac = "";
                return;
              }
            }
          }
        } else {
          for (let i = 0; i < arr.length; i++) {
            if (arr[i].mac == event && i != index && event != "") {
              console.log(arr[i].mac, i, "******");
              this.$message({
                message: "请勿重复选择位置",
                type: "warning",
                customClass: "warning-message",
              });
              this.fourposition2[index].mac = "";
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
          flag = arr.every((element) => element.mac == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].mac == event && i != index && event != "") {
                console.log(arr[i].mac, i, "******");
                this.$message({
                  message: "请勿重复选择位置",
                  type: "warning",
                  customClass: "warning-message",
                });
                this.fourposition3[index].mac = "";
                return;
              }
            }
          }
        } else {
          for (let i = 0; i < arr.length; i++) {
            if (arr[i].mac == event && i != index && event != "") {
              console.log(arr[i].mac, i, "******");
              this.$message({
                message: "请勿重复选择位置",
                type: "warning",
                customClass: "warning-message",
              });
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
          flag = arr.every((element) => element.mac == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].mac == event && i != index && event != "") {
                console.log(arr[i].mac, i, "******");
                this.$message({
                  message: "请勿重复选择位置",
                  type: "warning",
                  customClass: "warning-message",
                });
                this.fourposition4[index].mac = "";
                return;
              }
            }
          }
        } else {
          for (let i = 0; i < arr.length; i++) {
            if (arr[i].mac == event && i != index && event != "") {
              console.log(arr[i].mac, i, "******");
              this.$message({
                message: "请勿重复选择位置",
                type: "warning",
                customClass: "warning-message",
              });
              this.fourposition4[index].mac = "";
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

    // 确认设置
    async ensure() {
      let seconds = 0;
      if (this.minutes == "") {
        seconds = parseInt(this.seconds);
      } else if (this.seconds != "" && this.minutes != "") {
        seconds = parseInt(this.minutes * 60) + parseInt(this.seconds);
      } else if (this.minutes != "" && this.seconds == "") {
        seconds = parseInt(this.minutes * 60);
      }
      // 比赛类型---人数
      let dataList = [];
      if (this.typeVal == 1) {
        // 多人对战
        dataList = this.multipleList;
      } else if (this.typeVal == 2) {
        // 团体赛
        if (this.numberVal == 2) {
          dataList = this.twoposition1.concat(this.twoposition2);
        } else if (this.numberVal == 4) {
          dataList = this.fourposition1.concat(
            this.fourposition2,
            this.fourposition3,
            this.fourposition4
          );
        }
      }
      let res = await setCompetition({
        name: this.CompetitionName,
        mode: this.modeVal,
        num: this.num,
        seconds: seconds,
        auto_ranking: this.rankingVal,
        language: this.languageVal,
        type: this.typeVal,
        people_num: this.numberVal,
        data: dataList,
      });
      if (res.result == 1) {
        this.$store.commit("SET_LANGUAGE", this.languageVal);
        // this.$message.success(res.message);
        this.$message({
          message: res.message,
          type: "success",
          customClass: "warning-message",
        });
        if (this.typeVal == 2 && this.numberVal == 2) {
          this.$router.push("/groupTwo");
        }
        if (this.typeVal == 2 && this.numberVal == 4) {
          this.$router.push("/groupFour");
        }
        if (this.typeVal == 1 && this.numberVal == 2) {
          this.$router.push("/teamTwo");
        }
        if (this.typeVal == 1 && this.numberVal == 4) {
          this.$router.push("/teamFour");
        }
        if (this.typeVal == 1 && this.numberVal == 8) {
          this.$router.push("/teamEight");
        }
        if (this.typeVal == 1 && this.numberVal == 16) {
          this.$router.push("/teamSixteen");
        }
        if (this.typeVal == 1 && this.numberVal == 32) {
          this.$router.push("/teamThirtytwo");
        }
        if (this.typeVal == 1 && this.numberVal == 60) {
          this.$router.push("/teamSixty");
        }
      } else {
        // this.$message.error(res.message);
        this.$message({
          message: res.message,
          type: "error",
          customClass: "warning-message",
        });
      }
    },
    // 全部断开
    async disconnect() {
      let res = await setDisconect();
      console.log(res);
      if (res.result == 1) {
        // this.$message.success(res.message)
        this.$message({
          message: res.message,
          type: "success",
          customClass: "warning-message",
        });
      } else {
        // this.$message.error(res.message);
        this.$message({
          message: res.message,
          type: "error",
          customClass: "warning-message",
        });
      }
    },
    //
    changeLanguage(val) {
      console.log(val, "=========");
      this.typeOptions = this.$store.commit("SET_LANG", val);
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
  width: 75px !important;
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
  background: url("../assets/installHead.png");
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
  cursor: pointer;
}

.list2 {
  width: 60px;
  height: 45px;
  background: url("../assets/PC-icon6.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  transition: transform 0.3s ease;
}
.list2:hover {
  background-position: new-position;
  background: url("../assets/PC-icon5.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  cursor: pointer;
}
.installbox {
  width: 100%;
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
  width: 1560px;
  box-sizing: border-box;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
}
.setbox {
  width: 280px;
  height: 100px;
  background: url("../assets/installicon2.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  padding: 10px 0;
  // text-align: center;
}
.tipsbox {
  margin-left: 10px;
}
.managebox {
  // width: 82%;
  width: 1560px;
  box-sizing: border-box;
  margin: 0 auto;
  margin-top: 30px;
}
.managetitle {
  line-height: 40px;
  display: flex;
}
.operatebox {
  // width: 120px;
  height: 45px;
  line-height: 40px;
  text-align: center;
  font-size: 18px;
  background: url("../assets/installicon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin-left: 20px;
  cursor: pointer;
  padding: 0 18px;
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
  background: url("../assets/installicon2.png");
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
  background: url("../assets/installicon2.png");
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
.tiplebox {
  width: 250px;
  background: url("../assets/installicon2.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  // background-color: blue;
  margin: 0 auto;
  padding-top: 10px;
  box-sizing: border-box;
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
  // margin-top: 7px;
  cursor: pointer;
}
</style>