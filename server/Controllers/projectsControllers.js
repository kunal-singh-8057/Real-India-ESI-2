const projectModels = require("../Models/projectmodels");

const addprojects = async(req,res)=>{
    
    const cre = await projectModels.create(req.body);

    res.status(200).json({
        success:true,
        cre
    })


}

const viewprojects = async(req,res)=>{
   await projectModels.find()
   .then(user=>res.json(user))
   .catch(err=>res.json(err))

}

const deleteprojects = async(req,res)=>{

    const id = req.params.id
    const del = await projectModels.findByIdAndDelete(id);

    res.status(200).json({
        success:true,
        del
    })
}

module.exports = {addprojects,viewprojects,deleteprojects}