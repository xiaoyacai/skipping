<template>
    <div>
        <div class="logbox" :style="{ filter: isOnline == false ? 'grayscale(100%)' : '' }"></div>
        <div class="teambox1">{{ teamNoText }}</div>
        <div class="titlebox">
            <div class="headbox">{{ titleText }}</div>
        </div>
        <div class="teambox2">{{ groupNameText }}</div>
        <div class="listbox">
            <div v-show="goTeam" class="list1" @click="goExcel"></div>
            <div class="list2" @click="goInstall"></div>
        </div>
    </div>
</template>

<script>
import websocket from '../utils/websocket'

export default {
    name: "TeamHeader",
    props: {
        goTeam: {
            type: Boolean,
            default: true
        },
        teamNoText: {
            type: String,
            default: ''
        },
        titleText: {
            type: String,
            default: ''
        },
        groupNameText: {
            type: String,
            default: ''
        },
        routers: {
            type: String,
            request: true
        }

    },
    data() {
        return {
            isOnline: false, // 默认离线
            // ...其他数据
        }
    },
    mounted() {
        websocket.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                // 假设 data.Authentication 是 true/false
                if (typeof data.Authentication !== 'undefined') {
                    this.isOnline = !!data.Authentication;
                }
            } catch (e) {
                // 处理异常
            }
        };
    },
    methods: {

        // 进入表格
        goExcel() {
            this.$router.replace(this.routers);
            const message = {
                type: 'resume',
            }
            const msg = JSON.stringify(message);
            websocket.sendWebsocket(msg);
        },
        // 进入设置
        goInstall() {
            this.$router.replace("/install");
            const message = {
                type: 'resume',
            }
            const msg = JSON.stringify(message);
            websocket.sendWebsocket(msg);
        },

    }
};
</script>

<style scoped>
/* 你可以将原有样式复制到这里，或保留在父组件 */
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

.titlebox {
    width: 100%;
    height: 120px;
    display: flex;
    box-sizing: border-box;
    padding: 0 40px;
    background: url("../assets/installTitle.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
}

.headbox {
    width: 100%;
    height: 130px;
    margin: 10px auto 0;
   
    -webkit-text-stroke: 0.0125rem rgb(222, 222, 222);
    text-stroke: 0.0125rem rgb(222, 222, 222);
    background: linear-gradient(to bottom, rgb(235, 234, 234), rgb(169, 164, 173));
    color: transparent;
    -webkit-background-clip: text;
    font-size: 0.675rem;
    font-weight: bold;
    text-align: center;
    font-style: italic;
}

.teambox2 {
    width: auto;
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

.listbox {
    width: 160px;
    height: 55px;
    display: flex;
    justify-content: space-between;
    float: right;
    position: absolute;
    top: 30px;
    right: 30px;
}

.list1 {
    width: 60px;
    height: 45px;
    background: url("../assets/PC-icon3.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
}

.list1:hover {
    background: url("../assets/PC-icon4.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
}

.list2 {
    width: 60px;
    height: 45px;
    background: url("../assets/PC-shezhi01.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
}

.list2:hover {
    background: url("../assets/PC-shezhi02.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
}
</style>