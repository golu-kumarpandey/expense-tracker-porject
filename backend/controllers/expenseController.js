
const ExpenseUser  = require('../modals/expenseModal') 
const Register  = require("../modals/registerModal")
const {successMsg, errorMsg} = require("../utilities/response") 

const addExpense = async (request,response) => {  

    try{
        const {name, email, amount,description,category } = request.body 
        const {id} = request.userId 
        const expenseDetails = { 
            name : name , 
            email: email, 
            amount: amount,
            description : description,  
            category : category, 
            completed: false,  
            registerId: id
        } 
        await ExpenseUser.create(expenseDetails) 
        successMsg(response,201,"expense created successfully", expenseDetails)
    }catch(err){
        errorMsg(response, 400, err.message)
    }
}

const getAllExpense = async (request,response) => {
     try{
        const {id} = request.userId  
        const expeseList = await ExpenseUser.findAll(
            {
                where : {registerId: id}
            }
        )
        successMsg(response,200, "find all expense",expeseList )
     }catch(err){ 
        errorMsg(response,401,err.message)        
     }
}

const deleteExpense  = async (request, response) => {
     try{ 
        const {id} = request.params 
        console.log(id)
        await ExpenseUser.destroy({
            where : {id: id}
        }) 
        successMsg(response, 204, "expense deleted successfully", id )
     }catch(err){
        errorMsg(response, 500, err.message)
     }
}

const updateExpense = async (request, response) => {
     try{
        const {id} = request.params  
        const userDtails  = request.body 
        await ExpenseUser.update(userDtails, {
            where : {id: id}
        })
        successMsg(response,200, "expense update successfully",id)
         
     }catch(err){
        errorMsg(response, 500, err.message)
     }
}

module.exports = {addExpense, getAllExpense, deleteExpense,updateExpense} 

