<template>
  <div class="main">
    <div class="logbox"></div>

    <div class="titlebox">
      <div class="headbox"></div>
    </div>

    <div class="listbox">

    </div>
    <!--  -->
    <CompeteTeam :getGrouplist="getGrouplist" :goRouter="goRouter" />
  </div>
</template>
  
  <script>
import { getGrouplist } from "../api/index";
import CompeteTeam from '../components/CompeteTeam.vue';
export default {
  components: { CompeteTeam },
  data() {
    return {
      goRouter: '/groupFour'
    }
  },
  methods: {
    getGrouplist
  }
};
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


.headbox {
  width: 550px;
  height: 70px;
  background: url("../assets/PC-icon25.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  // background-color: aqua;
  margin: 0 auto;
  margin-top: 20px;
}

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



</style>