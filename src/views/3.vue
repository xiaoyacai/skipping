<template>
    <div class="main">
      <div class="mainbox">
        <div class="logbox"></div>
        <div class="teambox1">组号</div>
        <div class="titlebox">
          <div class="headbox">1111</div>
        </div>
        <div class="teambox2">小组名称</div>
        <div class="listbox">
          <div class="list1" @click="goExcel"></div>
          <div class="list2" @click="goInstall"></div>
        </div>
        <div class="setbox">
          <div>
            <span v-if="$store.state.language == 1">Voice Announcements</span>
            <span v-if="$store.state.language != 1">语音播报</span>
            <el-switch
              v-model="voicevalue"
              active-color="#13ce66"
              inactive-color="#ff4949"
            >
            </el-switch>
          </div>
          <div></div>
        </div>
        <div class="contentbox">
          <el-checkbox-group
            v-model="checkList"
            @change="handleCheckedCitiesChange"
          >
            <div class="matchbox" v-for="(item, index) in matchList" :key="index">
              <div class="timebox">00:00:00</div>
              <div class="substancebox">
                <div class="markbox"></div>
                <div class="statusbox">
                  <div class="signbox">{{ index + 1 }}</div>
                  <div class="tipsbox1" v-if="item.status == 1"></div>
                  <div class="tipsbox2" v-else></div>
                </div>
                <div class="viewbox">
                  <div class="numbox">2</div>
                  <div class="namebox">
                    <div
                      class="playerbox"
                      v-for="(item, index) in item.palyer"
                      :key="index"
                      :class="index % 2 == 0 ? 'singleplayer' : ''"
                    >
                      <div
                        class="player"
                        @click="select1(item)"
                        :class="item.selected ? 'activePlayer' : ''"
                      >
                        <div>{{ item.name }}</div>
                        <div>{{ item.name }}</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="checkView">
                  <div>队伍名称</div>
                  <el-checkbox :label="item.id" :key="item.id">{{
                    item.name
                  }}</el-checkbox>
                </div>
              </div>
            </div>
          </el-checkbox-group>
        </div>
        <div class="operatebox">
          <div class="musicbox">
            <div class="music">
              <div class="mp3box">
                <span v-if="src != ''"> {{ this.filename }} </span>
                <audio
                  id="myAudio"
                  ref="audioPlayer"
                  :style="audioStyle"
                  @ended="audioEnded"
                  v-if="src != ''"
                >
                  <source :src="src" type="audio/mpeg" />
                  <!-- <source src="../assets/video/Call your ..._lan.mp3" type="audio/mpeg" /> -->
                </audio>
                <!-- <audio controls :style="audioStyle">
                <source src="../assets/video/Call your ..._lan.mp3" type="audio/mpeg" />
              </audio> -->
              </div>
              <div class="applybox">
                <i
                  v-if="isPlay"
                  class="el-icon-video-pause"
                  @click="pauseAudio"
                ></i>
                <i v-else class="el-icon-video-play" @click="playAudio"></i>
              </div>
              <div class="applybox">
                <i class="el-icon-setting" @click="goTomusic"></i>
              </div>
            </div>
          </div>
          <div class="box">
            <div class="smallbox">{{$store.state.language == 1?'Next':'下一组'}}</div>
          </div>
          <div class="box">
            <div class="smallbox">{{$store.state.language == 1?'Start':'开始'}}</div>
          </div>
          <div class="box"><div class="smallbox" @click="ResetEvent">{{$store.state.language == 1?'Reset':'复位'}}</div></div>
          <div class="box"><div class="smallbox">{{$store.state.language == 1?'Add':'加'}}</div></div>
          <div class="box"><div class="smallbox">{{$store.state.language == 1?'Subtract':'减'}}</div></div>
          <div class="box">
            <div class="smallbox" @click="confirmEvent">{{$store.state.language == 1?'Confirm':'确认得分'}}</div>
          </div>
          <div class="connectbox">
            <div class="box1">
              <div class="smallbox1">{{$store.state.language == 1?'Again':'重跳'}}</div>
            </div>
            <div class="specialbox"></div>
          </div>
        </div>
         <!-- 确认得分音效 confirm -->
         <audio ref="confirmAudio" src="../assets/video/确认得分.mp3"></audio>
        
        <!-- 复位音效 reset -->
        <audio ref="resetAudio" src="../assets/video/复位.mp3"></audio>
      </div>
    </div>
  </template>
    
    <script>
  import { getMusicList,setassignId,startMatch } from "../api/index";
  export default {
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
        isPlay: false,
        filename: "",
        index:0
      };
    },
    created(){
      console.log(this.$store.state.idList)
    },
    mounted() {
      this.getList();
      this.getAssign()
    },
    methods: {
      // 获取音乐
      async getList() {
        let res = await getMusicList();
        console.log(res, "------");
        for (let i = 0; i < res.data.data.length; i++) {
          if (res.data.data[i].status == 1) {
            this.filename = res.data.data[i].filename.slice(17);
            this.src = res.data.url + res.data.data[i].filename;
            console.log(this.src);
            break;
          }
        }
      },
      handleCheckedCitiesChange(val) {
        console.log(val);
      },
      // 音频播放完毕
      audioEnded() {
        console.log("音频播放完毕");
        this.isPlay = false;
      },
      // 播放音频
      playAudio() {
        this.$refs.audioPlayer.play();
        this.isPlay = true;
        console.log("开始播放");
      },
      // 暂停播放
      pauseAudio() {
        this.$refs.audioPlayer.pause();
        this.isPlay = false;
        console.log("暂停播放");
      },
      // 音乐设置
      goTomusic() {
        console.log(123);
        this.$router.push("/musicSet");
      },
      // 获取设备列表情况
      async getAssign(){
       let res = await setassignId({
        id:this.$store.state.idList[0]
       })
       console.log(res,'resresres')
  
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
      // 去表格
      goTo1(){
        this.$router.push('/competeGroupfour')
      },
      // 去设置
      goTo2(){
        this.$router.push('/install')
      },
      // 复位事件
      ResetEvent(){
        this.$refs.resetAudio.play();
      },
      // 确认得分
      confirmEvent(){
        this.$refs.confirmAudio.play();
      },
      // 进入表格
   goExcel(){
        this.$router.push("/competeGroupfour");
      },
      // 进入设置
      goInstall(){
        this.$router.push("/install");
      },
    },
  };
  </script>
    
    
    <style scoped>
  /* 定义开启状态时的边框颜色 */
  ::v-deep .el-switch__core:not(.is-checked) {
    border: 1px solid white !important; /* 关闭状态边框颜色 */
  }
  
  /* 定义关闭状态时的边框颜色 */
  .el-switch__core.is-checked {
    border: 1px solid white !important; /* 开启状态边框颜色 */
  }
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
  .setbox {
    width: 100%;
    display: flex;
    justify-content: space-between;
    box-sizing: border-box;
    padding: 0 40px;
  }
  .contentbox {
    width: 86%;
    // height: 76%;
    height: 740px;
    margin: 0 auto;
    box-sizing: border-box;
    display: flex;
    justify-content: space-between;
    margin-top: 40px;
  }
  .matchbox {
    width: 350px;
    height: 100%;
    // height: 560px;
    display: flex;
    flex-direction: column;
    // background-color: brown;
  }
  .timebox {
    width: 100%;
    height: 90px;
    line-height: 90px;
    text-align: center;
    color: black;
    font-size: 20px;
    background: url("../assets/timeIcon1.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    color: white;
    font-weight: bold;
    font-size: 50px;
  }
  .substancebox {
    flex: 1;
    background: url("../assets/four-icon1.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    padding-top: 50px;
    box-sizing: border-box;
    position: relative;
  }
  .markbox{
    position: absolute;
    top:20px;
    right:-20px;
    width:90px;
    height: 90px;
    background: url("../assets/PC-icon28.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
  }
  .statusbox {
    width: 50px;
    margin-left: 30px;
    margin-top: 15px;
    // height: 50px;
    // background-color: rgb(0, 255, 85);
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
    width: 100%;
    height: 74%;
    // background-color: burlywood;
    display: flex;
    flex-direction: column;
    // justify-content: center;
    align-items: center;
  }
  .depletebox {
  }
  .numbox {
    flex: 1;
    // display: flex;
    // justify-content: center;
    // align-items: center;
    display: flex;
    justify-content: center;
    align-items: center;
    -webkit-text-stroke: 1px rgb(247, 93, 3);
    text-stroke: 1px rgb(247, 93, 3);
  
    /* 其他样式 */
    background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
    color: transparent;
    -webkit-background-clip: text;
    // color: rgb(236, 17, 17);
    font-size: 94px;
    font-weight: bold;
  }
  .namebox {
    width: 86%;
    margin: 0 auto;
    padding-bottom: 10px;
    border-bottom: 3px solid #999;
  }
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
    height: 45px;
    line-height: 45px;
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
    margin: 0 auto;
    margin-top: 10px;
  }
  .operatebox {
    width: 100%;
    position: absolute;
    // left: 0;
    // bottom: 15px;
    box-sizing: border-box;
    padding: 0 30px;
    display: flex;
    justify-content: space-between;
    // background-color: aqua;
    margin-top: 40px;
  }
  .musicbox {
    width: 300px;
    height: 55px;
    // background-color: aqua;
    background: url("../assets/PC-icon17.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
  }
  .music {
    width: 280px;
    height: 45px;
    margin: auto;
    margin-top: 6px;
    background: url("../assets/PC-icon18.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    display: flex;
  }
  .mp3box {
    width: 180px;
    height: 42px;
    line-height: 45px;
    color: white;
    text-align: center;
    padding-left: 8px;
    font-size: 16px;
    //background-color: aqua;
  }
  .applybox {
    width: 30px;
    height: 30px;
    // background-color: aqua;
    margin: auto 0;
    margin-left: 10px;
    .el-icon-video-pause {
      font-size: 30px;
      color: white;
    }
    .el-icon-video-play {
      font-size: 30px;
      color: white;
    }
    .el-icon-setting {
      font-size: 30px;
      color: white;
    }
  }
  .box {
    width: 200px;
    height: 55px;
    //background-color: aqua;
    background: url("../assets/PC-icon12.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    box-sizing: border-box;
    // display: flex;
    // justify-items: center;
    // align-content: center;
  }
  .smallbox {
    width: 140px;
    height: 45px;
    line-height: 40px;
    background: url("../assets/overallIcon2.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    margin: auto;
    margin-top: 6px;
    text-align: center;
    color: white;
    font-weight: bold;
  }
  .connectbox {
    width: 320px;
    height: 55px;
    // background-color: aqua;
    display: flex;
  }
  .box1 {
    width: 220px;
    height: 55px;
    background: url("../assets/PC-icon14.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
  }
  .smallbox1 {
    width: 140px;
    height: 45px;
    line-height: 40px;
    background: url("../assets/overallIcon2.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    margin-top: 6px;
    margin-left: 22px;
    text-align: center;
    color: white;
    font-weight: bold;
  }
  .specialbox {
    flex: 1;
    height: 80px;
    background: url("../assets/PC-icon16.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    margin-top: -25px;
  }
  .specialbox:hover {
    flex: 1;
    height: 80px;
    background: url("../assets/PC-icon15.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    margin-top: -25px;
  }
  </style>