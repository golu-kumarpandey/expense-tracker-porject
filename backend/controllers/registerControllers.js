
const bcrypt = require("bcrypt")
const Register = require('../modals/registerModal') 
const {successMsg,errorMsg} = require("../utilities/response")

const addNewUser = async (request,response) => { 

     try{ 
        const {name,email,password} = request.body 
      //   console.log(name,eamil, password)
        
        if(password.length <= 5){
            errorMsg(response,400,"password is too sort")
        }else{
             const hasPassword = await bcrypt.hash(password, 10)
              console.log(hasPassword) 
             const newUser = { 
                name,  
                email,  
                password: hasPassword
             }
             console.log(newUser)
             await Register.create(newUser) 
             successMsg(response, 201,"User created successfully",newUser) 
             
        }
     }catch(err){ 
        errorMsg(response,400,err.message)
     }
} 

const getUserId = async (request,response) => {
    try{  
      const {username} = request.query 
     
      const userResponse = await Register.findOne({ 
         attributes : [
            "id"
         ],
         where :{ 
            name: username
         }
      }) 
      // console.log(userResponse)
      successMsg(response,200,"get user successfully", userResponse)
    }catch(err){
       errorMsg(response, 500, err.message )
    }
}

module.exports = {addNewUser, getUserId}