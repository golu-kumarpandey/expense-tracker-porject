const express  = require("express") 
const route =  express.Router() 
const getResponseWithAi =  require("../controllers/aiController")

route.post("/", getResponseWithAi) 

module.exports = route