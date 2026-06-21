const jwt =require('jsonwebtoken');
async function authArtist(req,res,next){


    const token =req.cookies.token;


    if(!token){
        return res.status(401).json({
            mssg:"unauthorized"
        })
    }
    try
    {
const decoded =jwt.verify(token,process.env.JWT_SECRET)

if(decoded.role!=="artist"){
    return res.status(403).json({
        mssg:"you don't have access to this "
    })
}

 req.user = decoded;

next();


    }catch(err){
        console.log(err);
        return res.status(401).json({
            mssg:"unauthorized"
        })


    }

}


async function authUser(req,res,next){
 const token =req.cookies.token;


    if(!token){
        return res.status(401).json({
            mssg:"unauthorized"
        })
    }

    
    try
    {
const decoded =jwt.verify(token,process.env.JWT_SECRET)

if(decoded.role!=="user"&&decoded.role!=="artist"){
     return res.status(401).json({
        mssg:"you don't have access to this "
    })
}

 req.user = decoded;

next();


    }catch(err){
        console.log(err);
        return res.status(401).json({
            mssg:"unauthorized"
        })


    }

}
module.exports={authArtist,authUser};
