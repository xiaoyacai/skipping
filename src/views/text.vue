<template>
  <div class="main">
    <!-- <div v-html="lines"></div> -->
    <!-- <canvas id="mycanvas" width="1000" height="700"></canvas> -->
    <div class="vertical-progress">
    <img 
      :style="{ clipPath: `inset(${100 - progress}% 0 0 0)` }"
      src="../assets/logo.png"  
      alt="垂直进度条"
    />
  </div> 
  </div>
</template>

<script>
export default {
  data() {
    return {
      pointData: [
        {
          x1: 900,
          y1: 100,
          x2: 80,
          y2: 75,
          text: '巡逻点1',
          color: 'red'
        },
        {
          x1: 80,
          y1: 75,
          x2: 200,
          y2: 300,
          text: '巡逻点2',
          color: 'red'
        },
        {
          x1: 200,
          y1: 300,
          x2: 580,
          y2: 500,
          text: '巡逻点3',
          color: 'red'
        },
        {
          x1: 580,
          y1: 500,
          x2: 580,
          y2: 500,
          text: '巡逻点4',
          color: 'green'
        },
      ],
      progress:80
    }
  },
  created() {
    this.doDraw();
  },
  methods: {
    doDraw() {
      // 获取canvas
      let canvas = document.getElementById('mycanvas');
      // 由于弹窗，确保已获取到
      let a = setInterval(() => {
        // 重复获取
        canvas = document.getElementById('mycanvas');
        if (!canvas) {
          return false;
        } else {
          clearInterval(a);
          // 可以理解为一个画笔，可画路径、矩形、文字、图像
          let context = canvas.getContext('2d');
          this.clearCanvas(context, canvas);
          this.pointData.forEach((item) => {
            const { x1, y1, x2, y2, text, color } = item;
            // const { x1, y1, text } = item;

            context.lineWidth = 1; //线条的宽度
            // context.lineCap = 'round'; //线帽效果
            context.strokeStyle = 'rgb(20, 20, 235)'; //线条颜色
            context.beginPath();

            // 添加阴影
            context.shadowColor = 'rgb(20, 20, 235)';
            context.shadowOffsetX = 0;
            context.shadowOffsetY = 0;
            context.shadowBlur = 6;

            // context.setLineDash([5, 10]); // [1,0]为实线
            context.setLineDash([1, 0]); // [1,0]为实线

            context.moveTo(x1, y1);
            context.lineTo(x2, y2);

            //文字
            context.font = '16px Arial bolder';
            // context.fillStyle = 'red';
            context.fillStyle = color;
            context.fillText(text, x1, y1);

            context.stroke();
          });
          //   绘制矩形
          //   context.strokeStyle = 'red';
          //   context.lineWidth = 3;
          //   context.strokeRect(0, 0, 300, 300);
          // 绘制线条
          //   context.moveTo(0, 0);
          //   context.lineTo(100, 50);
          //   context.strokeStyle = 'red';
          //   context.lineWidth = 3;
          //   context.stroke();

        }
      }, 1);
    },
    clearCanvas(ctx, canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    },
  }

}
</script>

<style lang="scss" scoped>
.main {
  width: 100%;
  height: 100vh;
  background-color: rgb(0, 174, 255);
  position: relative;
}
.city-lighting {
  width: 30px;
  height: 30px;
  background-color: chartreuse;
  border-radius: 50%;
}
.city-lighted {
  width: 30px;
  height: 30px;
  background-color: goldenrod;
  border-radius: 50%;
}
.vertical-progress {
  position: relative;
  width: 60px;      /* 进度条宽度 */
  height: 300px;     /* 进度条总高度 */
  background: transparent;  /* 背景色用于未填充部分 */
  border-radius: 8px;
  overflow: hidden;  /* 隐藏溢出部分 */
}
 
img {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: clip-path 0.5s cubic-bezier(0.33, 1, 0.68, 1);
}
</style>