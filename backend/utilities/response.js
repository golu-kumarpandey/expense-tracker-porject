const successMsg = (response, code, message, data=null) => {
     response.status(code).send({
         error: false, 
         success: true,  
         message: message,   
         data : data
     })
} 

const errorMsg = (response, code, message) => {
     response.status(code).send({
        error: true, 
        success: false,  
        message:message
     })
}

module.exports = { 
     successMsg,  
     errorMsg 
}