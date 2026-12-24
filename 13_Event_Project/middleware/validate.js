import httpError from "./httpError.js";

const validate = (Schema) => (req,res,next)=>{

  try {

    const result = Schema.safeParse(req.body);

    if(!result.success){
        return next(new httpError(result.error.issues[0].message,404))
    }

    req.body = result.data;

    next();
    
  } catch (error) {
    next(error)
  }

}

export default validate;