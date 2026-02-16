const jwt=require("jsonwebtoken");

const authMiddleware=async (req,res)=>{
    try{
        const token=req.headers.authorization?.split(" ")[1];
        if(!token)return res.status(401).json({
            message:"No token",
        })
        const decoded=jwt.verify(token,process.env.SECRET_KEY);
        req.userId=decoded.userId;
        next();
    }
    catch(error){
        return res.status(404).json({
            success:"false",
            message:"Invalid token"
        })
    }
}
module.exports=authMiddleware;