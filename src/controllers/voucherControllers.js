const axios = require("axios");
const { apiKey, shopifyApiUrl } = require("../../config/apiConfig");
const { getAccount } = require("../utils/getAccount");
const { nowDate } = require("../utils/today");

getAccountForVoucher = async (req, res) => {
  const { id_account } = req.params;
  try {
    const customerData = await getAccount(id_account);
    const {
      id,
      email,
      tags,
      created_at,
      total_spent,
      email_marketing_consent,
    } = customerData.customer;
    res
      .status(200)
      .json({
        account: {
          id,
          email,
          tags,
          created_at,
          total_spent,
          email_marketing_consent,
        },
      });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Error fetching customer data",
    });
  }
};

getClaimVoucher = async (req, res) => {
  const { id_account } = req.params;
  const { newVoucher } = req.body;

  let updatedTags;
  try {
    const data = await getAccount(id_account);
    const { id, tags } = data.customer;
    if (newVoucher === "") {
      updatedTags = "";
    } else {
      updatedTags = `${tags},${newVoucher}`;
    }
    const body = {
      customer: {
        id,
        tags: updatedTags,
        created_at: data.customer.created_at,
      },
    };
    const response = await axios.put(
      `${shopifyApiUrl}customers/${id}.json`,
      body,
      {
        headers: {
          "X-Shopify-Access-Token": apiKey,
          "Content-Type": "application/json",
        },
      }
    );
    res.status(200).json(response.data);
  } catch (error) {
    console.log(error);
  }
};

getDeleteVoucher = async (req, res) => {
  const { id_account } = req.params;
  const { voucherToDelete } = req.body;

  let updatedTags;
  try {
    const data = await getAccount(id_account);
    const { id, tags } = data.customer;
    if (tags) {
      const tagArray = tags.split(",").map((tag) => tag.trim());
      updatedTags = tagArray.filter((tag) => tag !== voucherToDelete).join(",");
    }
    if (!updatedTags) {
      updatedTags = "";
    }
    if (!updatedTags && tags === "") {
      updatedTags = "";
    }
    const body = {
      customer: {
        id,
        tags: String(updatedTags),
        created_at: data.customer.created_at,
      },
    };
    const response = await axios.put(
      `${shopifyApiUrl}customers/${id}.json`,
      body,
      {
        headers: {
          "X-Shopify-Access-Token": apiKey,
          "Content-Type": "application/json",
        },
      }
    );
    res.status(200).json(response.data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "An error occurred while updating tags." });
  }
};

const getSubscribeMarketing = async (req, res) => {
  const { id_account } = req.params;
  const { marketing } = req.body;

  try {
    const data = await getAccount(id_account);
    const { email_marketing_consent } = data.customer;
    const body = {
      customer: {
        email_marketing_consent: {
          state: marketing,
          opt_in_level: email_marketing_consent.opt_in_level,
        },
      },
    };
    const response = await axios.put(
      `${shopifyApiUrl}customers/${id_account}.json`,
      body,
      {
        headers: {
          "X-Shopify-Access-Token": apiKey,
          "Content-Type": "application/json",
        },
      }
    );
    res.status(200).json(response.data);
  } catch (error) {
    console.error("Error fetching users:", error);
    res
      .status(500)
      .json({ message: "Error fetching users", error: error.message });
  }
};

module.exports = {
  getAccountForVoucher,
  getClaimVoucher,
  getDeleteVoucher,
  getSubscribeMarketing,
};
