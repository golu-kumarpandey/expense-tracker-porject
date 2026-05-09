const express = require("express") 
const route = express.Router() 
const {getPremium} = require('../controllers/premiumController')

route.get("/:id",getPremium) 

module.exports = route