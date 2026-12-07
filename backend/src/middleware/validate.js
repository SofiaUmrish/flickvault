export default function validate(schema, source){

    return (req, res, next) => {

        if(source !== "body" && source !== "params"){
            return res.status(500).json({
                message: "Internal server error"
            })
        }

        let result;

        if(source === "body"){
            result = schema.safeParse(req.body);
        }

        if(source === "params"){
            result = schema.safeParse(req.params);
        }

    
        if(result.success === false){
            return res.status(400).json({
                message: "Validation failed"
            })
        }

        if(source === "body"){
            req.body = result.data;
        }

        if(source === "params"){
            req.params = result.data;
        }

        next();
    }

}