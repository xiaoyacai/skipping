<template>
  <div class="main">
    <!-- <div class="logbox"></div>
    <div class="teambox1"></div>
    <div class="titlebox">
      <div class="headbox"></div>
    </div>
    <div class="teambox2"></div> -->
     <TeamHeader :goTeam="goTeam"   />
    <CompeteTeam :getGrouplist="getGrouplist" :goRouter="goRouter" />
  </div>
</template>

<script>
import { getGrouplist } from "../api/index";
import CompeteTeam from '../components/CompeteTeam.vue';
import TeamHeader from '../components/TeamHeader.vue'
export default {
  components: { CompeteTeam ,TeamHeader},
  data() {
    return {
      goTeam:false,
      goRouter: '/teamEight'
    }
  },
  methods: {
    getGrouplist
  }
}
</script>
  

  <style lang="scss" scoped>
.main {
  width: 100%;
  height: 100%;
  overflow-y: hidden;
  background: url("../assets/PC-beijing.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  font-size: 20px;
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
.teambox1 {
  width: 220px;
  height: 60px;
  line-height: 70px;

  position: absolute;
  top: 20px;
  left: 280px;
  color: white;
  font-size: 24px;
  text-align: center;
  font-weight: bold;
}
.teambox2 {
  width: 220px;
  height: 60px;
  line-height: 70px;
  position: absolute;
  top: 20px;
  right: 280px;
  color: white;
  font-size: 24px;
  text-align: center;
  font-weight: bold;
}





</style>