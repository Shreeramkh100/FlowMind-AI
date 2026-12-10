//TODO: Express 5  has introduced automatic promise handling so it can be checked and cleaned if this handler is not needed.
import type { RequestHandler } from "express";

//Approach 1 : Promise
const asyncHandler = (requestHandler: RequestHandler): RequestHandler => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err));
  };
};

// Approach 2 : Try Catch
// const asyncHandler=(fn)=>async (req,res,next)=>{
//     try {
//         await fn(req,res,next)
//     } catch (err) {
//         res.status(err.code||500).json({
//             succes:false
//         }
//         )
//     }
// }

export default asyncHandler;
