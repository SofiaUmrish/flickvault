import jwt from "jsonwebtoken";

export default function verifyToken(req, res, next){

    const headerToken = req.headers.authorization;

    if(headerToken === undefined){
        return res.status(401).json({
            message: "Missed authorization token"
        })
    }

    if(!headerToken.startsWith("Bearer ")){
        return res.status(401).json({
            message: "Validation failed"
        })
    }

    const token = headerToken.split(" ")[1];
   
    if(!token){
        return res.status(401).json({
            message: "Missed authorization token"
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();

    }catch(error){
        console.log(error);
        return res.status(401).json({
            message: "Invalid token"
        })

    }
   
}