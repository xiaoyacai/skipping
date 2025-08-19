<template>
  <div class="setbox">
    <audio
      ref="audioRef"
      :src="$store.state.language === 1 ? audioSrc2 : audioSrc"
      @ended="onEnded"
      @play="onPlay"
      preload="auto"
    ></audio>
    <div>
      <span class="voiceText" v-if="$store.state.language === 1 ">Voice Announcements</span>
      <span v-else class="voiceText">语音播报</span>
      <div class="play-icon-wrapper" @click="playAudio">
        <!-- 播放图标（静止小喇叭） -->
        <svg
          v-if="!isPlaying"
          class="play-icon"
          viewBox="0 0 64 64"
          xmlns="http://www.w3.org/2000/svg"
          fill="#fff"
          stroke="none"
        >
          <path d="M20 24v16h8l12 10V14L28 24h-8z" />
          <rect x="14" y="26" width="6" height="12" fill="#666" />
        </svg>

        <!-- 播放动画图标（带动画波纹的小喇叭） -->
        <svg
          v-else
          class="sound-wave"
          viewBox="0 0 64 64"
          xmlns="http://www.w3.org/2000/svg"
          fill="#4CAF50"
          stroke="none"
        >
          <path d="M20 24v16h8l12 10V14L28 24h-8z" fill="#fff" />
          <rect x="14" y="26" width="6" height="12" fill="#666" />
          <!-- 外层波纹圆圈 -->
          <circle
            class="wave-circle wave1"
            cx="32"
            cy="32"
            r="16"
            fill="none"
            stroke="#ffffffb7"
            stroke-width="2"
          />
          <circle
            class="wave-circle wave2"
            cx="32"
            cy="32"
            r="22"
            fill="none"
            stroke="#ffffffb7"
            stroke-width="2"
          />
          <circle
            class="wave-circle wave3"
            cx="32"
            cy="32"
            r="28"
            fill="none"
            stroke="#ffffffb7"
            stroke-width="2"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      language: 0, // 0: 中文, 1: 英文
      audioSrc: process.env.BASE_URL + "audio/ready.mp3",
      audioSrc2: "/audio/readye_converted.mp3",
      isPlaying: false,
    };
  },
  methods: {
    onPlay() {
      this.isPlaying = true;
    },

    playAudio() {
      if (this.isPlaying) return; // 正在播放时不执行
      const audio = this.$refs.audioRef;
      if (audio) {
        // 防止加载中重复播放
        audio.pause();
        audio.currentTime = 0;
        audio
          .play()
          .then(() => {
            // onPlay 事件会在这里处理
          })
          .catch(err => {
            console.error("播放失败:", err);
          });
      }
    },

    onEnded() {
      this.isPlaying = false;
    },
  },
};
</script>

<!-- 样式部分保持不变 -->
<style scoped>
.setbox {
  width: 86%;
  display: flex;
  justify-content: space-between;
  box-sizing: border-box;
  padding: 0 10px 0;
  position: absolute;
  font-weight: 500;
  font-size: 24px;
  top: 10%;
}

.voiceText {
  margin-right: 10px;
  color: #fff;
}

.play-icon-wrapper {
  cursor: pointer;
  width: 64px;
  height: 64px;
  vertical-align: middle;
  display: inline-block;
  user-select: none;
}

.play-icon {
  width: 64px;
  height: 64px;
  cursor: pointer;
}

.sound-wave {
  width: 64px;
  height: 64px;
  cursor: pointer;
}

.wave-circle {
  stroke-opacity: 0.6;
  animation-iteration-count: infinite;
  animation-timing-function: ease-out;
  animation-name: pulse;
  animation-duration: 2.5s;
  animation-fill-mode: forwards;
}

.wave1 {
  animation-delay: 0s;
}

.wave2 {
  animation-delay: 0.8s;
}

.wave3 {
  animation-delay: 1.6s;
}

@keyframes pulse {
  0% {
    stroke-opacity: 0.6;
    r: 16;
  }

  50% {
    stroke-opacity: 0;
    r: 32;
  }

  100% {
    stroke-opacity: 0;
    r: 32;
  }
}
</style>