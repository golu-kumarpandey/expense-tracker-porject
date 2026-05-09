const {Sequelize} = require("sequelize") 
const  expressDb = new Sequelize("mydb", "root", "golu", {
    host:"localhost", 
    dialect:"mysql",
    logging:false
}) 
 
const connectExpressDb = async () =>{
     try{ 
         await expressDb.authenticate()
         console.log("data base authenticated successfully") 

        await expressDb.sync() 
        console.log("database sync successfully")
         
     }catch(err){
        console.log("database connection error",err.message)
     }
} 

module.exports = {  
    expressDb,  
    connectExpressDb
}