const { Cashfree, CFEnvironment } = require("cashfree-pg");
const { request, response } = require("express");
require("dotenv").config();

// Initialize Cashfree
const cashfree = new Cashfree(
    CFEnvironment.SANDBOX,
    process.env.CLIENT_ID, 
    process.env.CLIENT_SECRET
);

const createOrder = async (request,response) => {
    try{  
        const orderId = `order_${Date.now()}` 
        const customerId =  `customer_${Date.now()}` 
        const {name="golu", email="golu.g.pandey@outlook.com", number="9939117874"} = request.body 
       
    const requestDetail = {  
        order_id: orderId,  
        order_amount: "100.0", 
        order_currency: "INR",            
        customer_details: { 
            customer_id: customerId, 
            customer_name: name,  
            customer_email: email,  
            customer_phone: number 
        },  
        order_meta: { 
            return_url: `http://localhost:3000/payment/payment-status?order_id=${orderId}`
        }
    }
    
    const cashfreeResponse = await cashfree.PGCreateOrder(requestDetail)

    console.log("order id created")
    const responseDetail = {
        status: true, 
        error: false, 
        order_id : cashfreeResponse.data.order_id, 
        payment_session_id: cashfreeResponse.data.payment_session_id 
    }
    // response.status(200).send("order_id created")
    response.status(200).send(responseDetail)
    }catch(err){
        console.log("createing order fail",err.message) 
        response.status(500).send("order creating fail",err.message)
    }
}


const fetchPayment = async (request,response) => {
      try{ 
        const {order_id} = request.query 
        console.log(order_id)
        
      }catch(err){ 
        response.status(500).status({
            success: false,  
            error : true, 
            message: err.message
        })
      }
}

const showStatus = async (request, response) => {
     try{
        const {order_id} = request.query   
        const paymentFetchResponse =  await cashfree.PGOrderFetchPayments(order_id)
        console.log(paymentFetchResponse.data)
        const {payment_status} = paymentFetchResponse.data[0]
         let responseMeassage = null 
         let  satusCode = null
        console.log(payment_status)
       
        
        if (payment_status === "SUCCESS"){
            responseMeassage = `
                <h1> payment succuss </h1>
            `
            satusCode = 200
        }else if(payment_status === "FAILD"){
             responseMeassage = `
                <h1> payment Faild </h1>
            `
              satusCode = 400
        }else{
            responseMeassage = `
                <h1> payment pending </h1>
            `
              satusCode = 400
        }
        
         response.status(satusCode).send(responseMeassage) 
     }catch(err){
        response.status(500).send({
            success: false, 
            err: true,
            message : err.message  
        })
     }
}


module.exports = {
    createOrder,showStatus, fetchPayment
}