<template>
  <div class="loading-overlay">
    <div class="loading-content">
      <i class="el-icon-loading"></i>
      <span v-if="language == 1">Loading...</span>
      <span v-else>正在加载中...</span>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
export default {
  name: "Loading",
  computed: {
    ...mapState(["language"]),
  },

};

</script>

<style scoped lang="scss">
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.loading-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: white;
  font-size: 18px;

  .el-icon-loading {
    font-size: 32px;
    margin-bottom: 10px;
    animation: rotate 1s linear infinite;
  }

  span {
    font-size: 16px;
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}
</style>