<template>
  <el-dialog
    :visible="visible && !isOnline"
    :width="width"
    :close-on-click-modal="closeOnClickModal"
    :show-close="false"
    :title="title"
  >
    <div class="dialogMain">
      <div class="dialogHeader">
        <span>{{ $store.state.language == 1 ? 'Device Not Connected' : '设备未连接' }}</span>
      </div>
      <div class="dialogContent">
        <slot></slot>
      </div>
      <div class="dialogFooter">
        <el-button
          type="primary"
          @click="handleConfirm"
        >{{ $store.state.language == 1 ? 'Confirm' : '确定' }}</el-button>
      </div>
    </div>
  </el-dialog>
</template>

<script>
import { mapState } from "vuex";
export default {
  name: "CommonDialog",
  computed: {
    ...mapState(["language", "isOnline"]),
  },

  data() {
    return { visible: true, closeOnClickModal: false, title: "", width: "20%" };
  },

  methods: {
    handleConfirm() {
      this.$router.push("/install");
    },

    handleCancel() {
      this.visible = false;
    },
  },
};
</script>

<style scoped>
::v-deep .el-dialog__header {
  background: #351f72;
  height: 20px;
}

::v-deep .el-dialog__body {
  text-align: center;
  background: #5132a7;
  color: #ffff;

  font-size: 22px;
  font-weight: 600;
}

::v-deep .el-dialog {
  margin-top: 15% !important;
}

::v-deep .el-dialog__footer {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #5132a7;
}

.el-button--primary {
  border: 1px solid #929292;
  background: #351f72;
  width: 100px;
}

.dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;
  font-size: 16px;
}

.close-btn {
  cursor: pointer;
  font-size: 18px;
  color: #fff;
  transition: color 0.3s;
}

.close-btn:hover {
  color: #cfcfcf;
}
.dialogContent {
  padding: 20px 0;
}
</style>