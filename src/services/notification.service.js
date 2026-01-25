const axios = require('axios');

exports.lowStock = async (productName, stock) => {
  try {
    await axios.post(`${process.env.EMAIL_SERVICE_URL}/low-stock`, {
      to: process.env.ADMIN_EMAIL,
      productName,
      stock
    });
  } catch {
    console.log('⚠️ Email service unavailable');
  }
};
