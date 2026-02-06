
import { ZodError } from "zod";

export const validate = (schema) => (req, res, next) => {
    try {
        req.body = schema.parse(req.body);
        next();
    }
    catch (err) {
        console.log("ZOD ERROR:", err);

        if (err instanceof ZodError) {
            return res.status(400).json({
                message: "Validation failed",
                error: err.issues,
            });
        }
        return res.status(500).json({
            message: "Internal server error",
        });
    }

};

// this file defines the user validate controller that uses a zod schema to validate incoming request body,
// if the data is valid the request proceed to next middleware otherwise a proper error response is sent