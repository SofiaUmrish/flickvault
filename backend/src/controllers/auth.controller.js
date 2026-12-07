import {registerUser, loginUser, getUserById} from "../services/auth.service.js"


export const register = async (req, res) => {

    try{

        const userData = {
            name: req.body.name,
            email: req.body.email, 
            password: req.body.password
        };

        const result = await registerUser(userData);
       
        return res.status(201).json(result)

    }catch(error){

        console.log(error);

        if(error.message === "EMAIL_ALREADY_EXISTS"){
            return res.status(409).json(
                { message: "Email already exists" }
            )
        }

        if(error.code === "P2002"){
            return res.status(409).json(
                { message: "Email already exists" }
            )
        }

        return res.status(500).json({
            message: "Internal server error"
        })

    }
}


export const login = async (req, res) => {

    try{

        const userData = {
            email: req.body.email, 
            password: req.body.password
        };

        const result = await loginUser(userData);
       
        return res.status(200).json(result)


    }catch(error){

        console.log(error);

        if(error.message === "INVALID_CREDENTIALS"){
            return res.status(401).json(
                { message: "Invalid email or password" }
            )
        }


        return res.status(500).json({
            message: "Internal server error"
        })

    }
    
}

export const getMe = async (req, res) => {

    try{
        const userId = req.user.userId;
        const user = await getUserById(userId);

        if(!user){
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json(user);

    }catch(error){
        return res.status(500).json({
            message: "Internal server error"
        });

    }
}