const mongoose = require("mongoose");

const incomeSchema = new mongoose.Schema({

    amount:{
        type:Number,
        required:true
    },

    client:{
        type:String,
        required:true
    },

    category:{
        type:String,
        required:true
    },

    date:{
        type:String,
        required:true
    }

});

module.exports = mongoose.model(
   "Income",
   incomeSchema
);