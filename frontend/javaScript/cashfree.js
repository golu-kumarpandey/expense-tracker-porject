const customerName = document.getElementById("customerName") 
const customerEmail = document.getElementById("customerEmail") 
const customerNumber = document.getElementById("customerNumber") 
const payBtn = document.getElementById("paybutton") 

payBtn.addEventListener("click", async ()=> {
     const details = {
        name: customerName.value,  
        email: customerEmail.value, 
        number: customerNumber.value
     }

     const cashfreeResponse = await axios.post("http://localhost:3000/payment/create-order",details) 
     const {order_id, payment_session_id, status} = cashfreeResponse.data
      if(status){
         const cashfree = Cashfree({
                mode: "sandbox",
         });  
          
         let checkoutOptions = {
                    paymentSessionId: payment_session_id,
                    redirectTarget: "_self",
         };
          cashfree.checkout(checkoutOptions);
      }

    customerName.value = "" 
    customerEmail.value = ""  
    customerNumber.value = ""
})



