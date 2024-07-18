<template>
  <div class="about">
    <el-checkbox-group v-model="checkList" @change="handleCheckedCitiesChange">
      <div class="box" v-for="(item,index) in List" :key="index">
        111111
        <el-checkbox :label="item.id" :key="item.id">{{ item.name }}</el-checkbox>
      </div>
    </el-checkbox-group>
  </div>
</template>

<script>
export default {
  data(){
     return{
      List:[
        {
          id:'1',
          name:'测试1'
        },
        {
          id:'2',
          name:'测试2'
        },
        {
          id:'3',
          name:'测试3'
        }
      ],
      checkList: []

     }
  },
  methods:{
    handleCheckedCitiesChange(val){
      console.log(val)
    }
  }
  
}
</script>
<style scoped>
::v-deep .el-checkbox-group {
  width:100%;
  display: flex;
}
</style>
<style lang="scss" scoped>
.about{
  width:100%;
  height: 100%;
  background-color: aqua;
  display: flex;
}
.box{
  width:200px;
  height: 300px;
 border: 1px solid #999;
 font-size: 20px;
//  margin-right: 20px;
}



</style>

