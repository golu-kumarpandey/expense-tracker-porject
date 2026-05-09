const username = document.getElementById("userName") 
const password = document.getElementById("password") 
const cnformpassword = document.getElementById("cnformpassword")   
const nameError = document.getElementById("nameError") 
const passwordError= document.getElementById("passwordError") 
const confrompasswordError= document.getElementById("confrompasswordError") 
const resetError = document.getElementById("resetError")
const resetBtn = document.getElementById("resetBtn") 


const  storeUserDetails  = async (passwordDetails)=>{
   try{
     const url =  "http://localhost:3000/reset-create"
     const response = await axios.post(url,passwordDetails)  
     const id = response.data.data.id
     localStorage.setItem("passwordResetId", id )  
     window.location.href = "http://127.0.0.1:5501/frontend/updatePasswordByMail.html"
   }catch(err){ 
      console.log(err.message)
   }  
}

const getUserId = async (name) => {
    try{
      const url =  `http://localhost:3000/register/?username=${name}` 
      const  response = await axios.get(url)  
      //  console.log(response)
      if (!response.data.data) { 
          return  
      }else{
           const {id}= response.data.data 
            return  id 
      }

    }catch(err){
       console.log(err)
       resetError.textContent = `server error: ${err.message}`
    }
}

username.addEventListener("blur", ()=>{
     if(!username.value){
        nameError.textContent = "required*"
     }else{  
        nameError.textContent = ""
     }
}) 
 
password.addEventListener("blur", ()=>{
     if(!password.value){
        passwordError.textContent = "Required*"
     }else{
        passwordError.textContent = ""
     }
}) 

cnformpassword.addEventListener("blur", ()=>{
     if(!cnformpassword.value){
        confrompasswordError.textContent = "Required*"
     }else{
        confrompasswordError.textContent = ""
     }
}) 

resetBtn.addEventListener("click", async () => {
    console.log("reset button click")
    const  isValid = !username.value || !password.value || !cnformpassword.value 
   
    if(isValid){
         if(!username.value){
            nameError.textContent = "Requeried*"
         } 
         
         if(!password.value){
            passwordError.textContent = "Requried*"
         } 
         
         if(!cnformpassword.value){
            confrompasswordError.textContent = "Requried*"
         }
    }
   
   //  password and confrm password logic validation  
   if(password.value != cnformpassword.value){
       confrompasswordError.textContent = "confrm password are not matching"  
       return  
   }else{
       confrompasswordError.textContent = ""
   }
    
    
    const userId = await getUserId(username.value)  
    if(!userId){
       resetError.textContent = `user not define` 
       return 
    }else{
       resetError.textContent = ""
    }
    
    
    const userDetail = {  
        name: username.value, 
        password: cnformpassword.value, 
        userId : userId
    } 
     
   await storeUserDetails(userDetail)
    
    username.value =  ''
    password.value = '' 
    cnformpassword.value = ""
})