<template>
  <div class="main" :key="refreshTimestamp">
    <TeamHeader
      :goinstall="goinstall"
      :title="$store.state.language !== 1 ? '比赛设置' : 'Competition Settings'"
    />
    <!-- 加载遮罩层 -->
    <Loading v-if="loading" />

    <div class="mainbox">
      <div class="showbox" v-show="!loading">
        <div class="isInstall">
          <span v-if="isSaving">
            <i class="el-icon-loading"></i>
            {{ $store.state.language !== 1 ? '正在保存...' : 'Saving...' }}
          </span>
          <span v-else-if="saveSuccess">
            <i class="el-icon-success success-green"></i>
            {{ $store.state.language !== 1 ? '保存成功' : 'Saved successfully'}}
          </span>
          <span v-else>
            <!-- 可选：未保存 -->
          </span>
        </div>
        <div class="contentbox">
          <!-- 比赛 -->
          <div class="installbox">
            <div class="managetitle">
              <div v-if="$store.state.language !== 1">比赛设置</div>
              <div v-if="$store.state.language == 1">Game Settings</div>
            </div>
            <div class="install">
              <div class="setbox">
                <div class="tipsbox" v-if="$store.state.language == 1">Competition Name</div>
                <div class="tipsbox" v-else>比赛名称</div>
                <el-input v-model="CompetitionName" @input="debounceEnsure"></el-input>
              </div>
              <div class="setbox">
                <div class="tipsbox" v-if="$store.state.language != 1">比赛模式</div>
                <div class="tipsbox" v-if="$store.state.language == 1">game mode</div>
                <el-select
                  class="custom-select"
                  v-model="modeVal"
                  @change="modeFunAndEnsure"
                  v-if="$store.state.language != 1"
                  popper-class="install-page-dropdown"
                >
                  <el-option
                    v-for="item in modeOprions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                  <template slot="suffix">
                    <i class="el-icon custom-icon"></i>
                  </template>
                </el-select>
                <el-select
                  class="custom-select"
                  v-model="modeVal"
                  @change="modeFunAndEnsure"
                  v-if="$store.state.language == 1"
                  popper-class="install-page-dropdown"
                >
                  <el-option
                    v-for="item in modeOprions1"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                  <template slot="suffix">
                    <i class="el-icon custom-icon"></i>
                  </template>
                </el-select>
              </div>
              <div class="setbox" v-if="modeVal == 2 || modeVal == ''">
                <div v-if="$store.state.language != 1" class="tipsbox">数量</div>
                <div v-if="$store.state.language == 1" class="tipsbox">number</div>
                <el-input v-model="num" @input="debounceEnsure"></el-input>
              </div>
              <div class="timebox setbox" v-if="modeVal == 1 || modeVal == 2 || modeVal == ''">
                <div class="tipsbox" v-if="$store.state.language != 1">时间设置</div>
                <div class="tipsbox" v-if="$store.state.language == 1">time test</div>
                <el-input v-model="minutes" class="halfTimeInput" @input="debounceEnsure"></el-input>
                <span>
                  {{
                  $store.state.language == 1 ?
                  "minute" : "分" }}
                </span>
                <el-input v-model="seconds" class="halfTimeInput" @input="debounceEnsure"></el-input>
                <span>
                  {{
                  $store.state.language == 1 ? "second" : "秒" }}
                </span>
              </div>
              <div class="timebox setbox" v-if="modeVal == 1"></div>
            </div>
            <div class="install">
              <div class="setbox">
                <div class="tipsbox" v-if="$store.state.language != 1">自动排名</div>
                <div class="tipsbox" v-if="$store.state.language == 1">Automatic ranking</div>
                <el-select
                  v-model="rankingVal"
                  @change="ensure"
                  v-if="$store.state.language != 1"
                  popper-class="install-page-dropdown"
                >
                  <el-option
                    v-for="item in rankingOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
                <el-select
                  v-model="rankingVal"
                  @change="ensure"
                  v-if="$store.state.language == 1"
                  popper-class="install-page-dropdown"
                >
                  <el-option
                    v-for="item in rankingOptions1"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </div>
              <div class="setbox">
                <div class="tipsbox" v-if="$store.state.language != 1">语言</div>
                <div class="tipsbox" v-if="$store.state.language == 1">language</div>
                <el-select
                  v-model="languageVal"
                  @change="changeLanguageAndEnsure"
                  popper-class="install-page-dropdown"
                >
                  <el-option
                    v-for="item in languageOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </div>
              <div class="setbox">
                <div class="tipsbox" v-if="$store.state.language != 1">比赛类型</div>
                <div class="tipsbox" v-if="$store.state.language == 1">types of competition</div>
                <el-select
                  v-model="typeVal"
                  v-if="$store.state.language != 1"
                  @change="typeFunAndEnsure"
                  popper-class="install-page-dropdown"
                >
                  <el-option
                    v-for="item in typeOptions1"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
                <el-select
                  v-model="typeVal"
                  v-if="$store.state.language == 1"
                  @change="typeFunAndEnsure"
                  popper-class="install-page-dropdown"
                >
                  <el-option
                    v-for="item in typeOptions2"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </div>
              <div class="setbox">
                <div class="tipsbox" v-if="$store.state.language !== 1">对战人数</div>
                <div class="tipsbox" v-if="$store.state.language == 1">Number of fighters</div>
                <el-select
                  popper-class="install-page-dropdown"
                  v-model="numberVal"
                  @change="battleFunAndEnsure"
                  :placeholder="$store.state.language !== 1 ? '请选择' : 'Please select'"
                >
                  <el-option
                    v-for="item in numberOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </div>
            </div>
          </div>
          <!-- 选择信道 -->
          <div class="communication-content">
            <div class="managetitle">
              <div v-if="$store.state.language != 1">信道管理</div>
              <div v-if="$store.state.language == 1">channel management</div>
            </div>
            <div class="multiplebox">
              <div class="smallMultiple">
                <div class="tiplebox">
                  <div class="tipsbar">
                    <span class="tipsbox" v-if="$store.state.language != 1">选择信道</span>
                    <span class="tipsbox" v-if="$store.state.language == 1">Select channel</span>
                  </div>
                  <el-select
                    v-model="selectedChannel"
                    placeholder
                    popper-class="install-page-dropdown"
                    @change="ensure"
                  >
                    <el-option
                      v-for="channel in channelOptions"
                      :key="channel"
                      :label="channel"
                      :value="channel"
                    ></el-option>
                  </el-select>
                </div>
              </div>
            </div>
          </div>

          <!-- 选手设备管理 -->
          <div class="managebox">
            <div class="managetitle">
              <div v-if="$store.state.language != 1">选手设备管理</div>
              <div v-if="$store.state.language == 1">Player equipment management</div>
              <!-- <el-button type="primary">全部断开</el-button> -->
              <div class="operatebox" @click="disconnect">
                <span v-if="$store.state.language == 1">Disconnect All</span>
                <span v-else>全部断开</span>
              </div>
            </div>
            <div class="programBox">
              <!--2人PK -->
              <div class="twobox" v-if="typeVal == 2 && numberVal == 2">
                <div class="two">
                  <div class="tipsbox" v-if="$store.state.language == 1">location1</div>
                  <div v-else class="tipsbox">位置1</div>
                  <div v-for="(item, index) in twoposition1" :key="index">
                    <el-select
                      :no-data-text="$store.state.language === 1 ? 'No Data' : '暂无数据'"
                      v-model="item.mac"
                      :placeholder="$store.state.language !== 1 ? '请选择' : 'Please select'"
                      filterable
                      clearable
                      @change="handleTwoChange1AndEnsure2($event, index)"
                      popper-class="install-page-dropdown"
                    >
                      <el-option
                        v-for="item in macList"
                        :key="item.id"
                        :label="item.mac"
                        :value="item.id"
                      ></el-option>
                    </el-select>
                  </div>
                </div>
                <div class="two">
                  <div class="tipsbox" v-if="$store.state.language == 1">location2</div>
                  <div v-else class="tipsbox">位置2</div>
                  <div v-for="(item, index) in twoposition2" :key="index">
                    <el-select
                      :placeholder="$store.state.language !== 1 ? '请选择' : 'Please select'"
                      :no-data-text="$store.state.language === 1 ? 'No Data' : '暂无数据'"
                      v-model="item.mac"
                      filterable
                      clearable
                      @change="handleTwoChange2AndEnsure2($event, index)"
                      popper-class="install-page-dropdown"
                    >
                      <el-option
                        v-for="item in macList"
                        :key="item.id"
                        :label="item.mac"
                        :value="item.id"
                      ></el-option>
                    </el-select>
                  </div>
                </div>
                <div class="two1"></div>
                <div class="two1"></div>
              </div>
              <!-- 4人PK -->
              <div class="multiplebox" v-if="typeVal == 2 && numberVal == 4">
                <div class="four" v-for="(group, gIdx) in fourGroups" :key="gIdx">
                  <div class="tipsbox">{{ group.label }}</div>
                  <div v-for="(item, index) in group.list" :key="index">
                    <el-select
                      :no-data-text="$store.state.language === 1 ? 'No Data' : '暂无数据'"
                      v-model="item.mac"
                      :placeholder="$store.state.language !== 1 ? '请选择' : 'Please select'"
                      filterable
                      clearable
                      @change="group.handler($event, index, group.group)"
                      popper-class="install-page-dropdown"
                    >
                      <el-option
                        v-for="mac in macList"
                        :key="mac.id"
                        :label="mac.mac"
                        :value="mac.id"
                      />
                    </el-select>
                  </div>
                </div>
              </div>
              <!-- 多人PK-->

              <div class="multiplebox" v-if="typeVal == 1">
                <div v-for="(item, index) in multipleList" :key="index" class="smallMultiple">
                  <div class="tiplebox">
                    <!-- <div v-if="item.name">{{ item.name }}</div> -->
                    <div class="tipsbar">
                      <div
                        class="tipsbox"
                      >{{ $store.state.language === 1 ? "location" : "位置" }}{{ item.position }}</div>
                    </div>
                    <el-select
                      :no-data-text="$store.state.language === 1 ? 'No Data' : '暂无数据'"
                      :placeholder="$store.state.language !== 1 ? '请选择' : 'Please select'"
                      v-model="item.mac"
                      filterable
                      clearable
                      @change="handleTwoChange1AndEnsure2($event, index)"
                      @visible-change="(visible) => { currentSelectIndex = index; handleVisibleChange(visible); }"
                      popper-class="install-page-dropdown"
                    >
                      <el-option
                        v-for="item in macList"
                        :key="item.id"
                        :label="item.mac"
                        :value="item.id"
                      ></el-option>
                    </el-select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Loading from "../components/Loading.vue";
import TeamHeader from "../components/TeamHeader.vue";

import { mapState, mapMutations } from "vuex";
import { getDevices, setCompetition, setDisconect, getCompetition, setCompetition2 } from "../api/index";
export default {
  name: "Install",
  components: { Loading, TeamHeader },
  data() {
    return {
      goinstall: false,
      visibleChangeTimer: null,
      currentSelectIndex: null, // 用于跟踪当前操作的选择框索引
      // 添加一个时间戳来强制刷新
      refreshTimestamp: Date.now(),
      debounceTimer: null,
      debounceDelay: 2000,
      item: {
        position: 1,
        batteryLevel: 3,
      },
      // 信道选择
      selectedChannel: "",
      channelOptions: [2, 3, 4, 5, 7, 8, 9, 10, 12],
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
      modeVal: 1,
      CompetitionName: "",
      num: "100",
      minutes: "1",
      seconds: "30",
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
      rankingVal: 1,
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
      languageVal: 0,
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
      typeVal: 1,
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

      numberVal: "2",

      // 2人团体赛
      twopositionList: [],

      twoposition1: [
        {
          mac: "",
          position: 1,
          groupid: 1,
        },
        {
          mac: "",
          position: 2,
          groupid: 1,
        },
        {
          mac: "",
          position: 3,
          groupid: 1,
        },
        {
          mac: "",
          position: 4,
          groupid: 1,
        },
        {
          mac: "",
          position: 5,
          groupid: 1,
        },
        {
          mac: "",
          position: 6,
          groupid: 1,
        },
      ],
      twoposition2: [
        {
          mac: "",
          position: 1,
          groupid: 2,
        },
        {
          mac: "",
          position: 2,
          groupid: 2,
        },
        {
          mac: "",
          position: 3,
          groupid: 2,
        },
        {
          mac: "",
          position: 4,
          groupid: 2,
        },
        {
          mac: "",
          position: 5,
          groupid: 2,
        },
        {
          mac: "",
          position: 6,
          groupid: 2,
        },
      ],
      // 4人团体赛
      fourposition1: [
        {
          mac: "",
          position: 1,
          groupid: 1,
        },
        {
          mac: "",
          position: 2,
          groupid: 1,
        },
        {
          mac: "",
          position: 3,
          groupid: 1,
        },
        {
          mac: "",
          position: 4,
          groupid: 1,
        },
        {
          mac: "",
          position: 5,
          groupid: 1,
        },
        {
          mac: "",
          position: 6,
          groupid: 1,
        },
      ],
      fourposition2: [
        {
          mac: "",
          position: 1,
          groupid: 2,
        },
        {
          mac: "",
          position: 2,
          groupid: 2,
        },
        {
          mac: "",
          position: 3,
          groupid: 2,
        },
        {
          mac: "",
          position: 4,
          groupid: 2,
        },
        {
          mac: "",
          position: 5,
          groupid: 2,
        },
        {
          mac: "",
          position: 6,
          groupid: 2,
        },
      ],
      fourposition3: [
        {
          mac: "",
          position: 1,
          groupid: 3,
        },
        {
          mac: "",
          position: 2,
          groupid: 3,
        },
        {
          mac: "",
          position: 3,
          groupid: 3,
        },
        {
          mac: "",
          position: 4,
          groupid: 3,
        },
        {
          mac: "",
          position: 5,
          groupid: 3,
        },
        {
          mac: "",
          position: 6,
          groupid: 3,
        },
      ],
      fourposition4: [
        {
          mac: "",
          position: 1,
          groupid: 4,
        },
        {
          mac: "",
          position: 2,
          groupid: 4,
        },
        {
          mac: "",
          position: 3,
          groupid: 4,
        },
        {
          mac: "",
          position: 4,
          groupid: 4,
        },
        {
          mac: "",
          position: 5,
          groupid: 4,
        },
        {
          mac: "",
          position: 6,
          groupid: 4,
        },
      ],

      //多人pk列表------------------------------------
      multipleList: [],

      // 设备列表mac
      macList: [],
      isSaving: false,
      saveSuccess: false,
      loading: true,
    };
  },
  computed: {
    ...mapState(["selectedDevices"]),
    fourGroups() {
      // 返回四个分组的数据和标题
      return [
        { label: this.$store.state.language == 1 ? "location1" : "位置1", list: this.fourposition1, handler: this.handleFourChangeAndEnsure2, group: 1 },
        { label: this.$store.state.language == 1 ? "location2" : "位置2", list: this.fourposition2, handler: this.handleFourChangeAndEnsure2, group: 2 },
        { label: this.$store.state.language == 1 ? "location3" : "位置3", list: this.fourposition3, handler: this.handleFourChangeAndEnsure2, group: 3 },
        { label: this.$store.state.language == 1 ? "location4" : "位置4", list: this.fourposition4, handler: this.handleFourChangeAndEnsure2, group: 4 },
      ];
    },
  },
  beforeRouteEnter(to, from, next) {
    next(vm => {
      vm.loading = true;
      vm.refreshTimestamp = Date.now(); // 更新时间戳

      // 强制清理可能的状态
      vm.cleanupState();
    });
  },
  beforeRouteUpdate(to, from, next) {
    // 路由更新时也重置loading状态
    this.loading = true;
    next();
  },
  mounted() {
    this.loading = true;
    this.initData();
    // 页面加载后每秒执行一次 getDevices
    this.deviceTimer = setInterval(() => {
      this.getDevices();
    }, 1000);

    // 每秒检查 mac 是否有效，无效则清空
    this.macCheckTimer = setInterval(() => {
      this.clearInvalidMacs();
      // 同时尝试恢复设备选择
      this.restoreSelectedDevices();
    }, 1000);
  },
  activated() {
    // 当组件被激活时（从缓存中恢复），重新初始化数据
    this.loading = true;
    this.initData();
  },

  beforeDestroy() {
    // 清除定时器，避免内存泄漏
    if (this.deviceTimer) {
      clearInterval(this.deviceTimer);
    }
    if (this.macCheckTimer) {
      clearInterval(this.macCheckTimer);
    }
    if (this.visibleChangeTimer) {
      clearTimeout(this.visibleChangeTimer);
    }
  },
  methods: {
    // 初始化数据
    async initData() {
      try {
        // 设置超时时间
        const timeout = 10000; // 10秒超时
        const timeoutPromise = new Promise((_, reject) => {
          setTimeout(() => reject(new Error("请求超时")), timeout);
        });

        // 使用Promise.race来处理超时
        await Promise.race([Promise.all([this.getDevices(), this.getInfo()]), timeoutPromise]);
      } catch (error) {
        console.error("数据加载失败:", error);
        // 即使失败也要隐藏loading，避免页面卡死
        this.$message.error("数据加载失败，请刷新页面重试");
      } finally {
        // loading 结束前，立即清理一次
        this.clearInvalidMacs();
        this.loading = false;
      }
    },
    // 获取设备下拉框
    async getDevices() {
      let res = await getDevices();
      let competitionRes = await getCompetition();

      // console.log(res, "设备---");
      let arr = [];
      for (let i = 0; i < res.data.length; i++) {
        let obj = { id: "", mac: "" };
        // 尝试将id和mac转为number类型，如果不能转则保留原值
        const idNum = Number(res.data[i]);
        obj.id = isNaN(idNum) ? res.data[i] : idNum;
        obj.mac = isNaN(idNum) ? res.data[i] : idNum;
        arr.push(obj);
      }

      this.macList = arr;

      // 检查是否有新上线的设备需要恢复显示
      await this.restoreDevicesFromCompetition(competitionRes);

      // 设备列表更新后，自动恢复之前选择的设备
      this.restoreSelectedDevices();
    },
    // 获取设置信息
    async getInfo() {
      let res = await getCompetition();
      //  console.log("getCompetition 返回:", res);

      if (!res || !res.competition_set || !res.devices) {
        this.$message.error("获取比赛设置失败，数据格式异常1");
        return;
      }

      this.CompetitionName = res.competition_set.name;
      this.modeVal = res.competition_set.mode;
      this.num = res.competition_set.num;
      this.minutes = Math.floor((res.competition_set.seconds % 3600) / 60);
      this.seconds = res.competition_set.seconds % 60;
      this.rankingVal = res.competition_set.auto_ranking;
      this.languageVal = res.competition_set.language;
      this.$store.commit("SET_LANGUAGE", this.languageVal);
      this.typeVal = Number(res.competition_set.type);
      this.typeFun(res.competition_set.type);
      this.selectedChannel = Number(res.channel);
      this.numberVal = res.competition_set.people_num;

      if (this.typeVal == 1) {
        // 多人对战
        this.battleFun(res.competition_set.people_num);
        if (res.devices.length > 0) {
          this.multipleList = res.devices.map(d => ({
            mac: d.mac || "",
            position: d.position,
            groupid: d.groupid,
          }));
        }
      } else if (this.typeVal == 2) {
        // 团体赛
        if (this.numberVal == 2) {
          this.twoposition1 = res.devices
            .filter(d => d.groupid === 1)
            .sort((a, b) => a.position - b.position)
            .map(d => ({
              mac: d.mac || "",
              position: d.position,
              groupid: d.groupid,
            }));

          this.twoposition2 = res.devices
            .filter(d => d.groupid === 2)
            .sort((a, b) => a.position - b.position)
            .map(d => ({
              mac: d.mac || "",
              position: d.position,
              groupid: d.groupid,
            }));
        } else if (this.numberVal == 4) {
          // 4人团体赛，按 groupid=1~4 分组
          this.fourposition1 = res.devices
            .filter(d => d.groupid === 1)
            .sort((a, b) => a.position - b.position)
            .map(d => ({
              mac: d.mac || "",
              position: d.position,
              groupid: d.groupid,
            }));
          this.fourposition2 = res.devices
            .filter(d => d.groupid === 2)
            .sort((a, b) => a.position - b.position)
            .map(d => ({
              mac: d.mac || "",
              position: d.position,
              groupid: d.groupid,
            }));
          this.fourposition3 = res.devices
            .filter(d => d.groupid === 3)
            .sort((a, b) => a.position - b.position)
            .map(d => ({
              mac: d.mac || "",
              position: d.position,
              groupid: d.groupid,
            }));
          this.fourposition4 = res.devices
            .filter(d => d.groupid === 4)
            .sort((a, b) => a.position - b.position)
            .map(d => ({
              mac: d.mac || "",
              position: d.position,
              groupid: d.groupid,
            }));
        }
      }

      // 获取信息完成后，恢复之前选择的设备
      this.restoreSelectedDevices();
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
    ...mapMutations(["SET_SELECTED_DEVICE"]),

    handleMultipleChangeAndEnsure2(value, index) {
      // 当选择改变时，存储到vuex
      if (value) {
        this.SET_SELECTED_DEVICE({ index, deviceId: value });
      } else {
        // 如果清空选择，也要从vuex中移除
        this.$delete(this.selectedDevices, index);
      }
      // 原有的其他逻辑...
      this.handleMultipleChange(value, index);
      this.ensure2();
    },
    handleVisibleChange(visible) {
      // 清理之前的定时器
      if (this.visibleChangeTimer) {
        clearTimeout(this.visibleChangeTimer);
      }

      if (visible) {
        // 延迟一段时间后检查，确保下拉选项已经加载
        this.visibleChangeTimer = setTimeout(() => {
          // 需要传递 index 参数或者通过其他方式获取当前处理的是哪个选择框
          // 这里假设可以通过某种方式获取到当前处理的索引
          // 实际应用中需要根据具体场景调整
          const currentIndex = this.currentSelectIndex || 0; // 需要正确设置当前索引
          const storedDeviceId = this.selectedDevices[currentIndex];
          if (storedDeviceId) {
            // 检查存储的设备ID是否在当前选项列表中
            const deviceExists = this.macList.some(item => item.id === storedDeviceId);
            if (deviceExists) {
              // 检查设备是否已被其他下拉框占用
              let isOccupied = false;
              if (this.typeVal == 1) {
                // 多人对战
                isOccupied = this.multipleList.some((item, i) => 
                  item.mac == storedDeviceId && i !== currentIndex
                );
              } else if (this.typeVal == 2) {
                // 团体赛
                if (this.numberVal == 2) {
                  // 2人团体赛
                  const allPositions = [...this.twoposition1, ...this.twoposition2];
                  isOccupied = allPositions.some((item, i) => 
                    item.mac == storedDeviceId && i !== currentIndex
                  );
                } else if (this.numberVal == 4) {
                  // 4人团体赛
                  const allPositions = [
                    ...this.fourposition1, 
                    ...this.fourposition2, 
                    ...this.fourposition3, 
                    ...this.fourposition4
                  ];
                  isOccupied = allPositions.some((item, i) => 
                    item.mac == storedDeviceId && i !== currentIndex
                  );
                }
              }

              if (!isOccupied) {
                // 根据当前的比赛类型和位置索引更新对应的值
                if (this.typeVal == 1) {
                  // 处理multipleList的情况
                  if (this.multipleList[currentIndex]) {
                    this.multipleList[currentIndex].mac = storedDeviceId;
                  }
                } else if (this.typeVal == 2) {
                  // 处理团体赛的情况
                  if (this.numberVal == 2) {
                    if (currentIndex < this.twoposition1.length) {
                      this.twoposition1[currentIndex].mac = storedDeviceId;
                    } else if (currentIndex < this.twoposition1.length + this.twoposition2.length) {
                      const adjustedIndex = currentIndex - this.twoposition1.length;
                      this.twoposition2[adjustedIndex].mac = storedDeviceId;
                    }
                  } else if (this.numberVal == 4) {
                    // 4人团体赛
                    const positionsPerGroup = 6;
                    const groupIndex = Math.floor(currentIndex / positionsPerGroup);
                    const positionIndex = currentIndex % positionsPerGroup;
                    
                    if (groupIndex === 0 && this.fourposition1[positionIndex]) {
                      this.fourposition1[positionIndex].mac = storedDeviceId;
                    } else if (groupIndex === 1 && this.fourposition2[positionIndex]) {
                      this.fourposition2[positionIndex].mac = storedDeviceId;
                    } else if (groupIndex === 2 && this.fourposition3[positionIndex]) {
                      this.fourposition3[positionIndex].mac = storedDeviceId;
                    } else if (groupIndex === 3 && this.fourposition4[positionIndex]) {
                      this.fourposition4[positionIndex].mac = storedDeviceId;
                    }
                  }
                }
              }
            }
          }
        }, 1000); // 短暂延迟确保DOM更新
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

        // 恢复之前选择的设备
        this.restoreSelectedDevices();
      }
      // 双人PK
      if (this.type == 2) {
      }
    },
    // 2人团体赛
    handleTwoChange1(event, index) {
      if (event && event != "") {
        let arr = this.twoposition1.concat(this.twoposition2);
        // console.log(arr, "----");
        if (index == 0) {
          // 如果是第一个可以选，其他的没选
          // 如果有其他的有选择过的
          let flag = true;
          flag = arr.every(element => element.mac == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].mac == event && i != index && event != "") {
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
        this.twoposition1[index].mac = "";
      }
    },
    handleTwoChange2(event, index) {
      if (event && event != "") {
        let arr = this.twoposition1.concat(this.twoposition2);
        // console.log(arr, "----");
        if (index == 0) {
          // 如果是第一个可以选，其他的没选
          // 如果有其他的有选择过的
          let flag = true;
          flag = arr.every(element => element.mac == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].mac == event && i != index && event != "") {
                // this.$message.error("请勿重复选择位置");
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
              // this.$message.error("请勿重复选择位置");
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
        this.twoposition2[index].mac = "";
      }
    },
    // 4人团体赛
    handleFourChange1(event, index) {
      if (event && event != "") {
        let arr = [
          ...this.fourposition1,
          ...this.fourposition2,
          ...this.fourposition3,
          ...this.fourposition4,
        ];
        if (index == 0) {
          let flag = true;
          flag = arr.every(element => element.mac == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].mac == event && i != index && event != "") {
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
        this.fourposition1[index].mac = "";
      }
    },
    handleFourChange2(event, index) {
      if (event && event != "") {
        let arr = [
          ...this.fourposition1,
          ...this.fourposition2,
          ...this.fourposition3,
          ...this.fourposition4,
        ];
        if (index == 0) {
          let flag = true;
          flag = arr.every(element => element.mac == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].mac == event && i != index && event != "") {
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
        this.fourposition2[index].mac = "";
      }
    },
    handleFourChange3(event, index) {
      if (event && event != "") {
        let arr = [
          ...this.fourposition1,
          ...this.fourposition2,
          ...this.fourposition3,
          ...this.fourposition4,
        ];
        if (index == 0) {
          let flag = true;
          flag = arr.every(element => element.mac == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].mac == event && i != index && event != "") {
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
        this.fourposition3[index].mac = "";
      }
    },
    handleFourChange4(event, index) {
      if (event && event != "") {
        let arr = [
          ...this.fourposition1,
          ...this.fourposition2,
          ...this.fourposition3,
          ...this.fourposition4,
        ];
        if (index == 0) {
          let flag = true;
          flag = arr.every(element => element.mac == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].mac == event && i != index && event != "") {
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

        if (index == 0) {
          // 如果是第一个可以选，其他的没选
          // 如果有其他的有选择过的
          let flag = true;
          flag = arr.every(element => element.mac == "");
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
          flag = arr.every(element => element.mac == "");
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
          flag = arr.every(element => element.mac == "");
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
          flag = arr.every(element => element.mac == "");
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
          flag = arr.every(element => element.mac == "");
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
        let arr = this.multipleList;

        if (index == 0) {
          // 如果是第一个可以选，其他的没选
          // 如果有其他的有选择过的
          let flag = true;
          flag = arr.every(element => element.mac == "");
          if (flag) {
          } else {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].mac == event && i != index && event != "") {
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
    async ensure2() {
      this.isSaving = true;
      this.saveSuccess = false;
      // 比赛类型---人数
      let dataList = [];
      if (this.typeVal == 1) {
        // 多人对战
        dataList = this.multipleList.map(item => ({
          groupid: 0,
          position: item.position,
          mac: item.mac === "" ? "" : item.mac,
        }));
      } else if (this.typeVal == 2) {
        // 团体赛
        if (this.numberVal == 2) {
          const allPositions = this.twoposition1.concat(this.twoposition2);
          dataList = allPositions.map(item => ({
            groupid: item.groupid,
            position: item.position,
            mac: item.mac === "" ? "" : item.mac,
          }));
        } else if (this.numberVal == 4) {
          const allPositions = this.fourposition1.concat(this.fourposition2, this.fourposition3, this.fourposition4);
          dataList = allPositions.map(item => {
            return {
              groupid: item.groupid,
              position: item.position,
              mac: item.mac === "" ? "" : item.mac,
            };
          });
        }
      }
      let res = await setCompetition2({ devices: dataList });

      this.isSaving = false;
      if (res.result == 1) {
        this.$store.commit("SET_LANGUAGE", this.languageVal);
        //  this.$message.success(res.message);

        this.saveSuccess = true;
      } else {
        this.$message.error(res.message);

        this.saveSuccess = false;
      }
      this.getInfo();
    },
    // 确认设置
    async ensure() {
      this.isSaving = true;
      this.saveSuccess = false;
      let seconds = 0;
      if (this.minutes == "") {
        seconds = parseInt(this.seconds);
      } else if (this.seconds != "" && this.minutes != "") {
        seconds = parseInt(this.minutes * 60) + parseInt(this.seconds);
      } else if (this.minutes != "" && this.seconds == "") {
        seconds = parseInt(this.minutes * 60);
      }
      // 保存当前的 CompetitionName 值
      const currentCompetitionName = this.CompetitionName;
      // 打印所有将要保存的数据
      const saveData = {
        name: currentCompetitionName !== null && currentCompetitionName !== undefined ? currentCompetitionName : "",
        mode: this.modeVal,
        num: this.num,
        seconds: seconds,
        auto_ranking: this.rankingVal,
        language: this.languageVal,
        type: this.typeVal,
        people_num: this.numberVal === "" ? "" : Number(this.numberVal),
        channel: Number(this.selectedChannel),
        data: "",
      };
      console.log(saveData, "saveData");

      // 将 type 和 people_num 存储到 Vuex

      let res = await setCompetition(saveData);

      this.isSaving = false;
      if (res.result == 1) {
        this.$store.commit("SET_LANGUAGE", this.languageVal);
        //  this.$message.success(res.message);

        this.saveSuccess = true;
        this.isSaving = false;
      } else {
        this.saveSuccess = false;
        this.isSaving = false;
      }
      // this.getInfo();
    },
    // 防抖保存（用于 input）
    debounceEnsure() {
      console.log(this.CompetitionName);

      // 清除之前的定时器
      if (this.debounceTimer) {
        clearTimeout(this.debounceTimer);
      }
      this.debounceTimer = setTimeout(() => {
        this.ensure();
      }, this.debounceDelay);
    },
    jumpByList() {
      // console.log(this.numberVal, "this.numberVal", this.typeVal, "this.typeVal");
      this.$router.push("/competeTeamTbale");
    },
    // 跳转方法
    jumpByType() {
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
    },
    // 全部断开
    async disconnect() {
      let res = await setDisconect();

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
    goBack() {
      this.$router.go(-1);
    },
    modeFunAndEnsure(val) {
      this.modeFun(val);
      this.ensure();
    },
    typeFunAndEnsure(val) {
      this.typeFun(val);
      this.ensure();
    },
    battleFunAndEnsure(val) {
      this.battleFun(val);
      this.ensure();
    },
    changeLanguageAndEnsure(val) {
      this.changeLanguage(val);
      this.ensure();
    },
    handleTwoChange1AndEnsure(event, index) {
      this.handleTwoChange1(event, index);
      this.ensure();
    },
    handleTwoChange2AndEnsure(event, index) {
      this.handleTwoChange2(event, index);
      this.ensure();
    },
    handleFourChange1AndEnsure(event, index) {
      this.handleFourChange1(event, index);
      this.ensure();
    },
    handleFourChange2AndEnsure(event, index) {
      this.handleFourChange2(event, index);
      this.ensure();
    },
    handleFourChange3AndEnsure(event, index) {
      this.handleFourChange3(event, index);
      this.ensure();
    },
    handleFourChange4AndEnsure(event, index) {
      this.handleFourChange4(event, index);
      this.ensure();
    },
    handleMultipleChangeAndEnsure(event, index) {
      console.log("四人团体赛-位置1-选择的值:", event, "索引:", index);
      this.handleMultipleChange(event, index);
      this.ensure();
    },
    // 创建一个通用的设备重复检查方法
    checkDeviceDuplicate(event, currentIndex, listType = "multiple") {
      if (!event || event === "") return false;

      // 检查 multipleList 中是否已有相同设备被选择
      for (let i = 0; i < this.multipleList.length; i++) {
        if (this.multipleList[i].mac == event && !(listType === "multiple" && i === currentIndex)) {
          return true;
        }
      }

      // 检查 twoposition1 中是否已有相同设备被选择
      for (let i = 0; i < this.twoposition1.length; i++) {
        if (this.twoposition1[i].mac == event) {
          return true;
        }
      }

      // 检查 twoposition2 中是否已有相同设备被选择
      for (let i = 0; i < this.twoposition2.length; i++) {
        if (this.twoposition2[i].mac == event) {
          return true;
        }
      }

      // 检查 fourposition1-4 中是否已有相同设备被选择
      for (let i = 0; i < this.fourposition1.length; i++) {
        if (this.fourposition1[i].mac == event) {
          return true;
        }
      }

      for (let i = 0; i < this.fourposition2.length; i++) {
        if (this.fourposition2[i].mac == event) {
          return true;
        }
      }

      for (let i = 0; i < this.fourposition3.length; i++) {
        if (this.fourposition3[i].mac == event) {
          return true;
        }
      }

      for (let i = 0; i < this.fourposition4.length; i++) {
        if (this.fourposition4[i].mac == event) {
          return true;
        }
      }

      return false;
    },
    // 修改 handleTwoChange1AndEnsure2 方法，增加重复设备检查
    handleTwoChange1AndEnsure2(event, index) {
      // 存储到vuex
      if (event) {
        this.SET_SELECTED_DEVICE({ index, deviceId: event });
      } else {
        this.$delete(this.selectedDevices, index);
      }

      // 检查是否重复选择设备
      if (event && event !== "") {
        // 获取当前选择的设备MAC地址
        const selectedDevice = this.macList.find(mac => mac.id === event);
        if (selectedDevice) {
          // 获取当前比赛设置中的所有设备信息
          getCompetition().then(res => {
            if (res && res.devices && Array.isArray(res.devices)) {
              // 检查是否有相同MAC的设备已被选择
              const isDuplicate = res.devices.some(device => 
                device.mac === selectedDevice.mac && 
                // 确保不是当前正在操作的设备
                !(this.multipleList[index] && this.multipleList[index].mac === event)
              );
              
              if (isDuplicate) {
                this.$message({
                  message: this.$store.state.language !== 1 ? "请勿重复选择设备" : "Please do not select the same device",
                  type: "warning",
                  customClass: "warning-message"
                });
                
                // 清空当前选择
                this.$nextTick(() => {
                  if (this.multipleList[index]) {
                    this.multipleList[index].mac = "";
                  }
                });
                return; // 阻止继续执行
              }
            }
          }).catch(error => {
            console.error("获取比赛设置失败:", error);
          });
          
          // 检查在当前multipleList中是否已有相同设备被选择
          let isDuplicateInCurrent = false;
          this.multipleList.forEach((item, itemIndex) => {
            if (itemIndex !== index && item.mac) {
              const existingDevice = this.macList.find(mac => mac.id === item.mac);
              if (existingDevice && existingDevice.mac === selectedDevice.mac) {
                isDuplicateInCurrent = true;
              }
            }
          });
          
          // 如果发现重复选择，提示用户并清空选择
          if (isDuplicateInCurrent) {
            this.$message({
              message: this.$store.state.language !== 1 ? "请勿重复选择设备" : "Please do not select the same device",
              type: "warning",
              customClass: "warning-message"
            });
            
            // 清空当前选择
            this.$nextTick(() => {
              if (this.multipleList[index]) {
                this.multipleList[index].mac = "";
              }
            });
            return; // 阻止继续执行
          }
        }
      }

      this.handleTwoChange1(event, index);
      this.ensure2();
    },

    // 添加 handleTwoChange2AndEnsure2 方法
    handleTwoChange2AndEnsure2(event, index) {
      // 计算全局索引 (位置1有6个设备，所以位置2的索引需要偏移6)
      const globalIndex = this.twoposition1.length + index;
      
      // 存储到vuex
      if (event) {
        this.SET_SELECTED_DEVICE({ index: globalIndex, deviceId: event });
      } else {
        this.$delete(this.selectedDevices, globalIndex);
      }

      // 检查是否重复选择设备
      if (event && event !== "") {
        // 检查所有位置是否有重复选择设备
        const allPositions = [...this.twoposition1, ...this.twoposition2];
        const isDuplicated = allPositions.some((item, i) => 
          item.mac == event && !(i === globalIndex)
        );
        
        if (isDuplicated) {
          this.$message({
            message: "请勿重复选择位置",
            type: "warning",
            customClass: "warning-message",
          });
          // 清空当前下拉框的值
          this.twoposition2[index].mac = "";
          // 同时从 Vuex 中删除该索引的存储
          this.$delete(this.selectedDevices, globalIndex);
          return;
        }
      }

      this.handleTwoChange2(event, index);
      this.ensure2();
    },

    handleFourChange1AndEnsure2(event, index) {
      // 计算全局索引 (位置1无需偏移)
      const globalIndex = index;
      
      // 存储到vuex
      if (event) {
        this.SET_SELECTED_DEVICE({ index: globalIndex, deviceId: event });
      } else {
        this.$delete(this.selectedDevices, globalIndex);
      }

      // 检查是否重复选择设备
      if (event && event !== "") {
        // 检查所有位置是否有重复选择设备
        const allPositions = [
          ...this.fourposition1, 
          ...this.fourposition2, 
          ...this.fourposition3, 
          ...this.fourposition4
        ];
        const isDuplicated = allPositions.some((item, i) => 
          item.mac == event && !(item.groupid === 1 && i === index)
        );
        
        if (isDuplicated) {
          this.$message({
            message: "请勿重复选择位置",
            type: "warning",
            customClass: "warning-message",
          });
          // 清空当前下拉框的值
          this.fourposition1[index].mac = "";
          // 同时从 Vuex 中删除该索引的存储
          this.$delete(this.selectedDevices, globalIndex);
          return;
        }
      }

      this.handleFourChange1(event, index);
      this.ensure2();
    },
    handleFourChange2AndEnsure2(event, index) {
      // 计算全局索引 (位置1有6个设备，所以位置2的索引需要偏移6)
      const globalIndex = 6 + index;
      
      // 存储到vuex
      if (event) {
        this.SET_SELECTED_DEVICE({ index: globalIndex, deviceId: event });
      } else {
        this.$delete(this.selectedDevices, globalIndex);
      }

      // 检查是否重复选择设备
      if (event && event !== "") {
        // 检查所有位置是否有重复选择设备
        const allPositions = [
          ...this.fourposition1, 
          ...this.fourposition2, 
          ...this.fourposition3, 
          ...this.fourposition4
        ];
        const isDuplicated = allPositions.some((item, i) => 
          item.mac == event && !(item.groupid === 2 && i === index)
        );
        
        if (isDuplicated) {
          this.$message({
            message: "请勿重复选择位置",
            type: "warning",
            customClass: "warning-message",
          });
          // 清空当前下拉框的值
          this.fourposition2[index].mac = "";
          // 同时从 Vuex 中删除该索引的存储
          this.$delete(this.selectedDevices, globalIndex);
          return;
        }
      }

      this.handleFourChange2(event, index);
      this.ensure2();
    },
    handleFourChange3AndEnsure2(event, index) {
      // 计算全局索引 (前两组各有6个设备，所以位置3的索引需要偏移12)
      const globalIndex = 12 + index;
      
      // 存储到vuex
      if (event) {
        this.SET_SELECTED_DEVICE({ index: globalIndex, deviceId: event });
      } else {
        this.$delete(this.selectedDevices, globalIndex);
      }

      // 检查是否重复选择设备
      if (event && event !== "") {
        // 检查所有位置是否有重复选择设备
        const allPositions = [
          ...this.fourposition1, 
          ...this.fourposition2, 
          ...this.fourposition3, 
          ...this.fourposition4
        ];
        const isDuplicated = allPositions.some((item, i) => 
          item.mac == event && !(item.groupid === 3 && i === index)
        );
        
        if (isDuplicated) {
          this.$message({
            message: "请勿重复选择位置",
            type: "warning",
            customClass: "warning-message",
          });
          // 清空当前下拉框的值
          this.fourposition3[index].mac = "";
          // 同时从 Vuex 中删除该索引的存储
          this.$delete(this.selectedDevices, globalIndex);
          return;
        }
      }

      this.handleFourChange3(event, index);
      this.ensure2();
    },
    handleFourChange4AndEnsure2(event, index) {
      // 计算全局索引 (前三组各有6个设备，所以位置4的索引需要偏移18)
      const globalIndex = 18 + index;
      
      // 存储到vuex
      if (event) {
        this.SET_SELECTED_DEVICE({ index: globalIndex, deviceId: event });
      } else {
        this.$delete(this.selectedDevices, globalIndex);
      }

      // 检查是否重复选择设备
      if (event && event !== "") {
        // 检查所有位置是否有重复选择设备
        const allPositions = [
          ...this.fourposition1, 
          ...this.fourposition2, 
          ...this.fourposition3, 
          ...this.fourposition4
        ];
        const isDuplicated = allPositions.some((item, i) => 
          item.mac == event && !(item.groupid === 4 && i === index)
        );
        
        if (isDuplicated) {
          this.$message({
            message: "请勿重复选择位置",
            type: "warning",
            customClass: "warning-message",
          });
          // 清空当前下拉框的值
          this.fourposition4[index].mac = "";
          // 同时从 Vuex 中删除该索引的存储
          this.$delete(this.selectedDevices, globalIndex);
          return;
        }
      }

      this.handleFourChange4(event, index);
      this.ensure2();
    },
    handleMultipleChangeAndEnsure2(event, index) {
      this.handleMultipleChange(event, index);
      this.ensure2();
    },
    // 合并为一个通用方法
    handleFourChangeAndEnsure2(event, index, group) {
      // 存储到vuex，计算全局索引
      const positionsPerGroup = 6;
      const globalIndex = (group - 1) * positionsPerGroup + index;

      if (event) {
        this.SET_SELECTED_DEVICE({ index: globalIndex, deviceId: event });
      } else {
        this.$delete(this.selectedDevices, globalIndex);
      }

      // 检查是否重复选择设备
      if (event && event !== "") {
        // 检查所有位置是否有重复选择设备
        const allPositions = [
          ...this.fourposition1, 
          ...this.fourposition2, 
          ...this.fourposition3, 
          ...this.fourposition4
        ];
        const isDuplicated = allPositions.some((item, i) => 
          item.mac == event && !(item.groupid === group && i === index)
        );
        
        if (isDuplicated) {
          this.$message({
            message: "请勿重复选择位置",
            type: "warning",
            customClass: "warning-message",
          });
          // 清空当前下拉框的值
          if (group === 1) this.fourposition1[index].mac = "";
          if (group === 2) this.fourposition2[index].mac = "";
          if (group === 3) this.fourposition3[index].mac = "";
          if (group === 4) this.fourposition4[index].mac = "";
          // 同时从 Vuex 中删除该索引的存储
          this.$delete(this.selectedDevices, globalIndex);
          return;
        }
      }

      // group: 1~4
      if (group === 1) this.handleFourChange1(event, index);
      if (group === 2) this.handleFourChange2(event, index);
      if (group === 3) this.handleFourChange3(event, index);
      if (group === 4) this.handleFourChange4(event, index);
      this.ensure2();
    },
    // 通用方法：打印下拉框选择的值
    logSelectValue(fieldName, value) {
      // console.log(`下拉框 ${fieldName} 选择的值:`, value);
      // console.log(`当前 ${fieldName}:`, this[fieldName]);
    },

    // 清理页面状态
    cleanupState() {
      // 重置所有关键数据
      this.isSaving = false;
      this.saveSuccess = false;

      // 确保loading状态正确
      this.loading = true;

      // 清理可能的定时器
      if (this.loadingTimer) {
        clearTimeout(this.loadingTimer);
      }
    },
    clearInvalidMacs() {
      // 清理 multipleList 中无效的设备，但保留 Vuex 中的值
      if (Array.isArray(this.multipleList)) {
        this.multipleList.forEach((item, index) => {
          if (item.mac && !this.macList.some(mac => mac.id === item.mac)) {
            item.mac = "";
            // 不再从 Vuex 中删除，只清空界面显示
            // this.$delete(this.selectedDevices, index);
          }
        });
      }

      // 清理 twoposition1 中无效的设备
      if (Array.isArray(this.twoposition1)) {
        this.twoposition1.forEach((item, index) => {
          if (item.mac && !this.macList.some(mac => mac.id === item.mac)) {
            item.mac = "";
            // 不再从 Vuex 中删除，只清空界面显示
            // this.$delete(this.selectedDevices, index);
          }
        });
      }

      // 清理 twoposition2 中无效的设备
      if (Array.isArray(this.twoposition2)) {
        this.twoposition2.forEach((item, index) => {
          const globalIndex = this.twoposition1.length + index;
          if (item.mac && !this.macList.some(mac => mac.id === item.mac)) {
            item.mac = "";
            // 不再从 Vuex 中删除，只清空界面显示
            // this.$delete(this.selectedDevices, globalIndex);
          }
        });
      }
      
      // 清理 fourposition 中无效的设备
      if (Array.isArray(this.fourposition1)) {
        this.fourposition1.forEach((item, index) => {
          if (item.mac && !this.macList.some(mac => mac.id === item.mac)) {
            item.mac = "";
            // 修复：不要清除Vuex中的值，这样设备重新上线后可以自动恢复选择
          }
        });
      }
      
      if (Array.isArray(this.fourposition2)) {
        this.fourposition2.forEach((item, index) => {
          if (item.mac && !this.macList.some(mac => mac.id === item.mac)) {
            item.mac = "";
            // 修复：不要清除Vuex中的值，这样设备重新上线后可以自动恢复选择
          }
        });
      }
      
      if (Array.isArray(this.fourposition3)) {
        this.fourposition3.forEach((item, index) => {
          if (item.mac && !this.macList.some(mac => mac.id === item.mac)) {
            item.mac = "";
            // 修复：不要清除Vuex中的值，这样设备重新上线后可以自动恢复选择
          }
        });
      }
      
      if (Array.isArray(this.fourposition4)) {
        this.fourposition4.forEach((item, index) => {
          if (item.mac && !this.macList.some(mac => mac.id === item.mac)) {
            item.mac = "";
            // 修复：不要清除Vuex中的值，这样设备重新上线后可以自动恢复选择
          }
        });
      }
    },

    // 恢复之前选择的设备
    restoreSelectedDevices() {
      // 遍历所有存储的设备选择
      Object.keys(this.selectedDevices).forEach(index => {
        const deviceId = this.selectedDevices[index];
        const deviceExists = this.macList.some(item => item.id === deviceId);

        if (deviceExists) {
          // 根据当前比赛类型和人数，更新对应的列表
          if (this.typeVal == 1) {
            // 多人对战
            if (this.multipleList[index]) {
              // 检查设备是否已被其他下拉框占用
              const isOccupied = this.multipleList.some((item, i) => 
                item.mac == deviceId && i !== index
              );
              
              if (!isOccupied) {
                this.multipleList[index].mac = deviceId;
              } else {
                // 如果设备已被占用，则清除Vuex中的存储
                this.$delete(this.selectedDevices, index);
              }
            }
          } else if (this.typeVal == 2) {
            // 团体赛
            if (this.numberVal == 2) {
              // 2人团体赛
              if (index < this.twoposition1.length) {
                // 确保当前下拉框没有被其他设备占用
                const isOccupied = this.twoposition1.some((item, i) => 
                  item.mac == deviceId && i !== index
                ) || this.twoposition2.some(item => item.mac == deviceId);
                
                if (!isOccupied) {
                  this.twoposition1[index].mac = deviceId;
                } else {
                  // 如果设备已被占用，则清除Vuex中的存储
                  this.$delete(this.selectedDevices, index);
                }
              } else if (index < this.twoposition1.length + this.twoposition2.length) {
                const adjustedIndex = index - this.twoposition1.length;
                // 确保当前下拉框没有被其他设备占用
                const isOccupied = this.twoposition2.some((item, i) => 
                  item.mac == deviceId && i !== adjustedIndex
                ) || this.twoposition1.some(item => item.mac == deviceId);
                
                if (!isOccupied) {
                  this.twoposition2[adjustedIndex].mac = deviceId;
                } else {
                  // 如果设备已被占用，则清除Vuex中的存储
                  this.$delete(this.selectedDevices, index);
                }
              }
            } else if (this.numberVal == 4) {
              // 4人团体赛
              const positionsPerGroup = 6; // 每组6个位置
              const groupIndex = Math.floor(index / positionsPerGroup);
              const positionIndex = index % positionsPerGroup;

              // 检查设备是否已被其他下拉框占用
              const allPositions = [
                ...this.fourposition1, 
                ...this.fourposition2, 
                ...this.fourposition3, 
                ...this.fourposition4
              ];
              const isOccupied = allPositions.some((item, i) => 
                item.mac == deviceId && i !== index
              );
              
              if (!isOccupied) {
                if (groupIndex === 0 && this.fourposition1[positionIndex]) {
                  // 检查该位置是否已经被其他设备占用
                  if (!this.fourposition1[positionIndex].mac) {
                    this.fourposition1[positionIndex].mac = deviceId;
                  }
                } else if (groupIndex === 1 && this.fourposition2[positionIndex]) {
                  // 检查该位置是否已经被其他设备占用
                  if (!this.fourposition2[positionIndex].mac) {
                    this.fourposition2[positionIndex].mac = deviceId;
                  }
                } else if (groupIndex === 2 && this.fourposition3[positionIndex]) {
                  // 检查该位置是否已经被其他设备占用
                  if (!this.fourposition3[positionIndex].mac) {
                    this.fourposition3[positionIndex].mac = deviceId;
                  }
                } else if (groupIndex === 3 && this.fourposition4[positionIndex]) {
                  // 检查该位置是否已经被其他设备占用
                  if (!this.fourposition4[positionIndex].mac) {
                    this.fourposition4[positionIndex].mac = deviceId;
                  }
                }
              } else {
                // 如果设备已被占用，则清除Vuex中的存储
                this.$delete(this.selectedDevices, index);
              }
            }
          }
        }
      });
    },

    // 根据competition_get接口数据恢复设备显示
    async restoreDevicesFromCompetition(competitionRes) {
      try {
        // 检查是否为多人对战模式
        if (this.typeVal == 1 && competitionRes && competitionRes.devices) {
          // 遍历competition中的所有设备
          competitionRes.devices.forEach(device => {
            // 检查设备是否在当前get_devices列表中
            const deviceInGetDevices = this.macList.find(macItem => 
              macItem.mac == device.mac
            );
            
            if (deviceInGetDevices) {
              // 查找对应的multipleList位置
              const positionIndex = this.multipleList.findIndex(item => 
                item.position === device.position && item.groupid === device.groupid
              );
              
              // 如果找到了对应位置且该位置当前为空，则恢复设备显示
              if (positionIndex !== -1 && !this.multipleList[positionIndex].mac) {
                this.multipleList[positionIndex].mac = deviceInGetDevices.id;
                // 同时更新Vuex中的存储
                this.SET_SELECTED_DEVICE({ 
                  index: positionIndex, 
                  deviceId: deviceInGetDevices.id 
                });
              }
            }
          });
        } else if (this.typeVal == 2 && this.numberVal == 2 && 
                   competitionRes && competitionRes.devices) {
          // 2人团体赛
          competitionRes.devices.forEach(device => {
            // 检查设备是否在当前get_devices列表中
            const deviceInGetDevices = this.macList.find(macItem => 
              macItem.mac == device.mac
            );
            
            if (deviceInGetDevices) {
              let positionItem = null;
              let positionIndex = -1;
              let globalIndex = -1;
              
              // 根据groupid确定位置
              if (device.groupid === 1) {
                positionIndex = this.twoposition1.findIndex(item => 
                  item.position === device.position
                );
                if (positionIndex !== -1) {
                  positionItem = this.twoposition1[positionIndex];
                  globalIndex = positionIndex;
                }
              } else if (device.groupid === 2) {
                positionIndex = this.twoposition2.findIndex(item => 
                  item.position === device.position
                );
                if (positionIndex !== -1) {
                  positionItem = this.twoposition2[positionIndex];
                  globalIndex = this.twoposition1.length + positionIndex;
                }
              }
              
              // 如果找到了对应位置且该位置当前为空，则恢复设备显示
              if (positionItem && !positionItem.mac) {
                positionItem.mac = deviceInGetDevices.id;
                // 同时更新Vuex中的存储
                this.SET_SELECTED_DEVICE({ 
                  index: globalIndex, 
                  deviceId: deviceInGetDevices.id 
                });
              }
            }
          });
        } else if (this.typeVal == 2 && this.numberVal == 4 && 
                   competitionRes && competitionRes.devices) {
          // 4人团体赛
          competitionRes.devices.forEach(device => {
            // 检查设备是否在当前get_devices列表中
            const deviceInGetDevices = this.macList.find(macItem => 
              macItem.mac == device.mac
            );
            
            if (deviceInGetDevices) {
              let positionItem = null;
              let positionIndex = -1;
              let globalIndex = -1;
              
              // 根据groupid确定位置
              if (device.groupid === 1) {
                positionIndex = this.fourposition1.findIndex(item => 
                  item.position === device.position
                );
                if (positionIndex !== -1) {
                  positionItem = this.fourposition1[positionIndex];
                  globalIndex = positionIndex;
                }
              } else if (device.groupid === 2) {
                positionIndex = this.fourposition2.findIndex(item => 
                  item.position === device.position
                );
                if (positionIndex !== -1) {
                  positionItem = this.fourposition2[positionIndex];
                  globalIndex = 6 + positionIndex;
                }
              } else if (device.groupid === 3) {
                positionIndex = this.fourposition3.findIndex(item => 
                  item.position === device.position
                );
                if (positionIndex !== -1) {
                  positionItem = this.fourposition3[positionIndex];
                  globalIndex = 12 + positionIndex;
                }
              } else if (device.groupid === 4) {
                positionIndex = this.fourposition4.findIndex(item => 
                  item.position === device.position
                );
                if (positionIndex !== -1) {
                  positionItem = this.fourposition4[positionIndex];
                  globalIndex = 18 + positionIndex;
                }
              }
              
              // 如果找到了对应位置且该位置当前为空，则恢复设备显示
              if (positionItem && !positionItem.mac) {
                positionItem.mac = deviceInGetDevices.id;
                // 同时更新Vuex中的存储
                this.SET_SELECTED_DEVICE({ 
                  index: globalIndex, 
                  deviceId: deviceInGetDevices.id 
                });
              }
            }
          });
        }
      } catch (error) {
        console.error("根据competition数据恢复设备显示失败:", error);
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import "../style/common.scss";

span {
  font-size: 16px;
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

.custom-message .el-message__icon {
  width: 10px;
  /* 调整图标的宽度 */
  height: 10px;
  /* 调整图标的高度 */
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

// 保存成功图标绿色
.success-green {
  color: #52c41a !important;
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
  /* width: 280px; */
  margin-top: 5px;
}

::v-deep .setbox .el-input__inner {
  /* width: 280px; */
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

.setbox,
.two,
.four,
.tiplebox {
  width: calc(25% - 10px);
  box-sizing: border-box;
  padding: 6px 0 !important;
  margin: 0 !important;
}

::v-deep .setbox .el-select,
::v-deep .two .el-select,
::v-deep .four .el-select,
::v-deep .tiplebox .el-select {
  width: 100% !important;
}

::v-deep .setbox .el-input,
::v-deep .setbox .el-input__inner,
::v-deep .two .el-input,
::v-deep .two .el-input__inner,
::v-deep .four .el-input,
::v-deep .four .el-input__inner,
::v-deep .tiplebox .el-input,
::v-deep .tiplebox .el-input__inner {
  width: 100% !important;
  min-width: 0 !important;
  box-sizing: border-box;
}

.timeInput {
  width: 100px !important;
}

.smallMultiple {
  width: calc(25% - 10px);
  min-width: 0;

  box-sizing: border-box;
}

::v-deep .halfTimeInput.el-input {
  width: 40% !important;
  /* 200px一半减去间隙 */
  min-width: 0 !important;
  display: inline-block;
}

::v-deep .halfTimeInput .el-input__inner {
  width: 100% !important;
  min-width: 0 !important;
  box-sizing: border-box;
}

::v-deep .el-input__inner,
::v-deep .el-select .el-input__inner,
::v-deep .el-select-dropdown__item {
  color: #aeb9d6 !important;
  font-size: 18px !important;
  /* 比默认大一号 */
}

::v-deep .el-select-dropdown .el-popper {
  border: 0 solid #e4e7ed00 !important;
}

::v-deep .el-select-dropdown {
  border: 0 solid #e4e7ed00 !important;
}

.icon-button {
  position: relative;
  cursor: pointer;
}

.icon-img {
  height: 40px;
  object-fit: contain;
  display: block;
  transition: opacity 0.3s ease;
}

.icon-img-hover {
  height: 40px;
  object-fit: contain;
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.icon-button:hover .icon-img {
  opacity: 0;
}

.icon-button:hover .icon-img-hover {
  opacity: 1;
}
</style>
<style lang="scss" scoped>
.main {
  width: 100%;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  /* 垂直居中主内容 */
  justify-content: flex-start;

  background: url("../assets/PC-beijing.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.mainbox {
  width: 100%;
  margin: 0 auto 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  /* 水平居中内容 */
  height: 100vh;
  font-size: 18px !important;
  color: white;
  position: relative;
  overflow: hidden;
}

.programBox {
  max-height: calc(50vh - 150px);
  overflow-y: auto;
  overflow-x: hidden;
}

.programBox::-webkit-scrollbar {
  display: block;
  width: 8px;
}

.programBox::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.1);
  border-radius: 4px;
}

.programBox::-webkit-scrollbar-thumb {
  background: #475d9b;
  border-radius: 4px;
}

.programBox::-webkit-scrollbar-thumb:hover {
  background: #213775;
}

.isInstall {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 15px;
}

.contentbox {
  width: 100%;
}

.showbox {
  width: 95%;
}

.installbox {
  width: 100%;
}

.communication-content {
  margin: 20px 0 0;
  width: 100%;
}

.managebox {
  margin-top: 20px;
  width: 100%;
  height: 100%;
  /* 或 max-height: 300px; 按需调整 */
  overflow-y: hidden;
  overflow-x: hidden;
}

.install {
  width: 100%;

  box-sizing: border-box;
  //margin: 0 auto;
  display: flex;
  gap: 12px;
  justify-content: center;
  /* 居中分布内容块 */
}

.setbox {
  display: block !important;
  width: 100%;
  height: auto;
  background: url("../assets/installicon2.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  padding: 10px 0 0 0 !important;
  margin: 0 !important;
  // text-align: center;
}

.tipsbox {
  margin-left: 10px;
  font-size: 16px;
  font-weight: bold;
}

.managetitle {
  line-height: 40px;
  display: flex;
  height: 50px;
  font-size: 24px;
  font-weight: 600;
  margin: 0 0 10px;
}

.operatebox {
  width: 120px;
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
  width: 100%;

  box-sizing: border-box;
  display: flex;
  gap: 12px;

  margin-top: 10px;
}

.two {
  background: url("../assets/installicon2.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

// 4人团体赛
.fourbox {
  width: 1200px;
  box-sizing: border-box;
  display: flex;
  gap: 12px;
  justify-content: center;
  /* 居中分布内容块 */
  margin-top: 10px;
  // background-color: aqua;
}

.four {
  width: calc(25% - 10px);
  background: url("../assets/installicon2.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.multiplebox {
  width: 100%;
  display: flex;
  gap: 12px;

  // justify-content: space-between;
  flex-wrap: wrap;
}

.tiplebox {
  width: 100%;
  background: url("../assets/installicon2.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  // background-color: blue;

  padding-top: 10px;
  box-sizing: border-box;
  padding: 10px 0 0 0 !important;
}
</style>
<style>
.install-page-dropdown {
  background-color: #475d9b !important;
  border: none !important;
}

.install-page-dropdown .el-select-dropdown__item {
  color: #fff !important;
}

.install-page-dropdown .el-select-dropdown__item.hover,
.el-select-dropdown__item:hover {
  background-color: #213775 !important;
}

.el-popper[x-placement^="bottom"] .popper__arrow::after {
  border-bottom-color: #475d9b !important;
}

.el-popper[x-placement^="bottom"] .popper__arrow::after {
  border-bottom-color: #475d9b !important;
}

.el-popper[x-placement^="bottom"] .popper__arrow {
  border-bottom-color: #475d9b !important;
}

.el-select-dropdown__item.selected {
  background-color: #213775 !important;
}
</style>