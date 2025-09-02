const mongoose = require("mongoose");

const admineSchema = mongoose.Schema({

    username:{
        type:String,
        required:true
    },

    password:{
        type:String,
        required:true
    }
});

const adminemodels = mongoose.model("adminedata",admineSchema);
module.exports = adminemodels;

