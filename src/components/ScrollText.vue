
<template>
    <div class="scroll-container">
      <div ref="text" class="scroll-text">{{ text }}</div>
      <div v-if="showClone" class="scroll-text clone">{{ text }}</div>
    </div>
  </template>
  
  <script>
  export default {
    props: {
      text: String, // 要滚动的文本内容
      speed: { type: Number, default: 50 }, // 滚动速度，单位为毫秒
    },
    data() {
      return {
        scrollLeft: 0,
        showClone: false,
      };
    },
    mounted() {
      this.startAnimation();
    },
    methods: {
      startAnimation() {
        const containerWidth = this.$el.offsetWidth;
        const textWidth = this.$refs.text.scrollWidth;
  
        // 如果文本宽度大于容器宽度，则开始滚动
        if (textWidth > containerWidth) {
          this.showClone = true; // 显示克隆的文本以实现无缝滚动
  
          setInterval(() => {
            this.scrollLeft += 1;
            if (this.scrollLeft >= textWidth) {
              this.scrollLeft = -containerWidth;
            }
            this.$refs.text.style.transform = `translateX(-${this.scrollLeft}px)`;
            // 如果存在克隆文本，同步移动克隆文本
            if (this.$el.querySelector('.clone')) {
              this.$el.querySelector('.clone').style.transform = `translateX(${textWidth - this.scrollLeft}px)`;
            }
          }, this.speed);
        }
      },
    },
  };
  </script>
  
  <style scoped>
  .scroll-container {
    overflow: hidden;
    white-space: nowrap;
    width: 200px; /* 根据需要调整宽度 */
  }
  
  .scroll-text {
    display: inline-block;
    font-size: 16px;
    line-height: 30px;
  }
  </style>
  