// 【任務三：產品服務 (services/productService.js)】
// ========================================
// 產品服務
// ========================================

const { fetchProducts } = require('../api');
const { getDiscountRate, getAllCategories, formatCurrency } = require('../utils');

/**
 * 取得所有產品
 * @returns {Promise<Object>}
 */
async function getProducts() {
  // 請實作此函式
  // 提示：使用 fetchProducts() 取得產品陣列
  // 回傳格式：{ products, count: 產品數量 }
  try {
    const products = await fetchProducts(); // 取得產品陣列
    return {
      products,
      count: products.length // 回傳產品數量
    }; // 回傳格式：{ products, count: 產品數量 }
  } catch (error) {
    console.error('取得產品失敗：', error);
    return {
      products: [],
      count: 0
    };
  }
}

// --------

/**
 * 根據分類篩選產品
 * @param {string} category - 分類名稱
 * @returns {Promise<Array>}
 */
async function getProductsByCategory(category) {
  // 請實作此函式
  // 提示：使用 fetchProducts() 取得所有產品後，篩選出符合 category 的產品
  // 回傳格式：篩選後的產品陣列
  try {
    const products = await fetchProducts(); // 取得產品陣列
    return products.filter(product => product.category === category); // 回傳格式：篩選後的產品陣列
  } catch (error) {
    console.error('取得產品失敗：', error);
    return [];
  }
}

// --------

/**
 * 根據 ID 取得單一產品
 * @param {string} productId - 產品 ID
 * @returns {Promise<Object|null>}
 */
async function getProductById(productId) {
  // 請實作此函式
  // 提示：使用 fetchProducts() 取得所有產品後，找出 id 符合的產品
  // 若找不到，回傳 null
  try {
    const products = await fetchProducts(); // 取得產品陣列
    const product = products.find(product => product.id === productId); // 找出 id 符合的產品
    return product || null; // 若找不到，回傳 null
  } catch (error) {
    console.error('取得產品失敗：', error);
    return null;
  }
}

// --------

/**
 * 取得所有分類（不重複）
 * @returns {Promise<Array>}
 */
async function getCategories() {
  // 請實作此函式
  // 提示：使用 fetchProducts() 取得所有產品後，代入到 utils getAllCategories()
  try {
    const products = await fetchProducts(); // 取得產品陣列
    return getAllCategories(products); // 代入到 utils getAllCategories() 回傳分類陣列
  } catch (error) {
    console.error('取得產品失敗：', error);
    return [];
  }
}

// --------

/**
 * 顯示產品列表
 * @param {Array} products - 產品陣列
 */
function displayProducts(products) {
  // 請實作此函式
  // 提示：使用 forEach 遍歷產品陣列，依序輸出每筆產品資訊
  // 會使用到 utils getDiscountRate() 計算折扣率，以及 utils formatCurrency() 格式化金額
  //
  // 預期輸出格式：
  // 產品列表：
  // ----------------------------------------
  // 1. 產品名稱
  //    分類：xxx
  //    原價：NT$ 1,000
  //    售價：NT$ 800 (8折)
  // ----------------------------------------
  console.log('產品列表：\n----------------------------------------');
  products.forEach((product, index) => { 
    console.log(`${index + 1}. ${product.title}`); // 輸出產品名稱，index 從 0 開始，所以要加 1
    console.log(`分類：${product.category}`); // 輸出產品分類
    console.log(`原價：${formatCurrency(product.origin_price)}`); // 輸出原價

    const discountRate = getDiscountRate(product); // 計算折扣率
    console.log(`售價：${formatCurrency(product.price)} (${discountRate})`); // 輸出售價及折扣率
    console.log('----------------------------------------');
  });
}


// --------

module.exports = {
  getProducts,
  getProductsByCategory,
  getProductById,
  getCategories,
  displayProducts
};
