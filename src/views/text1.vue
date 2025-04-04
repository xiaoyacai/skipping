<template>
  <div class="main">
    <div class="four_lc" ref="_four_lc">
      <!-- <img
        style="left: 0px; width: 800px; height: 300px"
        src="../assets/6e55ce57554a63cff358365e508a1df3.jpeg"
        class="four_lc_img"
        ref="_four_lc_"
      /> -->
    </div>
    <button class="left" @click="btnLeft()">向左</button>
    <button class="right" @click="btnRight()">向右</button>
    <div class="echartsbox">
      <div class="chart" ref="chart"></div>
    </div>
    <div class="textbox">
      <el-input
        type="file"
        id="file"
        @change="change"
        ref="aaa"
        v-model="fileslist"
      ></el-input>
    </div>
    <el-button @click="getInfo">显示</el-button>
    <div>
      <el-progress :percentage="progressPercentage"></el-progress>
      <button @click="updatePercentage">更新进度</button>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      chart: null,
      fileslist: '',
      arr1: [],
      arr2: [],
      progressPercentage: 50,
      timer:null
    }
  },
  methods: {
    getInfo() {
      // let brr = await this.change()
      // brr = brr.slice(22, brr.length)
      // for (let i = 0; i < brr.length; i++) {
      //   this.arr1.push(brr[i])
      // }
      // for (let i = 0; i < brr.length; i++) {
      //   this.arr2.push(i)
      // }
      // this.init()
      console.log(this.arr1)

    },
    btnLeft() {
      // 获取图片
      let img = this.$refs._four_lc_
      // 点击图片向左移动
      if (img.offsetLeft <= -(img.offsetWidth - this.$refs._four_lc.offsetWidth)) {
        img.style.left = 0 + 'px'
      } else {
        img.style.left = img.offsetLeft - img.offsetWidth / 10 + 'px'
      }
      // 添加动效
      img.style.transition = 'all 0.5s'
    },
    btnRight() {
      // 获取图片
      let img = this.$refs._four_lc_
      //  图片向右
      if (img.offsetLeft >= 0) {
        img.style.left = -(img.offsetWidth - this.$refs._four_lc.offsetWidth) + 'px'
      } else {
        img.style.left = img.offsetLeft + img.offsetWidth / 10 + 'px'
      }
      img.style.transition = 'all 10s'
    },
    init() {
      this.chart = this.$echarts.init(this.$refs.chart);
      let option = {
        dataZoom: [
          {
            type: 'slider', //滑动条型数据区域缩放组件
            ealtime: true, //拖动时，是否实时更新系列的视图。如果设置为 false，则只在拖拽结束的时候更新。
            height: 4,
            startValue: 0,
            endValue: 10000,  //数据窗口范围的结束数值。如果设置了 dataZoom-inside.end 则 endValue 失效
            //end: 10,
            // fillerColor: "rgba(17, 100, 210, 0.4)", // 滚动条颜色
            // borderColor: "rgba(17, 100, 210, 0.1)",
            fillerColor: "rgba(42,47,61,0.8)", // 滚动条颜色
            borderColor: "rgba(42,47,61,0.1)",
            handleSize: 0, // 两边手柄尺寸
            showDetail: false, // 拖拽时是否展示滚动条两侧的文字
            top: '96%', //组件离容器上侧的距离
          },
          {
            type: 'inside', //1平移 缩放
            // show: true,
            throttle: '50', //设置触发视图刷新的频率。单位为毫秒（ms）。
            minValueSpan: 5, //用于限制窗口大小的最小值,在类目轴上可以设置为 5 表示 5 个类目
            // start: 1, //数据窗口范围的起始百分比 范围是：0 ~ 100。表示 0% ~ 100%。
            // end: 10, //数据窗口范围的结束百分比。范围是：0 ~ 100。
            startValue: 0,
            endValue: 10000,  //数据窗口范围的结束数值。如果设置了 d
            zoomLock: true, //如果设置为 true 则锁定选择区域的大小，也就是说，只能平移，不能缩放。
          }],
        grid: {
          // left: '2%',
          // bottom: '2%',
          x: 25,
          y: 45,
          x2: 15,
          y2: 5,
        },
        xAxis: {
          show: false,
          type: 'category', //'category' 类目轴，适用于离散的类目数据，为该类型时必须通过 data 设置类目数据。
          axisLabel: { interval: 10 },

          // 坐标轴轴线相关设置
          axisLine: {
            lineStyle: {
              color: '#E5E5E5', // 坐标轴线线的颜色。
            }
          },
          // 坐标轴刻度标签(类目,简单说就是x轴上的内容)的相关设置
          // axisLabel: {
          //   //  是否显示坐标刻度标签(这了指是否显示x轴上的月份)
          //   // show: true,
          //   show: false,
          //   // 标签文字的颜色
          //   color: '#999',
          //   // 类目样式设置(文档中没有这个属性了,但是设置了也有效)
          //   // textStyle: {
          //   //     color: '#999'   
          //   // }   
          // },
          //x轴刻度线设置
          axisTick: {
            "show": false
          },
          data: this.arr2,
        },
        yAxis: {
          type: 'value', //'value' 数值轴，适用于连续数据。
          // 坐标轴轴线相关设置
          axisLine: {
            show: false //y轴线消失
          },
          // 坐标轴刻度标签(类目,简单说就是x轴上的内容)的相关设置
          axisLabel: {
            // show: true,
            show: false,
            // 标签文字的颜色
            color: '#999',
            // 类目样式设置(文档中没有这个属性了,但是设置了也有效)
            // textStyle: {
            //     color: '#999'   
            // }   
          },
          //y轴刻度线设置
          axisTick: {
            "show": false
          },
          splitLine: {
            show: false
          },
          // min: -10000,
          // max: 10000,
          // interval: 2,


          // splitNumber: 5, //坐标轴的分割段数，需要注意的是这个分割段数只是个预估值，最后实际显示的段数会在这个基础上根据分割后坐标轴刻度显示的易读程度作调整.在类目轴中无效。
        },
        // animation: true,
        // animationDuration: 20000,
        series: [
          {
            type: 'line',
            symbol: 'none',
            smooth: true,
            data: this.arr1,
            lineStyle: {
              color: 'black',
              width: 2
            },
          },
          // {
          //   type: 'line',
          //   smooth: true,
          //   // stack: 'Total',
          //   symbol: 'none',
          //   data: this.arr1,
          //   lineStyle: {
          //     color: '#999',
          //     width: 1
          //   },
          // }
        ]

      }
      this.chart.setOption(option);
      window.addEventListener("resize", () => {
        this.chart.resize();
      })
    },
    change() {
      const { files } = this.$refs.aaa.$refs.input;
      console.log(files)
      // 读取文件的方法
      let a = new FileReader()
      a.readAsArrayBuffer(files[0])
      a.onload = () => {
        let arr = new Int16Array(a.result)
        console.log(arr)
        arr = arr.slice(10000, arr.length)
        for (let i = 0; i < arr.length; i++) {
          this.arr1.push(arr[i])
        }
        for (let i = 0; i < arr.length; i++) {
          this.arr2.push(i)
        }
        this.init()
      }
    },
    updatePercentage() {
      this.progressPercentage = Math.floor(Math.random() * 100);
    }



  }
}
</script>

<style lang="scss" scoped>
.main {
  width: 100%;
  height: 100vh;
}
.four_lc {
  width: 600px;
  height: 400px;
  // overflow: hidden;
  overflow-x: auto;
  margin-top: 81px;
  position: relative;
}
.four_lc_img {
  position: absolute;
}
.echartsbox {
  width: 100%;
  height: 400px;
  // background-color: aqua;
  .chart {
    width: 100%;
    height: 100%;
  }
}
</style>