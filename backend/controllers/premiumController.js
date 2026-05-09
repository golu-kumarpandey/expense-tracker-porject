const {errorMsg,successMsg} = require("../utilities/response")
const ExpenseUser = require("../modals/expenseModal") 
const { fn, col } = require("sequelize")

const getPremium = async (request,response) => {
    try{ 
        const {id} = request.params  
       const premiumResponse = await ExpenseUser.findAll({
            attributes: [
                ["name", "userName"],
                ["email", "userEmail"],
                [fn("SUM", col("amount")), "totalAmount"]
            ],
            group: ["register_id","name", "email"],
            order: [[col("totalAmount"), "DESC"]]
        });
        // console.log(premiumResponse)
       successMsg(response, 200, "premium user get succsessfully", premiumResponse) 
    }catch(err){
        errorMsg(response,500, "somting is went wrong", err.message)
    }
} 

module.exports = {getPremium}