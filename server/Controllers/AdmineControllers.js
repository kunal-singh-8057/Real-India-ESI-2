const adminemodels = require("../Models/Adminemodels");

const addadmine = async(req,res)=>{
     const add = await adminemodels.create(req.body)

     res.status(200).json({
        success:true,
        add
     })
}

const login = async(req,res)=>{

    const{username,password} = req.body
     await adminemodels.findOne({username:username})
     .then((user)=>{
        
        if( user.username === username && user.password === password)
        {
            res.json("success")
        }

        else
        {
            res.json("error")
        }
     })


}

module.exports = {addadmine,login}