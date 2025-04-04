// 本地存储模块
export const getItem = name => {
    // const data = window.localStorage.getItem(name)
    const data = window.sessionStorage.getItem(name)
    try {
      // 尝试把data转换成json格式字符串
      // 因为data可能不是字符串
      return JSON.parse(data)
    } catch (err) {
      // data不是JSON字符串，直接返回
      return data
    }
  }
  
  export const setItem = (name, value) => {
    if (typeof value === 'object') {
      value = JSON.stringify(value)
    }
    // window.localStorage.setItem(name, value)
    window.sessionStorage.setItem(name, value)
  }
  
  export const removeItem = (name) => {
    window.sessionStorage.removeItem(name)
  }
  