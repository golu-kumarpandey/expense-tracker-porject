const jwt = require("jsonwebtoken") 
const {successMsg, errorMsg } = require("../utilities/response")

const userAuthentication = async (request, response,next) => {

     try{ 
        const userDetail = request.body  
        const userToken =  request.headers["authorization"]
        let token =  null 

        if(userToken !== undefined){
             token =  userToken.split(" ")[1]
        }else{
            errorMsg(response, 401,"invalid token") 
            return 
        }
        
        if(token === undefined){
             errorMsg(response, 401,"Enter Valid Token") 
        }else{
           
             const payloadData = jwt.verify(token, "SECRET_KEY") 
             request.userId = payloadData 
             next()
        }
       
     }catch(err){
        errorMsg(response,400,err.message)
     }
}

module.exports = userAuthentication  