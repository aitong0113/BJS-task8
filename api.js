// 【任務一：API 模組 (api.js)】 API串接模組，負責與後端 API 進行溝通，提供產品、購物車、訂單等相關的函式。
// ========================================
// API 請求函式：「把 axios 呼叫包成 function」（打 API → 回傳 data）
// ========================================

const axios = require('axios');
const { API_PATH, BASE_URL, ADMIN_TOKEN } = require('./config');

// ========== 客戶端 API ==========

/**
 * 取得產品列表
 * @returns {Promise<Array>}
 */
async function fetchProducts() {
  // 請實作此函式
  // 回傳 response.data.products
  try{
    const res = await axios.get(`${BASE_URL}/api/livejs/v1/customer/${API_PATH}/products`);
    return res.data.products;
  } catch (error){
    console.log(error);
    return [];
  }
}

// --------

/**
 * 取得購物車
 * @returns {Promise<Object>} - 回傳 { carts: [...], total: 數字, finalTotal: 數字 }
 */
async function fetchCart() {
  // 請實作此函式
  try{
    const res = await axios.get(`${BASE_URL}/api/livejs/v1/customer/${API_PATH}/carts`); 
    return res.data; 
  }catch (error){
    console.log('取得購物車失敗', error.message);
    return { carts: [], total: 0, finalTotal: 0 }; 
    //這裡用 total: 0, finalTotal: 0 給 0 是為了做「語意正確的 fallback（備用值）」如果購物車 API 發生錯誤，回傳一個空的購物車資料結構，讓上層在存取 total、finalTotal 就會是0 ，不會發生錯誤
    // 以 0 作為語意正確的預設值，確保回傳為空購物車的完整資料結構，讓上層可直接存取 total、finalTotal 而不需額外判斷
  }
}


// --------

/**
 * 加入購物車
 * @param {string} productId - 產品 ID
 * @param {number} quantity - 數量
 * @returns {Promise<Object>} - 回傳購物車資料
 */
async function addToCart(productId, quantity) {
  // 請實作此函式
  try{
    const res = await axios.post(`${BASE_URL}/api/livejs/v1/customer/${API_PATH}/carts`, 
      { //送出的資料
        data: {
          productId: productId,
          quantity: quantity
        }
      } 
     )
     return res.data;
  } catch (error){
    console.log('加入購物車失敗', error.message);
    return { carts: [], total: 0, finalTotal: 0 }; // 回傳的資料
  }
}

// --------

/**
 * 更新購物車商品數量
 * @param {string} cartId - 購物車項目 ID
 * @param {number} quantity - 新數量
 * @returns {Promise<Object>} - 回傳購物車資料
 */
async function updateCartItem(cartId, quantity) {
  // 請實作此函式
  try{
    //axios.patch ：只修改一部分資料
    const res = await axios.patch(`${BASE_URL}/api/livejs/v1/customer/${API_PATH}/carts/${cartId}`,
    {
      data: {
        quantity: quantity
      }
    }
  )  
  return res.data;
  }catch(error){
    console.log( '更新購物車失敗', error.message );
    return { carts: [], total: 0, finalTotal: 0 };
  }
}

// --------

/**
 * 刪除購物車商品
 * @param {string} cartId - 購物車項目 ID
 * @returns {Promise<Object>} - 回傳購物車資料
 */
async function deleteCartItem(cartId) {
  // 請實作此函式
  try{
    const res = await axios.delete(`${BASE_URL}/api/livejs/v1/customer/${API_PATH}/carts/${cartId}`);
    return res.data;
  }catch(error){
    console.log( '刪除購物車商品失敗', error.message );
    return { carts: [], total: 0, finalTotal: 0 };
  }
}

// --------

/**
 * 清空購物車
 * @returns {Promise<Object>} - 回傳購物車資料
 */
async function clearCart() {
  // 請實作此函式
  try{
    const res = await axios.delete(`${BASE_URL}/api/livejs/v1/customer/${API_PATH}/carts`);
    return res.data;
  }catch(error){
    console.log( '清空購物車失敗', error.message );
    return { carts: [], total: 0, finalTotal: 0 };
  }
}

// --------

/**
 * 建立訂單
 * @param {Object} userInfo - 使用者資料
 * @returns {Promise<Object>}
 */
async function createOrder(userInfo) {
  // 請實作此函式
  try{
    const res = await axios.post(`${BASE_URL}/api/livejs/v1/customer/${API_PATH}/orders`, 
      {
        data: userInfo
      }
    );
    return res.data;
  }catch(error){
    console.log( '建立訂單失敗', error.message );
    return { success: false, errors: ['建立訂單失敗，請稍後再試'] };
  }
}

// ========== 管理員 API ==========

/**
 * 管理員 API 需加上認證
 * 提示：
    headers: {
      authorization: ADMIN_TOKEN
    }
 */

/**
 * 取得訂單列表
 * @returns {Promise<Array>}
 */
async function fetchOrders() {
  // 請實作此函式
  try{
    const res = await axios.get(`${BASE_URL}/api/livejs/v1/admin/${API_PATH}/orders`, {
      headers: {
        authorization: ADMIN_TOKEN
      }
    });
    return res.data.orders;
  }catch(error){
    console.log( '取得訂單列表失敗', error.message );
    return [];
  }
}

// --------

/**
 * 更新訂單狀態
 * @param {string} orderId - 訂單 ID
 * @param {boolean} isPaid - 是否已付款
 * @returns {Promise<Object>}
 */
async function updateOrderStatus(orderId, isPaid) {
  // 請實作此函式
  try{
    const res = await axios.put(`${BASE_URL}/api/livejs/v1/admin/${API_PATH}/orders/${orderId}`, {
      data: {
        is_paid: isPaid
      }
    }, {
      headers: {
        authorization: ADMIN_TOKEN
      }
    });
    return res.data;  
  }catch(error){
    console.log( '更新訂單狀態失敗', error.message );
    return { success: false, errors: ['更新訂單狀態失敗，請稍後再試'] };
  }
}

// --------

/**
 * 刪除訂單
 * @param {string} orderId - 訂單 ID
 * @returns {Promise<Object>}
 */
async function deleteOrder(orderId) {
  // 請實作此函式
  try{
    const res = await axios.delete(`${BASE_URL}/api/livejs/v1/admin/${API_PATH}/orders/${orderId}`, {
      headers: {
        authorization: ADMIN_TOKEN
      }
    });
    return res.data;  
  }catch(error){
    console.log( '刪除訂單失敗', error.message );
    return { success: false, errors: ['刪除訂單失敗，請稍後再試'] };
  }
}

// --------


module.exports = {
  fetchProducts,
  fetchCart,
  addToCart,
  updateCartItem,
  deleteCartItem,
  clearCart,
  createOrder,
  fetchOrders,
  updateOrderStatus,
  deleteOrder
};
