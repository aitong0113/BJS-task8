// 【任務五：訂單服務 (services/orderService.js)】
// ========================================
// 訂單服務
// ========================================

const { createOrder, fetchOrders, updateOrderStatus, deleteOrder } = require('../api');
const { validateOrderUser, formatDate, getDaysAgo, formatCurrency } = require('../utils');

/**
 * 建立新訂單
 * @param {Object} userInfo - 使用者資料
 * @returns {Promise<Object>}
 */
async function placeOrder(userInfo) {
  // 請實作此函式
  // 提示：先用 utils validateOrderUser() 驗證使用者資料，驗證失敗時回傳 { success: false, errors: [...] }
  // 驗證通過後，呼叫 createOrder() 建立訂單
  // 回傳格式：{ success: true, data: ... } / { success: false, errors: [...] }
  const validation = validateOrderUser(userInfo); // 驗證使用者資料
  if (!validation.isValid) { // 驗證失敗
    return {
      success: false,
      errors: validation.errors // 回傳驗證錯誤訊息陣列(validation.errors已經是陣列)
    };
  }
  ////  這裡才是 valid 的情況，才會呼叫 createOrder() 建立訂單
  const order = await createOrder(userInfo); // 建立訂單
  return { success: true, data: order }; // 建立訂單成功，回傳格式：{ success: true, data: ... }
}

// --------

/**
 * 取得所有訂單
 * @returns {Promise<Array>}
 */
async function getOrders() {
  // 請實作此函式
  // 提示：呼叫 fetchOrders() 取得訂單陣列並回傳
  try {
    const orders = await fetchOrders(); // 取得訂單陣列
    return orders; // 回傳訂單陣列
  } catch (error) {
    console.error('取得訂單失敗：', error);
    return []; // 取得訂單失敗時回傳空陣列
  }
}

// --------

/**
 * 取得未付款訂單
 * @returns {Promise<Array>}
 */
async function getUnpaidOrders() {
  // 請實作此函式
  // 提示：呼叫 fetchOrders() 後，篩選出 paid 為 false 的訂單
  try {
    const orders = await fetchOrders(); // 取得訂單陣列
    return orders.filter(order => !(order.paid || order.is_paid)); // 回傳未付款訂單陣列
  } catch (error) {
    console.error('取得訂單失敗：', error);
    return [];
  }
}
//!(order.paid || order.is_paid)  「整體判斷」→ 用 !(A || B) 
  // 「完全沒有付款」（兩個都沒付款才算） 「沒有任何一個是 true」 → 全部都要是 false 才成立


  
//!order.is_paid || !order.paid   「個別判斷」→ 「任一符合就可以」 用 !A || !B（通常容易錯）
  // 「只要有一個看起來沒付款就算」  「只要有一個不是 true」局部否定

// --------

/**
 * 取得已付款訂單
 * @returns {Promise<Array>}
 */
async function getPaidOrders() {
  // 請實作此函式
  // 提示：呼叫 fetchOrders() 後，篩選出 paid 為 true 的訂單
  try {
    const orders = await fetchOrders(); // 取得訂單陣列
    return orders.filter(order => order.paid || order.is_paid); // 回傳已付款訂單陣列
  } catch (error) {
    console.error('取得訂單失敗：', error);
    return []; // 取得訂單失敗時回傳空陣列
  }
}

// --------

/**
 * 更新訂單付款狀態
 * @param {string} orderId - 訂單 ID
 * @param {boolean} isPaid - 是否已付款
 * @returns {Promise<Object>}
 */
async function updatePaymentStatus(orderId, isPaid) {
  // 請實作此函式
  // 提示：呼叫 updateOrderStatus()
  // 回傳格式：{ success: true, data: ... } / { success: false, error: ... }
  try {
    const result = await updateOrderStatus(orderId, isPaid);
    return { success: true, data: result };
  } catch (error) {
    console.error('更新訂單付款狀態失敗：', error);
    return { success: false, error: error.message };
  }
  return result;
}

// --------

/**
 * 刪除訂單
 * @param {string} orderId - 訂單 ID
 * @returns {Promise<Object>}
 */
async function removeOrder(orderId) {
  // 請實作此函式
  // 提示：呼叫 deleteOrder()
  // 回傳格式：{ success: true, data: ... } / { success: false, error: ... }
  try {
    const result = await deleteOrder(orderId);
    return { success: true, data: result };
  } catch (error) {
    console.error('刪除訂單失敗：', error);
    return { success: false, error: error.message };
  }
}


// --------

/**
 * 格式化訂單資訊
 * @param {Object} order - 訂單物件
 * @returns {Object} - 格式化後的訂單
 *
 * 回傳物件包含以下欄位：
 * - id: 訂單 ID
 * - user: 使用者資料
 * - products: 商品陣列
 * - total: 總金額（原始數字）
 * - totalFormatted: 格式化金額，使用 utils formatCurrency()
 * - paid: 付款狀態（布林值）
 * - paidText: 付款狀態文字，true → '已付款'，false → '未付款'
 * - createdAt: 格式化後的建立時間，使用 utils formatDate()
 * - daysAgo: 距離今天為幾天前，使用 utils getDaysAgo()
 */
function formatOrder(order) {
  // 請實作此函式
  return {
    id: order.id,
    user: order.user,
    products: order.products,
    total: order.total,
    totalFormatted: formatCurrency(order.total), // 格式化金額
    paid: order.paid || order.is_paid,
    paidText: ( order.paid || order.is_paid )  ? '已付款' : '未付款', // 付款狀態文字
    createdAt: formatDate(order.createdAt, 'YYYY/MM/DD HH:mm'), // 格式化建立時間
    daysAgo: getDaysAgo(order.createdAt) // 距離今天幾天前
    
  };
}

// --------

/**
 * 顯示訂單列表
 * @param {Array} orders - 訂單陣列
 */
function displayOrders(orders) {
  // 請實作此函式
  // 提示：先判斷訂單陣列是否為空，若空則輸出「沒有訂單」
  // 使用 formatOrder() 格式化每筆訂單後再輸出
  //
  // 預期輸出格式：
  // 訂單列表：
  // ========================================
  // 訂單 1
  // ----------------------------------------
  // 訂單編號：xxx
  // 顧客姓名：王小明
  // 聯絡電話：0912345678
  // 寄送地址：台北市...
  // 付款方式：Credit Card
  // 訂單金額：NT$ 1,000
  // 付款狀態：已付款
  // 建立時間：2024-01-01 (3 天前)
  // ----------------------------------------
  // 商品明細：
  //   - 產品名稱 x 2（產品數量）
  // ========================================
  if (!orders || orders.length === 0) {
    console.log('沒有訂單');
    return;
  }

  console.log('訂單列表：');
  console.log('========================================');
  orders.forEach((order, index) => {
    const formattedOrder = formatOrder(order); // 格式化訂單資訊
    console.log(`訂單 ${index + 1}`);
    console.log('----------------------------------------');
    console.log(`訂單編號：${formattedOrder.id}`);
    console.log(`顧客姓名：${formattedOrder.user.name}`);
    console.log(`聯絡電話：${formattedOrder.user.tel}`);
    console.log(`寄送地址：${formattedOrder.user.address}`);
    console.log(`付款方式：${formattedOrder.user.payment}`);
    console.log(`訂單金額：${formattedOrder.totalFormatted}`);
    console.log(`付款狀態：${formattedOrder.paidText}`);
    console.log(`建立時間：${formattedOrder.createdAt} (${formattedOrder.daysAgo})`);
    console.log('----------------------------------------');
    console.log('商品明細：');
    formattedOrder.products.forEach(product => {
      console.log(`  - ${product.title} x ${product.quantity}`);
    });
    console.log('========================================');
  });
}

// --------

module.exports = {
  placeOrder,
  getOrders,
  getUnpaidOrders,
  getPaidOrders,
  updatePaymentStatus,
  removeOrder,
  formatOrder,
  displayOrders
};
