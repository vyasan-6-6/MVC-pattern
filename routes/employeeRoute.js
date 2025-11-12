const express = require("express");
const employeeRoute = express();

const parser = require("body-parser");
employeeRoute.use(parser.json());
employeeRoute.use(parser.urlencoded({extended:true}));


employeeRoute.set("view engine","ejs");
employeeRoute.set("views","./views");

const employeeController = require("../controllers/employeeController");


employeeRoute.get("/register",(req,res)=>{
    res.render("register");
});
employeeRoute.post("/register",employeeController.insertEmployee);

module.exports = employeeRoute;