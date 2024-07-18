<template>
  <div class="home">
    <div class="box" :style="{backgroundColor:this.$store.state.color}"></div>
    <el-button type="primary" @click="add">按钮</el-button>
    <el-button type="primary" @click="change">按钮</el-button>
    <div v-for = "(item,index) in afterList" :key="index">
      <count-to :startVal="beforeList[index].num" :endVal="item.num" :duration="duration" class="text"></count-to>
    </div>
  </div>
</template>

<script>
// @ is an alias to /src

import countTo from 'vue-count-to';
export default {
  components: {
    countTo
  },
  data(){
    return{
      nums:10,
      beforeList:[
        {
          id:'1',
          num:10
        },
        {
          id:'2',
          num:20
        }
      ],
      afterList:[
      {
          id:'1',
          num:20
        },
        {
          id:'2',
          num:30
        }
      ],
      duration: 3000,
      color:'red' 

      
    }
  },
  methods:{
    add(){
      // this.nums = 10 + this.nums
      // console.log(this.nums)
      this.beforeList = [
        {
          id:'1',
          num:20
        },
        {
          id:'2',
          num:30
        }
      ],
      this.afterList = [
      {
          id:'1',
          num:30
        },
        {
          id:'2',
          num:40
        }
      ]

    },
    change(){
      this.$store.commit('SET_COLOR','green')
    }
  }
 
};
</script>
<style scoped lang="scss">
.box{
  width:300px;
  height: 300px;
}
.text{
  // color:red
  -webkit-text-stroke: 1px rgb(247, 93, 3);
  text-stroke: 1px rgb(247, 93, 3);

  /* 其他样式 */
  background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
  color: transparent;
  -webkit-background-clip: text;
  // color: rgb(236, 17, 17);
  font-size: 90px;
  font-weight: bold;
}

</style>
