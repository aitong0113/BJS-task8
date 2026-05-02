// 【任務二：工具函式 (utils.js)】   
//========================================
// 工具函式
// ========================================

const dayjs = require('dayjs');

/**
 * 計算產品折扣率
 * @param {Object} product - 產品物件
 * @returns {string} - 例如 '8折'
 */

/* 
const product = {
  price: 740,
  origin_price: 1000
}
*/

function getDiscountRate(product) {
  // 請實作此函式
  const price = product.price; 
  const origin = product.origin_price; 
  const rate = (price / origin ) *10 // 740 / 1000 * 10 = 7.4
  // 折扣率通常會四捨五入到小數點第一位，然後加上 "折" 字
  return Math.round(rate) + '折';
}


// --------


/**
 * 取得所有產品分類（不重複）
 * @param {Array} products - 產品陣列
 * @returns {Array} - 分類陣列
 */
function getAllCategories(products) {
  // 請實作此函式
  // 防呆一定要寫在最前面，確保函式在接收到不合法的輸入時能夠安全地處理，避免後續程式碼因為存取 undefined 或 null 的屬性而發生錯誤
  if(!products || products.length === 0) return []; // 如果產品陣列不存在或為空，直接回傳空陣列

  const categories = new Set(); // 用 Set 來儲存不重複的分類
  // forEach遍歷產品陣列，將每個產品的 category 加入 Set 中 (如沒有要用 map 回傳的陣列就不需要用 map，直接用 forEach 就好 )
  products.forEach(product => {  
    if (product.category) { // 如果產品有 category 屬性，才加入 Set 中
      categories.add(product.category); 
    }
  });

  return Array.from(categories); // 最後把 Set 轉換成陣列回傳
}

// --------

/**
 * 格式化日期
 * @param {number} timestamp - Unix timestamp
 * @returns {string} - 格式 'YYYY/MM/DD HH:mm'，例如 '2024/01/01 08:00'
 */
function formatDate(timestamp, format = 'YYYY/MM/DD HH:mm') {
  // 請實作此函式
  // 提示：dayjs.unix...
  return dayjs.unix(timestamp).format(format);
} 

// 毫秒 dayjs(timestamp)
// 秒 dayjs.unix(timestamp)
// timestamp 是秒所以要用dayjs.unix(timestamp)


// --------

/**
 * 計算距今天數
 * @param {number} timestamp - Unix timestamp
 * @returns {string} - 例如 '3 天前'
 */
function getDaysAgo(timestamp) {
  // 請實作此函式
  // 提示：
  // 1. 用 dayjs() 取得今天
  // 2. 用 dayjs.unix(timestamp) 取得日期
  // 3. 用 .diff() 計算天數差異
  const today = dayjs();
  const date = dayjs.unix(timestamp);
  const diff = Math.max( today.diff(date, 'day'), 0 ); // 計算今天和日期的差異天數，並確保不會是負數（如果日期在未來，則回傳 0 天前）
  if (diff === 0) {
    return '今天';
  }
  return `${diff}天前`; // 回傳差異天數加上 "天前" 字串
}

// --------

/**
 * 驗證訂單使用者資料
 * @param {Object} data - 使用者資料
 * @returns {Object} - { isValid: boolean, errors: string[] }
 * 
 * 驗證規則：
 * - name: 不可為空
 * - tel: 必須是 09 開頭的 10 位數字
 * - email: 必須包含 @ 符號
 * - address: 不可為空
 * - payment: 必須是 'ATM', 'Credit Card', 'Apple Pay' 其中之一
 */
function validateOrderUser(data) {
  // 請實作此函式
  const errors = [];

  if (!data.name || data.name.trim() === '') {
    errors.push('姓名不可為空');
  }

  if (!/^09\d{8}$/.test(data.tel)) {
    errors.push('電話必須是 09 開頭的 10 位數字');
  }

  if (!data.email || !data.email.includes('@')) {
    errors.push('Email 必須包含 @ 符號');
  }

  if (!data.address || data.address.trim() === '') {
    errors.push('地址不可為空');
  }

  const validPayments = ['ATM', 'Credit Card', 'Apple Pay'];
  if (!validPayments.includes(data.payment)) {
    errors.push('付款方式必須是 ATM, Credit Card, Apple Pay 其中之一');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

// --------

/**
 * 驗證購物車數量
 * @param {number} quantity - 數量
 * @returns {Object} - { isValid: boolean, error?: string }
 * 
 * 驗證規則：
 * - 必須是正整數
 * - 不可小於 1
 * - 不可大於 99
 */
function validateCartQuantity(quantity) {
  const errors = [];

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) { // 驗證數量是否為 1 到 99 的正整數
    errors.push('數量必須是 1 到 99 的正整數');
  }

  if (errors.length > 0) { // 如果有錯誤，回傳 isValid: false 和第一個錯誤訊息
    return { // isValid: false，表示驗證失敗
      isValid: false,
      error: errors[0] // 只回傳第一個錯誤訊息
    };
  } else { // 如果沒有錯誤，回傳 isValid: true
    return {
      isValid: true,
    };
  }
}
// 內部可以用 errors（收集多個錯誤訊息） ，但 對外只回 error（輸出第一個錯誤訊息）


// --------

/**
 * 格式化金額
 * @param {number} amount - 金額
 * @returns {string} - 格式化後的金額
 * 
 * 格式化規則：
 * - 加上 "NT$ " 前綴
 * - 數字需要千分位逗號分隔（例如：1000 → 1,000）
 * - 使用台灣格式（zh-TW）
 * 
 * 範例：
 * formatCurrency(1000) → "NT$ 1,000"
 * formatCurrency(1234567) → "NT$ 1,234,567"
 * 
 */
function formatCurrency(amount) {
  // 請實作此函式
  return 'NT$ ' + amount.toLocaleString('zh-TW');
}

// --------

module.exports = {
  getDiscountRate,
  getAllCategories,
  formatDate,
  getDaysAgo,
  validateOrderUser,
  validateCartQuantity,
  formatCurrency
};
