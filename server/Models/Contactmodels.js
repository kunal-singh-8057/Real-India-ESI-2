const mongoose = require("mongoose");

const contactSchema = mongoose.Schema({

    email:{
        type:String,
        required:true
    }
})

const contactmodels = mongoose.model("contactdatas",contactSchema)
module.exports = contactmodels