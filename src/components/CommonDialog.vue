<template>
  <el-dialog
    :visible.sync="visible"
    :width="width"
    :close-on-click-modal="closeOnClickModal"
    :show-close="false"
    :title="title"
    @close="handleClose"
  >
    <div slot="title" class="dialog-header">
      <span>{{ title }}</span>
      <i class="el-icon-close close-btn" @click="handleClose"></i>
    </div>
    <slot>
      <span>{{ language == 1 ? 'Device Not Connected' : '设备未连接' }}</span>
    </slot>
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleConfirm">{{ language == 1 ? 'Confirm' : '确定' }}</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { mapState } from "vuex";
export default {
  name: "CommonDialog",
  computed: {
    ...mapState(["language"]),
  },

  data() {
    return {
      closeOnClickModal: false,
      title: "",
      width: "20%",
    };
  },
  props: {
    visible: {
      type: Boolean,
      required: true,
    },
  },
  methods: {
    handleConfirm() {
      this.$router.push("/install");
    },
    handleClose() {
      this.$emit("update:visible", false);
      this.$emit("close");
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
  padding: 40px 0;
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
</style>