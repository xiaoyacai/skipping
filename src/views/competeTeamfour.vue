<template>
  <div class="main">
    <Loading v-if="loading" :language="$store?.state?.language || 0" />
    <div v-else>
      <TeamHeader  />
<!--    
    <div class="logbox"></div>

    <div class="titlebox">
      <div class="headbox"></div>
    </div> -->

    <CompeteTeam :getGrouplist="getGrouplist" :goRouter="goRouter"/>
    </div>
  </div>
</template>

<script>
// import { getGrouplist, leadingIn,getRealtimeData ,getRest, getImportMark } from "../api/index";
import { getGrouplist } from "../api/index";
import CompeteTeam from '../components/CompeteTeam.vue';
import Loading from '../components/Loading.vue';
import TeamHeader from '../components/TeamHeader.vue'
export default {
  components: { CompeteTeam,TeamHeader, Loading },
  data() {
    return {
      goRouter: '/teamFour',
      loading: true
    }
  },
  async mounted() {
    // 模拟数据加载，实际可替换为真实接口
    try {
      await this.getGrouplist();
    } catch (e) {
      // 错误处理
    } finally {
      this.loading = false;
    }
  },
  methods: {
    getGrouplist // 这样就可以在模板里用 this.getGrouplist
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





</style>