const axios = require("axios");
const { apiKey, shopifyApiUrl } = require("../../config/apiConfig");

const getAccount = async (id) => {
  try {
    const url = `${shopifyApiUrl}customers/${id}.json`;
    const response = await axios.get(url, {
      headers: {
        "X-Shopify-Access-Token": apiKey,
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching customer",
    });
  }
};

module.exports = { getAccount };
