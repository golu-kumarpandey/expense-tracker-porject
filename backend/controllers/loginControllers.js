const Register = require("../modals/registerModal");
const { errorMsg, successMsg } = require("../utilities/response");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")

const adduser = async (request, response) => {
    try {
        const { name, password } = request.body;
        
        if (!name || !password) {
            return errorMsg(response, 400, "Name and password are required");
        }
        const dbUser = await Register.findOne({
            where: { name: name }
        });

        
        
     
        if (!dbUser) {
         
           errorMsg(response, 404, "User not found");
           return

        }else{
        
        const oldPassword = dbUser.dataValues.password
        let isPasswordValid = false;
        isPasswordValid = await bcrypt.compare(password,oldPassword) 
         
         if(isPasswordValid){
             const payload = { 
                 id: dbUser.dataValues.id, 
                 name: dbUser.dataValues.name, 
                 eamil: dbUser.dataValues.email  
             }
             
             const createToken = jwt.sign(payload, "SECRET_KEY")
            
            successMsg(response, 200, "login successful",{token: createToken})
         }else{
            errorMsg(response,400,"invalid password")
         }

        }
        
    } catch (err) {
       
        return errorMsg(response, 500, err.message);
    }
};

module.exports = adduser;