<template>
    <div class="main">
      <div class="mainbox">
        <div class="logbox"></div>
        <TeamHeader :teamNoText="teamNo" :titleText="title" :groupNameText="groupName" :list1Text="list1Label"
          :list2Text="list2Label" :list1Click="goExcel" :list2Click="goInstall" />
        <VoiceSwitch v-model="voicevalue" :language="$store.state.language" />
        <TeamFourGroup  v-model="checkList"
          :matchList="matchList"
          :score="456"
          @change="handleCheckedCitiesChange"
          @select-player="select1"">
          <template #player-list="{ players }">
            <div class="player-info-list">
              <div v-for="(player, idx) in players" :key="player.id"
                :class="['player-info-row', { 'dark-row': idx % 2 === 0 }]">
                <span class="player-name">{{ player.name }}</span>
                <span class="player-score">{{ player.score }}</span>
              </div>
            </div>
          </template>
        </TeamFourGroup>
  
        <OperateBox :src="src" :filename="filename" :audioStyle="audioStyle"
          :nextLabel="$store.state.language == 1 ? 'Next' : '下一组'"
          :startLabel="$store.state.language == 1 ? 'Start' : '开始'"
          :resetLabel="$store.state.language == 1 ? 'Reset' : '复位'" :addLabel="$store.state.language == 1 ? 'Add' : '加'"
          :subtractLabel="$store.state.language == 1 ? 'Subtract' : '减'"
          :confirmLabel="$store.state.language == 1 ? 'Confirm' : '确认得分'"
          :againLabel="$store.state.language == 1 ? 'Again' : '重跳'" :confirmAudioSrc="require('../assets/video/确认得分.mp3')"
          :resetAudioSrc="require('../assets/video/复位.mp3')" :nextEvent="() => { }" :startEvent="() => { }"
          :resetEvent="ResetEvent" :addEvent="() => { }" :subtractEvent="() => { }" :confirmEvent="confirmEvent"
          :againEvent="() => { }" :audioEnded="audioEnded" :onTimeUpdate="onTimeUpdate" />
      </div>
    </div>
  </template>
  
  <script>
  import { getMusicList } from "../api/index";
  import VoiceSwitch from '../components/VoiceSwitch.vue'
  import TeamFourGroup from '../components/TeamFourGroup.vue'
  import TeamHeader from '../components/TeamHeader.vue'
  import axios from "axios";
  import OperateBox from '../components/OperateBox.vue'
  
  export default {
    components: { VoiceSwitch, TeamFourGroup, TeamHeader, OperateBox },
    data() {
      return {
        voicevalue: true,
        matchList: [
          {
            id: 1,
            name: "选手1",
            status: 1,
            palyer: [
              {
                id: "101",
                name: "选手1",
                selected: false,
              },
              {
                id: "102",
                name: "选手2",
                selected: false,
              },
              {
                id: "103",
                name: "选手3",
                selected: false,
              },
              {
                id: "104",
                name: "选手4",
                selected: false,
              },
              {
                id: "105",
                name: "选手5",
                selected: false,
              },
              {
                id: "106",
                name: "选手6",
                selected: false,
              },
            ],
          },
          {
            id: 2,
            name: "选手2",
            status: 1,
            palyer: [
              {
                id: "107",
                name: "选手1",
                selected: false,
              },
              {
                id: "108",
                name: "选手2",
                selected: false,
              },
              {
                id: "109",
                name: "选手3",
                selected: false,
              },
              {
                id: "110",
                name: "选手4",
                selected: false,
              },
              {
                id: "111",
                name: "选手5",
                selected: false,
              },
              {
                id: "112",
                name: "选手6",
                selected: false,
              },
            ],
          },
          {
            id: 3,
            name: "选手3",
            status: 0,
            palyer: [
              {
                id: "113",
                name: "选手1",
                selected: false,
              },
              {
                id: "114",
                name: "选手2",
                selected: false,
              },
              {
                id: "115",
                name: "选手3",
                selected: false,
              },
              {
                id: "116",
                name: "选手4",
                selected: false,
              },
              {
                id: "117",
                name: "选手5",
                selected: false,
              },
              {
                id: "118",
                name: "选手6",
                selected: false,
              },
            ],
          },
          {
            id: 4,
            name: "选手4",
            status: 0,
            palyer: [
              {
                id: "119",
                name: "选手1",
                selected: false,
              },
              {
                id: "120",
                name: "选手2",
                selected: false,
              },
              {
                id: "121",
                name: "选手3",
                selected: false,
              },
              {
                id: "122",
                name: "选手4",
                selected: false,
              },
              {
                id: "123",
                name: "选手5",
                selected: false,
              },
              {
                id: "124",
                name: "选手6",
                selected: false,
              },
            ],
          },
        ],
        // 选择的组
        checkList: [],
        // 选择组的单人
        selectList: [],
        selectList2: [],
        selectList3: [],
        selectList4: [],
        // diyi
        jumpState: false,
        audioStyle: {
          width: "100%", // 宽度
          height: "45px", // 高度
          backgroundColor: "transparent", // 背景颜色
          border: "none", // 边框
          borderRadius: "5px", // 边框圆角
          padding: "5px", // 内边距
          boxSizing: "border-box", // 盒模型
          cursor: "pointer", // 鼠标样式
        },
        src: "",
        filename: "",
        isPlay: false,
        score: 123, // 这里后面会用接口返回的分数替换
        // 组员信息测试数据
        players: [
          { id: 1, name: '组员1', score: 88 },
          { id: 2, name: '组员2', score: 92 },
          { id: 3, name: '组员3', score: 75 },
          { id: 4, name: '组员4', score: 81 },
          { id: 5, name: '组员5', score: 95 },
          { id: 6, name: '组员6', score: 79 },
        ],
        teamNo: '组号', // 实际应由后端获取
        title: '厨王争霸赛', // 实际应由后端获取
        groupName: '小组名称', // 实际应由后端获取
        list1Label: '', // 可自定义，实际应由后端获取
        list2Label: '', // 可自定义，实际应由后端获取
      };
    },
    mounted() {
      this.getMusic();
      // this.getScore();
    },
    methods: {
      // 获取音乐
      async getMusic() {
        let res = await getMusicList();
        console.log(res, "------");
        for (let i = 0; i < res.data.data.length; i++) {
          if (res.data.data[i].status == 1) {
            this.filename = res.data.data[i].filename.slice(17);
            this.src = res.data.data[i].url;
            console.log(this.src);
            break;
          }
        }
      },
      // 音频播放完毕
      audioEnded() {
        console.log("音频播放完毕");
        this.isPlay = false;
      },
      onTimeUpdate(event) {
        //  console.log(event.target.paused,'-------')
        const audio = event.target;
        if (!audio.paused && audio.ended) {
          // 当音频播放结束时，确保触发ended事件
          this.audioEnded();
        }
      },
  
      handleCheckedCitiesChange(val) {
        console.log(val);
      },
      // 选择
      select1(item) {
        // console.log(item, "----------");
        // 循环找到点击的
        for (let i = 0; i < this.matchList.length; i++) {
          for (let j = 0; j < this.matchList[i].palyer.length; j++) {
            if (this.matchList[i].palyer[j].id == item.id) {
              if (item.selected == true) {
                // 如果是已选择的
                this.matchList[i].palyer[j].selected =
                  !this.matchList[i].palyer[j].selected;
                var index = this.selectList.indexOf(item.id);
                if (index !== -1) {
                  this.selectList.splice(index, 1);
                }
              } else {
                // 如果未选择
                this.matchList[i].palyer[j].selected =
                  !this.matchList[i].palyer[j].selected;
                this.selectList.push(item.id);
              }
            }
          }
        }
        console.log(this.selectList, "选择单个成员----");
      },
      // 复位事件
      ResetEvent() {
        this.$refs.resetAudio.play();
      },
      // 确认得分
      confirmEvent() {
        this.$refs.confirmAudio.play();
      },
      // 进入表格
      goExcel() {
        console.log('teamFour页面 - 跳转到表格页面');
        this.$router.replace("/competeTeamfour");
      },
      // 进入设置
      goInstall() {
        console.log('teamFour页面 - 跳转到install页面');
        this.$router.replace("/install");
      },
  
      // async getScore() {
      //   const res = await axios.get('/api/score'); // 伪代码
      //   this.score = res.data.score;
      // },
    },
    computed: {
      scoreImages() {
        // 将分数转为字符串，再分割为数组
        return String(this.score).split('');
      }
    }
  };
  </script>
  
  
  <style scoped>
  ::v-deep .el-checkbox-group {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    color: black !important;
    font-size: 16px;
  }
  
  ::v-deep .el-checkbox__label {
    padding: 0;
    width: 0;
    font-size: 0;
  }
  
  ::v-deep .el-checkbox__input {
    width: 26px;
    /* 调大宽度 */
    height: 26px;
    /* 调大高度 */
  }
  
  ::v-deep .el-checkbox__inner {
    width: 26px !important;
    /* 调大宽度 */
    height: 26px !important;
    /* 调大高度 */
    background-color: rgb(74, 53, 132) !important;
    /* 未选中时的背景色 */
  
    border: none !important;
    /* 去掉边框 */
    box-shadow: none !important;
  }
  
  ::v-deep .el-checkbox__input.is-checked .el-checkbox__inner {
    background-color: rgb(132, 102, 212) !important;
    /* 选中时的颜色（可自定义） */
    border: none !important;
  }
  
  ::v-deep .el-checkbox__inner::after {
    border-color: #fff !important;
    /* 对勾为白色 */
    left: 10px !important;
    /* 对勾位置适配大尺寸 */
    top: 4px !important;
    width: 6px !important;
    height: 12px !important;
  }
  
  .player-info-list {
    width: 100%;
    margin: 0 auto 10px auto;
    margin-top: 10px;
  }
  
  .player-info-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 4px 8px;
    font-size: 20px;
    color: #fff;
  }
  
  .dark-row {
    background: rgba(42, 22, 112, 0.7);
  
  }
  
  .player-name {
    font-weight: 400;
  }
  
  .player-score {
    font-weight: 400;
    font-size: 18px;
    color: #19e6ff;
  }
  </style>
  <style lang="scss" scoped>
  @import '../style/common.scss';
  // .main {
  //   width: 100%;
  //   height: 100%;
  //   overflow-y: hidden;
  //   background: url("../assets/PC-beijing.png");
  //   background-repeat: no-repeat;
  //   background-size: 100% 100%;
  //   font-size: 20px;
  // }
  // .mainbox {
  //   width: 100%;
  //   height: 100%;
  //   font-size: 20px;
  //   color: white;
  //   overflow-y: auto;
  //   position: relative;
  // }
  // .titlebox {
  //   width: 100%;
  //   height: 120px;
  //   display: flex;
  //   // justify-content: space-between;
  //   box-sizing: border-box;
  //   padding: 0 40px;
  //   background: url("../assets/installTitle.png");
  //   background-repeat: no-repeat;
  //   background-size: 100% 100%;
  // }
  
  // .logbox {
  //   width: 220px;
  //   height: 60px;
  //   display: flex;
  //   float: right;
  //   position: absolute;
  //   top: 20px;
  //   left: 20px;
  //   background: url("../assets/PC-logo.png");
  //   background-repeat: no-repeat;
  //   background-size: 100% 100%;
  // }
  // .teambox1 {
  //   width: 220px;
  //   height: 60px;
  //   line-height: 70px;
  
  //   position: absolute;
  //   top: 20px;
  //   left: 280px;
  //   color: white;
  //   font-size: 24px;
  //   text-align: center;
  //   font-weight: bold;
  // }
  // .teambox2 {
  //   width: 220px;
  //   height: 60px;
  //   line-height: 70px;
  //   position: absolute;
  //   top: 20px;
  //   right: 280px;
  //   color: white;
  //   font-size: 24px;
  //   text-align: center;
  //   font-weight: bold;
  // }
  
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
    background: url("../assets/PC-shezhi01.png");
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
  
  .setbox {
  
    .videobox {
      position: absolute;
      left: 70px;
      bottom: 0;
      color: white;
      font-size: 22px;
      font-weight: bold;
    }
  }
  
  .contentbox {
    width: 86%;
    // height: 76%;
    height: 620px;
    // height: 560px;
    // background-color: rgb(12, 94, 12);
    margin: 0 auto;
    box-sizing: border-box;
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
  }
  
  .matchbox {
    width: 390px;
    height: 98%;
    position: relative;
    // height: 560px;
    // border: 1px solid #999;
    display: flex;
    flex-direction: column;
    // background-color: aqua;
  }
  
  @font-face {
    font-family: 'Digital-7';
    src: url('../../public/fonts/digital-7.ttf') format('truetype');
    font-weight: normal;
    font-style: normal;
  }
  
  .timebox {
    font-family: 'Digital-7', monospace;
    /* 数字字体 */
    letter-spacing: 5px;
    /* 数字间距 */
  
    display: inline-block;
    position: absolute;
    z-index: 20;
    width: 100%;
    height: 65px;
    line-height: 55px;
    text-align: center;
    color: white;
    font-size: 44px;
    font-weight: bold;
    width: 100%;
    background: url("../assets/timeIcon1.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    position: absolute;
  
  }
  
  .kalulibox {
    margin-top: -10px;
    color: rgb(241, 178, 178);
  }
  
  .substancebox {
    flex: 1;
    // background: url("../assets/PC-icon7.png");
    background: url("../assets/PC-4rendi02.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    padding-top: 50px;
    box-sizing: border-box;
    position: relative;
    margin-top: 60px;
  }
  
  .rankingbox {
    position: absolute;
    right: 20px;
    top: 20px;
    width: 80px;
    height: 80px;
    line-height: 80px;
    text-align: center;
    border-radius: 50%;
  }
  
  .ranking1 {
    width: 100%;
    height: 100%;
    background: url('../assets/PC-icon28.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
  }
  
  .ranking2 {
    width: 100%;
    height: 100%;
    background: url('../assets/PC-icon29.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
  }
  
  .ranking3 {
    width: 100%;
    height: 100%;
    background: url('../assets/PC-icon30.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
  }
  
  .ranking4 {
    width: 100%;
    height: 100%;
    background: url('../assets/PC-icon31.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
  }
  
  .statusbox {
    width: 50px;
    // height: 50px;
    // background-color: rgb(0, 255, 85);
    margin-left: 30px;
  }
  
  .signbox {
    width: 40px;
    height: 40px;
    line-height: 40px;
    text-align: center;
    border-radius: 50%;
    background-color: rgb(42, 22, 112);
    color: rgb(212, 184, 242);
    font-weight: 800;
    font-size: 24px;
    margin: 0 auto;
  }
  
  .tipsbox1 {
    width: 20px;
    height: 20px;
    background-color: rgb(119, 0, 255);
    border-radius: 50%;
    margin: 0 auto;
    margin-top: 6px;
  }
  
  .tipsbox2 {
    width: 20px;
    height: 20px;
    background-color: #999;
    border-radius: 50%;
    margin: 0 auto;
    margin-top: 6px;
  }
  
  .viewbox {
    width: 70%;
    height: 68%;
    display: flex;
    flex-direction: column;
    margin: 0 auto;
    // justify-content: center;
    align-items: center;
    border-bottom: 5px solid rgb(209, 204, 226);
    // border-bottom: 3px solid #999;
  }
  
  .depletebox {}
  
  .numbox {
    flex: 1;
    // display: flex;
    // justify-content: center;
    // align-items: center;
    display: flex;
    justify-content: center;
    align-items: center;
    -webkit-text-stroke: 2px rgb(247, 93, 3);
    text-stroke: 2px rgb(247, 93, 3);
  
    /* 其他样式 */
    background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
    color: transparent;
    -webkit-background-clip: text;
    // color: rgb(236, 17, 17);
    font-size: 110px;
    font-weight: bold;
  }
  
  .number_img {
    height: 80px;
  }
  
  .namebox {
    // width: 86%;
    width: 75%;
    height: 62%;
    margin: 0 auto;
    // padding-bottom: 50px;
    border-bottom: 0.05rem solid rgb(209, 204, 226);
    // background-color: burlywood;
    background: url("../assets/PC-icon8.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
  }
  
  .imgbox {
    width: 200px;
    height: 240px;
    margin: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    // background: url('../assets/PC-icon8.png');
    // background-repeat: no-repeat;
    // background-size: 100% 100%;
  }
  
  .imgContainer {
    width: 120px;
    height: 200px;
  }
  
  .nameinfo {
    margin-top: 20px;
    font-size: 26px;
    color: white;
    font-weight: bold;
  }
  
  // .testbox{
  //   width:100%;
  //   height: 30px;
  // }
  .playerbox {
    width: 100%;
    // height: 35px;
    // line-height: 35px;
    // color: white;
    // display: flex;
    // justify-content: space-between;
    margin-top: 6px;
  }
  
  .singleplayer {
    background-color: rgb(68, 44, 130);
  }
  
  .player {
    width: 100%;
    height: 35px;
    line-height: 35px;
    color: white;
    display: flex;
    justify-content: space-between;
    padding: 0 8px;
    box-sizing: border-box;
  }
  
  .activePlayer {
    border: 1px solid #fff;
  }
  
  .checkView {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 70%;
    height: 40px;
    line-height: 50px;
    margin: 0 auto;
    margin-top: 10px;
  
    // border-top: 3px solid #999
  }
  
  .group-name {
    color: #19e6ff;
    /* 亮蓝色 */
    font-size: 20px;
    /* 字号大一些，可根据实际调整 */
    font-weight: 500;
    /* 加粗 */
    letter-spacing: 2px;
    /* 字间距适当 */
    font-family: "Microsoft YaHei", "Arial", sans-serif;
  }
  
  
  .box1 {
    width: 220px;
    height: 65px;
    background: url("../assets/PC-icon14.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    cursor: pointer;
  }
  
  .specialbox {
    flex: 1;
    height: 90px;
    background: url("../assets/PC-icon16.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    margin-top: -25px;
    cursor: pointer;
  }
  
  .specialbox:hover {
    flex: 1;
    height: 90px;
    background: url("../assets/PC-icon15.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    margin-top: -25px;
  }
  </style>