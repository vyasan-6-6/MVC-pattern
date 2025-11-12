 
const Employee =require("../models/employeeModel");

const insertEmployee = async(req,res)=>{
try{
   const employee = new Employee({
        name:req.body.name,
        mobile:req.body.mobile,
        email:req.body.email,
        password:req.body.password
    });
     const result = await employee.save();
    res.send("Register has been successful"+result);
    
}
catch(error){
    res.send(error.message);
}

}

module.exports = {insertEmployee};