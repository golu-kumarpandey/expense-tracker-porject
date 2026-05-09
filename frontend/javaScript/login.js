const userName = document.getElementById("userName")
const password = document.getElementById("password") 
const LoginBtn = document.getElementById("LoginBtn") 
const nameError = document.getElementById("nameError") 
const passwordError = document.getElementById("passwordError") 
const loginError = document.getElementById("loginError") 
 


 
userName.addEventListener("blur", ()=> {
     if(!userName.value){
        nameError.textContent = "Required*"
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



LoginBtn.addEventListener("click", async () => {
   try{
      const userNameValue = userName.value 
    const passwordValue = password.value  
    const amountValue  = password.value 
    const checkingValues =  !userNameValue || !passwordValue || !amountValue
    if(checkingValues){
         if(!userNameValue){
            nameError.textContent = "Required*"
         } 
         if(!passwordValue){
            passwordError.textContent = "Required*"
         }
         return 
    }

      const userDetails = {
            name: userName.value,
            password: password.value
      } 
         const loginResponse =  await axios.post("http://localhost:3000/login",userDetails)
         const jwtToken = loginResponse.data.data.token 

         localStorage.setItem("token",jwtToken)
         
         window.location.href = "home.html"
         userName.value =  ""
         password.value = ""
         
   }catch(err){
     const {message} = err.response.data 
     loginError.textContent = message
   }
})