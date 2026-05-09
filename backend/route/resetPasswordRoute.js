const express = require("express") 
const route = express.Router()    
const {createResetDetails,sendResetMail, updateResetPassowrd} = require("../controllers/resetPasswordController")

route.post("/", createResetDetails)   
route.post("/:id",sendResetMail)
route.get("/update-password/:id", updateResetPassowrd)

module.exports = route  