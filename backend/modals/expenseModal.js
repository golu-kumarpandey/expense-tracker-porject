const {expressDb}= require("../utilities/expenseDb") 
const {DataTypes} = require("sequelize") 
const Register = require("../modals/registerModal")

const ExpenseUser =  expressDb.define("ExpenseUser", {
    id: {
    primaryKey: true, 
    type : DataTypes.INTEGER, 
    allowNull: false, 
    autoIncrement: true 
    },  
    name:{
        type:DataTypes.STRING,  
        allowNull : false 
    }, 
    email:{
        type:DataTypes.STRING,
        allowNull :false
    },  
    completed:{
        type: DataTypes.BOOLEAN, 
        allowNull:false
    },
    amount:{ 
        type:DataTypes.INTEGER,  
        allowNull: false 
    }, 
    description:{
        type:DataTypes.STRING, 
        allowNull: false 
    },  
     category: {
        type:DataTypes.STRING, 
        allowNull: false
    }, 
    registerId : {
       type: DataTypes.INTEGER, 
        allowNull:false
    }
}, {
    tableName:"expense_user", 
    timestamps: false,
    underscored: true
}) 

Register.hasMany(ExpenseUser,{
    foreignKey: "registerId"
})
ExpenseUser.belongsTo(Register,{
    foreignKey:"registerId"
})

const syncTable = async () => {
    try{
        await expressDb.sync({alter:true})
        console.log("expense user created successfully")
    }catch(err){
        console.log("syncing error", err.messsage)
    }
}

syncTable()

module.exports = ExpenseUser  
