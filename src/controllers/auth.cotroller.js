const userModel=require("../models/user.model");

const  jwt=require("jsonwebtoken");
const bcrypt=require('bcryptjs');



async function registerUser(req,res){
    const {username,email,password,role="user"}=req.body;


    const isUSerAlreadyExist=await userModel.findOne({
      $or: [
        {username},
        {email}
      ]  
    })
    if(isUSerAlreadyExist){
return res.status(409).json({
    mssg:"user already exist"

})


    }



    const hash =await bcrypt.hash(password,10);



    const user =await userModel.create({
        username,email,password:hash,role
    })

const token =jwt.sign({
    id:user._id,
    role:user.role,

}, process.env.JWT_SECRET)
 res.cookie("token",token)
 res.status(201).json({
    mssg:'user registered successfully ',
    user:{
        id:user._id,
        username:user.username,
        email:user.email,
        role:user.role 
    }

 })
}
async function loginUser(req,res) {
    const { username, email, password}=req.body;
    const user =await userModel.findOne({
        $or:[
            {username},
            {email}

        ]
    })
    if(!user){
        return res.status(401).json({
            maag:"invalid credential"
        })


    }

    const isPasswordValid=await bcrypt.compare(password,user.password)
    


    if(!isPasswordValid){
        res.status(401).json({
            mssg:" Invalid Password"
        })
    }
    const token =jwt.sign ({
        id:user._id,
        role:user.role,
    },process.env.JWT_SECRET);
    res.cookie("token",token);
res.status(200).json({
    mssg:"user loggedin successfully",
    user:{
        id:user._id,
        username:user.username,
        email:user.email,
        role:user.role,

    }

})
}
async function logoutUser(req,res) {
    res.clearCookie("token")
    res.status(200).json({
        mssg:"user looged out success fully "
    })
    
}

module.exports={registerUser,loginUser,logoutUser}
