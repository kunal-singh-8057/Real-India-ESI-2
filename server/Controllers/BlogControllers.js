const blogmodels = require("../Models/Blogsmodels");

const addBlogs = async(req,res)=>{
    const crea = await blogmodels.create(req.body)
    res.status(200).json({
        success:true,
        crea
    })
}

const viewblogs = async(req,res)=>{
     await blogmodels.find()
     .then(user=>res.json(user))
     .catch(err=>res.json(err))
}

const viewblogsbyid = async(req,res)=>{
    const id = req.params.id;
     await blogmodels.findById(id)
     .then(user=>res.json(user))
     .catch(err=>res.json(err))

}

module.exports = {addBlogs,viewblogs,viewblogsbyid}