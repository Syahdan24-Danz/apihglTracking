const express = require("express");
const userController = require("../controllers/userControllers");
const voucherController = require("../controllers/voucherControllers");

const router = express.Router();

router.get("/orders/:id", userController.getOrders);
router.get("/orders/images/:id_product", userController.getImages);
router.get("/account/:id", userController.getCustomerAccount);
router.get("/account/voucher/:id_account", voucherController.getAccountForVoucher);
router.put("/account/marketing/:id_account", voucherController.getSubscribeMarketing);
router.put("/account/claimVoucher/:id_account", voucherController.getClaimVoucher);
router.put("/account/deleteVoucher/:id_account", voucherController.getDeleteVoucher);

module.exports = router;
