import request from '../utils/request'

// 比赛设置
export function setCompetition(data) {
    return request({
        url: `/api/competition_set`,
        method: 'POST',
        data
    })
}

//地址比赛保存
export function setCompetition2(data) {
    return request({
        url: `/api/competition_setDevice`,
        method: 'POST',
        data
    })
}

// 获取比赛设置
export function getCompetition(data) {
    return request({
        url: `/api/competition_get`,
        method: 'POST',
        data
    })
}

// 比赛设置—全部断开
export function setDisconect() {
    return request({
        url: `/api/disconect_all`,
        method: 'POST'
    })
}
// 获取在线跳绳(下拉框)
export function getDevices() {
    return request({
        url: `/api/get_devices`,
        method: 'POST'
    })
}

// 上传mp3文件
export function getUpload(data) {
    return request({
        headers: {
            'Content-Type': 'multipart/form-data'
        },
        url: `/api/uploadfile`,
        method: 'POST',
        data
    })
}

// 背景音乐列表
export function getMusicList() {
    return request({
        url: `/api/bg_music_list`,
        method: 'POST'
    })
}

// 选择背景音乐
export function selectMusic(data) {
    return request({
        url: `/api/choose_bgMusic`,
        method: 'POST',
        data
    })
}

// 导入比赛场次信息
export function leadingIn(data) {
    return request({
        headers: {
            'Content-Type': 'multipart/form-data'
        },
        url: `/api/import_group`,
        method: 'POST',
        data
    })
}

// 获取比赛场次列表
export function getGrouplist(data) {
    return request({
        url: `/api/group_list`,
        method: 'POST',
        data
    })
    
}


// 指定某组进入比赛
export function setassignId(data) {  
    return request({
        url: `/api/sort_edit`,
        method: 'POST',
        data
    })
    
}

// 指定某组开始比赛
export function startMatch(data) {
    return request({
        url: `/api/start_competition`,
        method: 'POST',
        data
    })
    
}

// 指定某设备重跳
export function getCompetitionStatus(data) {
    return request({
        url: `/api/getCompetitionStatus`,
        method: 'POST',
        data
    })
}

//获取某组实时比赛数据
export function getRealtimeData(data){
    return request({
        url:`/api/get_realtime_data`,
        method:'POST',
        data
    })
}

//指定某设备重跳
export function getRest(data){
    return request({
        url:`/api/reset`,
        method:'POST',
        data
    })
}


export async function getImportMark() {
    const response = await request.get('/api/import_mark', {
      responseType: 'blob'
    });
    // 这里拿到的是完整 response 对象
    return response.data; // 这里才是 Blob
  }
export async function getExportResults() {
    const response = await request.get('/api/export_results', {
      responseType: 'blob'
    });
    // 这里拿到的是完整 response 对象
    return response.data; // 这里才是 Blob
  }
