import { Router } from "express";
import { createProductValidator } from "../validators/product.validators.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const  router = Router();


router.post("/", authenticate , (req,res,next) => {
        if(req.user.role !== "seller") {
            return res.status(403).json({
                message : "User is not authorized to create product."
            })
        }

        next();
})

export default router ;