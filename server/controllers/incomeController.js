const Income = require("../models/Income");

const addIncome = async(req,res)=>{

   try{

      const income = await Income.create(
         req.body
      );

      res.status(201).json(income);

   }

   catch(error){

      res.status(500).json({
         message:error.message
      });

   }

};

const getIncome = async(req,res)=>{

   try{

      const incomes = await Income.find();

      res.status(200).json(incomes);

   }

   catch(error){

      res.status(500).json({
         message:error.message
      });

   }

};

module.exports = {
   addIncome,
   getIncome
};