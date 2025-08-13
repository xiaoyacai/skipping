// // src/utils/websocketUtils.js

// /**
//  * 处理WebSocket接收到的跳绳数据
//  * @param {Object} data - WebSocket接收到的原始数据
//  * @param {Number} language - 语言设置，1为英文，其他为中文
//  * @returns {Array} 处理后的数据数组
//  */
// export function processJumpRopeData(data, language) {
//   if (!data.data) return [];

//   let arr = data.data.map(item => ({ ...item, isEmpty: false }));

//   // 只取前几条数据
//   arr = arr.slice(0, 4);
//   arr = arr.map(item => {
//     // 处理cal字段：保留两位小数
//     if (item.cal !== undefined && item.cal !== null) {
//       item.cal = parseFloat(item.cal).toFixed(2);
//     }

//     // 处理jump_time字段：毫秒转换为分:秒:毫秒格式
//     if (item.jump_time !== undefined && item.jump_time !== null && item.jump_time !== 0) {
//       const totalMilliseconds = parseInt(item.jump_time);
//       const minutes = Math.floor(totalMilliseconds / (1000 * 60));
//       const seconds = Math.floor((totalMilliseconds % (1000 * 60)) / 1000);
//       const milliseconds = Math.floor((totalMilliseconds % 1000) / 10); // 取毫秒的前两位

//       item.jump_time = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}.${milliseconds.toString().padStart(2, "0")}`;
//     } else {
//       item.jump_time = "00:00.00";
//     }

//     // 根据 ranking 设置 class
//     let ranking = Number(item.ranking);

//     if (ranking === 1) {
//       item.rankingClass = "ranking1";
//     } else if (ranking === 2) {
//       item.rankingClass = "ranking2";
//     } else if (ranking === 3) {
//       item.rankingClass = "ranking3";
//     } else if (ranking >= 4) {
//       item.rankingClass = "ranking4";
//     }
//     return item;
//   });

//   // 如果数据少于4条，补充空数据
//   while (arr.length < 4) {
//     const idx = arr.length;
//     arr.push({
//       groups_id: idx + 1,
//       name: language == 1 ? "No Date" : "无数据",
//       group_name: "",
//       jump_time: "00:00.00",
//       cal: 0,
//       status: "",
//       device_online: 0,
//       jump_times: 0,
//       project: "",
//       number: 0,
//       list: [],
//       isEmpty: true,
//     });
//   }

//   return arr;
// }

// /**
//  * 提取比赛信息
//  * @param {Object} data - WebSocket接收到的原始数据
//  * @returns {Object} 比赛信息对象
//  */
// export function extractCompetitionInfo(data) {
//   const info = {};

//   if (data.competition_set?.name) {
//     info.title = data.competition_set.name;
//   }

//   if (data.competitions?.number) {
//     info.teamNo = data.competitions.number;
//   }

//   if (data.competitions?.project) {
//     info.groupNames = data.competitions.project;
//   }

//   return info;
// }
