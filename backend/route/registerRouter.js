const express = require('express') 
const route =  express.Router()  
const {addNewUser,getUserId} = require("../controllers/registerControllers") 
 
route.post("/", addNewUser)  
route.get("/", getUserId)


module.exports = route 
