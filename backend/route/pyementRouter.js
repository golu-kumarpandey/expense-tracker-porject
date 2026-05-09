const express = require("express") 
const route = express.Router()  
const {createOrder,showStatus,fetchPayment} = require("../controllers/paymentController")

route.post("/create-order",createOrder)
route.get("/payment-status",showStatus) 
route.get("/fetch-payment", fetchPayment)

module.exports = route  