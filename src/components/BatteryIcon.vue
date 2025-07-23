<template>
    <div class="tipsbar">
      <div class="tipsbox">
        位置{{ position }}
        <span v-if="isCharging" class="charging-icon">⚡</span>
      </div>
  
      <el-tooltip v-if="showTooltip" :content="batteryPercent + '%'" placement="top">
        <svg class="battery-svg" viewBox="0 0 50 24" xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="5" width="42" height="14" rx="2" ry="2" stroke="#333" fill="none" stroke-width="2" />
          <rect x="44" y="9" width="4" height="6" rx="1" fill="#333" />
          <rect
            v-for="i in 4"
            :key="i"
            :x="3 + (i - 1) * 10"
            y="7"
            width="8"
            height="10"
            :fill="getBarColor(i)"
            class="bar"
          />
        </svg>
      </el-tooltip>
  
      <svg
        v-else
        class="battery-svg"
        viewBox="0 0 50 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="1" y="5" width="42" height="14" rx="2" ry="2" stroke="#333" fill="none" stroke-width="2" />
        <rect x="44" y="9" width="4" height="6" rx="1" fill="#333" />
        <rect
          v-for="i in 4"
          :key="i"
          :x="3 + (i - 1) * 10"
          y="7"
          width="8"
          height="10"
          :fill="getBarColor(i)"
          class="bar"
        />
      </svg>
    </div>
  </template>
  
  <script>
  export default {
    name: 'BatteryIcon',
    props: {
      position: {
        type: [String, Number],
        required: true
      },
      batteryLevel: {
        type: Number,
        required: true,
        validator: (val) => val >= 0 && val <= 4
      },
      isCharging: {
        type: Boolean,
        default: false
      },
      showTooltip: {
        type: Boolean,
        default: true
      }
    },
    computed: {
      batteryPercent() {
        return Math.round((this.batteryLevel / 4) * 100);
      }
    },
    methods: {
      getBarColor(i) {
        if (i <= this.batteryLevel) {
          if (this.isCharging) return '#ffc107'; // 黄色（充电中）
          if (this.batteryLevel <= 1) return '#f44336'; // 红色（低电）
          return '#4caf50'; // 绿色（正常）
        }
        return '#ddd'; // 灰色（空）
      }
    }
  };
  </script>
  
  <style scoped>
  .tipsbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
  }
  
  .tipsbox {
    font-size: 14px;
    font-weight: bold;
    display: flex;
    align-items: center;
  }
  
  .charging-icon {
    margin-left: 5px;
    color: #ffc107;
    font-size: 16px;
    animation: flash 1s infinite;
  }
  
  @keyframes flash {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
  
  .battery-svg {
    width: 48px;
    height: auto;
    max-width: 100%;
  }
  
  .bar {
    transition: fill 0.3s ease;
  }
  </style>
  