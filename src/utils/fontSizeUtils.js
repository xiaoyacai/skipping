/**
 * 动态字体大小调整工具
 */

/**
 * 根据数字长度动态调整字体大小
 * @param {number|string} value - 要检查的数值
 * @param {Object} options - 配置选项
 * @param {string} options.defaultSize - 默认字体大小，默认 '200px'
 * @param {string} options.smallSize - 小字体大小，默认 '160px'
 * @param {number} options.threshold - 触发小字体的阈值，默认 4
 * @returns {Object} 样式对象
 */
export function getDynamicFontSize(value, options = {}) {
  const {
    defaultSize = '200px',
    smallSize = '160px',
    threshold = 4
  } = options;

  // 将值转换为字符串并去除非数字字符
  const numberStr = String(value).replace(/\D/g, '');
  
  // 根据数字长度决定字体大小
  const fontSize = numberStr.length >= threshold ? smallSize : defaultSize;
  
  return {
    fontSize: fontSize
  };
}

/**
 * 获取数字的位数
 * @param {number|string} value - 要检查的数值
 * @returns {number} 数字的位数
 */
export function getNumberLength(value) {
  const numberStr = String(value).replace(/\D/g, '');
  return numberStr.length;
}

/**
 * 检查是否需要使用小字体
 * @param {number|string} value - 要检查的数值
 * @param {number} threshold - 阈值，默认 4
 * @returns {boolean} 是否需要使用小字体
 */
export function shouldUseSmallFont(value, threshold = 4) {
  return getNumberLength(value) >= threshold;
}

/**
 * 监听文字大小并动态调整字体
 * @param {HTMLElement} element - 要监听的DOM元素
 * @param {Object} options - 配置选项
 * @param {number} options.initialSize - 初始字体大小，默认 24
 * @param {number} options.minSize - 最小字体大小，默认 8
 * @param {number} options.step - 每次调整的步长，默认 1
 * @param {number} options.maxWidth - 最大宽度，默认元素容器的宽度
 * @param {number} options.widthThreshold - 宽度阈值百分比，默认 80（即80%）
 * @param {string} options.text - 要显示的文本内容
 * @returns {Function} 返回一个函数，用于手动触发调整
 */
export function watchTextSize(element, options = {}) {
  // 检查元素是否存在
  if (!element) {
    console.warn('watchTextSize: element is null or undefined', element);
    return function() {}; // 返回空函数
  }
  
  // 如果元素是数组，取第一个元素
  if (Array.isArray(element)) {
    element = element[0];
  }
  
  // 检查元素是否为有效的HTMLElement
  if (!(element instanceof HTMLElement)) {
    console.warn('watchTextSize: element is not a valid HTMLElement', element);
    return function() {}; // 返回空函数
  }

  const {
    initialSize = 24,
    minSize = 8,
    step = 1,
    maxWidth = null,
    widthThreshold = 100, // 默认100%阈值
    text = null
  } = options;

  // 检查是否已经设置过字体大小，避免重复调整
  const currentFontSize = element.style.fontSize;
  if (currentFontSize && currentFontSize !== '') {
    // 如果已经有字体大小设置，检查是否需要重新调整
    const currentSizeNum = parseInt(currentFontSize);
    if (currentSizeNum > 0 && currentSizeNum <= initialSize) {
      // 如果当前字体大小合理，跳过调整
      return function() {};
    }
  }

  // 设置初始字体大小
  let currentSize = initialSize;
  element.style.fontSize = `${currentSize}px`;

  // 获取容器宽度
  const containerWidth = maxWidth || element.offsetWidth || 200; // 添加默认值
  // 计算阈值宽度（100%的容器宽度）
  const thresholdWidth = containerWidth * (widthThreshold / 100);
  
  // 设置要显示的文本
  if (text !== null) {
    element.textContent = text;
  }

  // 调整字体大小的函数
  function adjustFontSize() {
    // 检查元素是否仍然存在
    if (!element || !element.style) {
      return;
    }
    
    // 临时设置字体大小来测量
    element.style.fontSize = `${currentSize}px`;
    
    // 获取文本的实际宽度
    const textWidth = element.scrollWidth || 0;
    
    // 如果文本宽度超过阈值宽度（100%），减小字体
    if (textWidth > thresholdWidth && currentSize > minSize) {
      currentSize -= step;
      element.style.fontSize = `${currentSize}px`;
      // 递归调用直到字体大小合适
      adjustFontSize();
    }
  }

  // 初始调整
  adjustFontSize();

  // 返回手动触发调整的函数
  return function() {
    currentSize = initialSize;
    element.style.fontSize = `${currentSize}px`;
    adjustFontSize();
  };
}

/**
 * 为Vue组件创建文字大小监听器
 * @param {Object} vm - Vue组件实例
 * @param {string} refName - 模板中ref的名称
 * @param {Object} options - 配置选项
 * @param {number} options.initialSize - 初始字体大小，默认 24
 * @param {number} options.minSize - 最小字体大小，默认 8
 * @param {number} options.step - 每次调整的步长，默认 1
 * @param {number} options.maxWidth - 最大宽度，默认元素容器的宽度
 * @param {number} options.widthThreshold - 宽度阈值百分比，默认 80（即80%）
 * @returns {Function} 返回一个函数，用于手动触发调整
 */
export function createVueTextWatcher(vm, refName, options = {}) {
  return function() {
    const element = vm.$refs[refName];
    if (element) {
      return watchTextSize(element, options);
    }
    return null;
  };
}

/**
 * 批量调整多个元素的字体大小
 * @param {Object} refs - Vue组件的$refs对象
 * @param {Object} options - 配置选项，key为ref名称，value为配置对象
 */
export function adjustAllFontSizes(refs, options = {}) {
  Object.keys(options).forEach(refName => {
    const element = refs[refName];
    if (element) {
      const config = options[refName];
      watchTextSize(element, config);
    }
  });
} 