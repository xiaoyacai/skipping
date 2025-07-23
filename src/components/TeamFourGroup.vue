<template>
 <div class="contentbox">
        <el-checkbox-group
          v-model="localValue"
          @change="handleCheckedCitiesChange"
        >
          <div class="matchbox" v-for="(item, index) in matchList" :key="index">
            <div class="timebox">00:00:00</div>
            <div class="substancebox">
              <!-- <div class="markbox"></div> -->
              <div class="statusbox">
                <div class="signbox">{{ index + 1 }}</div>
             
              </div>
              <div class="tipsbox">
                <div class="tipsbox1" v-if="item.status == 1"></div>
                <div class="tipsbox2" v-else></div></div>
              <div class="viewbox">
                <div class="numbox">
              <img
                v-for="(num, idx) in scoreImages"
                :key="idx"
                :src="require(`@/assets/PC-16ren-${num}.png`)"
                class="number_img"
                :alt="num"
              />
            </div>
                <slot name="imgbox" :item="item" :index="index" :jumpState="jumpState">
                  <slot name="player-list" :players="item.palyer"></slot>
                </slot>
              </div>
              <div class="checkView">
                <div class="group-name">队伍名称</div>
                <el-checkbox :label="item.id" :key="item.id">{{
                  item.name
                }}</el-checkbox>
              </div>
            </div>
          </div>
        </el-checkbox-group>
      </div>
</template>

<script>
export default {
  name: 'TeamFourGroup',
  props: {
    value: {
      type: Array,
      required: true
    },
    matchList: {
      type: Array,
      required: true
    },
    players: {
      type: Array,
      required: true
    },
    score: {
      type: [Number, String],
      required: true
    }
  },
  data() {
    return {
      checkList: [],
      jumpState: false, // 添加缺失的 jumpState 属性
      localValue: this.value ? [...this.value] : []
    }
  },
  watch: {
    value(newVal) {
      this.localValue = newVal ? [...newVal] : [];
    }
  },
  methods:{
    handleCheckedCitiesChange(val) {
      this.$emit('input', val); // 关键改动，兼容 Vue2 v-model
    }

   
  },
  computed: {
    scoreImages() {
      // 确保是字符串，再分割成数组
      return String(this.score).split('');
    }
  }
}
</script>

<style lang="scss">
@import '../style/common.scss';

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
  font-family: 'Digital-7', monospace; /* 数字字体 */
  letter-spacing: 5px; /* 数字间距 */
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

.imgContainer{
  width: 30%;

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
  width: 70%;
  height:67%;
  display: flex;
  flex-direction: column;
  margin: 0 auto;
  // justify-content: center;
  align-items: center;
  border-bottom: 5px solid rgb(209, 204, 226);
  // border-bottom: 3px solid #999;
}
.tipsbox{
left:45px;
  position: absolute;
}

.namebox {
display: flex;
align-items: center;
justify-content: center;
}
.imgclass{
  display: flex;
align-items: center;
justify-content: center;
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
  width:70%;
 
  line-height: 50px;
  margin: 0 auto;
 margin-top: 20px;
 
  // border-top: 3px solid #999
}
.number_img{
  height: 100px;
}
.group-name {
  color: #19e6ff;         /* 亮蓝色 */
  font-size: 24px;        /* 字号大一些，可根据实际调整 */
  font-weight:500;      /* 加粗 */
  letter-spacing: 2px;    /* 字间距适当 */
  font-family: "Microsoft YaHei", "Arial", sans-serif;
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
/* 注释掉影响点击和显示的样式 */
// .el-checkbox__label {
//   padding: 0;
//   width: 0;
//   font-size: 0;
// }

 .el-checkbox__input {
  width: 26px;   /* 调大宽度 */
  height: 26px;  /* 调大高度 */
}

 .el-checkbox__inner {
  width: 26px !important;   /* 调大宽度 */
  height: 26px !important;  /* 调大高度 */
  background-color: rgb(74, 53, 132) !important; /* 未选中时的背景色 */

  border: none !important;              /* 去掉边框 */
  box-shadow: none !important;
}

.el-checkbox__input.is-checked .el-checkbox__inner {
  background-color: rgb(132, 102, 212) !important; /* 选中时的颜色（可自定义） */
  border: none !important;
}

 .el-checkbox__inner::after {
  border-color: #fff !important; /* 对勾为白色 */
  left: 10px !important;         /* 对勾位置适配大尺寸 */
  top: 4px !important;
  width:6px !important;
  height: 12px !important;
}



</style> 