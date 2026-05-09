
const username = document.getElementById("username") 
const useremail = document.getElementById("useremail") 
const addButton = document.getElementById("addButton") 
const expenseList = document.getElementById("expenseList")
const expenseAmount = document.getElementById("expenseAmount")
const amountErr = document.getElementById("amountErr") 
const token = localStorage.getItem("token") 
const payBtn = document.getElementById("payBtn")  
const totalAmount = document.getElementById("totalAmount")
const premiumButton = document.getElementById("premiumButton") 
const premiumContainer = document.getElementById("premiumContainer")
const expenseDescription = document.getElementById("expenseDescription") 
const expenseCategory = document.getElementById("expenseCategory") 


const genrateAutoCategory = async () => {
     try {  
         const descriptionText = expenseDescription.value 
         const body = {
            text : descriptionText  
         } 
         const aiResponse =  await axios.post("http://localhost:3000/ai",body) 
         console.log(aiResponse.data.data)
     }catch(err){
        console.log(err.message)
     }
} 






const getPremiour = (listOfObject) => { 
    premiumContainer.textContent = ""

    for (let obj of listOfObject){
        const { userEmail, userName, totalAmount } = obj;  
        
        const premiumContent = document.createElement("div");
        premiumContent.classList.add(
            "flex", "flex-row",  "items-center", "gap-4",
            "bg-gray-400", "border-l-4", "border-l-green-400", "p-3", "rounded", "mb-2"
        );
        premiumContainer.appendChild(premiumContent);
        
        // creating name
        const premiumName = document.createElement("p");
        premiumName.classList.add("font-bold", "text-white"); 
        premiumName.textContent = userName;  
        premiumContent.appendChild(premiumName);
        
        // creating email
        const premiumEmail = document.createElement("p");
        premiumEmail.classList.add("font-bold", "text-white");
        premiumEmail.textContent = userEmail;
        premiumContent.appendChild(premiumEmail);
        
        // creating total amount
        const premiumTotal = document.createElement("p");
        premiumTotal.classList.add("font-bold", "text-green-600");  
        premiumTotal.textContent = totalAmount;
        premiumContent.appendChild(premiumTotal);
    }
}

const calculateTotalAmount = obj => {
  const amountValue = obj.reduce((acc, objDetails) => acc + objDetails.amount,0)   
  totalAmount.textContent = amountValue
}

const payLoad = JSON.parse(atob(token.split(".")[1])) 
console.log(payLoad)


const headersDetails  = {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
}


let editId = null

premiumButton.addEventListener("click", async () => {
        try{ 
            const payloadId = payLoad.id 
            const premiumResponse = await axios.get(`http://localhost:3000/premium/${payloadId}`)
            const premiumList = premiumResponse.data.data
            getPremiour(premiumList)

        }catch(err){
            console.log("server err", err.message)
        }
})


const deleteExpense = async (id) => {
     await axios.delete(`http://localhost:3000/expense/${id}`,{
        headers : headersDetails
     }) 
     displayExpense()
}

const createExpense = async (details) => {
    await axios.post("http://localhost:3000/expense",details, {
        headers : headersDetails
    })
    displayExpense()
}


const updateExpense = async (id,details) => {  
     console.log(id,details)
     await axios.put(`http://localhost:3000/expense/${id}`,details,{
        headers: headersDetails
     }) 

    displayExpense()
}


 
const createAndAppend = (obj) =>{ 
    const {id,name, email, completed, amount, description, category}  = obj 
   

    const expenseContent = document.createElement("div") 
    expenseContent.classList.add("expense-card") 
    expenseList.appendChild(expenseContent)

    const cardDetails = document.createElement("div")  
    cardDetails.classList.add("card-details") 
    expenseContent.appendChild(cardDetails) 
     
    const checkInput = document.createElement("input")
    checkInput.onchange = (e) => { 
        const details  =  { 
             completed : e.target.checked
        } 
        updateExpense(id,details)
    }
    checkInput.type = "checkBox"  
    checkInput.checked = completed
    cardDetails.appendChild(checkInput) 

    const expenseName = document.createElement("p") 
    expenseName.classList.add("font-bold",completed ? "line-through":"no-underline") 
    expenseName.textContent  = name 
    cardDetails.appendChild(expenseName) 
     
    const expenseEmail = document.createElement("p") 
    expenseEmail.classList.add("font-bold",completed ? "line-through":"no-underline") 
    expenseEmail.textContent = email 
    cardDetails.appendChild(expenseEmail)

    const expenseAmount = document.createElement("p") 
    expenseAmount.textContent = amount 
    expenseAmount.classList.add("font-bold", "text-green-800", completed ? "line-through":"no-underline") 
    cardDetails.appendChild(expenseAmount)


    const descriptionPara  =  document.createElement("p") 
    descriptionPara.classList.add("italic", completed ? "line-through":"no-underline")
    descriptionPara.textContent = description 
    cardDetails.appendChild(descriptionPara) 

    const categoryPara = document.createElement("p") 
    categoryPara.classList.add( "font-bold", "text-blue-500", completed ? "line-through":"no-underline") 
    categoryPara.textContent = category 
    cardDetails.appendChild(categoryPara)
    

   const buttonContainer = document.createElement("div") 
    buttonContainer.classList.add("flex", "flex-row", "gap-1", "items-center", "py-2") 
    expenseContent.appendChild(buttonContainer) 

    const editButton = document.createElement("button") 
    editButton.onclick = () => {
        editId = id
        username.value = name 
        useremail.value = email 
        addButton.textContent = "update" 
    }

    editButton.textContent = "Edit" 
    editButton.classList.add("p-1", "bg-yellow-500", "text-red", "rounded", "px-3", "text-sm") 
    buttonContainer.appendChild(editButton) 

    const deleteButton = document.createElement("button")  
    deleteButton.onclick = () => {
        deleteExpense(id)
    }
    deleteButton.textContent = "Delete" 
    deleteButton.classList.add("p-1", "bg-red-500", "text-red", "rounded", "px-3", "text-sm") 
    buttonContainer.appendChild(deleteButton)
    
}
 
const  displayExpense  = async () => {
    expenseList.textContent = ""
     try{
       
    
        const expeseArray = await axios.get("http://localhost:3000/expense",{
            headers: headersDetails
        })
        const expenseDetailsList = expeseArray.data.data
        
        for (obj of expenseDetailsList){
            createAndAppend(obj)
        } 

        calculateTotalAmount(expenseDetailsList)
        


     }catch(err){ 
        console.log(err.message)
     }
} 



addButton.addEventListener("click", async () => {
    
    if(!username.value)  return  
    if(!useremail.value)  return 
    if(!expenseAmount.value) return 
    if(!expenseDescription.value) return 

    const categoryText = await genrateAutoCategory() 
   
     const expenseDetail = {
         name : username.value, 
         email: useremail.value, 
         amount: expenseAmount.value,
         description: expenseDescription.value , 
         category: expenseCategory.value || "jawelary"
     } 

     console.log(expenseDetail)
     if(editId){
       console.log(expenseDetail)
       await updateExpense(editId, expenseDetail)
     }else{
       await createExpense(expenseDetail)
     }

     
    
     username.value = "" 
     useremail.value = ""
     expenseAmount.value = ""
     expenseDescription.value = "" 
     expenseCategory.value = ""

     editId = null 
     addButton.textContent = "Add"
})


displayExpense()
