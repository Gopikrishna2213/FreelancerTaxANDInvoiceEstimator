const express=require("express");

const router=express.Router();

const {
   addIncome,
   getIncome
} = require("../controllers/incomeController");

router.get("/", getIncome);

router.post("/", addIncome);


module.exports=router;