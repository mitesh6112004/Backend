import { body, validationResult } from "express-validator";

export const createProductValidator = [
  body("title")
    .exists()
    .withMessage("Title is Required")
    .bail()
    .isString()
    .withMessage("Title Must be in String Format")
    .bail()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Title Length must be between 2 to 100.")
    .bail()
    .isAlpha("en-US", { ignore: " -" })
    .withMessage(
      "Title is only Contain Aphabates of English Small and Capital letter.",
    ),
  body("description")
    .exists()
    .withMessage("Description is Required")
    .bail()
    .isString()
    .withMessage("Description Must be in String")
    .bail()
    .trim()
    .isLength({ min: 20, max: 500 })
    .withMessage("Description Length be must be between 20 and 500"),
  body("price.amount")
    .exists()
    .withMessage("amount is required")
    .bail()
    .isFloat({ min: 0 })
    .withMessage(
      "Amount Must be in Floating Format and must be greater that 0.",
    ),
  body("price.currency")
    .exists()
    .withMessage("Currency is Required")
    .bail()
    .isIn(["INR", "USD"])
    .withMessage("Currency Value is only Available in USD and INR"),
    body("sizes")
    .exists().withMessage("Sizes are required").bail()
    .isArray().withMessage("Sizes must be a array of object"),
    body("sizes.*.size")
    .exists().withMessage("Size is required")
    .isString().withMessage("Size must be required in String").bail()
    .isIn(["XS","S","M","L","XL","XXL"]).withMessage("Size is must be in of XS,S,M,L,XL,XXL"),
    body("sizes.*.stock")
    .exists().withMessage("Stock Count is Required").bail()
    .isInt({min : 0}).withMessage("Stocks size is must integer and min 0") ,
    (req,res,next) => {
            const errors = validationResult(req)

            if(!errors.isEmpty()) {
              return res.status(400).json({
                message : "Invalid Request",
                errors : errors.array()
              })
            }

            next();
    }
];
