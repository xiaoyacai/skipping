<template>
  <div class="main">
    <Loading v-if="loading" :language="$store?.state?.language || 0" />
    <div v-else>
      <CompeteTeam :getGrouplist="getGrouplist" :goRouter="goRouter" />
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
  components: { CompeteTeam, TeamHeader, Loading },
  data() {
    return {
      goRouter: '/teamTwo',
      loading: true
    }
  },
  async mounted() {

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
</style>