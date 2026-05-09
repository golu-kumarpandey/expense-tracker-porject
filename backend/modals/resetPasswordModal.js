
const {expressDb} = require("../utilities/expenseDb") 
const { DataTypes } = require("sequelize"); 
const Register  =  require("../modals/registerModal")
 
const ResetPassword = expressDb.define("ResetPassword",{
    id:{
        primaryKey:true,
        type: DataTypes.STRING, 
        allowNull : false
    }, 
    name:{
        type:DataTypes.STRING, 
        allowNull : false
    }, 
    password:{
        type: DataTypes.STRING ,
        allowNull: false 
    },  
    userId : {
        type : DataTypes.INTEGER,  
        allowNull: false
    }
    
},{
    timestamps: false, 
    underscored: true
})

Register.hasMany(ResetPassword,{
     foreignKey: "userId"
})  
ResetPassword.belongsTo(Register,{
    foreignKey :  "userId"
})
 
const syncTable = async () => {
     try{ 
        await expressDb.sync({
            alter: true
        }) 
        console.log("Reset password table created")
        
     }catch(err){
        console.log("cration faild", err.message)
     }
}

syncTable()

module.exports = ResetPassword 

