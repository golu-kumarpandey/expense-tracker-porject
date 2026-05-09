const ResetPassword = require("../modals/resetPasswordModal")  
const Register = require("../modals/registerModal")
const {successMsg, errorMsg}  = require("../utilities/response") 
const {v4:uuidv4} = require("uuid")  
const bcrypt = require("bcrypt")  
const sgml = require("@sendgrid/mail") 
const { response } = require("express")

require("dotenv").config()
sgml.setApiKey(process.env.SENDGRID_API_KEY)

const createResetDetails = async (request,response) => {
   try{ 
      const {name,password, userId } =  request.body   
      const hasPassword =  await bcrypt.hash(`${password}`,10) 
      const resetPasswordDetails = { 
          name: name,  
          password : hasPassword,  
          userId : userId,
          id: uuidv4()
      } 
      
      const createResponse = await ResetPassword.create(resetPasswordDetails)  
      successMsg(response,201,"password created successfully", createResponse)
      
   }catch(err){
     console.log(err)
     errorMsg(response, 500, `server error: ${err}`)
   }
} 


const sendResetMail = async (request, response) => {
    try{ 
        const {id:token} = request.params  
        const {email} = request.body
        const isValidEmail = await Register.findOne({where :{
            email
        }}) 
        const resetLink = `http://localhost:3000/reset-create/update-password/${token}`

        if(!isValidEmail){
           return response.status(404).send("user email not found") 
        }

        const msg = {
                to: `${email}`,         
                from: process.env.SENDER_EMAIL,         
                subject: 'Test Email from SendGrid',
                text: 'This is a plain text email',
                 html: `
                    <h1>Password Reset Request</h1>
                    <p>Click the link below to reset your password. This link is valid for 1 hour.</p>
                    <a href="${resetLink}">Reset Password</a>
                    <p>If you didn't request this, ignore this email.</p>
            `
         };
        
        const sendEmail = await sgml.send(msg)
        response.status(200).send(sendEmail)
    }catch(error){
      response.status(500).send("server error",error.message)
    }
}


const updateResetPassowrd = async (request, response) => {
     try{
        const {id} = request.params 
        const  {userId, password} = await ResetPassword.findByPk(id, {
            attributes: ["userId", "password"] 
        });  
        
        const updateResponse = await Register.update(password, {
            where : {
                id : userId
            }
        }) 
        response.redirect("http://127.0.0.1:5501/frontend/login.html") 
     }catch(err){
        console.log("error message",err)
        response.status(200).send("server error", err.message)
        
     }
}

module.exports = {
     createResetDetails,sendResetMail, updateResetPassowrd 
}