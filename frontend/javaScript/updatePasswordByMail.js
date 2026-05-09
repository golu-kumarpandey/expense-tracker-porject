

const email  = document.getElementById("email") 
const emailError = document.getElementById("emailError") 
const sendValidation = document.getElementById("sendValidation")  
const token = localStorage.getItem("passwordResetId")
const sendValidLinkToMail = async () => {
     try{    
        const url = `http://localhost:3000/reset-create/${token}`  
        const body = {
            email : email.value 
        } 
        const sendLinkResponse = await axios.post(url,body) 
        alert("validation link has been sent to your mail") 
     }catch(err){
        console.log("err message", err.message)
     }
} 


email.addEventListener("blur", ()=> {
    if(!email.value){
        emailError.textContent = "Required*"
    }else{
        emailError.textContent = ""
    }
}) 
 
sendValidation.addEventListener("click", async () => {
     if(!email.value){
        emailError.textContent = "Required*" 
        return 
    }else{
        emailError.textContent = ""
    }
    
    await sendValidLinkToMail()
    email.value = ""
}) 
 
