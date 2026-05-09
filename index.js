const express = require("express") 
const app = express() 
const {connectExpressDb} = require('./backend/utilities/expenseDb') 
const registerRouter =  require("./backend/route/registerRouter") 
const loginRouter = require("./backend/route/loginRouter")
const expenseRouter = require("./backend/route/expenseRoute") 
const paymentRouter = require("./backend/route/pyementRouter")
const premiumRouter = require("./backend/route/premiumRoute") 
const passwordResetRouter = require("./backend/route/resetPasswordRoute")
const aiRouter = require("./backend/route/aiRoute")
const cors = require("cors") 



app.use(cors())
app.use(express.json()) 
app.use("/register",registerRouter)
app.use("/login",loginRouter)
app.use("/expense",expenseRouter)
app.use("/payment",paymentRouter)
app.use("/premium", premiumRouter) 
app.use('/ai',aiRouter)  
app.use("/reset-create",passwordResetRouter )

const serverInilization = async () => { 
    try{ 
        await connectExpressDb()
        app.listen(3000, () => {
             console.log("expense track server started")
        })        
    }catch(err){ 
        console.log(`server initiliztion err ${err.messeage}`)
    }
}

serverInilization()
