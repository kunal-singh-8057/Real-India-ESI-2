const usermodels = require("../Models/userModels");
const bcrypt = require("bcryptjs");


const addusers = async(req,res)=>{
     const{username,password} = req.body;
     bcrypt.hash(password,10)
     .then((hash)=>{
         usermodels.create({username,password:hash})
         .then(user=>res.json(user))
         .catch(err=>res.json(err))
     })

   
}

const viewusers = async(req,res)=>{
    const view = await usermodels.find()

    
    res.status(200).json({
        success:true,
        view
    })
}


const login = async(req,res)=>{
    const{username,password} = req.body;
    usermodels.findOne({username:username})
    .then((user)=>{
        bcrypt.compare(password,user.password,(err,response)=>{
          if(err){
            res.json(err)
          }

          else
          {
            res.json("success")
          }

        })
    })
}

module.exports = {addusers,viewusers,login}