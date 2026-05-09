const userName = document.getElementById("userName")
const userEmail = document.getElementById("userEmail") 
const password = document.getElementById("password")
const submitBtn = document.getElementById("submitBtn")  
const nameError = document.getElementById("nameError") 
const eamilError = document.getElementById("emailError")
const passwordError = document.getElementById("passwordError")
const registerError = document.getElementById("registerError") 

const addUser = async () => {
    const userDetails = {
        name : userName.value, 
        email : userEmail.value, 
        password: password.value  
    }   

    const response = await axios.post("http://localhost:3000/register/",userDetails)
    
    if(response.data.error){
       registerError.textContent = response.data.message
    }else{
         window.location.href = "login.html"
    }  
}

userName.addEventListener("blur", ()=> {
  if(userName.value === ""){
     nameError.textContent = "required*"
  }else{
     nameError.textContent =  ""
  }
})

userEmail.addEventListener("blur", ()=> {
     if(!userEmail.value){
        eamilError.textContent = "Required*"
     }else{
        eamilError.textContent = ""
     }
})

password.addEventListener("blur", ()=>{
     if(!password.value){
         passwordError.textContent = "Required*"
     }else[
        passwordError.textContent = ""
     ]
})


 
submitBtn.addEventListener("click", () => {
    const condtion1 = !userName.value || !userEmail.value || !password.value 
    if(condtion1){
        if(!userName.value){
            nameError.textContent = "Required*"
        } 
        
        if(!userEmail.value){
             eamilError.textContent = "Required*"
        } 
         
        if(!password.value){
            passwordError.textContent = "Required*"
        }
    }else{
         addUser()
    }
    

    userName.value = "" 
    userEmail.value = "" 
    password.value = ""

})