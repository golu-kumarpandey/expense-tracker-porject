const express = require("express") 
const route = express.Router() 
const {addExpense,getAllExpense, deleteExpense,updateExpense} = require("../controllers/expenseController")
const  userAuthentication = require("../middleWare/auth")

route.post("/",userAuthentication, addExpense)
route.get('/',userAuthentication, getAllExpense)
route.delete("/:id", deleteExpense) 
route.put('/:id',updateExpense)


module.exports = route