const contactmodels = require("../Models/Contactmodels")

const addcontact = async(req,res)=>{
    const cre = await contactmodels.create(req.body)

    res.status(200).json({
        success:true,
        cre
    })
}

module.exports = {addcontact}