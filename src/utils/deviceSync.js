import { getDevices, getCompetition } from "../api/index";

/**
 * 同步设备显示状态
 * @param {Object} context - Vue组件上下文
 */
export async function syncDevicesWithCompetition(context) {
  try {
    // 获取设备列表和比赛设置
    const [devicesRes, competitionRes] = await Promise.all([
      getDevices(),
      getCompetition()
    ]);
    
    // 检查是否为多人对战模式
    if (context.typeVal == 1 && competitionRes && competitionRes.devices) {
      // 遍历multipleList中的每个位置
      context.multipleList.forEach((item, index) => {
        // 检查competition_get接口中是否有对应位置的设备数据
        const deviceInCompetition = competitionRes.devices.find(d => 
          d.position === item.position && d.groupid === item.groupid
        );
        
        if (deviceInCompetition) {
          // 检查get_devices接口中是否还有该设备
          const deviceInGetDevices = devicesRes.data.find(d => d == deviceInCompetition.mac);
          
          if (deviceInGetDevices) {
            // 如果设备在get_devices中存在，则恢复该设备在下拉框中的显示
            const device = context.macList.find(macItem => macItem.mac == deviceInCompetition.mac);
            if (device) {
              item.mac = device.id;
              // 同时更新Vuex中的存储
              context.SET_SELECTED_DEVICE({ index, deviceId: device.id });
            }
          } else {
            // 如果设备在get_devices中不存在，则清空该设备在下拉框中的显示
            item.mac = "";
            // 但保留Vuex中的存储，以便设备重新上线后可以恢复
          }
        }
      });
    }
  } catch (error) {
    console.error("同步设备显示状态失败:", error);
  }
}