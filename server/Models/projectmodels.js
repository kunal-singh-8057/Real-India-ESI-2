const mongoose = require("mongoose");

const userSchema  = mongoose.Schema({
    
    name:{
        type:String,
        required:true
    },

     
    image:{
        type:String,
        required:true
    },

     
    department:{
        type:String,
        required:true
    },
     
    city:{
        type:String,
        required:true
    },

     
    area:{
        type:String,
        required:true
    },

     
    s_date:{
        type:String,
        required:true
    },

     
    e_date:{
        type:String,
        required:true
    },

     
    duration:{
        type:String,
        required:true
    }


});

const projectmodels = mongoose.model("project data",userSchema);
module.exports = projectmodels;