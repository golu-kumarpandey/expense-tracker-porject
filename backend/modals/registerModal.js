const {expressDb} = require("../utilities/expenseDb") 
const { DataTypes } = require("sequelize"); 

const Register = expressDb.define("Register", {
   id:{
      type: DataTypes.INTEGER,
      primaryKey: true,  
      allowNull: false,  
      autoIncrement: true, 
   }, 
   name: {
      type: DataTypes.STRING, 
      allowNull: false
   } ,
   email : {  
      type : DataTypes.STRING, 
      allowNull: false 
   }, 
   password: {
      type:DataTypes.STRING, 
      allowNull: false
   }
},{
   tableName: "register",  
   timestamps : false
}) 

module.exports = Register
 
