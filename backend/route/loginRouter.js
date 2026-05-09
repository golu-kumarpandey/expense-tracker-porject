const express  = require("express")  
const route = express.Router() 
const getUser = require("../controllers/loginControllers")

route.post("/", getUser) 

module.exports = route