/**
 * 文字自适应大小调整工具
 */

/**
 * 调整单个元素的字体大小
 * @param {HTMLElement} el - 要调整的元素
 * @param {Object} options - 配置选项
 * @param {number} options.initialSize - 初始字体大小，默认24px
 * @param {number} options.minSize - 最小字体大小，默认8px
 * @param {number} options.step - 每次减少的字体大小，默认1px
 */
/**
 * 调整单个元素的字体大小（根据宽度和高度）
 */
export function adjustFontSize(el, options = {}) {
  if (!el) return;

  const {
    initialSize = 24,
    minSize = 8,
    step = 1
  } = options;

  let fontSize = initialSize;
  el.style.fontSize = fontSize + "px";

  // 如果文字超出容器的宽度或高度，则减小字体
  while (
    (el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight) &&
    fontSize > minSize
  ) {
    fontSize -= step;
    el.style.fontSize = fontSize + "px";
  }
}

/**
 * 调整数字元素的字体大小（适用于大字体数字显示）
 * @param {HTMLElement} el - 要调整的元素
 * @param {Object} options - 配置选项
 * @param {number} options.initialSize - 初始字体大小，默认200px
 * @param {number} options.minSize - 最小字体大小，默认20px
 * @param {number} options.step - 每次减少的字体大小，默认2px
 */
/**
 * 调整数字字体大小（适用于大字体数字显示，带宽高判断）
 */
export function adjustNumBoxFontSize(el, options = {}) {
  if (!el) return;

  const {
    initialSize = 200,
    minSize = 20,
    step = 2
  } = options;

  let fontSize = initialSize;
  el.style.fontSize = fontSize + "px";

  while (
    (el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight) &&
    fontSize > minSize
  ) {
    fontSize -= step;
    el.style.fontSize = fontSize + "px";
  }
}

/**
 * 批量调整多个元素的字体大小
 * @param {Array|HTMLElement} refs - 元素引用（可以是数组或单个元素）
 * @param {Function} adjustFunction - 调整函数（adjustFontSize 或 adjustNumBoxFontSize）
 * @param {Object} options - 配置选项
 */
export function adjustMultipleFontSizes(refs, adjustFunction, options = {}) {
  if (!refs) return;
  
  if (Array.isArray(refs)) {
    refs.forEach(el => adjustFunction(el, options));
  } else {
    adjustFunction(refs, options);
  }
}

/**
 * 调整所有字体大小的综合方法
 * @param {Object} refs - 包含各种元素引用的对象
 * @param {Object} options - 配置选项
 */
export function adjustAllFontSizes(refs, options = {}) {
  const {
    groupNameOptions = {},
    numBoxOptions = {}
  } = options;
  
  // 调整组名字体大小
  if (refs.groupName) {
    adjustMultipleFontSizes(refs.groupName, adjustFontSize, groupNameOptions);
  }
  
  // 调整数字字体大小
  if (refs.numBox) {
    adjustMultipleFontSizes(refs.numBox, adjustNumBoxFontSize, numBoxOptions);
  }
}

export default {
  adjustFontSize,
  adjustNumBoxFontSize,
  adjustMultipleFontSizes,
  adjustAllFontSizes
}; 