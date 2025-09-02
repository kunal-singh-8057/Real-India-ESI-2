const mongoose = require("mongoose");

const blogSchema = mongoose.Schema({

    b_name:{
        type:String,
        required:true
    },

    b_aurthor:{
        type:String,
        required:true
    },

    b_image:{
        type:String,
        required:true
    },

    b_content:{
        type:String,
        required:true
    }
});

const blogmodels = mongoose.model("blogdata",blogSchema);
module.exports = blogmodels;